# AI & Backend Engineer Portfolio

I'm K Mani Balan, an AI & Backend Engineer,

---

## Table of Contents

* [Overview & Key Features](#overview--key-features)
* [Tech Stack](#tech-stack)
* [Project Architecture](#project-architecture)
* [Getting Started](#getting-started)
* [Configuration & Customization](#configuration--customization)
* [Deployment](#deployment)
* [Author & Contact](#author--contact)

---

## Overview & Key Features

* **Interactive System Architecture Explorer (`ArchitectureSection`)**
  * Visualizes production pipelines for **DocuMind** (Multimodal Hybrid RAG + LangGraph Agent Routing) and **Vortex Lite** (Serverless Modal H100 + Evo2 Genomic Variant Scoring).
  * Includes a **Simulate Live Request** tracer that sequentially highlights pipeline nodes and updates the Node Inspector with component-level specifications.
* **Interactive CLI Terminal Modal (`InteractiveCLIModal`)**
  * Accessible from the navbar (`Launch CLI`), hero CTA, or footer.
  * Supports interactive shell commands (`help`, `whoami`, `metrics`, `experience`, `skills`, `projects`, `contact`, `clear`) plus quick-run command chips.
* **Three.js 3D WebGL Background (`scene.js` & `ThreeAICluster`)**
  * Dynamically loads Three.js (`r128`) and mounts a fixed, non-blocking `<canvas id="scene">` background.
  * Includes a standalone `ThreeAICluster.jsx` component (RAG Vector Mesh, Cloud Microservices, and H100 GPU Cluster modes) ready to be enabled in `HeroSection.jsx`.
* **Accessibility & Theming**
  * **Dark / Light Theme Toggle** managed via `document.documentElement.dataset.theme`.
  * **Reduced Motion Support** via `usePrefersReducedMotion`, automatically disabling typewriter animations and marquee scrolling when OS-level reduced motion is enabled.
* **Data-Driven Sections**
  * Role Typewriter & live rolling `StatusMarquee`.
  * Filterable Technical Arsenal (`All`, `Languages`, `AI & ML`, `Cloud`, `Architecture & Infra`, `Fundamentals`).
  * Professional Experience Timeline, Featured Projects Grid, Education & Certifications, and Direct Contact Channels with one-click clipboard copy.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React (ES Modules, Functional Components & Hooks) |
| **Build Tool / Package Manager** | Vite + npm |
| **Styling** | Tailwind CSS + Custom CSS (`index.css`, `App.css`) |
| **Icons** | `lucide-react` + Custom SVG (`LinkedinIcon.jsx`) |
| **3D Graphics** | Three.js (`r128` via CDN) |

---

## Project Architecture

The codebase follows a modular feature-and-layer directory structure, separating static resume data, custom hooks, shared UI primitives, layout shells, and page sections:

```text
AI_Engineer_Portfolio/
├── index.html                               # Vite HTML entry point
├── package.json                             # Dependencies & npm scripts
└── src/
    ├── main.jsx                             # React root mount
    ├── index.css                            # Tailwind directives & base styles
    ├── App.css                              # Theme variables & custom styles
    ├── scene.js                             # Three.js background scene controller
    ├── App.jsx                              # Main application shell, theme state & layout composition
    ├── data/
    │   └── portfolioData.js                 # Centralized data (PROFILE, ARCHITECTURES, EXPERIENCE, SKILLS, PROJECTS, EDUCATION, CERTIFICATIONS)
    ├── hooks/
    │   └── usePrefersReducedMotion.js       # OS reduced-motion media query hook
    └── components/
        ├── common/
        │   ├── LinkedinIcon.jsx             # Custom LinkedIn SVG icon
        │   ├── NodeIcon.jsx                 # Dynamic icon resolver for architecture nodes
        │   ├── RoleTypewriter.jsx           # Cycling role typewriter effect
        │   ├── StatusMarquee.jsx            # Infinite rolling system status strip
        │   └── ThreeAICluster.jsx           # Interactive 3D WebGL cluster viewer (optional)
        ├── layout/
        │   ├── Header.jsx                   # Sticky glassmorphic navbar, theme toggle & mobile menu
        │   ├── Footer.jsx                   # Footer with system status & CLI trigger
        │   └── InteractiveCLIModal.jsx      # Interactive terminal emulator modal
        └── sections/
            ├── HeroSection.jsx              # Hero copy, CTAs, RoleTypewriter & StatusMarquee
            ├── ArchitectureSection.jsx      # DocuMind & Vortex Lite pipeline explorer + simulator
            ├── ExperienceSection.jsx        # Career deployment history timeline
            ├── SkillsSection.jsx            # Category-filterable technical skills matrix
            ├── ProjectsSection.jsx          # Featured production & engineering projects
            ├── CredentialsSection.jsx       # Education & Certifications grid
            └── ContactSection.jsx           # Copyable contact channels & message dispatch form
```

---

## Getting Started

### Prerequisites

* **Node.js** `v18+` (recommended)
* **npm** `v9+`

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Mani628/AI_Engineer_Portfolio.git
   cd AI_Engineer_Portfolio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

### Local Development

Start the Vite development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

### Production Build

Compile and bundle the application for production into `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Configuration & Customization

* **Updating Content:** All personal details, metrics, architectures, work experience, skills, projects, education, and certifications live in `src/data/portfolioData.js`. Edit this single file to update both the UI and the Interactive CLI outputs.
* **Enabling the 3D Hero Viewport:** `src/components/common/ThreeAICluster.jsx` is pre-wired and ready to use. Uncomment its import and JSX block inside `src/components/sections/HeroSection.jsx` to display the interactive 3D cluster alongside the hero copy.
* **Contact Form Integration:** `src/components/sections/ContactSection.jsx` currently simulates a `200 OK` dispatch locally. To enable live email delivery, replace the `setTimeout` block inside `handleContactSubmit` with a `fetch()` call to Formspree, EmailJS, or your own FastAPI backend endpoint.

---

## Deployment

This project builds to static assets (`dist/`) and can be deployed seamlessly to:

* **Vercel:** Connect the GitHub repository; Vite is auto-detected (`Build Command: npm run build`, `Output Directory: dist`).
* **Netlify:** Connect the repository with `npm run build` and publish directory `dist`.
* **GitHub Pages:** Build with `npm run build` and deploy the `dist/` directory via GitHub Actions or `gh-pages`.

---

## Author & Contact

**K Mani Balan** — AI & Backend Engineer (Bangalore, Karnataka, India)

* **Email:** `manibalan47485@gmail.com`
* **LinkedIn:** [linkedin.com/in/k-mani-balan-5970a919b](https://linkedin.com/in/k-mani-balan-5970a919b)
* **GitHub:** [github.com/Mani628](https://github.com/Mani628)
