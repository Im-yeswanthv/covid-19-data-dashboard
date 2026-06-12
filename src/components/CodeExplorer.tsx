import React, { useState } from "react";
import { PROJECT_CODEBASE, CodeFile } from "../data/codebase";
import { FolderCode, FileCode, Copy, Check, Download, Info } from "lucide-react";

export default function CodeExplorer() {
  const [selectedFileIdx, setSelectedFileIdx] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const selectedFile = PROJECT_CODEBASE[selectedFileIdx];

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Triggers client-side download of file
  const handleDownload = (file: CodeFile) => {
    const element = document.createElement("a");
    const blob = new Blob([file.content], { type: "text/plain" });
    element.href = URL.createObjectURL(blob);
    element.download = file.name;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleDownloadWholePack = () => {
    // Sequential download helper or zip manual instructions
    PROJECT_CODEBASE.forEach(file => {
      handleDownload(file);
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      
      {/* File Tree Explorer (1 Column) */}
      <div className="bg-[#0f172a] border border-slate-800 rounded p-4 md:p-5 flex flex-col justify-between h-full shadow">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800">
            <FolderCode className="text-sky-450" size={18} />
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Project Structure</span>
          </div>

          <div className="space-y-1">
            {PROJECT_CODEBASE.map((file, idx) => (
              <button
                key={file.name}
                onClick={() => {
                  setSelectedFileIdx(idx);
                  setCopied(false);
                }}
                className={`w-full flex items-center justify-between p-3 rounded border text-xs transition-colors cursor-pointer ${
                  selectedFileIdx === idx
                    ? "bg-sky-505/10 border-sky-500/40 text-sky-400 font-bold"
                    : "bg-[#0b0e14] border-slate-800/80 text-slate-400 hover:bg-[#0b0e14]/60 hover:text-slate-200"
                }`}
              >
                <div className="flex items-center gap-2">
                  <FileCode size={14} className={selectedFileIdx === idx ? "text-sky-400" : "text-slate-500"} />
                  <span className="font-mono text-left">{file.name}</span>
                </div>
                <span className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded ${
                  file.language === "python" ? "bg-amber-500/15 text-amber-400 border border-amber-500/10" :
                  file.language === "sql" ? "bg-sky-500/15 text-sky-400 border border-sky-500/10" :
                  "bg-slate-800/50 text-slate-400"
                }`}>
                  {file.language}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Global Downloader */}
        <div className="mt-8 pt-4 border-t border-slate-800 space-y-3">
          <div className="p-3 bg-[#0b0e14]/80 border border-slate-800 rounded text-[11px] leading-relaxed text-slate-400 flex items-start gap-2.5">
            <Info size={14} className="text-sky-400 flex-shrink-0 mt-0.5" />
            <span>Click to download the codebase scripts or select individual tab.</span>
          </div>

          <button
            onClick={handleDownloadWholePack}
            className="w-full bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs py-2.5 px-4 rounded flex items-center justify-center gap-2 transition-colors cursor-pointer select-none active:scale-[0.98]"
          >
            <Download size={14} />
            Download Source Bundle
          </button>
        </div>
      </div>

      {/* Code Editor Preview Window (3 Columns) */}
      <div className="lg:col-span-3 bg-[#0f172a] border border-slate-800 rounded overflow-hidden shadow flex flex-col justify-between">
        
        {/* Editor Box Header */}
        <div>
          <div className="bg-[#0b0e14] px-5 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-slate-300 font-semibold">{selectedFile.name}</span>
              <span className="text-slate-500 text-xs">|</span>
              <span className="text-[11px] text-slate-400 font-medium italic">{selectedFile.description}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="bg-[#0f172a]/80 hover:bg-[#0f172a] border border-slate-800 text-slate-300 hover:text-slate-100 px-3 py-1.5 rounded text-xs flex items-center gap-1.5 transition-colors cursor-pointer font-medium"
              >
                {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                {copied ? "Copied" : "Copy Code"}
              </button>

              <button
                onClick={() => handleDownload(selectedFile)}
                className="bg-[#0f172a]/80 hover:bg-[#0f172a] border border-slate-800 text-slate-300 hover:text-slate-100 px-3 py-1.5 rounded text-xs flex items-center gap-1.5 transition-colors cursor-pointer font-medium"
              >
                <Download size={12} />
                Download
              </button>
            </div>
          </div>

          {/* Editor Body */}
          <div className="p-5 bg-[#0b0e14] overflow-x-auto">
            <pre className="font-mono text-xs md:text-[13px] text-slate-300 leading-relaxed overflow-x-auto whitespace-pre p-2 select-all focus:outline-none">
              {selectedFile.content}
            </pre>
          </div>
        </div>

        {/* Editor explanation summary footer */}
        <div className="bg-[#0b0e14]/60 px-5 py-3 border-t border-slate-800/80 text-[11px] leading-relaxed text-slate-400 flex items-center gap-2 font-mono">
          <span className="text-sky-400 font-bold">&#10004;</span>
          <span>This module contains optimized analytical boilerplate designed for portfolio showcasing and standalone runtime. Ensure dependencies inside requirements.txt are pre-installed.</span>
        </div>

      </div>

    </div>
  );
}
