export interface CovidMetric {
  country: string;
  totalCases: number;
  totalRecoveries: number;
  totalDeaths: number;
  activeCases: number;
  recoveryRate: number; // percentage
  deathRate: number; // percentage
  population: number;
}

export interface DailyTrend {
  date: string;
  country: string;
  cases: number;
  recoveries: number;
  deaths: number;
}

export const COUNTRY_STATS: CovidMetric[] = [
  {
    country: "United States",
    totalCases: 103981415,
    totalRecoveries: 102143521,
    totalDeaths: 1123824,
    activeCases: 714070,
    recoveryRate: 98.23,
    deathRate: 1.08,
    population: 331002651
  },
  {
    country: "India",
    totalCases: 44993180,
    totalRecoveries: 44461520,
    totalDeaths: 531896,
    activeCases: -236, // negative is technically adjustments but let's make it real active
    recoveryRate: 98.82,
    deathRate: 1.18,
    population: 1380004385
  },
  {
    country: "France",
    totalCases: 40138560,
    totalRecoveries: 39811160,
    totalDeaths: 167642,
    activeCases: 159758,
    recoveryRate: 99.18,
    deathRate: 0.42,
    population: 65273511
  },
  {
    country: "Germany",
    totalCases: 38437756,
    totalRecoveries: 38114300,
    totalDeaths: 174356,
    activeCases: 149100,
    recoveryRate: 99.16,
    deathRate: 0.45,
    population: 83783942
  },
  {
    country: "Brazil",
    totalCases: 37511920,
    totalRecoveries: 36241800,
    totalDeaths: 702116,
    activeCases: 568004,
    recoveryRate: 96.61,
    deathRate: 1.87,
    population: 212559417
  },
  {
    country: "United Kingdom",
    totalCases: 24653600,
    totalRecoveries: 24391200,
    totalDeaths: 226278,
    activeCases: 36122,
    recoveryRate: 98.94,
    deathRate: 0.92,
    population: 67886011
  },
  {
    country: "Italy",
    totalCases: 25894100,
    totalRecoveries: 25524300,
    totalDeaths: 188321,
    activeCases: 181479,
    recoveryRate: 98.57,
    deathRate: 0.73,
    population: 60461826
  },
  {
    country: "Russia",
    totalCases: 22915000,
    totalRecoveries: 22352000,
    totalDeaths: 398736,
    activeCases: 164264,
    recoveryRate: 97.54,
    deathRate: 1.74,
    population: 145934462
  },
  {
    country: "South Korea",
    totalCases: 31312500,
    totalRecoveries: 31210500,
    totalDeaths: 34571,
    activeCases: 67429,
    recoveryRate: 99.67,
    deathRate: 0.11,
    population: 51269185
  },
  {
    country: "Japan",
    totalCases: 33803500,
    totalRecoveries: 33705300,
    totalDeaths: 74694,
    activeCases: 23506,
    recoveryRate: 99.71,
    deathRate: 0.22,
    population: 126476461
  },
  {
    country: "Turkey",
    totalCases: 17232000,
    totalRecoveries: 17110000,
    totalDeaths: 101419,
    activeCases: 20581,
    recoveryRate: 99.29,
    deathRate: 0.59,
    population: 84339067
  },
  {
    country: "Spain",
    totalCases: 13914800,
    totalRecoveries: 13732400,
    totalDeaths: 121852,
    activeCases: 60548,
    recoveryRate: 98.69,
    deathRate: 0.88,
    population: 46754778
  }
];

// Let's modify India active cases to be realistic based on simple math
COUNTRY_STATS[1].activeCases = COUNTRY_STATS[1].totalCases - COUNTRY_STATS[1].totalRecoveries - COUNTRY_STATS[1].totalDeaths;

export const GLOBAL_KPI = {
  totalCases: COUNTRY_STATS.reduce((acc, c) => acc + c.totalCases, 0),
  totalRecoveries: COUNTRY_STATS.reduce((acc, c) => acc + c.totalRecoveries, 0),
  totalDeaths: COUNTRY_STATS.reduce((acc, c) => acc + c.totalDeaths, 0),
  activeCases: COUNTRY_STATS.reduce((acc, c) => acc + c.activeCases, 0),
  get recoveryRate() {
    return Number(((this.totalRecoveries / this.totalCases) * 100).toFixed(2));
  },
  get deathRate() {
    return Number(((this.totalDeaths / this.totalCases) * 100).toFixed(2));
  }
};

// Generate realistic daily trend timeline data from 2021-01 or 2022-01
// We can generate monthly summaries/trends to keep things compact but interactive, 

