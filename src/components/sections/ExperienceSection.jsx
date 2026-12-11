import React from "react";
import { ChevronRight, MapPin, Zap } from "lucide-react";
import { EXPERIENCE } from "../../data/portfolioData";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 border-t border-slate-800/70">
      <div className="mb-10">
        <div className="font-mono text-xs text-violet-400 uppercase tracking-widest mb-2">
          // DEPLOYMENT HISTORY
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          Professional Experience
        </h2>
      </div>

      <div className="space-y-8 relative before:hidden md:before:block before:absolute before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-500/60 before:via-violet-500/60 before:to-transparent">
        {EXPERIENCE.map((exp, idx) => (
          <div key={idx} className="md:pl-16 relative">
            {/* Timeline Dot */}
            <div className="hidden md:flex absolute left-[17px] top-6 w-3.5 h-3.5 rounded-full bg-[#050811] border-2 border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.8)]" />

            <div className="rounded-2xl bg-[#0a0f1d]/80 backdrop-blur-md border border-slate-800/90 hover:border-cyan-500/35 p-6 sm:p-8 transition-all">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-5 border-b border-slate-800/80">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {exp.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 mt-1 text-sm">
                    <span className="text-cyan-400 font-semibold">
                      {exp.company}
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {exp.location}
                    </span>
                  </div>
                </div>
                <div className="font-mono text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-emerald-400 self-start lg:self-center">
                  {exp.period}
                </div>
              </div>

              <div className="mt-4 mb-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-violet-500/10 border border-violet-500/30 font-mono text-xs text-violet-300">
                <Zap className="w-3.5 h-3.5" />
                Flagship System: {exp.project}
              </div>

              <ul className="space-y-3">
                {exp.highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed"
                  >
                    <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-slate-800/70 flex flex-wrap gap-2">
                {exp.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md bg-[#050811] border border-slate-800 font-mono text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
