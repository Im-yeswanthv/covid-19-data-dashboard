import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, Loader, Info, HelpCircle } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hello! I am your Senior Data Analyst AI assistant. I have compiled the public COVID-19 dataset and verified the project codebase (`preprocess.py`, `analysis_queries.sql`, `streamlit_app.py`, `Excel_Formulas.md`). How can I help you customize your SQL queries, explain Pandas formulas, or assist you with setting up your local Streamlit server today?"
    }
  ]);
  const [userInput, setUserInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  // Suggested quick prompts
  const SUGGESTED_PROMPTS = [
    {
      label: "Explain Pandas cleaning code",
      prompt: "Can you explain step-by-step how the preprocess.py python script cleans the COVID active cases and computes rates?"
    },
    {
      label: "New Fatality SQL Query",
      prompt: "Show me a SQL query to calculate Case Fatality Ratio (CFR) grouped by country and sorted highest to lowest."
    },
    {
      label: "Deploy Streamlit locally",
      prompt: "How can I deploy this Streamlit dashboard locally and resolve potential library errors?"
    }
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    setError(null);
    const newMessages = [...messages, { role: "user" as const, content: textToSend }];
    setMessages(newMessages);
    setUserInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to query the AI assistant.");
      }

      setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected network error occurred.");
    } finally {
      setLoading(false);
    }
  };

  // Basic layout parsing helper to split lines into simple structural nodes
  // Supporting blockquotes, bullet points, headers and lists nicely
  const renderMessageContent = (text: string) => {
    const lines = text.split("\n");
    let isInsideCodeBlock = false;
    let codeBlockText = "";

    return lines.map((line, idx) => {
      // Toggle code blocks
      if (line.trim().startsWith("```")) {
        if (isInsideCodeBlock) {
          isInsideCodeBlock = false;
          const currentText = codeBlockText;
          codeBlockText = "";
          return (
            <div key={idx} className="my-3 bg-slate-950 border border-slate-800 rounded-lg overflow-x-auto p-3.5 font-mono text-xs text-slate-300 leading-relaxed select-all">
              {currentText}
            </div>
          );
        } else {
          isInsideCodeBlock = true;
          return null; // Skip line that opens code block
        }
      }

      if (isInsideCodeBlock) {
        codeBlockText += line + "\n";
        return null;
      }

      // Headers (### or ## or #)
      if (line.trim().startsWith("###")) {
        return <h4 key={idx} className="text-xs font-mono tracking-wider font-bold text-slate-300 uppercase mt-4 mb-2">{line.replace(/^###\s*/, "")}</h4>;
      }
      if (line.trim().startsWith("##") || line.trim().startsWith("#")) {
        return <h3 key={idx} className="text-sm font-bold text-white mt-4 mb-2">{line.replace(/^##?\s*/, "")}</h3>;
      }

      // Lists
      if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
        return (
          <div key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300 pl-2 my-1">
            <span className="text-indigo-400 mt-1 flex-shrink-0">•</span>
            <span>{line.replace(/^[\-\*]\s*/, "")}</span>
          </div>
        );
      }

      // Inline highlights for `code`
      // Basic split replacement for display
      const parts = line.split("`");
      if (parts.length > 2) {
        return (
          <p key={idx} className="text-xs leading-relaxed text-slate-300 my-1.5 font-medium">
            {parts.map((p, pIdx) => (
              pIdx % 2 === 1 
                ? <code key={pIdx} className="bg-slate-950 border border-slate-800 text-indigo-300 px-1.5 py-0.5 rounded font-mono text-[11px]">{p}</code>
                : p
            ))}
          </p>
        );
      }

      // Standard text line
      if (line.trim() === "") return <div key={idx} className="h-2"></div>;

      return <p key={idx} className="text-xs leading-relaxed text-slate-300 my-1.5 font-medium">{line}</p>;
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[510px]">
      
      {/* Suggestions and assistant tips sidebar */}
      <div className="bg-[#0f172a] border border-slate-800 rounded p-4 md:p-5 flex flex-col justify-between h-full shadow">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800">
            <Bot className="text-sky-400" size={18} />
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">AI Analyst Office</span>
          </div>
          
          <p className="text-[11px] leading-relaxed text-slate-400">
            Click one of these senior analyst reference items to query immediate code extensions, Pandas formulas, or SQL queries.
          </p>

          <div className="space-y-3">
            {SUGGESTED_PROMPTS.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(item.prompt)}
                disabled={loading}
                className="w-full text-left p-3 rounded bg-[#0b0e14]/65 border border-slate-800/80 text-xs text-slate-300 hover:text-slate-100 hover:bg-[#0b0e14] hover:border-slate-700 transition-colors cursor-pointer flex items-center justify-between group disabled:opacity-50"
              >
                <span>{item.label}</span>
                <HelpCircle size={12} className="text-slate-500 group-hover:text-sky-400 transition-colors" />
              </button>
            ))}
          </div>
        </div>

        {/* Warning card for missing key */}
        <div className="p-3 bg-[#0b0e14]/85 border border-slate-800/80 rounded text-[10px] leading-relaxed text-slate-500 font-mono flex items-start gap-2">
          <Info size={14} className="text-sky-400 mt-0.5 flex-shrink-0" />
          <span>Powered by **Gemini 2.5 Flash** (Server-Side). Real-time context isolation.</span>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="lg:col-span-3 bg-[#0f172a] border border-slate-800 rounded overflow-hidden shadow flex flex-col h-full justify-between">
               {/* Header bar */}
        <div className="bg-[#0b0e14] px-5 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[10px] font-bold tracking-widest text-slate-405 uppercase">Consulting Chat Terminal</span>
          </div>
          <Sparkles size={14} className="text-sky-400" />
        </div>

        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#0b0e14]/40">
          {messages.map((msg, index) => (
            <div 
              key={index} 
              className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
            >
              {/* Avatar circle */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border flex-shrink-0 ${
                msg.role === "user" 
                  ? "bg-sky-950 border-sky-500/30 text-white" 
                  : "bg-[#0f172a] border-slate-800 text-sky-400"
              }`}>
                {msg.role === "user" ? <User size={14} className="text-sky-305" /> : <Bot size={14} className="text-sky-454" />}
              </div>

              {/* Balloon */}
              <div className={`p-4 rounded border text-xs shadow-md ${
                msg.role === "user"
                  ? "bg-sky-900/30 text-white border-sky-850"
                  : "bg-[#0f172a] text-slate-100 border-slate-800"
              }`}>
                {renderMessageContent(msg.content)}
              </div>
            </div>
          ))}

          {/* Loading bubble */}
          {loading && (
            <div className="flex gap-3 max-w-[85%] mr-auto items-center">
              <div className="w-8 h-8 rounded-full flex items-center justify-center border bg-[#0b0e14] border-slate-800 text-sky-400">
                <Loader size={14} className="animate-spin" />
              </div>
              <div className="p-4 rounded border bg-[#0b0e14] border-slate-805 text-slate-400 text-xs italic flex items-center gap-2">
                Senior Analyst is thinking...
              </div>
            </div>
          )}

          {/* Errors indicator */}
          {error && (
            <div className="p-3 bg-red-950/20 border border-red-950 text-red-400 text-xs rounded text-center font-mono">
              ⚠️ {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Message Input box */}
        <div className="p-4 bg-[#0b0e14] border-t border-slate-800/80 flex gap-2">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage(userInput);
            }}
            placeholder="Ask about SQL tables, excel formulas, or code optimizations..."
            className="flex-1 bg-[#0f172a] border border-slate-800 rounded px-4 py-2.5 text-xs text-slate-200 outline-none focus:border-sky-500 transition-colors"
          />
          <button
            onClick={() => handleSendMessage(userInput)}
            disabled={!userInput.trim() || loading}
            className="bg-sky-600 hover:bg-sky-500 disabled:bg-slate-800 text-white px-4 py-2.5 rounded flex items-center justify-center cursor-pointer active:scale-95 transition-all select-none font-semibold disabled:scale-100 disabled:cursor-not-allowed"
          >
            <Send size={14} />
          </button>
        </div>

      </div>

    </div>
  );
}
