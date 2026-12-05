<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#0f172a" />
  <title>TileVision Studio — Architectural Tile & Surface Visualizer</title>
  <link rel="manifest" href="/manifest.json" />
  <link rel="icon" type="image/svg+xml" href="/icon.svg" />
  <link rel="apple-touch-icon" href="/icon.svg" />
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body {
      background-color: #0b1120;
      color: #f8fafc;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .glass-card {
      background: #131c31;
      border: 1px solid #1e293b;
      border-radius: 16px;
    }
  </style>
</head>
<body class="min-h-screen pb-16">

  <!-- Top Header -->
  <header class="sticky top-0 z-30 bg-[#0b1120]/95 backdrop-blur border-b border-slate-800 px-4 py-3">
    <div class="max-w-5xl mx-auto flex items-center justify-between">
      <div class="flex items-center gap-3">
        <img src="/icon.svg" alt="TileVision Logo" class="w-9 h-9 rounded-lg shadow" />
        <div>
          <h1 class="text-base font-bold tracking-tight text-white leading-tight">TileVision Studio</h1>
          <p class="text-xs text-slate-400">Architectural Tile & Surface Visualizer</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button id="installBtn" class="hidden text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-500 text-slate-950 hover:bg-amber-400 transition">
          Install App
        </button>
        <span id="pwaBadge" class="text-xs font-semibold px-3 py-1 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-400">
          PWA Ready
        </span>
      </div>
    </div>
  </header>

  <!-- Main Workspace -->
  <main class="max-w-5xl mx-auto px-4 pt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">

    <!-- Left Controls Column -->
    <div class="lg:col-span-5 space-y-5">

      <!-- Step 1: Upload Tile Sample -->
      <section class="glass-card p-5 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-xs font-bold tracking-wider uppercase text-amber-400">1. Upload Tile Sample</h2>
          <span class="text-[11px] text-slate-400">JPG, PNG, WEBP</span>
        </div>

        <label for="tileInput" id="dropZone" class="block cursor-pointer border-2 border-dashed border-slate-700 hover:border-amber-400/70 rounded-xl p-4 text-center transition bg-slate-900/50">
          <input id="tileInput" type="file" accept="image/*" class="hidden" />
          <div id="uploadPlaceholder" class="py-6 space-y-2">
            <div class="w-11 h-11 mx-auto rounded-full bg-slate-800 flex items-center justify-center text-amber-400 text-xl font-bold">+</div>
            <p class="text-sm font-medium text-slate-200">Tap to upload or snap a tile photo</p>
            <p class="text-xs text-slate-400">Works with porcelain, ceramic, marble, or rough-finish tiles</p>
          </div>
          <div id="previewWrapper" class="hidden space-y-2">
            <img id="tilePreviewImg" src="" alt="Uploaded Tile" class="max-h-48 mx-auto rounded-lg object-contain border border-slate-700 shadow" />
            <p class="text-xs text-amber-400 font-medium">Tap to replace tile sample</p>
          </div>
        </label>

        <button id="analyzeBtn" disabled class="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-slate-800 text-slate-400 border border-slate-700 disabled:opacity-50 enabled:hover:bg-slate-700 enabled:text-white transition">
          Analyze Tile Pattern & Finish
        </button>

        <div id="analysisBox" class="hidden rounded-xl bg-slate-900/90 border border-slate-700/80 p-4 space-y-2">
          <h3 class="text-xs font-bold uppercase tracking-wider text-amber-400">AI Surface Analysis</h3>
          <div id="analysisText" class="text-xs text-slate-300 leading-relaxed whitespace-pre-line"></div>
        </div>
      </section>

      <!-- Step 2: Room Scene & Specs -->
      <section class="glass-card p-5 space-y-4">
        <h2 class="text-xs font-bold tracking-wider uppercase text-amber-400">2. Room Scene & Specs</h2>

        <div class="space-y-1.5">
          <label class="block text-xs text-slate-300">Architectural Room Preset</label>
          <select id="roomPreset" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400">
            <option value="Modern Bathroom (Floor & Shower Wall)">Modern Bathroom (Floor & Shower Wall)</option>
            <option value="Open-Concept Living Room Floor">Open-Concept Living Room Floor</option>
            <option value="Luxury Kitchen Floor & Backsplash">Luxury Kitchen Floor & Backsplash</option>
            <option value="Hotel Lobby & Grand Entryway">Hotel Lobby & Grand Entryway</option>
            <option value="Outdoor Patio & Pool Deck">Outdoor Patio & Pool Deck</option>
          </select>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1.5">
            <label class="block text-xs text-slate-300">Tile Size</label>
            <select id="tileSize" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400">
              <option value='24" × 24" (Standard)'>24" × 24" (Standard)</option>
              <option value='24" × 48" (Large Format)'>24" × 48" (Large Format)</option>
              <option value='12" × 24" (Rectangular)'>12" × 24" (Rectangular)</option>
              <option value='12" × 12" (Classic)'>12" × 12" (Classic)</option>
            </select>
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs text-slate-300">Target Surface Zone</label>
            <select id="surfaceZone" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400">
              <option value="Floor + Walls">Floor + Walls</option>
              <option value="Main Floor Only">Main Floor Only</option>
              <option value="Feature Wall Only">Feature Wall Only</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1.5">
            <label class="block text-xs text-slate-300">Grout Color</label>
            <select id="groutColor" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400">
              <option value="#e2e8f0">Snow White</option>
              <option value="#94a3b8">Warm Silver Grey</option>
              <option value="#334155">Charcoal Slate</option>
              <option value="#d6c7b2">Alabaster Beige</option>
            </select>
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs text-slate-300">Surface Sheen</label>
            <select id="surfaceFinish" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400">
              <option value="gloss">High-Gloss Polished</option>
              <option value="satin">Satin / Honed</option>
              <option value="matte">Matte / Textured</option>
            </select>
          </div>
        </div>

        <div class="space-y-1.5">
          <label class="block text-xs text-slate-300">Custom Showroom Notes (Optional)</label>
          <input id="customNotes" type="text" placeholder="e.g., Warm lighting, thin dark grey grout, matte finish..." class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400" />
        </div>

        <button id="generateBtn" disabled class="w-full py-3.5 px-4 rounded-xl font-bold text-sm bg-amber-500 text-slate-950 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-lg shadow-amber-500/10">
          Generate Room Visualization
        </button>
      </section>
    </div>

    <!-- Right Output Column -->
    <div class="lg:col-span-7 space-y-5">
      <section class="glass-card p-5 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-xs font-bold tracking-wider uppercase text-amber-400">3. Showroom Mockup Output</h2>
          <button id="downloadBtn" class="hidden text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 transition">
            Save Mockup PNG
          </button>
        </div>

        <div id="emptyOutput" class="rounded-xl border border-slate-800 bg-slate-900/60 p-10 text-center space-y-2">
          <p class="text-sm font-semibold text-slate-300">No mockup generated yet</p>
          <p class="text-xs text-slate-400 max-w-sm mx-auto">Upload a tile photo on the left, pick your room preset and tile dimensions, and tap Generate.</p>
        </div>

        <div id="renderContainer" class="hidden space-y-4">
          <div class="rounded-xl overflow-hidden border border-slate-700 bg-slate-950 shadow-xl">
            <canvas id="roomCanvas" width="1200" height="800" class="w-full h-auto block"></canvas>
          </div>

          <div id="specReportBox" class="rounded-xl bg-slate-900/90 border border-slate-700/80 p-4 space-y-2">
            <div class="flex items-center justify-between">
              <h3 class="text-xs font-bold uppercase tracking-wider text-amber-400">AI Showroom Installation & Styling Spec</h3>
              <span id="specStatus" class="text-[11px] text-slate-400">Generating notes...</span>
            </div>
            <div id="specReportText" class="text-xs text-slate-300 leading-relaxed whitespace-pre-line"></div>
          </div>
        </div>

        <div id="errorBanner" class="hidden rounded-xl bg-red-950/70 border border-red-800/80 p-4 text-xs text-red-200 leading-relaxed"></div>
      </section>
    </div>

  </main>

  <script>
    // Register Service Worker for PWA
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
      });
    }

    // Install Prompt Handling
    let deferredPrompt;
    const installBtn = document.getElementById('installBtn');
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.classList.remove('hidden');
    });
    installBtn.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      installBtn.classList.add('hidden');
    });

    // State & Elements
    let uploadedBase64 = null;
    let uploadedMime = 'image/jpeg';
    let loadedTileImage = null;

    const tileInput = document.getElementById('tileInput');
    const uploadPlaceholder = document.getElementById('uploadPlaceholder');
    const previewWrapper = document.getElementById('previewWrapper');
    const tilePreviewImg = document.getElementById('tilePreviewImg');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const generateBtn = document.getElementById('generateBtn');
    const analysisBox = document.getElementById('analysisBox');
    const analysisText = document.getElementById('analysisText');
    const emptyOutput = document.getElementById('emptyOutput');
    const renderContainer = document.getElementById('renderContainer');
    const roomCanvas = document.getElementById('roomCanvas');
    const downloadBtn = document.getElementById('downloadBtn');
    const specReportText = document.getElementById('specReportText');
    const specStatus = document.getElementById('specStatus');
    const errorBanner = document.getElementById('errorBanner');

    function showError(msg) {
      errorBanner.textContent = msg;
      errorBanner.classList.remove('hidden');
    }

    function clearError() {
      errorBanner.classList.add('hidden');
      errorBanner.textContent = '';
    }

    // Handle Tile Upload
    tileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      clearError();
      uploadedMime = file.type || 'image/jpeg';

      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result;
        uploadedBase64 = dataUrl.split(',')[1];
        tilePreviewImg.src = dataUrl;
        uploadPlaceholder.classList.add('hidden');
        previewWrapper.classList.remove('hidden');
        analyzeBtn.disabled = false;
        generateBtn.disabled = false;

        const img = new Image();
        img.onload = () => { loadedTileImage = img; };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });

    // Helper: Call Free-Tier Gemini Text/Vision via Netlify Proxy
    async function callGeminiProxy(promptText, includeImage = true) {
      const parts = [{ text: promptText }];
      if (includeImage && uploadedBase64) {
        parts.unshift({
          inlineData: {
            mimeType: uploadedMime,
            data: uploadedBase64
          }
        });
      }

      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'gemini-3-flash-preview',
          payload: {
            contents: [{ parts }]
          }
        })
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error?.message || data.error || 'Request failed');
      }

      const text = data.candidates?.[0]?.content?.parts?.map(p => p.text).join('\n');
      if (!text) throw new Error('No response returned from AI.');
      return text;
    }

    // 1. Analyze Tile Pattern & Finish
    analyzeBtn.addEventListener('click', async () => {
      if (!uploadedBase64) return;
      clearError();
      analyzeBtn.disabled = true;
      analyzeBtn.textContent = 'Analyzing Tile Surface...';

      try {
        const prompt =
          'You are an architectural tile showroom specialist. Analyze this tile sample photo concisely with bullet points for:\n' +
          '1. **Pattern & Veining** (color palette, movement, stone/ceramic look)\n' +
          '2. **Surface Finish & Texture** (gloss, matte, slip suitability)\n' +
          '3. **Best Room & Grout Pairing** (recommended room zones and exact grout shade)';
        const reply = await callGeminiProxy(prompt, true);
        analysisText.textContent = reply;
        analysisBox.classList.remove('hidden');
      } catch (err) {
        showError('Analysis error: ' + err.message);
      } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = 'Analyze Tile Pattern & Finish';
      }
    });

    // 2. Render Perspective Room Canvas from Uploaded Tile
    function renderPerspectiveRoom() {
      const ctx = roomCanvas.getContext('2d');
      const W = roomCanvas.width;
      const H = roomCanvas.height;

      const preset = document.getElementById('roomPreset').value;
      const tileSize = document.getElementById('tileSize').value;
      const zone = document.getElementById('surfaceZone').value;
      const grout = document.getElementById('groutColor').value;
      const finish = document.getElementById('surfaceFinish').value;

      ctx.clearRect(0, 0, W, H);

      // Room palette per preset
      const palettes = {
        'Modern Bathroom (Floor & Shower Wall)': { wall: '#1e293b', trim: '#334155', accent: '#38bdf8', light: 'rgba(255,250,240,0.22)' },
        'Open-Concept Living Room Floor': { wall: '#292524', trim: '#44403c', accent: '#fbbf24', light: 'rgba(255,244,214,0.26)' },
        'Luxury Kitchen Floor & Backsplash': { wall: '#1f2937', trim: '#374151', accent: '#f59e0b', light: 'rgba(255,255,255,0.22)' },
        'Hotel Lobby & Grand Entryway': { wall: '#18181b', trim: '#27272a', accent: '#d97706', light: 'rgba(254,243,199,0.28)' },
        'Outdoor Patio & Pool Deck': { wall: '#0f172a', trim: '#1e3a5f', accent: '#22d3ee', light: 'rgba(224,242,254,0.30)' }
      };
      const theme = palettes[preset] || palettes['Modern Bathroom (Floor & Shower Wall)'];

      const horizonY = Math.round(H * 0.56);
      const backLeftX = Math.round(W * 0.18);
      const backRightX = Math.round(W * 0.82);

      // Background Back Wall
      ctx.fillStyle = theme.wall;
      ctx.fillRect(0, 0, W, horizonY);

      // Side Walls (Trapezoids)
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(backLeftX, 0);
      ctx.lineTo(backLeftX, horizonY);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(W, 0);
      ctx.lineTo(backRightX, 0);
      ctx.lineTo(backRightX, horizonY);
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();

      // Determine grid density from Tile Size
      let cols = 6;
      let aspectRatio = 1.0;
      if (tileSize.includes('48')) { cols = 4; aspectRatio = 2.0; }
      else if (tileSize.includes('12" × 24"')) { cols = 6; aspectRatio = 2.0; }
      else if (tileSize.includes('12" × 12"')) { cols = 10; aspectRatio = 1.0; }

      // Draw Tiled Back Wall if selected
      if (zone === 'Floor + Walls' || zone === 'Feature Wall Only') {
        const wallW = backRightX - backLeftX;
        const wallH = horizonY;
        const wCols = cols;
        const tileW = wallW / wCols;
        const tileH = tileW / aspectRatio;
        const wRows = Math.ceil(wallH / tileH);

        ctx.save();
        ctx.beginPath();
        ctx.rect(backLeftX, 0, wallW, wallH);
        ctx.clip();

        ctx.fillStyle = grout;
        ctx.fillRect(backLeftX, 0, wallW, wallH);

        const gap = 3;
        for (let r = 0; r < wRows; r++) {
          for (let c = 0; c < wCols; c++) {
            const x = backLeftX + c * tileW + gap / 2;
            const y = r * tileH + gap / 2;
            const drawW = tileW - gap;
            const drawH = tileH - gap;

            if (loadedTileImage) {
              ctx.save();
              // Alternate flip slightly for natural stone variation
              if ((r + c) % 2 === 1) {
                ctx.translate(x + drawW, y);
                ctx.scale(-1, 1);
                ctx.drawImage(loadedTileImage, 0, 0, drawW, drawH);
              } else {
                ctx.drawImage(loadedTileImage, x, y, drawW, drawH);
              }
              ctx.restore();
            }
          }
        }

        // Wall ambient shadow gradient
        const wallGrad = ctx.createLinearGradient(0, 0, 0, wallH);
        wallGrad.addColorStop(0, 'rgba(0,0,0,0.35)');
        wallGrad.addColorStop(0.5, 'rgba(0,0,0,0.05)');
        wallGrad.addColorStop(1, 'rgba(0,0,0,0.28)');
        ctx.fillStyle = wallGrad;
        ctx.fillRect(backLeftX, 0, wallW, wallH);
        ctx.restore();
      } else {
        // Architectural wall panels when Main Floor Only is chosen
        ctx.strokeStyle = theme.trim;
        ctx.lineWidth = 2;
        ctx.strokeRect(backLeftX + 40, 45, (backRightX - backLeftX) - 80, horizonY - 90);
      }

      // Draw Perspective Floor if selected
      if (zone === 'Floor + Walls' || zone === 'Main Floor Only') {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(backLeftX, horizonY);
        ctx.lineTo(backRightX, horizonY);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        ctx.clip();

        ctx.fillStyle = grout;
        ctx.fillRect(0, horizonY, W, H - horizonY);

        const rows = 8;
        const floorH = H - horizonY;
        const gap = 3;

        for (let r = 0; r < rows; r++) {
          const t0 = Math.pow(r / rows, 1.45);
          const t1 = Math.pow((r + 1) / rows, 1.45);
          const y0 = horizonY + t0 * floorH;
          const y1 = horizonY + t1 * floorH;
          const rowH = y1 - y0;

          const leftX0 = backLeftX * (1 - t0);
          const rightX0 = backRightX + (W - backRightX) * t0;
          const rowW0 = rightX0 - leftX0;

          const leftX1 = backLeftX * (1 - t1);
          const rightX1 = backRightX + (W - backRightX) * t1;
          const rowW1 = rightX1 - leftX1;

          for (let c = 0; c < cols; c++) {
            const u0 = c / cols;
            const u1 = (c + 1) / cols;

            const p00x = leftX0 + u0 * rowW0;
            const p10x = leftX0 + u1 * rowW0;
            const p11x = leftX1 + u1 * rowW1;
            const p01x = leftX1 + u0 * rowW1;

            ctx.save();
            ctx.beginPath();
            ctx.moveTo(p00x + gap * 0.5, y0 + gap * 0.4);
            ctx.lineTo(p10x - gap * 0.5, y0 + gap * 0.4);
            ctx.lineTo(p11x - gap * 0.7, y1 - gap * 0.5);
            ctx.lineTo(p01x + gap * 0.7, y1 - gap * 0.5);
            ctx.closePath();
            ctx.clip();

            const minX = Math.min(p00x, p01x);
            const maxX = Math.max(p10x, p11x);
            if (loadedTileImage) {
              ctx.drawImage(loadedTileImage, minX, y0, maxX - minX, rowH);
            }
            ctx.restore();
          }
        }

        // Depth shading & surface sheen reflection
        const floorGrad = ctx.createLinearGradient(0, horizonY, 0, H);
        floorGrad.addColorStop(0, 'rgba(0,0,0,0.45)');
        floorGrad.addColorStop(0.45, finish === 'gloss' ? theme.light : 'rgba(255,255,255,0.05)');
        floorGrad.addColorStop(1, 'rgba(0,0,0,0.22)');
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, horizonY, W, floorH);
        ctx.restore();
      } else {
        // Neutral architectural concrete floor when Feature Wall Only is chosen
        const neutralFloor = ctx.createLinearGradient(0, horizonY, 0, H);
        neutralFloor.addColorStop(0, '#1e293b');
        neutralFloor.addColorStop(1, '#0f172a');
        ctx.fillStyle = neutralFloor;
        ctx.beginPath();
        ctx.moveTo(backLeftX, horizonY);
        ctx.lineTo(backRightX, horizonY);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        ctx.fill();
      }

      // Baseboard trim line
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(backLeftX, horizonY);
      ctx.lineTo(backRightX, horizonY);
      ctx.stroke();

      // Overhead Showroom Spotlight Cone
      const spot = ctx.createRadialGradient(W / 2, 40, 20, W / 2, horizonY, W * 0.65);
      spot.addColorStop(0, theme.light);
      spot.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, W, H);

      // Showroom Spec Watermark Bar
      ctx.fillStyle = 'rgba(11, 17, 32, 0.82)';
      ctx.fillRect(24, H - 58, W - 48, 38);
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText('TILEVISION STUDIO', 40, H - 34);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '14px sans-serif';
      ctx.fillText(`${preset}  •  ${tileSize}  •  ${zone}`, 215, H - 34);
    }

    // 3. Handle Generate Room Visualization
    generateBtn.addEventListener('click', async () => {
      if (!loadedTileImage) return;
      clearError();
      generateBtn.disabled = true;
      generateBtn.textContent = 'Rendering Room Mockup...';

      emptyOutput.classList.add('hidden');
      renderContainer.classList.remove('hidden');
      downloadBtn.classList.remove('hidden');

      // Instant perspective canvas render
      renderPerspectiveRoom();

      // Free-tier Gemini architectural installation notes
      specStatus.textContent = 'Generating AI notes...';
      specReportText.textContent = '';

      const preset = document.getElementById('roomPreset').value;
      const tileSize = document.getElementById('tileSize').value;
      const zone = document.getElementById('surfaceZone').value;
      const notes = document.getElementById('customNotes').value.trim();

      try {
        const prompt =
          `Create a concise showroom installation guide for this tile in a "${preset}" (${zone}, tile size ${tileSize}). ` +
          (notes ? `Client notes: "${notes}". ` : '') +
          'Include 3 short bullet points: **Grout & Joint Width**, **Lighting & Sheen Effect**, and **Installation & Trim Tip**.';
        const specReply = await callGeminiProxy(prompt, true);
        specReportText.textContent = specReply;
        specStatus.textContent = 'Ready';
      } catch (err) {
        specStatus.textContent = 'Offline / Preview Mode';
        specReportText.textContent = 'Perspective mockup rendered locally. Connect to internet for AI showroom notes.';
      } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = 'Generate Room Visualization';
      }
    });

    // Save Mockup PNG
    downloadBtn.addEventListener('click', () => {
      const link = document.createElement('a');
      link.download = 'tilevision-mockup.png';
      link.href = roomCanvas.toDataURL('image/png');
      link.click();
    });
  </script>
</body>
</html>
