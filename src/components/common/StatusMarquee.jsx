import React from "react";
import { SYSTEM_STATUSES } from "../../data/portfolioData";

export function StatusMarquee({ reducedMotion }) {
  const items = reducedMotion
    ? SYSTEM_STATUSES
    : [...SYSTEM_STATUSES, ...SYSTEM_STATUSES];

  return (
    <div className="mt-12 w-screen relative left-1/2 -ml-[50vw] overflow-hidden border-y border-slate-800/90 bg-[#0a0f1d]/80 backdrop-blur-md py-3.5 group">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes status-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-status-marquee {
          animation: status-marquee 25s linear infinite;
        }
        .group:hover .animate-status-marquee {
          animation-play-state: paused;
        }
      `,
        }}
      />

      {/* Left & Right edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-[#050811] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-[#050811] to-transparent" />

      <div
        className={`flex items-center ${
          reducedMotion
            ? "flex-wrap justify-center gap-3 px-4"
            : "w-max animate-status-marquee"
        }`}
      >
        {items.map((status, idx) => (
          <div key={idx} className="flex items-center shrink-0">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#050811] border border-slate-800/90 font-mono text-xs tracking-wider text-slate-200">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5DCAA5] animate-pulse" />
              {status}
            </span>
            <span className="mx-4 font-mono text-xs text-cyan-500/40 select-none">
              //
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
