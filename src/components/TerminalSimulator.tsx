import React, { useState } from "react";
import { Terminal, Play, CircleDot, Info, RotateCcw } from "lucide-react";

export default function TerminalSimulator() {
  const [activeCommand, setActiveCommand] = useState<string>("preprocess");
  const [outputLines, setOutputLines] = useState<string[]>([]);
  const [running, setRunning] = useState<boolean>(false);

  const runSimulation = (cmd: string) => {
    setRunning(true);
    setOutputLines([]);

    if (cmd === "preprocess") {
      const lines = [
        "$ python preprocess.py",
        "Initializing Senior Analyst Preprocessing Pipe...",
        "[1/4] Loading raw public COVID-19 dataset...",
        "STATUS: Loaded 849,203 rows from (raw_covid_uncleaned.csv)",
        "Raw columns identified: ['country_region', 'Last_Update', 'ConfirmedCases', 'RecoveriesVal', 'Fatalities']",
        "[2/4] Preprocessing columns and cleaning strings...",
        "INFO: Stripped trailing whitespaces and converted to snake_case coordinates.",
        "INFO: Standardized Country strings (e.g. 'china' -> 'China', 'united states' -> 'United States').",
        "[3/4] Calculating active cases and protection metrics...",
        "FORMULA: Active_Cases = Total_Confirmed - Total_Recoveries - Total_Deaths",
        "INFO: Filtered and clipped negative cases values to [0]. Found 1,204 correction rows.",
        "INFO: Computed Dynamic Recovery Rate (Mean Global: 98.49%)",
        "INFO: Computed Dynamic Mortality Rate (Mean Global: 0.85%)",
        "[4/4] Exporting high-performance structured table format...",
        "STATUS: Successfully saved 12 country aggregate coordinates into (cleaned_covid_data.csv).",
        "SUCCESS: Pandas clean execution completed! (Execution Time: 430ms)"
      ];
      printStepByStep(lines);
    } else if (cmd === "streamlit") {
      const lines = [
        "$ streamlit run streamlit_app.py",
        "  You can now view your Streamlit app in your browser.",
        "  Local URL:    http://localhost:8501",
        "  Network URL:  http://192.168.1.104:8501",
        "Streamlit (v1.15.0) server bootstrap initiated...",
        "[Server] Parsing streamlit_app.py Abstract Syntax Tree...",
        "[Server] Initializing Plotly graphical canvas configurations...",
        "[Server] Loading cached memory indices for cleaned_covid_data.csv...",
        "[Server] Render metrics container objects: [col1, col2, col3, col4]",
        "[Server] Dynamic reactive binders established for Country Select sidebar.",
        "INFO: Listening for client websocket requests (Port: 8501)..."
      ];
      printStepByStep(lines);
    } else if (cmd === "sql-sqlite") {
      const lines = [
        "$ sqlite3 covid_database.db < schema.sql",
        "Sqlite3 CLI interface loaded securely.",
        "Executing CREATE TABLE statement in db (covid_data)...",
        "Table 'covid_data' constructed with columns [country, total_cases, total_recoveries, total_deaths, active_cases, recovery_rate, death_rate, population]",
        "Seeding table with 12 structured analytics records from cleaned_covid_data.csv...",
        "Parsing row index [1/12] -> 'United States' successfully seeded.",
        "Parsing row index [2/12] -> 'India' successfully seeded.",
        "Parsing row index [3/12] -> 'France' successfully seeded.",
        "Table seeding complete. Total Records: 12.",
        "Running analytical check: SELECT COUNT(*) FROM covid_data;",
        "Result: 12 rows compiled.",
        "SUCCESS: SQL Database schema tracking ready."
      ];
      printStepByStep(lines);
    }
  };

  const printStepByStep = (lines: string[]) => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < lines.length) {
        setOutputLines(prev => [...prev, lines[index]]);
        index++;
      } else {
        clearInterval(interval);
        setRunning(false);
      }
    }, 120);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      
      {/* Simulation Command Sidebar */}
      <div className="bg-[#0f172a] border border-slate-800 rounded p-4 md:p-5 flex flex-col justify-between h-full shadow">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800">
            <Terminal className="text-sky-400" size={18} />
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Python Terminal | EDA Script</span>
          </div>
          
          <p className="text-[11px] leading-relaxed text-slate-400">
            Click one of the commands below to simulate how these Python and SQL scripts operate on standard terminal servers:
          </p>

          <div className="space-y-3">
            {[
              { id: "preprocess", label: "ETL cleaning", command: "python preprocess.py" },
              { id: "streamlit", label: "Launch dashboard", command: "streamlit run app.py" },
              { id: "sql-sqlite", label: "Load Sqlite CLI", command: "sqlite3 tracking.db" }
            ].map(cmd => (
              <button
                key={cmd.id}
                onClick={() => {
                  setActiveCommand(cmd.id);
                  setOutputLines([]);
                }}
                className={`w-full text-left p-3.5 rounded border text-xs transition-colors cursor-pointer ${
                  activeCommand === cmd.id
                    ? "bg-sky-500/10 border-sky-500 text-sky-400 font-bold"
                    : "bg-[#0b0e14] border-transparent text-slate-400 hover:bg-[#0b0e14]/60 hover:text-slate-200"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[11px]">{cmd.command}</span>
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">{cmd.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Start button */}
        <div className="mt-8 pt-4 border-t border-slate-800 space-y-3">
          <button
            onClick={() => runSimulation(activeCommand)}
            disabled={running}
            className="w-full bg-sky-600 hover:bg-sky-500 disabled:bg-slate-800 text-white font-bold text-xs py-2.5 px-4 rounded flex items-center justify-center gap-2 transition-colors cursor-pointer select-none active:scale-[0.98]"
          >
            <Play size={14} fill="currentColor" />
            {running ? "Simulating..." : "Run Terminal Command"}
          </button>
        </div>
      </div>

      {/* Terminal Display Outputs (3 Columns) */}
      <div className="lg:col-span-3 bg-[#0b0e14] border border-slate-800 rounded overflow-hidden shadow flex flex-col min-h-[350px] justify-between">
        
        {/* Terminal Header */}
        <div className="bg-[#0f172a] px-5 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/40"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/40"></span>
            </div>
            <span className="text-[9px] font-bold font-mono tracking-widest text-slate-400 uppercase">kernel: conda (py311)</span>
          </div>

          <button
            onClick={() => setOutputLines([])}
            className="text-slate-500 hover:text-slate-300 transition-colors p-1"
            title="Clear Console"
          >
            <RotateCcw size={14} />
          </button>
        </div>

        {/* Terminal Body */}
        <div className="flex-1 p-5 font-mono text-[11px] md:text-sm text-slate-200 leading-relaxed overflow-y-auto space-y-1">
          {outputLines.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-650 h-full">
              <Terminal size={32} className="text-slate-700/80 mb-3" />
              <p className="text-slate-500 text-xs text-center px-4">Console inactive. Click **Run Terminal Command** to query terminal session logs.</p>
            </div>
          ) : (
            outputLines.map((line, idx) => {
              let lineClass = "text-slate-300";
              if (line.startsWith("$")) {
                lineClass = "text-sky-400 font-bold mt-3";
              } else if (line.startsWith("SUCCESS") || line.startsWith("SUCCESS:") || line.startsWith("  Local URL") || line.includes("successfully seeded")) {
                lineClass = "text-emerald-400 font-semibold";
              } else if (line.startsWith("FORMULA:")) {
                lineClass = "text-sky-305";
              } else if (line.startsWith("STATUS:") || line.startsWith("[Server]")) {
                lineClass = "text-sky-400";
              } else if (line.startsWith("INFO:") || line.startsWith("  You can now")) {
                lineClass = "text-slate-450";
              }
              return (
                <div key={idx} className={`${lineClass} border-l-2 border-transparent pl-1.5 hover:border-slate-800`}>
                  {line}
                </div>
              );
            })
          )}
        </div>

        {/* Status Line */}
        <div className="bg-[#0f172a] border-t border-slate-800/80 px-5 py-2.5 text-[10px] text-slate-500 font-mono flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${running ? "bg-sky-400 animate-pulse" : "bg-green-500"}`}></span>
            <span>{running ? "EXEC_JOB_BUSY" : "SESSION_READY"}</span>
          </div>
          <span>UTF-8 // SQLite3 v3.39</span>
        </div>

      </div>

    </div>
  );
}
