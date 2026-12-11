import React from "react";
import { PROFILE } from "../../data/portfolioData";

export function Footer({ onOpenCli }) {
  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#04060d] py-8 mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
        <div>
          © {new Date().getFullYear()} {PROFILE.name} • AI, Backend &amp; Cloud
          Systems
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            ALL SYSTEMS OPERATIONAL
          </span>
          <button
            onClick={onOpenCli}
            className="text-cyan-400 hover:underline"
          >
            Open CLI
          </button>
        </div>
      </div>
    </footer>
  );
}
