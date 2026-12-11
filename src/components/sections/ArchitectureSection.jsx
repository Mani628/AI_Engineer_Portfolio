import React, { useState } from "react";
import { Play, Sparkles } from "lucide-react";
import { ARCHITECTURES } from "../../data/portfolioData";
import { NodeIcon } from "../common/NodeIcon";

export function ArchitectureSection() {
  const [activeArch, setActiveArch] = useState("documind");
  const [selectedNodeId, setSelectedNodeId] = useState("langgraph");
  const [simulating, setSimulating] = useState(false);
  const [simStep, setSimStep] = useState(-1);

  const currentArch = ARCHITECTURES[activeArch];
  const selectedNode =
    currentArch.nodes.find((n) => n.id === selectedNodeId) ||
    currentArch.nodes[0];

  const handleArchSwitch = (archKey) => {
    setActiveArch(archKey);
    setSelectedNodeId(ARCHITECTURES[archKey].nodes[0].id);
    setSimulating(false);
    setSimStep(-1);
  };

  const triggerSimulation = () => {
    if (simulating) return;
    setSimulating(true);
    setSimStep(0);
    const total = currentArch.nodes.length;
    for (let i = 0; i < total; i++) {
      setTimeout(() => {
        setSimStep(i);
        setSelectedNodeId(currentArch.nodes[i].id);
        if (i === total - 1) {
          setTimeout(() => {
            setSimulating(false);
            setSimStep(-1);
          }, 900);
        }
      }, i * 650);
    }
  };

  return (
    <section
      id="architecture"
      className="py-16 border-t border-slate-800/70"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="font-mono text-xs text-cyan-400 uppercase tracking-widest mb-2">
            // SYSTEM ARCHITECTURE EXPLORER
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Production AI &amp; Backend Pipelines
          </h2>
        </div>

        {/* System Switcher Tabs */}
        <div className="flex items-center gap-2 p-1.5 rounded-xl bg-[#0a0f1d] border border-slate-800">
          <button
            onClick={() => handleArchSwitch("documind")}
            className={`px-4 py-2 rounded-lg font-mono text-xs transition-all ${
              activeArch === "documind"
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                : "text-slate-400 hover:text-white border border-transparent"
            }`}
          >
            DocuMind (RAG + Agents)
          </button>
          <button
            onClick={() => handleArchSwitch("vortex")}
            className={`px-4 py-2 rounded-lg font-mono text-xs transition-all ${
              activeArch === "vortex"
                ? "bg-violet-500/20 text-violet-300 border border-violet-500/40"
                : "text-slate-400 hover:text-white border border-transparent"
            }`}
          >
            Vortex Lite (H100 Genomics)
          </button>
        </div>
      </div>

      {/* Pipeline Container */}
      <div className="rounded-2xl bg-[#0a0f1d]/85 backdrop-blur-xl border border-slate-800/90 p-5 sm:p-7 shadow-[0_0_40px_rgba(0,0,0,0.4)]">
        {/* Pipeline Header & Telemetry */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="text-xl font-bold text-white">
                {currentArch.name}
              </h3>
              <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-emerald-400">
                {currentArch.endpoint}
              </span>
            </div>
            <p className="text-sm text-slate-400 mt-1">
              {currentArch.subtitle} •{" "}
              <span className="text-slate-300">{currentArch.company}</span>
            </p>
          </div>

          <button
            onClick={triggerSimulation}
            disabled={simulating}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 font-mono text-xs transition-all disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            {simulating ? "TRACING REQUEST..." : "SIMULATE LIVE REQUEST"}
          </button>
        </div>

        {/* Interactive Nodes Row */}
        <div className="py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 relative">
          {currentArch.nodes.map((node, index) => {
            const isSelected = selectedNode.id === node.id;
            const isPulsing = simStep === index;
            return (
              <button
                key={node.id}
                onClick={() => setSelectedNodeId(node.id)}
                className={`relative text-left p-4 rounded-xl border transition-all flex flex-col justify-between min-h-[126px] ${
                  isPulsing
                    ? "bg-emerald-500/15 border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.35)] scale-[1.02]"
                    : isSelected
                      ? "bg-cyan-500/10 border-cyan-400/70 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                      : "bg-[#060a14] border-slate-800 hover:border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-3">
                  <div
                    className={`p-2 rounded-lg ${
                      node.color === "cyan"
                        ? "bg-cyan-500/15 text-cyan-400"
                        : node.color === "violet"
                          ? "bg-violet-500/15 text-violet-400"
                          : "bg-emerald-500/15 text-emerald-400"
                    }`}
                  >
                    <NodeIcon name={node.icon} className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">
                    0{index + 1}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white leading-snug">
                    {node.title}
                  </div>
                  <div className="font-mono text-[11px] text-slate-400 mt-1">
                    {node.tag}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Node Deep-Dive Inspector */}
        <div className="rounded-xl bg-[#050811] border border-slate-800 p-5 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-xs text-cyan-400">
              <Sparkles className="w-3.5 h-3.5" />
              NODE INSPECTOR // {selectedNode.title.toUpperCase()}
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {selectedNode.desc}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 md:justify-end shrink-0">
            {selectedNode.specs.map((spec, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700/80 font-mono text-xs text-slate-200"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
