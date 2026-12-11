import React from "react";
import { Award, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "../../data/portfolioData";

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="py-16 border-t border-slate-800/70"
    >
      <div className="mb-10">
        <div className="font-mono text-xs text-violet-400 uppercase tracking-widest mb-2">
          // CREDENTIALS &amp; ACADEMIC BACKGROUND
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          Education &amp; Certifications
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Education Column */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            Education
          </h3>
          {EDUCATION.map((edu, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#0a0f1d]/80 border border-slate-800/90 hover:border-cyan-500/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="text-base font-bold text-white">
                  {edu.degree}
                </div>
                <div className="text-sm text-cyan-400 mt-0.5">
                  {edu.institution}
                </div>
                <div className="font-mono text-xs text-slate-400 mt-1">
                  {edu.period} • {edu.location}
                </div>
              </div>
              <div className="px-3.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 font-mono text-xs font-semibold text-emerald-300 self-start sm:self-center shrink-0">
                {edu.score}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Column */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-violet-400" />
            Certifications
          </h3>
          {CERTIFICATIONS.map((cert, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#0a0f1d]/80 border border-slate-800/90 hover:border-violet-500/40 transition-all"
            >
              <span
                className={`inline-block font-mono text-[10px] px-2.5 py-0.5 rounded-full border mb-2.5 ${
                  cert.accent === "cyan"
                    ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-300"
                    : cert.accent === "violet"
                      ? "bg-violet-500/10 border-violet-500/30 text-violet-300"
                      : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                }`}
              >
                {cert.tag}
              </span>
              <div className="text-sm sm:text-base font-semibold text-white leading-snug">
                {cert.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
