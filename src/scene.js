/* ============================================================================
 * QUANTUM GEODESIC ORBIT ANIMATION
 * ============================================================================ */

(function () {
  "use strict";

  // ==========================================================================
  // 1. INITIALIZATION: Canvas, Renderer, Scene & Camera
  // ==========================================================================
  const canvas = document.getElementById("scene");
  if (!canvas || !window.THREE) return;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 9;

  // Root container for the 3D orb (cores + rings + beams)
  const mainGroup = new THREE.Group();
  scene.add(mainGroup);

  // ==========================================================================
  // 2. CONFIGURATION: Color Palettes, Orbital Rings & Constants
  // ==========================================================================
  const PALETTES = {
    light: [
      new THREE.Color("#6d28d9"), // Violet
      new THREE.Color("#0891b2"), // Cyan
      new THREE.Color("#e11d48"), // Rose
    ],
    dark: [
      new THREE.Color("#8b5cf6"), // Bright Violet
      new THREE.Color("#06b6d4"), // Bright Cyan
      new THREE.Color("#f43f8e"), // Bright Rose
    ],
  };

  const RING_CONFIGS = [
    {
      radius: 2.4,
      spread: 0.35,
      count: 420,
      tiltX: 1.1,
      tiltZ: 0.35,
      speed: 0.0026,
      beamSpeed: 0.02,
    },
    {
      radius: 3.3,
      spread: 0.5,
      count: 520,
      tiltX: -0.85,
      tiltZ: -0.45,
      speed: -0.0036,
      beamSpeed: -0.025,
    },
    {
      radius: 4.2,
      spread: 0.65,
      count: 460,
      tiltX: 0.4,
      tiltZ: 1.05,
      speed: 0.0036,
      beamSpeed: 0.025,
    },
  ];

  const DUST_COUNT = 1700;
  const OBJECT_RADIUS = 4.7;

  // ==========================================================================
  // 3. PROCEDURAL TEXTURES & LIGHT BEAM FACTORY
  // ==========================================================================

  /** Creates a radial circular sprite texture (soft for dark mode, crisp for light mode). */
  function createDotTexture(soft) {
    const size = 64;
    const texCanvas = document.createElement("canvas");
    texCanvas.width = texCanvas.height = size;
    const ctx = texCanvas.getContext("2d");
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);

    if (soft) {
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.25, "rgba(255,255,255,0.85)");
      grad.addColorStop(0.6, "rgba(255,255,255,0.22)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
    } else {
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.65, "rgba(255,255,255,0.9)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
    }

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(texCanvas);
  }

  /** Creates a multi-stop radial glow sprite for the pulsing core aura in dark mode. */
  function createGlowTexture() {
    const size = 256;
    const texCanvas = document.createElement("canvas");
    texCanvas.width = texCanvas.height = size;
    const ctx = texCanvas.getContext("2d");
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);

    grad.addColorStop(0, "rgba(139, 92, 246, 0.65)");
    grad.addColorStop(0.4, "rgba(6, 182, 212, 0.30)");
    grad.addColorStop(0.75, "rgba(244, 63, 142, 0.12)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(texCanvas);
  }

  const softDotTexture = createDotTexture(true);
  const crispDotTexture = createDotTexture(false);

  /** Builds a glowing tapered arc beam + head sprite that orbits along a ring. */
  function createLightBeam(radius, color) {
    const segments = 36;
    const arcLen = Math.PI * 0.42;
    const maxWidth = 0.045;
    const positions = new Float32Array((segments + 1) * 2 * 3);
    const colors = new Float32Array((segments + 1) * 2 * 3);
    const indices = [];

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const angle = t * arcLen;
      const width = maxWidth * (0.2 + 0.8 * t);
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const rIn = radius - width;
      const rOut = radius + width;
      const v = i * 6;

      positions[v] = cos * rIn;
      positions[v + 1] = 0;
      positions[v + 2] = sin * rIn;
      positions[v + 3] = cos * rOut;
      positions[v + 4] = 0;
      positions[v + 5] = sin * rOut;

      const intensity = t * t * t;
      const r = Math.min(1, color.r * intensity + intensity * 0.1);
      const g = Math.min(1, color.g * intensity + intensity * 0.1);
      const b = Math.min(1, color.b * intensity + intensity * 0.1);

      colors[v] = r;
      colors[v + 1] = g;
      colors[v + 2] = b;
      colors[v + 3] = r;
      colors[v + 4] = g;
      colors[v + 5] = b;

      if (i < segments) {
        const idx = i * 2;
        indices.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.setIndex(indices);

    const tailMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const tailMesh = new THREE.Mesh(geo, tailMat);

    const headMat = new THREE.SpriteMaterial({
      map: softDotTexture,
      color: color.clone().lerp(new THREE.Color("#ffffff"), 0.25),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const headSprite = new THREE.Sprite(headMat);
    headSprite.position.set(Math.cos(arcLen) * radius, 0, Math.sin(arcLen) * radius);
    headSprite.scale.set(0.42, 0.42, 1);

    const group = new THREE.Group();
    group.add(tailMesh, headSprite);
    return { group, tailMat, headMat };
  }

  // ==========================================================================
  // 4. SCENE GEOMETRY: Nested Wireframe Cores & Aura
  // ==========================================================================
  const outerCoreMat = new THREE.MeshBasicMaterial({
    color: PALETTES.light[0],
    wireframe: true,
    transparent: true,
    depthWrite: false,
  });
  const innerCoreMat = new THREE.MeshBasicMaterial({
    color: PALETTES.light[1],
    wireframe: true,
    transparent: true,
    depthWrite: false,
  });
  const centerCoreMat = new THREE.MeshBasicMaterial({
    color: PALETTES.light[2],
    wireframe: true,
    transparent: true,
    depthWrite: false,
  });

  const outerCore = new THREE.Mesh(new THREE.IcosahedronGeometry(1.75, 1), outerCoreMat);
  const innerCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.05, 1), innerCoreMat);
  const centerCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), centerCoreMat);

  const coreAuraMat = new THREE.SpriteMaterial({
    map: createGlowTexture(),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const coreAura = new THREE.Sprite(coreAuraMat);
  coreAura.scale.set(6.8, 6.8, 1);

  mainGroup.add(outerCore, innerCore, centerCore, coreAura);

  // ==========================================================================
  // 5. ORBITAL RINGS: Particles, Tracks & Light Beams
  // ==========================================================================
  const rings = [];
  const pointMats = [];
  const ringGeos = [];
  const trackMats = [];
  const beams = [];

  RING_CONFIGS.forEach((cfg, idx) => {
    const ringGroup = new THREE.Group();
    ringGroup.rotation.set(cfg.tiltX, 0, cfg.tiltZ);

    // Particle cloud along the ring
    const positions = new Float32Array(cfg.count * 3);
    const colors = new Float32Array(cfg.count * 3);
    for (let i = 0; i < cfg.count; i++) {
      const angle = (i / cfg.count) * Math.PI * 2 + Math.random() * 0.2;
      const r = cfg.radius + (Math.random() - 0.5) * cfg.spread;
      const yOffset = (Math.random() - 0.5) * (cfg.spread * 0.45);

      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = yOffset;
      positions[i * 3 + 2] = Math.sin(angle) * r;

      const color = PALETTES.light[(i + idx) % PALETTES.light.length];
      color.toArray(colors, i * 3);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    ringGeos.push(geo);

    const ptsMat = new THREE.PointsMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
    });
    pointMats.push(ptsMat);
    const pts = new THREE.Points(geo, ptsMat);

    // Thin circular orbital track
    const trackGeo = new THREE.RingGeometry(cfg.radius - 0.01, cfg.radius + 0.01, 96);
    trackGeo.rotateX(Math.PI / 2);
    const trackMat = new THREE.MeshBasicMaterial({
      color: PALETTES.light[idx],
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
    });
    trackMats.push(trackMat);
    const track = new THREE.Mesh(trackGeo, trackMat);

    // Orbiting light beam (visible in dark mode)
    const beam = createLightBeam(cfg.radius, PALETTES.dark[idx]);
    beam.group.rotation.y = idx * 2.1;
    beams.push({ ...beam, speed: cfg.beamSpeed });

    ringGroup.add(pts, track, beam.group);
    mainGroup.add(ringGroup);
    rings.push({ group: ringGroup, speed: cfg.speed });
  });

  // ==========================================================================
  // 6. AMBIENT BACKGROUND DUST FIELD
  // ==========================================================================
  const dustPositions = new Float32Array(DUST_COUNT * 3);
  const dustColors = new Float32Array(DUST_COUNT * 3);

  for (let i = 0; i < DUST_COUNT; i++) {
    const r = 4.5 + Math.random() * 11.5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    dustPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    dustPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    dustPositions[i * 3 + 2] = r * Math.cos(phi);

    PALETTES.light[i % 3].toArray(dustColors, i * 3);
  }

  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
  dustGeo.setAttribute("color", new THREE.BufferAttribute(dustColors, 3));

  const dustMat = new THREE.PointsMaterial({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  scene.add(dustPoints);

  // ==========================================================================
  // 7. THEME MANAGEMENT (Dark / Light Mode Sync)
  // ==========================================================================
  let isDark = false;
  let isCompact = false;
  let currentScale = 1;

  function detectDarkMode() {
    const theme = document.documentElement.dataset.theme;
    if (theme) return theme === "dark";
    return getComputedStyle(document.documentElement).colorScheme === "dark";
  }

  function updateParticleSizes() {
    const sizeFactor = isCompact ? Math.max(0.72, currentScale) : 1;
    pointMats.forEach((mat) => {
      mat.size = (isDark ? 0.16 : 0.075) * sizeFactor;
    });
    dustMat.size = (isDark ? 0.14 : 0.075) * sizeFactor;
  }

  function applyTheme() {
    isDark = detectDarkMode();
    const palette = isDark ? PALETTES.dark : PALETTES.light;
    const blending = isDark ? THREE.AdditiveBlending : THREE.NormalBlending;
    const dotMap = isDark ? softDotTexture : crispDotTexture;

    // Update ring particle colors
    ringGeos.forEach((geo, idx) => {
      const colAttr = geo.attributes.color;
      for (let i = 0; i < colAttr.count; i++) {
        const col = palette[(i + idx) % palette.length];
        colAttr.setXYZ(i, col.r, col.g, col.b);
      }
      colAttr.needsUpdate = true;
    });

    // Update ambient dust colors
    const dustColAttr = dustGeo.attributes.color;
    for (let i = 0; i < dustColAttr.count; i++) {
      const col = palette[i % palette.length];
      dustColAttr.setXYZ(i, col.r, col.g, col.b);
    }
    dustColAttr.needsUpdate = true;

    // Update wireframe cores & aura
    outerCoreMat.color.copy(palette[0]);
    innerCoreMat.color.copy(palette[1]);
    centerCoreMat.color.copy(palette[2]);
    outerCoreMat.opacity = isDark ? 0.45 : 0.28;
    innerCoreMat.opacity = isDark ? 0.65 : 0.45;
    centerCoreMat.opacity = isDark ? 0.9 : 0.65;
    coreAuraMat.opacity = isDark ? 1.0 : 0;

    // Update particle & track materials
    pointMats.forEach((mat) => {
      mat.map = dotMap;
      mat.opacity = isDark ? 0.95 : 0.9;
      mat.blending = blending;
      mat.needsUpdate = true;
    });
    trackMats.forEach((mat, i) => {
      mat.color.copy(palette[i]);
      mat.opacity = isDark ? 0.3 : 0.32;
      mat.blending = blending;
      mat.needsUpdate = true;
    });

    // Toggle dark-mode light beams
    beams.forEach((beam) => {
      beam.group.visible = isDark;
    });

    dustMat.map = dotMap;
    dustMat.opacity = isDark ? 0.75 : 0.82;
    dustMat.blending = blending;
    dustMat.needsUpdate = true;

    updateParticleSizes();
  }

  // Watch for theme attribute changes and OS color-scheme switches
  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-theme"],
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);

  // ==========================================================================
  // 8. RESPONSIVE LAYOUT ENGINE (Desktop Side-by-Side vs. Mobile Stacked)
  // ==========================================================================
  let lastWidth = 0;
  let lastHeight = 0;

  function updateLayout(force) {
    const w = innerWidth;
    const h = innerHeight;
    if (!force && w === lastWidth && Math.abs(h - lastHeight) < 120) return;
    lastWidth = w;
    lastHeight = h;

    const aspect = w / h;
    const isSmallPhone = w <= 480;
    isCompact = w <= 768;

    // Switch to stacked (orb on top) before the orb touches the hero text
    const isStacked = w < 1024 || aspect < 1.15;

    renderer.setPixelRatio(Math.min(devicePixelRatio, isCompact ? 1.5 : 2));
    renderer.setSize(w, h, false);

    // Camera distance per viewport class
    camera.aspect = aspect;
    if (w >= 1440 && !isStacked) {
      camera.position.z = 10.5; // Ultrawide / large desktop
    } else if (!isStacked) {
      camera.position.z = 11.2; // Standard desktop
    } else if (isSmallPhone) {
      camera.position.z = 13.0; // Small phones (<= 480px)
    } else if (isCompact) {
      camera.position.z = 12.5; // Standard phones (481px - 768px)
    } else {
      camera.position.z = 12.8; // Tablets / narrow windows (769px - 1023px)
    }
    camera.updateProjectionMatrix();

    const vHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const hHalf = vHalf * aspect;
    const root = document.documentElement;

    if (!isStacked) {
      // --- DESKTOP: Side-by-side (text left, orb right) ---
      const maxScale = w >= 1440 ? 0.85 : 0.78;
      currentScale = Math.min(maxScale, (vHalf * 0.78) / OBJECT_RADIUS);
      const orbRadius = OBJECT_RADIUS * currentScale;

      const rightAnchor = hHalf - orbRadius * 1.05;
      mainGroup.position.x = Math.min(w >= 1440 ? 5.2 : 4.4, Math.max(hHalf * 0.42, rightAnchor));
      mainGroup.position.y = 0;

      root.dataset.heroLayout = "side";
      root.style.removeProperty("--hero-top-pad");
    } else {
      // --- MOBILE & TABLET: Stacked (orb centered at top, text below) ---
      const topGapRatio = isSmallPhone ? 0.16 : isCompact ? 0.11 : 0.10;
      const maxHeightRatio = isSmallPhone ? 0.36 : isCompact ? 0.36 : 0.33;

      const scaleByWidth = (hHalf * 0.94) / OBJECT_RADIUS;
      const scaleByHeight = (vHalf * maxHeightRatio) / OBJECT_RADIUS;
      currentScale = Math.min(0.90, scaleByWidth, scaleByHeight);

      // Direct zoom multiplier for phones
      const phoneZoom = isSmallPhone ? 1.19 : isCompact ? 1.2 : 1.0;
      currentScale *= phoneZoom;

      const orbRadius = OBJECT_RADIUS * currentScale;

      // Position orb cleanly below the navbar/top gap
      const topEdgeY = vHalf * (1 - 2 * topGapRatio);
      mainGroup.position.x = 0;
      mainGroup.position.y = topEdgeY - orbRadius;

      // Compute exact CSS padding-top so hero text starts cleanly below the orb
      const bottomEdgeY = mainGroup.position.y - orbRadius;
      const bottomFrac = (1 - bottomEdgeY / vHalf) / 2;
      const bottomGapPx = isSmallPhone ? 24 : isCompact ? 32 : 40;
      const heroTopPad = Math.round(bottomFrac * h + bottomGapPx);

      root.dataset.heroLayout = "stacked";
      root.style.setProperty("--hero-top-pad", `${heroTopPad}px`);
    }

    mainGroup.scale.setScalar(currentScale);

    // Dynamic ambient dust count per screen size
    const dustCount = isCompact ? 750 : 550;
    dustGeo.setDrawRange(0, Math.min(dustCount, DUST_COUNT));

    updateParticleSizes();
  }

  applyTheme();
  updateLayout(true);
  addEventListener("resize", () => updateLayout(false));
  addEventListener("orientationchange", () => setTimeout(() => updateLayout(true), 150));

  // ==========================================================================
  // 9. INTERACTIVE CONTROLS: Drag Rotation, Parallax & Scroll Depth
  // ==========================================================================
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let targetDragX = 0; // Up/down tilt
  let targetDragY = 0; // Left/right spin
  let dragX = 0;
  let dragY = 0;
  const DRAG_SPEED = 0.007;

  function onDragStart(x, y, target) {
    if (target.closest("a, button, input")) return;
    isDragging = true;
    lastX = x;
    lastY = y;
  }

  function onDragMove(x, y) {
    if (!isDragging) return;
    targetDragY += (x - lastX) * DRAG_SPEED;
    targetDragX += (y - lastY) * DRAG_SPEED;
    targetDragX = Math.max(-1.2, Math.min(1.2, targetDragX));
    lastX = x;
    lastY = y;
  }

  function onDragEnd() {
    isDragging = false;
  }

  // PC mouse drag
  window.addEventListener("mousedown", (e) => onDragStart(e.clientX, e.clientY, e.target));
  window.addEventListener("mousemove", (e) => onDragMove(e.clientX, e.clientY));
  window.addEventListener("mouseup", onDragEnd);

  // Mobile touch drag (passive keeps page scrolling smooth)
  window.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) {
        onDragStart(e.touches[0].clientX, e.touches[0].clientY, e.target);
      }
    },
    { passive: true }
  );
  window.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length === 1) {
        onDragMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );
  window.addEventListener("touchend", onDragEnd);

  // Mouse parallax, scroll depth & tab visibility
  let mouseX = 0;
  let mouseY = 0;
  let scrollDepth = 0;
  let isVisible = true;
  let elapsedTime = 0;
  let lastFrameTime = performance.now();
  const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mouseX = e.clientX / innerWidth - 0.5;
    mouseY = e.clientY / innerHeight - 0.5;
  });

  addEventListener(
    "scroll",
    () => {
      scrollDepth = Math.min(scrollY / Math.max(innerHeight, 1), 2.5);
    },
    { passive: true }
  );

  document.addEventListener("visibilitychange", () => {
    isVisible = !document.hidden;
    if (isVisible) lastFrameTime = performance.now();
  });

  // ==========================================================================
  // 10. RENDER & ANIMATION LOOP
  // ==========================================================================
  function animate(now) {
    requestAnimationFrame(animate);
    if (!isVisible) return;

    const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;
    const step = dt * 60;

    // Smooth touch/mouse drag inertia
    const stepX = (targetDragX - dragX) * 0.08;
    const stepY = (targetDragY - dragY) * 0.08;
    dragX += stepX;
    dragY += stepY;
    mainGroup.rotation.x += stepX;
    mainGroup.rotation.y += stepY;

    // Idle orbital rotation & dark-mode pulsing
    if (!prefersReducedMotion) {
      elapsedTime += dt;
      mainGroup.rotation.y += 0.0054 * step;
      dustPoints.rotation.y += 0.0024 * step;

      outerCore.rotation.y += 0.003 * step;
      outerCore.rotation.x += 0.0015 * step;
      innerCore.rotation.y -= 0.005 * step;
      innerCore.rotation.z += 0.003 * step;
      centerCore.rotation.x -= 0.006 * step;

      rings.forEach((ring) => {
        ring.group.rotation.y += ring.speed * step;
      });

      if (isDark) {
        const pulse = 0.5 + 0.5 * Math.sin(elapsedTime * 1.4);
        coreAuraMat.opacity = 0.85 + pulse * 0.15;
        const auraScale = 7.4 + pulse * 0.8;
        coreAura.scale.set(auraScale, auraScale, 1);

        outerCoreMat.opacity = 0.45 + pulse * 0.15;
        innerCoreMat.opacity = 0.65 + pulse * 0.2;
        centerCoreMat.opacity = 0.85 + pulse * 0.15;

        beams.forEach((beam) => {
          beam.group.rotation.y += beam.speed * step;
          beam.tailMat.opacity = 1;
          beam.headMat.opacity = 1;
        });
      }
    }

    // Parallax & scroll-driven camera/group easing
    const ease = 1 - Math.exp(-2.5 * dt);
    const parallaxX = isCompact ? 0.4 : 1.4;
    mainGroup.rotation.x += (mouseY * 0.55 + scrollDepth * 0.25 - mainGroup.rotation.x) * ease;
    mainGroup.position.z = -scrollDepth * (isCompact ? 0.9 : 1.5);
    camera.position.x += (mouseX * parallaxX - camera.position.x) * ease;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  animate(performance.now());
})();
