import React from "react";
import { Activity, MapPin, Terminal } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import { RoleTypewriter } from "../common/RoleTypewriter";
import { StatusMarquee } from "../common/StatusMarquee";
// import { ThreeAICluster } from "../common/ThreeAICluster";

export function HeroSection({ reducedMotion, onOpenCli }) {
  return (
    <section id="overview" className="pt-10 pb-16 lg:pt-16 lg:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              {PROFILE.name}
            </h1>

            <div className="mt-4 flex items-center gap-2 text-lg font-medium text-slate-300 sm:text-2xl min-h-[2rem]">
              <span className="text-slate-400">&gt;</span>
              <RoleTypewriter
                roles={PROFILE.roles}
                reducedMotion={reducedMotion}
              />
            </div>

            <div className="mt-3 flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>{PROFILE.location}</span>
            </div>
          </div>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl">
            {PROFILE.summary}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#architecture"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-semibold text-sm shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all"
            >
              <Activity className="w-4 h-4" />
              Explore Systems
            </a>
            <button
              onClick={onOpenCli}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0a0f1d] hover:bg-slate-800/80 border border-slate-700 text-slate-200 font-mono text-sm transition-all"
            >
              <Terminal className="w-4 h-4 text-cyan-400" />
              Interactive CLI
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-transparent hover:bg-slate-800/50 border border-slate-800 text-slate-300 text-sm font-medium transition-all"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Interactive 3D Viewport
        <div className="lg:col-span-6">
          <ThreeAICluster />
        </div>
        */}
      </div>

      {/* Live Rolling System Status Strip */}
      <StatusMarquee reducedMotion={reducedMotion} />
    </section>
  );
}
