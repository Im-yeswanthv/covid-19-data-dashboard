import React, { useState } from "react";
import { SQL_PLAYGROUND_QUERIES } from "../data/covidData";
import { Database, Play, CheckCircle2, FileJson, AlertCircle } from "lucide-react";

export default function SQLPlayground() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [executing, setExecuting] = useState<boolean>(false);
  const [executedIdx, setExecutedIdx] = useState<number | null>(0); // Default first one executed

  const currentQuery = SQL_PLAYGROUND_QUERIES[selectedIdx];

  const handleExecute = () => {
    setExecuting(true);
    setExecutedIdx(null);
    setTimeout(() => {
      setExecuting(false);
      setExecutedIdx(selectedIdx);
    }, 850);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Question Selector List Sidebar */}
      <div className="bg-[#0f172a] border border-slate-800 rounded p-4 md:p-5 flex flex-col justify-between h-full shadow">
        <div>
          <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-800">
            <Database className="text-sky-455" size={18} />
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Analysis Queries</span>
          </div>
          
          <p className="text-xs text-slate-400 mb-4 font-medium">
            Select a critical data-analyst objective to see the optimized SQL schema query:
          </p>

          <div className="space-y-3">
            {SQL_PLAYGROUND_QUERIES.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => {
                  setSelectedIdx(idx);
                  // Auto execute or clear
                  setExecutedIdx(null);
                }}
                className={`w-full text-left p-3.5 rounded border text-xs leading-relaxed transition-all cursor-pointer ${
                  selectedIdx === idx 
                    ? "bg-sky-500/10 border-sky-500 text-sky-400 font-semibold" 
                    : "bg-[#0b0e14] border-slate-800 text-slate-400 hover:bg-[#0b0e14]/60 hover:text-slate-200"
                }`}
              >
                <div className="flex items-start gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full mt-1 ${selectedIdx === idx ? "bg-sky-400 animate-pulse" : "bg-slate-600"}`}></span>
                  <span>{item.question}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Note info */}
        <div className="mt-6 p-3 bg-[#0b0e14]/80 border border-slate-800 rounded text-[11px] leading-relaxed text-slate-400 flex gap-2.5 items-start">
          <AlertCircle size={15} className="text-sky-400 flex-shrink-0 mt-0.5" />
          <span>
            These SQL scripts are fully optimized for standard relational databases including **SQLite, PostgreSQL, and MySQL**.
          </span>
        </div>
      </div>

      {/* Editor & Results Canvas */}
      <div className="lg:col-span-2 space-y-5">
        
        {/* Editor Box */}
        <div className="bg-[#0f172a] border border-slate-800 rounded overflow-hidden shadow">
          {/* Editor Header mimicking tabs */}
          <div className="bg-[#0b0e14] border-b border-slate-750 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-rose-500 rounded-full"></span>
              <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></span>
              <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>
              <span className="text-[10px] uppercase font-bold font-mono text-slate-500 ml-2 tracking-wider">analysis_queries.sql</span>
            </div>
            
            <button
              onClick={handleExecute}
              disabled={executing}
              className="bg-sky-600 hover:bg-sky-500 disabled:bg-slate-800 text-white font-semibold text-xs py-1.5 px-3.5 rounded flex items-center gap-1.5 transition-colors shadow active:scale-[0.98] cursor-pointer"
            >
              <Play size={12} className={executing ? "animate-spin" : ""} />
              {executing ? "Running..." : "Execute Query"}
            </button>
          </div>

          {/* SQL Editor Area */}
          <div className="p-4 bg-[#0b0e14]">
            <pre className="font-mono text-xs md:text-[13px] text-green-400/90 leading-relaxed overflow-x-auto whitespace-pre p-2 select-all focus:outline-none">
              {currentQuery.query}
            </pre>
          </div>
        </div>

        {/* Compiled SQL Grid Result */}
        <div className="bg-[#0f172a]/70 border border-slate-800 rounded overflow-hidden shadow p-5 min-h-[180px] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <FileJson size={14} />
                Interactive Data Result Grid
              </h4>
              {executedIdx !== null && (
                <span className="text-[10px] font-mono text-emerald-400 bg-green-900/30 border border-green-800/50 px-2.5 py-0.5 rounded flex items-center gap-1">
                  <CheckCircle2 size={10} />
                  SUCCESS (200 OK)
                </span>
              )}
            </div>

            {/* Grid states */}
            {executing ? (
              <div className="flex flex-col items-center justify-center py-8">
                <div className="w-8 h-8 rounded border-2 border-sky-500 border-t-transparent animate-spin"></div>
                <p className="text-xs font-mono text-slate-500 mt-2.5">Parsing SQL AST & querying index records...</p>
              </div>
            ) : executedIdx === selectedIdx ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-mono">
                      {currentQuery.headers.map((h, idx) => (
                        <th key={idx} className="py-2.5 px-3 font-semibold text-slate-400">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono text-slate-205">
                    {currentQuery.mockResult.map((rowData, rowIdx) => (
                      <tr key={rowIdx} className="hover:bg-[#0b0e14]/40 transition-colors">
                        {rowData.map((val, cellIdx) => (
                          <td key={cellIdx} className="py-2.5 px-3 mr-1">
                            <span className={cellIdx === 0 ? "text-slate-100 font-semibold" : "text-slate-350"}>
                              {val}
                            </span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center bg-[#0b0e14]/40 rounded border border-dashed border-slate-800">
                <Database size={24} className="text-slate-600 mb-2" />
                <p className="text-xs text-slate-400">Query modified. Click **Execute Query** to query the SQL Database engine.</p>
              </div>
            )}
          </div>

          {/* Explanation Footer */}
          {executedIdx === selectedIdx && (
            <div className="mt-4 pt-3.5 border-t border-slate-800 text-[11px] leading-relaxed text-slate-300">
              <span className="font-bold text-sky-400 uppercase font-mono tracking-widest text-[10px]">Analysis Insight: </span>
              {currentQuery.explanation}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
