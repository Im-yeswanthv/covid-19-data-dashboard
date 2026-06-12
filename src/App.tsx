import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import SQLPlayground from "./components/SQLPlayground";
import CodeExplorer from "./components/CodeExplorer";
import AIAssistant from "./components/AIAssistant";
import TerminalSimulator from "./components/TerminalSimulator";
import { 
  BarChart3, 
  Database, 
  Code, 
  Bot, 
  Terminal, 
  Briefcase, 
  Info,
  Calendar
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "sql" | "code" | "ai" | "terminal">("dashboard");

  const tabsConfig = [
    { id: "dashboard", label: "Interactive Dashboard", icon: BarChart3 },
    { id: "sql", label: "SQL Schema & Queries", icon: Database },
    { id: "code", label: "Python & Excel Codebase", icon: Code },
    { id: "terminal", label: "Diagnostic Console", icon: Terminal },
    { id: "ai", label: "AI Analyst Chat", icon: Bot }
  ] as const;

  return (
    <div className="min-h-screen bg-[#0b0e14] text-slate-200 flex flex-col font-sans select-none selection:bg-sky-500/30 selection:text-white">
      
      {/* Visual Workspace Hero Banner */}
      <header className="bg-[#0f172a] border-b border-slate-800 shadow-md relative overflow-hidden shrink-0">
        <div className="max-w-7xl mx-auto px-4 py-5 md:px-6 md:py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1.5 md:space-y-2">
            
            {/* Analyst Portfolio metadata */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase font-mono tracking-wider px-2.5 py-0.5 bg-sky-950/40 text-sky-400 border border-sky-800/50 rounded font-bold">
                Senior Data Analyst Portfolio
              </span>
              <span className="text-slate-700 font-mono text-xs">•</span>
              <span className="flex items-center px-2 py-0.5 bg-green-900/30 text-green-400 border border-green-800/50 rounded text-[10px] font-bold uppercase">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse"></span> Database Live
              </span>
            </div>

            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white font-sans flex items-center gap-2">
              COVID-19 Data Dashboard Project
            </h1>
            <p className="text-xs md:text-sm text-slate-400 max-w-2xl font-medium leading-relaxed">
              A comprehensive data science project showcasing automated cleaning pipelines (Pandas), production database schemas (SQL), spreadsheet formulations (Excel), and interactive live deployments (Streamlit).
            </p>
          </div>

          {/* Quick portfolio statistics / labels */}
          <div className="flex items-center gap-3 self-start md:self-auto shrink-0">
            <div className="bg-[#0b0e14] border border-slate-800 p-3 rounded flex items-center gap-2.5">
              <Briefcase size={15} className="text-sky-400" />
              <div>
                <p className="text-[10px] font-mono text-slate-500 font-semibold uppercase leading-none">Primary Pipeline</p>
                <p className="text-xs font-mono font-bold text-slate-300 mt-1">SQL + Python ETL</p>
              </div>
            </div>
            <div className="bg-[#0b0e14] border border-slate-800 p-3 rounded flex items-center gap-2.5">
              <Calendar size={15} className="text-sky-400" />
              <div>
                <p className="text-[10px] font-mono text-slate-500 font-semibold uppercase leading-none">Tracking Scope</p>
                <p className="text-xs font-mono font-bold text-slate-300 mt-1">Global 2021-2022</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col gap-6 overflow-hidden">
        
        {/* Navigation Tabbed row */}
        <div className="flex overflow-x-auto bg-[#0f172a] border border-slate-800 p-1 rounded shrink-0 gap-1 scrollbar-none scroll-smooth">
          {tabsConfig.map((tab) => {
            const IconComponent = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded text-xs md:text-sm font-semibold transition-all cursor-pointer select-none space-x-1 shrink-0 ${
                  active 
                    ? "bg-sky-600 text-white shadow font-bold" 
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
                }`}
              >
                <IconComponent size={14} className={active ? "text-white" : "text-sky-400"} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Panel */}
        <div className="flex-1 overflow-y-auto">
          {/* Dashboard Tab */}
          {activeTab === "dashboard" && <Dashboard />}

          {/* SQL Schema Tab */}
          {activeTab === "sql" && <SQLPlayground />}

          {/* Python & Excel Source Code Tab */}
          {activeTab === "code" && <CodeExplorer />}

          {/* Terminal Simulator Tab */}
          {activeTab === "terminal" && <TerminalSimulator />}

          {/* AI Advisor Assistant Tab */}
          {activeTab === "ai" && <AIAssistant />}
        </div>

      </main>

      {/* Bottom Footer block */}
      <footer className="bg-slate-900/60 border-t border-slate-800/80 py-4 text-center shrink-0">
        <p className="text-[10px] font-mono text-slate-500 tracking-wider">
          COVID-19 DATA ANALYST HUB PORTFOLIO • DEMONSTRATION PURPOSES ONLY • ALL QUERIES EXECUTED SECURELY
        </p>
      </footer>

    </div>
  );
}
