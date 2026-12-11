import React, { useEffect, useRef, useState } from "react";
import { Terminal, X } from "lucide-react";
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS,
} from "../../data/portfolioData";

// ============================================================================
// INTERACTIVE CLI TERMINAL MODAL
// ============================================================================
export const InteractiveCLIModal = ({ isOpen, onClose }) => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    {
      type: "system",
      text: "KMB // AI.SYS v2.5.0 — Production Backend & AI Portfolio Shell",
    },
    {
      type: "system",
      text: 'Type "help" or click a quick command below to inspect system profile.',
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [history, isOpen]);

  if (!isOpen) return null;

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    let output = "";
    switch (cmd) {
      case "help":
        output =
          "Available commands:\n  whoami       - Engineer profile & summary\n  metrics      - Key production impact telemetry\n  experience   - Work history (Seaker Systems, Rishabh Software)\n  skills       - Technical stack & cloud arsenal\n  projects     - Featured AI & full-stack systems\n  contact      - Email, Phone, LinkedIn & Location\n  clear        - Clear terminal buffer";
        break;
      case "whoami":
        output = `${PROFILE.name} | ${PROFILE.role}\nLocation: ${PROFILE.location}\nSummary: ${PROFILE.summary}`;
        break;
      case "metrics":
        output =
          "[PRODUCTION TELEMETRY]\n• Retrieval Accuracy : +40% (Hybrid RAG + Pinecone)\n• Inference Latency  : Sub-second p95 (Controlled LLM Gateway)\n• Inference Cost     : -50% (Request Routing & Prompt Mgmt)\n• GPU Compute        : Modal H100 Serverless (Evo2 Foundation Model)";
        break;
      case "experience":
        output = EXPERIENCE.map(
          (e) =>
            `• ${e.role} @ ${e.company} (${e.period} | ${e.location})\n  System: ${e.project}`,
        ).join("\n\n");
        break;
      case "skills":
        output = SKILLS.map(
          (s) => `[${s.category}]: ${s.items.join(", ")}`,
        ).join("\n");
        break;
      case "projects":
        output = PROJECTS.map(
          (p) => `• ${p.title} (${p.status}) — ${p.category}`,
        ).join("\n");
        break;
      case "contact":
        output = `Email    : ${PROFILE.email}\nPhone    : ${PROFILE.phone}\nLinkedIn : ${PROFILE.linkedin}\nLocation : ${PROFILE.location}`;
        break;
      default:
        output = `bash: ${cmd}: command not found. Type "help" for available commands.`;
    }

    setHistory((prev) => [
      ...prev,
      { type: "cmd", text: cmd },
      { type: "out", text: output },
    ]);
    setInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-2xl border border-cyan-500/40 bg-[#050811] shadow-[0_0_60px_rgba(6,182,212,0.2)] overflow-hidden flex flex-col max-h-[82vh]">
        {/* Terminal Titlebar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#0a0f1d] border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 font-mono text-xs text-slate-300 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              mani@ai-cloud:~
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close terminal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Command Chips */}
        <div className="flex flex-wrap items-center gap-1.5 px-4 py-2.5 bg-[#070b16] border-b border-slate-800/80">
          <span className="font-mono text-[11px] text-slate-500 mr-1">
            QUICK RUN:
          </span>
          {[
            "help",
            "whoami",
            "metrics",
            "experience",
            "skills",
            "projects",
            "contact",
            "clear",
          ].map((c) => (
            <button
              key={c}
              onClick={() => runCommand(c)}
              className="px-2 py-0.5 rounded font-mono text-[11px] bg-slate-900 border border-slate-700/80 text-cyan-300 hover:border-cyan-400 hover:bg-cyan-500/10 transition-colors"
            >
              {c}
            </button>
          ))}
        </div>

        {/* Terminal Output */}
        <div className="p-4 overflow-y-auto flex-1 font-mono text-xs sm:text-sm space-y-3 min-h-[260px]">
          {history.map((item, idx) => (
            <div
              key={idx}
              className="leading-relaxed whitespace-pre-wrap break-words"
            >
              {item.type === "system" && (
                <span className="text-slate-400">{item.text}</span>
              )}
              {item.type === "cmd" && (
                <div>
                  <span className="text-emerald-400">mani@ai-cloud:~$</span>{" "}
                  <span className="text-white">{item.text}</span>
                </div>
              )}
              {item.type === "out" && (
                <div className="text-cyan-200/90 pl-2 border-l-2 border-cyan-500/30">
                  {item.text}
                </div>
              )}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Terminal Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 px-4 py-3 bg-[#0a0f1d] border-t border-slate-800"
        >
          <span className="font-mono text-xs sm:text-sm text-emerald-400 shrink-0">
            mani@ai-cloud:~$
          </span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (e.g., whoami, metrics)..."
            autoFocus
            className="w-full bg-transparent text-white font-mono text-xs sm:text-sm focus:outline-none placeholder:text-slate-600"
          />
          <button
            type="submit"
            className="px-3 py-1 rounded-md bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-mono text-xs hover:bg-cyan-500/30 transition-colors"
          >
            RUN
          </button>
        </form>
      </div>
    </div>
  );
};
