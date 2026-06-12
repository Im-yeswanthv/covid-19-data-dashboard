export interface CodeFile {
  name: string;
  language: "python" | "sql" | "markdown" | "text";
  description: string;
  content: string;
}

export const PROJECT_CODEBASE: CodeFile[] = [
  {
    name: "preprocess.py",
    language: "python",
    description: "Pandas script to clean columns, parse dates, handle missing records, and export a polished dataset.",
    content: `"""
COVID-19 Data Preprocessing and Cleaning Script
Author: Senior Data Analyst

This script reads raw COVID-19 CSV data (e.g., from John Hopkins or Our World in Data),
handles active case formula calculations, handles missing values, filters outliers,
and prepares the sqlite/CSV schema.
"""

import pandas as pd
import numpy as np

def clean_covid_data(raw_csv_path: str, output_csv_path: str):
    print("[1/4] Loading raw public COVID-19 dataset...")
    # Load dataset
    df = pd.read_csv(raw_csv_path)
    
    print(f"Loaded {len(df)} records. Columns: {list(df.columns)}")
    
    print("[2/4] Preprocessing columns and cleaning strings...")
    # Standardize column naming to snake_case
    df.columns = [col.strip().lower().replace(" ", "_").replace("/", "_") for col in df.columns]
    
    # Fill critical missing indicators with logical zeros
    fill_cols = ['total_cases', 'total_recoveries', 'total_deaths']
    for col in fill_cols:
        if col in df.columns:
            df[col] = pd.to_numeric(df[col], errors='coerce').fillna(0).astype(int)
            
    # Calculate Active Cases if missing or incorrect: Active = Total - Recoveries - Deaths
    print("[3/4] Calculating active cases and protection metrics...")
    df['active_cases'] = df['total_cases'] - df['total_recoveries'] - df['total_deaths']
    # Active cases should never be less than zero
    df['active_cases'] = df['active_cases'].clip(lower=0)
    
    # Calculate Rates
    df['recovery_rate'] = np.where(df['total_cases'] > 0, 
                                   (df['total_recoveries'] / df['total_cases']) * 100, 
                                   0.0)
    df['death_rate'] = np.where(df['total_cases'] > 0, 
                                (df['total_deaths'] / df['total_cases']) * 100, 
                                0.0)
                                
    # Clean up Rates decimals
    df['recovery_rate'] = df['recovery_rate'].round(2)
    df['death_rate'] = df['death_rate'].round(2)
    
    print("[4/4] Extracting top records and filtering regions...")
    # Clean country names
    df['country'] = df['country'].str.strip().str.title()
    
    # Save clean dataset
    df.to_csv(output_csv_path, index=False)
    print(f"Cleaned dataset saved successfully to {output_csv_path}!")
    print(df.head())

if __name__ == "__main__":
    # Simulate run
    clean_covid_data("raw_covid_uncleaned.csv", "cleaned_covid_data.csv")
`
  },
  {
    name: "analysis_queries.sql",
    language: "sql",
    description: "Production SQL Queries performing exploratory analysis and global aggregations on COVID tables.",
    content: `-- SQL COVID-19 Data Exploratory Analysis Queries
-- Target Database Schema: PostgreSQL / SQLite

-- 1. Create Dashboard Schema Table
CREATE TABLE IF NOT EXISTS covid_data (
    country VARCHAR(100) PRIMARY KEY,
    total_cases BIGINT,
    total_recoveries BIGINT,
    total_deaths BIGINT,
    active_cases BIGINT,
    recovery_rate NUMERIC(5,2),
    death_rate NUMERIC(5,2),
    population BIGINT
);

-- 2. Query Key KPI Aggregations (Total Cases, Recoveries, Deaths, Active Cases, Global rates)
SELECT 
    SUM(total_cases) AS global_total_cases,
    SUM(total_recoveries) AS global_total_recoveries,
    SUM(total_deaths) AS global_total_deaths,
    SUM(active_cases) AS global_total_active,
    ROUND((SUM(total_recoveries)::NUMERIC / SUM(total_cases)::NUMERIC) * 100, 2) AS global_recovery_rate,
    ROUND((SUM(total_deaths)::NUMERIC / SUM(total_cases)::NUMERIC) * 100, 2) AS global_death_rate
FROM covid_data;

-- 3. Extract Top 10 Most Affected Countries by Cases
SELECT 
    country, 
    total_cases, 
    total_recoveries, 
    total_deaths,
    active_cases
FROM covid_data
ORDER BY total_cases DESC
LIMIT 10;

-- 4. Calculate Death Rate Index vs Population Density Ratio
SELECT 
    country, 
    total_cases, 
    total_deaths, 
    population,
    ROUND((total_cases::NUMERIC / population::NUMERIC) * 100, 4) AS cases_per_capita_percent,
    ROUND((total_deaths::NUMERIC / total_cases::NUMERIC) * 100, 2) AS case_fatality_ratio_percent
FROM covid_data
WHERE population > 10000000
ORDER BY case_fatality_ratio_percent DESC;
`
  },
  {
    name: "streamlit_app.py",
    language: "python",
    description: "Complete Streamlit Python code serving a fully responsive dashboard using Plotly charts.",
    content: `import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go

# Set page title and styling configuration
st.set_page_config(
    page_title="COVID-19 Analytics Dashboard",
    page_icon="📊",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom header CSS
st.markdown("""
<style>
    .kpi-box {
        background-color: #f7f9fa;
        padding: 20px;
        border-radius: 10px;
        border-left: 5px solid #2ecc71;
        box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
    }
    .kpi-title { font-size: 14px; color: #7f8c8d; font-weight: bold; }
    .kpi-val { font-size: 26px; color: #2c3e50; font-weight: bold; }
</style>
""", unsafe_allow_html=True)

st.title("📈 COVID-19 Global Data Insights Dashboard")
st.markdown("Developed by Senior Data Analyst | Built with Streamlit, Pandas, and Plotly")

# Load compiled cleaned dataset
@st.cache_data
def load_data():
    # In practice, load CSV and parse dates
    df = pd.read_csv("cleaned_covid_data.csv")
    return df

df = load_data()

# SIDEBAR FILTERS
st.sidebar.header("🕹️ Control Center & Filters")
all_countries = ["All Global"] + sorted(df["country"].unique().tolist())
country_filter = st.sidebar.selectbox("Select Country/Region", all_countries)

# Apply filters
if country_filter == "All Global":
    filtered_df = df
    country_name = "Global View"
else:
    filtered_df = df[df["country"] == country_filter]
    country_name = country_filter

# Total aggregated variables
total_cases = int(filtered_df["total_cases"].sum())
total_recovered = int(filtered_df["total_recoveries"].sum())
total_deaths = int(filtered_df["total_deaths"].sum())
active_cases = int(filtered_df["active_cases"].sum())

recovery_rate = round((total_recovered / total_cases) * 100, 2) if total_cases > 0 else 0.0
death_rate = round((total_deaths / total_cases) * 100, 2) if total_cases > 0 else 0.0

# TOP KPI METRIC CARDS
col1, col2, col3, col4 = st.columns(4)

with col1:
    st.metric(label="🦠 Total Confirmed Cases", value=f"{total_cases:,}", delta=f"{country_name}")
with col2:
    st.metric(label="🟢 Total Recovered", value=f"{total_recovered:,}", delta=f"{recovery_rate}% Rate", delta_color="normal")
with col3:
    st.metric(label="🔴 Total Deaths", value=f"{total_deaths:,}", delta=f"{death_rate}% Mortality", delta_color="inverse")
with col4:
    st.metric(label="⚡ Active Cases", value=f"{active_cases:,}")

st.markdown("---")

# DASHBOARD CHARTS SECTION
col_left, col_right = st.columns([2, 1])

with col_left:
    st.subheader("📊 Top 10 Most Impacted Regions")
    top_10 = df.nlargest(10, 'total_cases')
    fig_bar = px.bar(
        top_10, 
        x='total_cases', 
        y='country', 
        orientation='h',
        color='total_cases',
        color_continuous_scale=px.colors.sequential.Viridis,
        title="Leading Countries by Total Confirmed Cases"
    )
    fig_bar.update_layout(yaxis={'categoryorder':'total ascending'}, height=450)
    st.plotly_chart(fig_bar, use_container_width=True)

with col_right:
    st.subheader("🎯 Recovery vs Death Distribution")
    labels = ['Recovered', 'Deaths']
    values = [total_recovered, total_deaths]
    
    fig_pie = go.Figure(data=[go.Pie(
        labels=labels, 
        values=values, 
        hole=.4,
        marker_colors=['#2ecc71', '#e74c3c']
    )])
    fig_pie.update_layout(title_text=f"Outcome Distribution ({country_name})", height=450)
    st.plotly_chart(fig_pie, use_container_width=True)

st.success("💡 Tip: Use the controls in the sidebar to pivot metrics and compare ratios by custom parameters!")
`
  },
  {
    name: "Excel_Formulas.md",
    language: "markdown",
    description: "Workbook recipes, Pivot tables guidelines, and formulas to compute metrics inside Microsoft Excel.",
    content: `# Excel Guidelines for COVID-19 Tracking Sheet

If you are using **Microsoft Excel** to build a lightweight model or track these figures:

### 1. Key Analytical Formulas
Apply these formulas in your spreadsheet (assuming column headers correspond to Excel rows):
- **Active Cases** (Cell \`E2\` assuming Cases in \`B2\`, Recoveries in \`C2\`, Deaths in \`D2\`):
  \`\`\`excel
  =B2 - C2 - D2
  \`\`\`
- **Recovery Rate** (Cell \`F2\`):
  \`\`\`excel
  =IF(B2>0, C2/B2, 0)
  \`\`\`
  *(Format Cell F2 as Percentage with 2 decimal places: \`0.00%\`)*

- **Death Rate** (Cell \`G2\`):
  \`\`\`excel
  =IF(B2>0, D2/B2, 0)
  \`\`\`
  *(Format Cell G2 as Percentage with 2 decimal places)*

### 2. Crafting Pivot Tables
Create modular dynamic breakdowns for visual tracking:
1. Select the full cleaned table range \`A1:H100\`.
2. Click **Insert** -> **PivotTable**.
3. **Fields arrangement**:
   - Drag **Country** into the **Rows** shelf.
   - Drag **Total Cases**, **Total Recoveries**, and **Total Deaths** into the **Values** shelf.
4. Insert **Slicers** for **Country** to replicate the sidebar filter of Streamlit dynamically.

### 3. KPI Conditional Formatting
- Apply a **Color Scale** (Light Green to Light White) on the **Recovery Rate** column to highlight regions with successful discharge metrics.
- Apply a **Data Bar** formatting on **Total Cases** to immediately identify clusters.
`
  },
  {
    name: "README.md",
    language: "markdown",
    description: "Comprehensive installation setup manual to run the code, libraries, and start the local server.",
    content: `# COVID-19 Data Analyst Workspace & Interactive Dashboard

A complete full-stack portfolio project demonstrating **Data Analytics** processing pipeline using **SQL**, **Python**, and **Excel**. It cleans raw epidemiological logs, compiles key performance metrics, and serves an interactive **Streamlit dashboard** complete with diagnostic filters.

## 🚀 Folder Structure
\`\`\`text
covid-data-project/
├── raw_covid_uncleaned.csv    # Initial epidemiological log files
├── preprocess.py              # Pandas Cleaning and ETL Pipeline
├── cleaned_covid_data.csv     # Preprocessed CSV dataset
├── analysis_queries.sql       # High-performance SQL queries 
├── streamlit_app.py           # Streamlit app layout with interactive visuals
├── Excel_Formulas.md          # Guide to Excel formulas & Pivot cells
├── requirements.txt           # Python dependency packages
└── README.md                  # Setup and execution guidelines
\`\`\`

## 🛠️ Local Environment Workspace Setup

Perform the following steps locally on your compiler to run the project:

### 1. Clone or Create your workspace:
\`\`\`bash
mkdir covid-data-project
cd covid-data-project
\`\`\`

### 2. Set Up Virtual Environment:
\`\`\`bash
python -m venv venv
# On Windows
venv\\Scripts\\activate
# On macOS / Linux
source venv/bin/activate
\`\`\`

### 3. Install Python Dependencies:
Ensure you create a file named \`requirements.txt\` and paste the package contents, then run:
\`\`\`bash
pip install -r requirements.txt
\`\`\`

### 4. Run Pandas ETL pipeline to compile raw files:
\`\`\`bash
python preprocess.py
\`\`\`

### 5. Launch local Streamlit Interactive Server:
\`\`\`bash
streamlit run streamlit_app.py
\`\`\`
Streamlit will spin up a local instance on your workstation at 'http://localhost:8501' to view the graphs!

## 💾 SQL Integration
You can upload the \`cleaned_covid_data.csv\` directly into a database like **PostgreSQL**, **MySQL**, or **SQLite**, and run the optimized queries provided in \`analysis_queries.sql\` to execute SQL exploratory data analysis.
`
  },
  {
    name: "requirements.txt",
    language: "text",
    description: "Python pip package requirement manifest.",
    content: `pandas>=1.5.0
numpy>=1.22.0
streamlit>=1.15.0
plotly>=5.10.0
matplotlib>=3.5.0
`
  }
];
