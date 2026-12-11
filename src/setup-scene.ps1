# setup-scene.ps1
$appFile = ".\App.jsx"
$sceneFile = ".\scene.js"

# 1. Check for scene.js
if (-not (Test-Path $sceneFile)) {
    Write-Warning "scene.js was not found in this folder. Place it here before starting your dev server."
}

# 2. Backup existing App.jsx if it exists
if (Test-Path $appFile) {
    Copy-Item $appFile "$appFile.bak" -Force
    Write-Host "Backed up existing App.jsx to App.jsx.bak" -ForegroundColor Yellow
}

# 3. Write App.jsx with a full-screen background wrapper for scene.js
$appContent = @'
import { useEffect, useRef } from 'react';
import initScene from './scene.js';

export default function App() {
  const bgRef = useRef(null);

  useEffect(() => {
    if (!bgRef.current) return;

    // Calls default export if scene.js exports a setup function;
    // safely skips if scene.js self-executes on import.
    const cleanup = typeof initScene === 'function'
      ? initScene(bgRef.current)
      : null;

    return () => {
      if (typeof cleanup === 'function') cleanup();
    };
  }, []);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Full-screen background layer */}
      <div
        ref={bgRef}
        id="scene-container"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: -1,
          width: '100vw',
          height: '100vh',
          overflow: 'hidden',
        }}
      />

      {/* Foreground content */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        <h1>Your App Content</h1>
      </main>
    </div>
  );
}
'@

Set-Content -Path $appFile -Value $appContent -Encoding UTF8
Write-Host "App.jsx updated successfully." -ForegroundColor Green