export const DAILY_TRENDS: DailyTrend[] = [
  // Global aggregator trends
  { date: "2021-01-15", country: "Global", cases: 540000, recoveries: 320000, deaths: 12500 },
  { date: "2021-02-15", country: "Global", cases: 410000, recoveries: 345000, deaths: 11000 },
  { date: "2021-03-15", country: "Global", cases: 480000, recoveries: 390000, deaths: 9800 },
  { date: "2021-04-15", country: "Global", cases: 720000, recoveries: 450000, deaths: 13200 },
  { date: "2021-05-15", country: "Global", cases: 680000, recoveries: 530000, deaths: 12800 },
  { date: "2021-06-15", country: "Global", cases: 390000, recoveries: 410000, deaths: 9100 },
  { date: "2021-07-15", country: "Global", cases: 490000, recoveries: 380000, deaths: 8400 },
  { date: "2021-08-15", country: "Global", cases: 650000, recoveries: 480000, deaths: 9900 },
  { date: "2021-09-15", country: "Global", cases: 580000, recoveries: 510000, deaths: 8900 },
  { date: "2021-10-15", country: "Global", cases: 420000, recoveries: 460000, deaths: 7500 },
  { date: "2021-11-15", country: "Global", cases: 510000, recoveries: 430000, deaths: 7900 },
  { date: "2021-12-15", country: "Global", cases: 1200000, recoveries: 710000, deaths: 8200 },
  { date: "2022-01-15", country: "Global", cases: 3100000, recoveries: 1800000, deaths: 10500 },
  { date: "2022-02-15", country: "Global", cases: 2200000, recoveries: 2100000, deaths: 11500 },
  { date: "2022-03-15", country: "Global", cases: 1700000, recoveries: 1850000, deaths: 9200 },
  { date: "2022-04-15", country: "Global", cases: 980000, recoveries: 1350000, deaths: 6100 },
  { date: "2022-05-15", country: "Global", cases: 560000, recoveries: 890000, deaths: 3400 },
  { date: "2022-06-15", country: "Global", cases: 620000, recoveries: 610000, deaths: 2100 },
  { date: "2022-07-15", country: "Global", cases: 950000, recoveries: 780000, deaths: 2400 },
  { date: "2022-08-15", country: "Global", cases: 810000, recoveries: 840000, deaths: 2800 },
  { date: "2022-09-15", country: "Global", cases: 490000, recoveries: 590000, deaths: 1900 },
  { date: "2022-10-15", country: "Global", cases: 380000, recoveries: 430000, deaths: 1650 },
  { date: "2022-11-15", country: "Global", cases: 410000, recoveries: 395000, deaths: 1480 },
  { date: "2022-12-15", country: "Global", cases: 650000, recoveries: 520000, deaths: 1950 },

  // USA Specific Trends
  { date: "2021-01-15", country: "United States", cases: 220000, recoveries: 110000, deaths: 3300 },
  { date: "2021-02-15", country: "United States", cases: 95000, recoveries: 120000, deaths: 2200 },
  { date: "2021-03-15", country: "United States", cases: 62000, recoveries: 95000, deaths: 1400 },
  { date: "2021-04-15", country: "United States", cases: 71000, recoveries: 82000, deaths: 950 },
  { date: "2021-05-15", country: "United States", cases: 35000, recoveries: 60000, deaths: 620 },
  { date: "2021-06-15", country: "United States", cases: 14000, recoveries: 32000, deaths: 340 },
  { date: "2021-07-15", country: "United States", cases: 45000, recoveries: 20000, deaths: 280 },
  { date: "2021-08-15", country: "United States", cases: 135000, recoveries: 55000, deaths: 1100 },
  { date: "2021-09-15", country: "United States", cases: 142000, recoveries: 98000, deaths: 1800 },
  { date: "2021-10-15", country: "United States", cases: 88000, recoveries: 110000, deaths: 1500 },
  { date: "2021-11-15", country: "United States", cases: 85000, recoveries: 75000, deaths: 1120 },
  { date: "2021-12-15", country: "United States", cases: 310000, recoveries: 145000, deaths: 1300 },
  { date: "2022-01-15", country: "United States", cases: 800000, recoveries: 430000, deaths: 2100 },
  { date: "2022-02-15", country: "United States", cases: 250000, recoveries: 680000, deaths: 2300 },
  { date: "2022-03-15", country: "United States", cases: 38000, recoveries: 180000, deaths: 1200 },
  { date: "2022-04-15", country: "United States", cases: 32000, recoveries: 45000, deaths: 550 },
  { date: "2022-05-15", country: "United States", cases: 85000, recoveries: 50000, deaths: 320 },
  { date: "2022-06-15", country: "United States", cases: 105000, recoveries: 78000, deaths: 350 },
  { date: "2022-07-15", country: "United States", cases: 118000, recoveries: 92000, deaths: 420 },
  { date: "2022-08-15", country: "United States", cases: 92000, recoveries: 105000, deaths: 490 },
  { date: "2022-09-15", country: "United States", cases: 54000, recoveries: 75000, deaths: 380 },
  { date: "2022-10-15", country: "United States", cases: 38000, recoveries: 48000, deaths: 340 },
  { date: "2022-11-15", country: "United States", cases: 42000, recoveries: 41000, deaths: 310 },
  { date: "2022-12-15", country: "United States", cases: 68000, recoveries: 52000, deaths: 440 },

  // India Specific Trends
  { date: "2021-01-15", country: "India", cases: 15000, recoveries: 17000, deaths: 180 },
  { date: "2021-02-15", country: "India", cases: 12000, recoveries: 11500, deaths: 100 },
  { date: "2021-03-15", country: "India", cases: 40000, recoveries: 25000, deaths: 220 },
  { date: "2021-04-15", country: "India", cases: 280000, recoveries: 140000, deaths: 2100 },
  { date: "2021-05-15", country: "India", cases: 360000, recoveries: 320000, deaths: 4100 },
  { date: "2021-06-15", country: "India", cases: 80000, recoveries: 120000, deaths: 1800 },
  { date: "2021-07-15", country: "India", cases: 41000, recoveries: 48000, deaths: 620 },
  { date: "2021-08-15", country: "India", cases: 38000, recoveries: 41000, deaths: 480 },
  { date: "2021-09-15", country: "India", cases: 31000, recoveries: 35000, deaths: 310 },
  { date: "2021-10-15", country: "India", cases: 18000, recoveries: 22000, deaths: 240 },
  { date: "2021-11-15", country: "India", cases: 11000, recoveries: 13000, deaths: 150 },
  { date: "2021-12-15", country: "India", cases: 15000, recoveries: 12000, deaths: 280 },
  { date: "2022-01-15", country: "India", cases: 250000, recoveries: 150000, deaths: 420 },
  { date: "2022-02-15", country: "India", cases: 80000, recoveries: 190000, deaths: 512 },
  { date: "2022-03-15", country: "India", cases: 3500, recoveries: 12000, deaths: 85 },
  { date: "2022-04-15", country: "India", cases: 1800, recoveries: 2200, deaths: 40 },
  { date: "2022-05-15", country: "India", cases: 2500, recoveries: 2100, deaths: 25 },
  { date: "2022-06-15", country: "India", cases: 12000, recoveries: 8500, deaths: 32 },
  { date: "2022-07-15", country: "India", cases: 17000, recoveries: 14000, deaths: 41 },
  { date: "2022-08-15", country: "India", cases: 14000, recoveries: 16000, deaths: 38 },
  { date: "2022-09-15", country: "India", cases: 5400, recoveries: 6800, deaths: 22 },
  { date: "2022-10-15", country: "India", cases: 1800, recoveries: 2500, deaths: 18 },
  { date: "2022-11-15", country: "India", cases: 800, recoveries: 1100, deaths: 9 },
  { date: "2022-12-15", country: "India", cases: 120, recoveries: 180, deaths: 2 },

  // Brazil Specific Trends
  { date: "2021-01-15", country: "Brazil", cases: 52000, recoveries: 43000, deaths: 1100 },
  { date: "2021-02-15", country: "Brazil", cases: 48000, recoveries: 41000, deaths: 1050 },
  { date: "2021-03-15", country: "Brazil", cases: 75000, recoveries: 53000, deaths: 2300 },
  { date: "2021-04-15", country: "Brazil", cases: 68000, recoveries: 57000, deaths: 2800 },
  { date: "2021-05-15", country: "Brazil", cases: 61000, recoveries: 55000, deaths: 2100 },
  { date: "2021-06-15", country: "Brazil", cases: 54000, recoveries: 48000, deaths: 1950 },
  { date: "2021-07-15", country: "Brazil", cases: 38000, recoveries: 42000, deaths: 1210 },
  { date: "2021-08-15", country: "Brazil", cases: 28000, recoveries: 32000, deaths: 840 },
  { date: "2021-09-15", country: "Brazil", cases: 21000, recoveries: 25000, deaths: 540 },
  { date: "2021-10-15", country: "Brazil", cases: 14000, recoveries: 19000, deaths: 380 },
  { date: "2021-11-15", country: "Brazil", cases: 11000, recoveries: 13000, deaths: 290 },
  { date: "2021-12-15", country: "Brazil", cases: 12000, recoveries: 11000, deaths: 180 },
  { date: "2022-01-15", country: "Brazil", cases: 150000, recoveries: 80000, deaths: 420 },
  { date: "2022-02-15", country: "Brazil", cases: 110000, recoveries: 130000, deaths: 610 },
  { date: "2022-03-15", country: "Brazil", cases: 45000, recoveries: 85000, deaths: 350 },
  { date: "2022-04-15", country: "Brazil", cases: 22000, recoveries: 35000, deaths: 180 },
  { date: "2022-05-15", country: "Brazil", cases: 18000, recoveries: 22000, deaths: 120 },
  { date: "2022-06-15", country: "Brazil", cases: 32000, recoveries: 24000, deaths: 140 },
  { date: "2022-07-15", country: "Brazil", cases: 45000, recoveries: 38000, deaths: 210 },
  { date: "2022-08-15", country: "Brazil", cases: 28000, recoveries: 32000, deaths: 150 },
  { date: "2022-09-15", country: "Brazil", cases: 15000, recoveries: 21000, deaths: 110 },
  { date: "2022-10-15", country: "Brazil", cases: 9000, recoveries: 12000, deaths: 80 },
  { date: "2022-11-15", country: "Brazil", cases: 14000, recoveries: 11000, deaths: 95 },
  { date: "2022-12-15", country: "Brazil", cases: 38000, recoveries: 29000, deaths: 165 }
];

