import React, { useEffect, useRef, useState } from "react";
import { Network } from "lucide-react";

// ============================================================================
// INTERACTIVE 3D THREE.JS AI / CLOUD / GPU VISUALIZATION
// ============================================================================
export const ThreeAICluster = () => {
  const containerRef = useRef(null);
  const [mode, setMode] = useState("rag"); // 'rag' | 'microservices' | 'h100'
  const [webglReady, setWebglReady] = useState(false);
  const [fallbackMode, setFallbackMode] = useState(false);
  const modeRef = useRef(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    let isMounted = true;
    let animationFrameId = null;
    let renderer = null;
    let scene = null;
    let camera = null;
    let cleanupListeners = () => {};

    const initThree = () => {
      if (!isMounted || !containerRef.current || !window.THREE) return;
      const THREE = window.THREE;
      const container = containerRef.current;

      try {
        const width = container.clientWidth || 500;
        const height = container.clientHeight || 420;

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
        camera.position.z = 7.2;

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        container.innerHTML = "";
        container.appendChild(renderer.domElement);

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        scene.add(ambientLight);
        const cyanLight = new THREE.PointLight(0x06b6d4, 2.5, 25);
        cyanLight.position.set(5, 4, 5);
        scene.add(cyanLight);
        const violetLight = new THREE.PointLight(0x8b5cf6, 2.5, 25);
        violetLight.position.set(-5, -4, 5);
        scene.add(violetLight);

        // Create 3 distinct 3D groups for the 3 modes
        const ragGroup = new THREE.Group();
        const microGroup = new THREE.Group();
        const gpuGroup = new THREE.Group();
        rootGroup.add(ragGroup);
        rootGroup.add(microGroup);
        rootGroup.add(gpuGroup);

        // --- MODE 1: RAG VECTOR MESH ---
        const coreGeo = new THREE.IcosahedronGeometry(1.35, 1);
        const coreMat = new THREE.MeshBasicMaterial({
          color: 0x06b6d4,
          wireframe: true,
          transparent: true,
          opacity: 0.45,
        });
        const ragCore = new THREE.Mesh(coreGeo, coreMat);
        ragGroup.add(ragCore);

        const innerCore = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.75, 0),
          new THREE.MeshBasicMaterial({
            color: 0x8b5cf6,
            wireframe: true,
            transparent: true,
            opacity: 0.75,
          }),
        );
        ragGroup.add(innerCore);

        const ragNodes = [];
        const nodeGeo = new THREE.SphereGeometry(0.085, 12, 12);
        const ragNodeCount = 34;
        for (let i = 0; i < ragNodeCount; i++) {
          const phi = Math.acos(-1 + (2 * i) / ragNodeCount);
          const theta = Math.sqrt(ragNodeCount * Math.PI) * phi;
          const radius = 2.1 + (i % 3) * 0.45;
          const x = radius * Math.cos(theta) * Math.sin(phi);
          const y = radius * Math.sin(theta) * Math.sin(phi);
          const z = radius * Math.cos(phi);

          const mat = new THREE.MeshBasicMaterial({
            color: i % 2 === 0 ? 0x06b6d4 : 0x8b5cf6,
          });
          const mesh = new THREE.Mesh(nodeGeo, mat);
          mesh.position.set(x, y, z);
          ragGroup.add(mesh);
          ragNodes.push(mesh.position.clone());
        }

        const ragLinePositions = [];
        const ragEdges = [];
        for (let i = 0; i < ragNodes.length; i++) {
          for (let j = i + 1; j < ragNodes.length; j++) {
            if (ragNodes[i].distanceTo(ragNodes[j]) < 1.85) {
              ragLinePositions.push(
                ragNodes[i].x,
                ragNodes[i].y,
                ragNodes[i].z,
                ragNodes[j].x,
                ragNodes[j].y,
                ragNodes[j].z,
              );
              ragEdges.push([ragNodes[i], ragNodes[j]]);
            }
          }
        }
        const ragLineGeo = new THREE.BufferGeometry();
        ragLineGeo.setAttribute(
          "position",
          new THREE.Float32BufferAttribute(ragLinePositions, 3),
        );
        const ragLines = new THREE.LineSegments(
          ragLineGeo,
          new THREE.LineBasicMaterial({
            color: 0x06b6d4,
            transparent: true,
            opacity: 0.25,
          }),
        );
        ragGroup.add(ragLines);

        // Pulsing data packets for RAG
        const packets = [];
        const packetGeo = new THREE.SphereGeometry(0.055, 8, 8);
        const packetMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
        for (let i = 0; i < Math.min(18, ragEdges.length); i++) {
          const p = new THREE.Mesh(packetGeo, packetMat);
          ragGroup.add(p);
          packets.push({
            mesh: p,
            edge: ragEdges[i % ragEdges.length],
            t: Math.random(),
            speed: 0.008 + Math.random() * 0.012,
          });
        }

        // --- MODE 2: CLOUD MICROSERVICES ---
        const ringGeo = new THREE.TorusGeometry(2.3, 0.015, 16, 80);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0x10b981,
          transparent: true,
          opacity: 0.35,
        });
        const ring1 = new THREE.Mesh(ringGeo, ringMat);
        ring1.rotation.x = Math.PI / 2.2;
        microGroup.add(ring1);

        const ring2 = new THREE.Mesh(
          new THREE.TorusGeometry(1.5, 0.015, 16, 64),
          new THREE.MeshBasicMaterial({
            color: 0x06b6d4,
            transparent: true,
            opacity: 0.45,
          }),
        );
        ring2.rotation.x = Math.PI / 2.2;
        microGroup.add(ring2);

        // Central API Gateway Cube
        const gwMesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.95, 0.95, 0.95),
          new THREE.MeshBasicMaterial({ color: 0x06b6d4, wireframe: true }),
        );
        microGroup.add(gwMesh);

        // Microservice server cubes in orbit
        const boxGeo = new THREE.BoxGeometry(0.42, 0.62, 0.42);
        const microLinePos = [];
        for (let i = 0; i < 10; i++) {
          const angle = (i / 10) * Math.PI * 2;
          const r = i % 2 === 0 ? 2.3 : 1.5;
          const x = Math.cos(angle) * r;
          const z = Math.sin(angle) * r;
          const y = i % 2 === 0 ? 0.35 : -0.35;
          const srv = new THREE.Mesh(
            boxGeo,
            new THREE.MeshBasicMaterial({
              color: i % 2 === 0 ? 0x10b981 : 0x06b6d4,
              wireframe: true,
            }),
          );
          srv.position.set(x, y, z);
          microGroup.add(srv);
          microLinePos.push(0, 0, 0, x, y, z);
        }
        const microLineGeo = new THREE.BufferGeometry();
        microLineGeo.setAttribute(
          "position",
          new THREE.Float32BufferAttribute(microLinePos, 3),
        );
        microGroup.add(
          new THREE.LineSegments(
            microLineGeo,
            new THREE.LineBasicMaterial({
              color: 0x10b981,
              transparent: true,
              opacity: 0.35,
            }),
          ),
        );

        // --- MODE 3: H100 GPU CLUSTER ---
        const gpuCellGeo = new THREE.BoxGeometry(0.36, 0.36, 0.36);
        const gpuCells = [];
        for (let x = -1; x <= 1; x++) {
          for (let y = -1; y <= 1; y++) {
            for (let z = -1; z <= 1; z++) {
              const isCenter = x === 0 && y === 0 && z === 0;
              const mat = new THREE.MeshBasicMaterial({
                color: isCenter
                  ? 0x06b6d4
                  : (x + y + z) % 2 === 0
                    ? 0x8b5cf6
                    : 0x06b6d4,
                wireframe: !isCenter,
                transparent: true,
                opacity: isCenter ? 0.9 : 0.6,
              });
              const cell = new THREE.Mesh(gpuCellGeo, mat);
              cell.position.set(x * 1.05, y * 1.05, z * 1.05);
              gpuGroup.add(cell);
              gpuCells.push(cell);
            }
          }
        }
        const gpuFrame = new THREE.Mesh(
          new THREE.BoxGeometry(3.2, 3.2, 3.2),
          new THREE.MeshBasicMaterial({
            color: 0x8b5cf6,
            wireframe: true,
            transparent: true,
            opacity: 0.2,
          }),
        );
        gpuGroup.add(gpuFrame);

        // Ambient starfield particles
        const starGeo = new THREE.BufferGeometry();
        const starCount = 160;
        const starPositions = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount * 3; i++) {
          starPositions[i] = (Math.random() - 0.5) * 14;
        }
        starGeo.setAttribute(
          "position",
          new THREE.BufferAttribute(starPositions, 3),
        );
        const stars = new THREE.Points(
          starGeo,
          new THREE.PointsMaterial({
            color: 0x94a3b8,
            size: 0.04,
            transparent: true,
            opacity: 0.45,
          }),
        );
        scene.add(stars);

        // Mouse & Touch Drag + Parallax Interactivity
        let isDragging = false;
        let prevX = 0;
        let prevY = 0;
        let targetRotX = 0.2;
        let targetRotY = 0;
        let mouseParallaxX = 0;
        let mouseParallaxY = 0;

        const onPointerDown = (e) => {
          isDragging = true;
          const clientX = e.touches ? e.touches[0].clientX : e.clientX;
          const clientY = e.touches ? e.touches[0].clientY : e.clientY;
          prevX = clientX;
          prevY = clientY;
        };

        const onPointerMove = (e) => {
          const rect = container.getBoundingClientRect();
          const clientX = e.touches ? e.touches[0].clientX : e.clientX;
          const clientY = e.touches ? e.touches[0].clientY : e.clientY;

          mouseParallaxX = ((clientX - rect.left) / rect.width - 0.5) * 0.4;
          mouseParallaxY = ((clientY - rect.top) / rect.height - 0.5) * 0.4;

          if (!isDragging) return;
          const dx = clientX - prevX;
          const dy = clientY - prevY;
          targetRotY += dx * 0.008;
          targetRotX += dy * 0.008;
          prevX = clientX;
          prevY = clientY;
        };

        const onPointerUp = () => {
          isDragging = false;
        };

        const onResize = () => {
          if (!containerRef.current || !renderer || !camera) return;
          const w = containerRef.current.clientWidth || 500;
          const h = containerRef.current.clientHeight || 420;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };

        const domEl = renderer.domElement;
        domEl.addEventListener("mousedown", onPointerDown);
        window.addEventListener("mousemove", onPointerMove);
        window.addEventListener("mouseup", onPointerUp);
        domEl.addEventListener("touchstart", onPointerDown, { passive: true });
        window.addEventListener("touchmove", onPointerMove, { passive: true });
        window.addEventListener("touchend", onPointerUp);
        window.addEventListener("resize", onResize);

        cleanupListeners = () => {
          domEl.removeEventListener("mousedown", onPointerDown);
          window.removeEventListener("mousemove", onPointerMove);
          window.removeEventListener("mouseup", onPointerUp);
          domEl.removeEventListener("touchstart", onPointerDown);
          window.removeEventListener("touchmove", onPointerMove);
          window.removeEventListener("touchend", onPointerUp);
          window.removeEventListener("resize", onResize);
        };

        setWebglReady(true);

        // Animation Loop
        let clock = 0;
        const animate = () => {
          if (!isMounted) return;
          animationFrameId = requestAnimationFrame(animate);
          clock += 0.015;

          const active = modeRef.current;
          ragGroup.visible = active === "rag";
          microGroup.visible = active === "microservices";
          gpuGroup.visible = active === "h100";

          // Auto gentle rotation + smooth lerp to drag/parallax
          if (!isDragging) {
            targetRotY += 0.0035;
          }
          rootGroup.rotation.y +=
            (targetRotY + mouseParallaxX - rootGroup.rotation.y) * 0.08;
          rootGroup.rotation.x +=
            (targetRotX + mouseParallaxY - rootGroup.rotation.x) * 0.08;

          // Mode-specific micro-animations
          if (active === "rag") {
            ragCore.rotation.y -= 0.008;
            innerCore.rotation.x += 0.012;
            packets.forEach((p) => {
              p.t += p.speed;
              if (p.t > 1) p.t = 0;
              p.mesh.position.lerpVectors(p.edge[0], p.edge[1], p.t);
            });
          } else if (active === "microservices") {
            gwMesh.rotation.y += 0.015;
            gwMesh.rotation.x += 0.01;
            ring1.rotation.z += 0.006;
            ring2.rotation.z -= 0.01;
          } else if (active === "h100") {
            gpuCells.forEach((cell, idx) => {
              const s = 0.88 + Math.sin(clock * 2.2 + idx * 0.4) * 0.14;
              cell.scale.set(s, s, s);
            });
          }

          stars.rotation.y += 0.0008;
          renderer.render(scene, camera);
        };

        animate();
      } catch (err) {
        if (isMounted) setFallbackMode(true);
      }
    };

    if (window.THREE) {
      initThree();
    } else {
      const existingScript = document.getElementById("threejs-cdn-script");
      if (existingScript) {
        existingScript.addEventListener("load", initThree);
      } else {
        const script = document.createElement("script");
        script.id = "threejs-cdn-script";
        script.src =
          "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
        script.async = true;
        script.onload = initThree;
        script.onerror = () => {
          if (isMounted) setFallbackMode(true);
        };
        document.head.appendChild(script);
      }
    }

    return () => {
      isMounted = false;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      cleanupListeners();
      if (renderer) {
        renderer.dispose();
      }
    };
  }, []);

  const modeMeta = {
    rag: {
      title: "RAG Vector Mesh",
      badge: "Pinecone + LangGraph",
      telemetry: "p95: 420ms • Cosine Sim: 0.94",
      color: "text-cyan-400",
    },
    microservices: {
      title: "Cloud Microservices",
      badge: "FastAPI + Docker Mesh",
      telemetry: "99.98% Uptime • Multi-Tenant",
      color: "text-emerald-400",
    },
    h100: {
      title: "H100 GPU Cluster",
      badge: "Modal Serverless • Evo2",
      telemetry: "Tensor Cores: Active • FP8",
      color: "text-violet-400",
    },
  }[mode];

  return (
    <div className="relative w-full h-[380px] sm:h-[440px] lg:h-[480px] rounded-2xl border border-cyan-500/25 bg-[#070b16]/90 backdrop-blur-xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.12)] flex flex-col">
      {/* Top HUD Bar */}
      <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#050811]/85 border border-slate-800/90 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-xs text-slate-200 font-medium">
            {modeMeta.title}
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-slate-500">
            | {modeMeta.badge}
          </span>
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-[#050811]/85 border border-slate-800/90 backdrop-blur-md font-mono text-[11px] text-cyan-300">
          {modeMeta.telemetry}
        </div>
      </div>

      {/* 3D Canvas Container */}
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        title="Drag to rotate 3D architecture"
      />

      {/* Graceful Fallback if WebGL unavailable */}
      {fallbackMode && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#070b16] text-center p-6">
          <Network className="w-12 h-12 text-cyan-400 mb-3 animate-pulse" />
          <p className="font-mono text-sm text-slate-200">
            {modeMeta.title} — Interactive Node View
          </p>
          <p className="text-xs text-slate-400 mt-1">
            WebGL hardware acceleration unavailable in this browser.
          </p>
        </div>
      )}

      {/* Loading Indicator */}
      {!webglReady && !fallbackMode && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#070b16]/80">
          <div className="flex items-center gap-2 font-mono text-xs text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            INITIALIZING 3D WEBGL CLUSTER...
          </div>
        </div>
      )}

      {/* Bottom Mode Switcher & Drag Hint */}
      <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#050811]/90 border border-slate-800/90 backdrop-blur-md">
          {[
            { id: "rag", label: "RAG Vector Mesh" },
            { id: "microservices", label: "Cloud Microservices" },
            { id: "h100", label: "H100 GPU Cluster" },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setMode(btn.id)}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg font-mono text-[11px] transition-all ${
                mode === btn.id
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_12px_rgba(6,182,212,0.25)]"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
        <span className="hidden md:inline-block font-mono text-[10px] text-slate-500 bg-[#050811]/80 px-2.5 py-1 rounded-md border border-slate-800/70">
          DRAG TO ORBIT • INTERACTIVE 3D
        </span>
      </div>
    </div>
  );
};
