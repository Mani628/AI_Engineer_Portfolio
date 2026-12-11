import React, { useEffect, useState } from "react";
import "./App.css";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { InteractiveCLIModal } from "./components/layout/InteractiveCLIModal";
import { HeroSection } from "./components/sections/HeroSection";
import { ArchitectureSection } from "./components/sections/ArchitectureSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { SkillsSection } from "./components/sections/SkillsSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { CredentialsSection } from "./components/sections/CredentialsSection";
import { ContactSection } from "./components/sections/ContactSection";

// ============================================================================
// MAIN PORTFOLIO APPLICATION
// ============================================================================
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cliOpen, setCliOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.theme = "dark";

    const loadScene = async () => {
      if (!window.THREE) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src =
            "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }

      await import("./scene.js");
    };

    loadScene();
  }, []);

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden relative">
      {/* Three.js Background Canvas */}
      <canvas
        id="scene"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          width: "100vw",
          height: "100vh",
          display: "block",
          pointerEvents: "none",
        }}
      />

      {/* Subtle Cyber-Infrastructure Grid Background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56, 189, 248, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* Ambient Radial Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-violet-600/10 blur-[130px] pointer-events-none" />

      {/* 1. Sticky Glassmorphic Navbar */}
      <Header
        theme={theme}
        onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
        onOpenCli={() => setCliOpen(true)}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeroSection
          reducedMotion={reducedMotion}
          onOpenCli={() => setCliOpen(true)}
        />
        <ArchitectureSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <CredentialsSection />
        <ContactSection />
      </main>

      <Footer onOpenCli={() => setCliOpen(true)} />

      {/* Interactive Backend CLI Modal */}
      <InteractiveCLIModal isOpen={cliOpen} onClose={() => setCliOpen(false)} />
    </div>
  );
}
