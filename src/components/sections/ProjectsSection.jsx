import React from "react";
import { Cloud } from "lucide-react";
import { PROJECTS } from "../../data/portfolioData";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 border-t border-slate-800/70">
      <div className="mb-10">
        <div className="font-mono text-xs text-cyan-400 uppercase tracking-widest mb-2">
          // FEATURED SYSTEMS
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          Production &amp; Engineering Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {PROJECTS.map((proj, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-[#0a0f1d]/85 backdrop-blur-md border border-slate-800/90 hover:border-cyan-500/40 p-6 flex flex-col justify-between transition-all group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className={`font-mono text-[10px] px-2.5 py-1 rounded-full border ${
                    proj.accent === "cyan"
                      ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-300"
                      : proj.accent === "violet"
                        ? "bg-violet-500/10 border-violet-500/30 text-violet-300"
                        : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                  }`}
                >
                  {proj.status}
                </span>
                <Cloud className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                {proj.title}
              </h3>
              <p className="font-mono text-xs text-slate-400 mt-1">
                {proj.category}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed mt-4">
                {proj.description}
              </p>

              {/* Key Metrics / Features */}
              <div className="mt-5 space-y-2">
                {proj.metrics.map((m, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 font-mono text-xs text-emerald-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {m}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
              {proj.stack.map((tech, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-md bg-[#050811] border border-slate-800 font-mono text-[11px] text-slate-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
