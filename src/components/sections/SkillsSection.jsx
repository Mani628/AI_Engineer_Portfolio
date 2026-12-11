import React, { useState } from "react";
import { Code2 } from "lucide-react";
import { SKILLS } from "../../data/portfolioData";

export function SkillsSection() {
  const [skillFilter, setSkillFilter] = useState("All");

  const filteredSkills =
    skillFilter === "All"
      ? SKILLS
      : SKILLS.filter((s) => s.category === skillFilter);

  return (
    <section id="skills" className="py-16 border-t border-slate-800/70">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
        <div>
          <div className="font-mono text-xs text-emerald-400 uppercase tracking-widest mb-2">
            // TECHNICAL ARSENAL
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Skills &amp; Cloud Stack
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            "All",
            "Languages",
            "AI & ML",
            "Cloud",
            "Architecture & Infra",
            "Fundamentals",
          ].map((cat) => (
            <button
              key={cat}
              onClick={() => setSkillFilter(cat)}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all ${
                skillFilter === cat
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                  : "bg-[#0a0f1d] text-slate-400 border border-slate-800 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSkills.map((group) => (
          <div
            key={group.category}
            className="p-6 rounded-2xl bg-[#0a0f1d]/80 backdrop-blur-md border border-slate-800/90 hover:border-cyan-500/35 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Code2
                  className={`w-4 h-4 ${
                    group.accent === "cyan"
                      ? "text-cyan-400"
                      : group.accent === "violet"
                        ? "text-violet-400"
                        : "text-emerald-400"
                  }`}
                />
                {group.category}
              </h3>
              <span className="font-mono text-[11px] text-slate-500">
                {group.items.length} modules
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-[#050811] border border-slate-800 hover:border-cyan-500/40 text-xs font-mono text-slate-200 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