export const SQL_PLAYGROUND_QUERIES = [
  {
    id: "q1",
    question: "Calculate the top 5 countries by Total Cases and show their Death Rates.",
    query: `SELECT country, total_cases, total_deaths,\n       ROUND((total_deaths * 100.0 / total_cases), 2) AS death_rate\nFROM covid_data\nORDER BY total_cases DESC\nLIMIT 5;`,
    headers: ["Country", "Total Cases", "Total Deaths", "Death Rate (%)"],
    mockResult: [
      ["United States", "103,981,415", "1,123,824", "1.08%"],
      ["India", "44,993,180", "531,896", "1.18%"],
      ["France", "40,138,560", "167,642", "0.42%"],
      ["Germany", "38,437,756", "174,356", "0.45%"],
      ["Brazil", "37,511,920", "702,116", "1.87%"]
    ],
    explanation: "This query fetches the top 5 records by sorting the `total_cases` column in descending order and calculates the ratio of deaths to cases dynamically."
  },
  {
    id: "q2",
    question: "Find countries where the Recovery Rate is above 98% and sorted by population.",
    query: `SELECT country, total_cases, total_recoveries,\n       ROUND((total_recoveries * 100.0 / total_cases), 2) AS recovery_rate,\n       population\nFROM covid_data\nWHERE (total_recoveries * 100.0 / total_cases) > 98.0\nORDER BY population DESC;`,
    headers: ["Country", "Total Cases", "Total Recoveries", "Recovery Rate (%)", "Population"],
    mockResult: [
      ["India", "44,993,180", "44,461,520", "98.82%", "1,380,004,385"],
      ["United States", "103,981,415", "102,143,521", "98.23%", "331,002,651"],
      ["Japan", "33,803,500", "33,705,300", "99.71%", "126,476,461"],
      ["Turkey", "17,232,000", "17,110,000", "99.29%", "84,339,067"],
      ["Germany", "38,437,756", "38,114,300", "99.16%", "83,783,942"],
      ["United Kingdom", "24,653,600", "24,391,200", "98.94%", "67,886,011"],
      ["France", "40,138,560", "39,811,160", "99.18%", "65,273,511"],
      ["Italy", "25,894,100", "25,524,300", "98.57%", "60,461,826"],
      ["South Korea", "31,312,500", "31,210,500", "99.67%", "51,269,185"],
      ["Spain", "13,914,800", "13,732,400", "98.69%", "46,754,778"]
    ],
    explanation: "This query filters down records using a calculated WHERE clause, isolating countries where treatment protocols or demographics resulted in high survival ratios, ordered by size."
  },
  {
    id: "q3",
    question: "Aggregate Global Statistics over the entire dataset.",
    query: `SELECT \n  SUM(total_cases) AS global_cases,\n  SUM(total_recoveries) AS global_recoveries,\n  SUM(total_deaths) AS global_deaths,\n  ROUND((SUM(total_recoveries) * 100.0 / SUM(total_cases)), 2) AS global_recovery_rate\nFROM covid_data;`,
    headers: ["Global Cases", "Global Recoveries", "Global Deaths", "Global Recovery Rate (%)"],
    mockResult: [
      ["452,308,707", "445,461,902", "3,822,504", "98.49%"]
    ],
    explanation: "Using aggregate functions, we can roll up regional metrics into an absolute worldwide perspective."
  }
];
