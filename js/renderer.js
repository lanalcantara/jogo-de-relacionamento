// ============================================================================
// A ESCALADA — Renderizador Pixel-Art em Canvas (Mapa, Fases e Taberna)
// Paleta dinâmica que evolui de tons frios na base até o dourado no cume!
// ============================================================================

window.Escalada = window.Escalada || {};

window.Escalada.Renderer = (function () {
  const Sprites = window.Escalada.Sprites;

  // Paletas por região da montanha
  const PALETTES = {
    base: {
      skyTop: "#1c2536",
      skyMid: "#36465d",
      skyBot: "#5c6d82",
      farPeak: "#2c394b",
      midPeak: "#3f5066",
      ground: "#6c7a89",
      snow: "#dce5ef",
      accent: "#94a9bf",
      particleColor: "rgba(235, 244, 255, 0.75)",
      windX: 0.35
    },
    shadow: {
      skyTop: "#130f26",
      skyMid: "#291d47",
      skyBot: "#48326b",
      farPeak: "#1f1736",
      midPeak: "#312352",
      ground: "#3b2c54",
      snow: "#9a86ba",
      accent: "#9d4edd",
      particleColor: "rgba(189, 147, 249, 0.6)",
      windX: -0.25
    },
    frost: {
      skyTop: "#0e2238",
      skyMid: "#1e4568",
      skyBot: "#528aae",
      farPeak: "#1a3b59",
      midPeak: "#2d5f85",
      ground: "#7ea8c4",
      snow: "#edf6ff",
      accent: "#72efdd",
      particleColor: "rgba(240, 250, 255, 0.9)",
      windX: 1.45
    },
    summit: {
      skyTop: "#33224d",
      skyMid: "#b5526c",
      skyBot: "#f4a261",
      farPeak: "#6b3e5e",
      midPeak: "#9e5364",
      ground: "#d99b66",
      snow: "#fff1d0",
      accent: "#ffd166",
      particleColor: "rgba(255, 224, 130, 0.85)",
      windX: 0.15
    }
  };

  let canvas = null;
  let ctx = null;
  let animId = null;
  let tick = 0;

  // Estado visual atual controlado pela engine
  const view = {
    mode: "map",        // "map" | "scene" | "tavern" | "ending"
    palette: "base",
    bfMood: "neutral",
    gfMood: "neutral",
    bossActive: false,
    bossAlpha: 1,
    showBouquet: false,
    petalMode: false,
    activeSpeaker: null,
    tavernNpcs: [],     // [{ id, sprite, name, talked }]
    mapNodes: [],       // [{ id, x, y, status, name, icon }]
    currentNodeIndex: 0,
    shakeTime: 0,
    avalancheAnim: 0,
    floaters: [],       // [{ text, color, x, y, life }]
    onNodeTap: null,
    onNpcTap: null
  };

  // Partículas (neve / estrelas / brasas)
  const particles = [];
  for (let i = 0; i < 42; i++) {
    particles.push({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() > 0.65 ? 3 : 2,
      speed: 0.002 + Math.random() * 0.005,
      phase: Math.random() * Math.PI * 2
    });
  }

  // Pétalas delicadas de margaridas (branco + dourado) e lírios (marfim + rosa suave)
  const petals = [];
  for (let i = 0; i < 34; i++) {
    petals.push({
      x: Math.random(),
      y: Math.random(),
      kind: i % 2 === 0 ? "daisy" : "lily",
      speedY: 0.0014 + Math.random() * 0.0024,
      swayAmp: 0.0012 + Math.random() * 0.0018,
      phase: Math.random() * Math.PI * 2,
      size: Math.random() > 0.5 ? 4 : 3
    });
  }

  // Hitboxes para toques no Canvas (Mapa e Taberna)
  let hitTargets = [];

  function init(canvasEl) {
    canvas = canvasEl;
    ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;

    canvas.addEventListener("pointerdown", handlePointer);
    startLoop();
  }

  function handlePointer(e) {
    const rect = canvas.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const py = ((e.clientY - rect.top) / rect.height) * canvas.height;

    for (let i = hitTargets.length - 1; i >= 0; i--) {
      const t = hitTargets[i];
      if (px >= t.x && px <= t.x + t.w && py >= t.y && py <= t.y + t.h) {
        if (t.type === "node" && view.onNodeTap) {
          view.onNodeTap(t.id);
          return;
        }
        if (t.type === "npc" && view.onNpcTap) {
          view.onNpcTap(t.id);
          return;
        }
      }
    }
  }

  function setState(partial) {
    Object.assign(view, partial);
  }

  function triggerShake(durationMs = 450) {
    view.shakeTime = durationMs;
  }

  function triggerAvalancheVisual() {
    view.avalancheAnim = 1800;
    view.shakeTime = 1200;
  }

  function spawnFloater(text, color = "#ffd166") {
    view.floaters.push({
      text,
      color,
      x: canvas ? canvas.width * (0.35 + Math.random() * 0.3) : 160,
      y: canvas ? canvas.height * 0.45 : 100,
      life: 1.0
    });
  }

  function startLoop() {
    if (animId) cancelAnimationFrame(animId);
    let last = performance.now();
    function frame(now) {
      const dt = Math.min(50, now - last);
      last = now;
      tick += dt * 0.001;
      if (view.shakeTime > 0) view.shakeTime = Math.max(0, view.shakeTime - dt);
      if (view.avalancheAnim > 0) view.avalancheAnim = Math.max(0, view.avalancheAnim - dt);
      render(dt);
      animId = requestAnimationFrame(frame);
    }
    animId = requestAnimationFrame(frame);
  }

  // ---- DESENHO DE FUNDO DE MONTANHA ----
  function drawSky(w, h, pal) {
    const bands = 10;
    const bandH = Math.ceil(h / bands);
    const colors = [pal.skyTop, pal.skyMid, pal.skyBot];
    for (let i = 0; i < bands; i++) {
      const t = i / (bands - 1);
      ctx.fillStyle = t < 0.5
        ? lerpHex(colors[0], colors[1], t * 2)
        : lerpHex(colors[1], colors[2], (t - 0.5) * 2);
      ctx.fillRect(0, i * bandH, w, bandH + 1);
    }
  }

  function drawMountainRidge(w, h, peaks, color, snowColor, snowHeight) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, h);
    peaks.forEach(([px, py]) => ctx.lineTo(px * w, py * h));
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Neve no topo de cada pico
    if (snowColor) {
      ctx.fillStyle = snowColor;
      for (let i = 1; i < peaks.length - 1; i++) {
        const [x0, y0] = peaks[i - 1];
        const [x1, y1] = peaks[i];
        const [x2, y2] = peaks[i + 1];
        if (y1 < y0 && y1 < y2) {
          const sx = x1 * w;
          const sy = y1 * h;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx - snowHeight * 1.1, sy + snowHeight);
          ctx.lineTo(sx - snowHeight * 0.3, sy + snowHeight * 0.72);
          ctx.lineTo(sx + snowHeight * 0.25, sy + snowHeight * 1.05);
          ctx.lineTo(sx + snowHeight * 1.05, sy + snowHeight);
          ctx.closePath();
          ctx.fill();
        }
      }
    }
  }

  function drawPixelTree(x, y, s, color) {
    ctx.fillStyle = "#3b281c";
    ctx.fillRect(x - s, y, s * 2, s * 3);
    ctx.fillStyle = color;
    ctx.fillRect(x - s * 4, y - s * 2, s * 8, s * 3);
    ctx.fillRect(x - s * 3, y - s * 5, s * 6, s * 3);
    ctx.fillRect(x - s * 2, y - s * 7, s * 4, s * 2);
    ctx.fillRect(x - s, y - s * 9, s * 2, s * 2);
  }

  // ---- MODO 1: MAPA INTERATIVO DA MONTANHA ----
  function renderMap(w, h) {
    hitTargets = [];
    // Céu em gradiente vertical: quente no topo, frio na base!
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, "#f4a261");
    grad.addColorStop(0.18, "#9b4d6d");
    grad.addColorStop(0.45, "#2b244d");
    grad.addColorStop(0.75, "#233b54");
    grad.addColorStop(1.0, "#192330");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Sol nascendo atrás do cume
    const sunY = h * 0.14;
    const sunPulse = Math.sin(tick * 2) * 3;
    ctx.fillStyle = "rgba(255, 224, 130, 0.22)";
    ctx.beginPath();
    ctx.arc(w * 0.56, sunY, 34 + sunPulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffe082";
    ctx.beginPath();
    ctx.arc(w * 0.56, sunY, 17, 0, Math.PI * 2);
    ctx.fill();

    // Estrelas cintilantes na parte média-alta
    for (let i = 0; i < 16; i++) {
      const sx = ((i * 73) % 95 + 3) * 0.01 * w;
      const sy = ((i * 37) % 45 + 4) * 0.01 * h;
      const alpha = 0.35 + 0.5 * Math.abs(Math.sin(tick * 2 + i));
      ctx.fillStyle = `rgba(255, 250, 220, ${alpha.toFixed(2)})`;
      ctx.fillRect(Math.floor(sx), Math.floor(sy), 2, 2);
    }

    // Grande silhueta da Montanha Central
    drawMountainRidge(
      w, h,
      [[0, 0.92], [0.16, 0.58], [0.35, 0.42], [0.56, 0.11], [0.78, 0.40], [0.95, 0.65], [1, 0.85]],
      "#2d3e52",
      "#f6ead4",
      24
    );

    // Camada frontal mais escura da montanha
    drawMountainRidge(
      w, h,
      [[0, 0.98], [0.22, 0.72], [0.46, 0.52], [0.68, 0.64], [0.88, 0.76], [1, 0.95]],
      "#1f2c3d",
      "#c5d5e4",
      14
    );

    // Pinheiros pixelados na base
    drawPixelTree(w * 0.10, h * 0.88, 2, "#1c4a3e");
    drawPixelTree(w * 0.15, h * 0.91, 2, "#163b32");
    drawPixelTree(w * 0.86, h * 0.86, 2, "#1c4a3e");
    drawPixelTree(w * 0.92, h * 0.90, 2, "#163b32");

    // Trilha ligando os pontos do mapa
    const nodes = view.mapNodes;
    if (nodes.length > 1) {
      for (let i = 0; i < nodes.length - 1; i++) {
        const a = nodes[i];
        const b = nodes[i + 1];
        const unlocked = b.status !== "locked";
        ctx.strokeStyle = unlocked ? "#ffd166" : "rgba(180, 195, 215, 0.35)";
        ctx.lineWidth = unlocked ? 3 : 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(a.x * w, a.y * h);
        ctx.lineTo(b.x * w, b.y * h);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    // Desenha cada ponto (Acampamento / Taberna / Chefe / Cume)
    nodes.forEach((node) => {
      const nx = Math.floor(node.x * w);
      const ny = Math.floor(node.y * h);
      const isCurrent = node.status === "current";
      const isDone = node.status === "done";
      const isLocked = node.status === "locked";

      // Pulso luminoso no nó atual
      if (isCurrent) {
        const r = 16 + Math.sin(tick * 5) * 4;
        ctx.fillStyle = "rgba(255, 209, 102, 0.32)";
        ctx.beginPath();
        ctx.arc(nx, ny, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Base do marcador pixelado
      const radius = isCurrent ? 12 : 10;
      ctx.fillStyle = isLocked
        ? "#394657"
        : isDone
          ? "#38b000"
          : node.type === "tavern"
            ? "#e07a5f"
            : "#ffd166";
      ctx.beginPath();
      ctx.arc(nx, ny, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isLocked ? "#5e6d82" : "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Ícone central
      ctx.fillStyle = isLocked ? "#9aa8b8" : "#1a1a2e";
      ctx.font = "bold 11px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const symbol = isDone ? "★" : node.type === "tavern" ? "☕" : String(node.number);
      ctx.fillText(symbol, nx, ny + 1);

      // Etiqueta compacta ao lado do pino
      const label = node.name;
      ctx.font = "bold 10px monospace";
      const textW = ctx.measureText(label).width + 10;
      const lx = Math.max(6, Math.min(w - textW - 6, nx - textW / 2));
      const ly = ny + 15;
      ctx.fillStyle = isCurrent ? "rgba(20, 24, 38, 0.92)" : "rgba(15, 20, 32, 0.72)";
      ctx.fillRect(lx, ly, textW, 14);
      ctx.strokeStyle = isCurrent ? "#ffd166" : "rgba(255,255,255,0.22)";
      ctx.lineWidth = 1;
      ctx.strokeRect(lx, ly, textW, 14);
      ctx.fillStyle = isLocked ? "#8d9bb0" : "#ffffff";
      ctx.fillText(label, lx + textW / 2, ly + 8);

      if (!isLocked) {
        hitTargets.push({
          type: "node",
          id: node.id,
          x: nx - 28,
          y: ny - 24,
          w: 56,
          h: 56
        });
      }
    });

    // Casal pixelado posicionado perto do nó atual!
    const activeNode = nodes.find((n) => n.status === "current") || nodes[nodes.length - 1];
    if (activeNode) {
      const bob = Math.sin(tick * 6) > 0 ? -1 : 0;
      const cx = Math.floor(activeNode.x * w);
      const cy = Math.floor(activeNode.y * h);
      Sprites.drawCharacter(ctx, "boyfriend", cx - 34, cy - 18 + bob, 1.5, false);
      Sprites.drawCharacter(ctx, "girlfriend", cx + 10, cy - 18 - bob, 1.5, true);
    }

    drawParticles(w, h, PALETTES.base);
  }

  // ---- MODO 2: CENA DE FASE / ENCONTRO EMOCIONAL ----
  function renderScene(w, h) {
    hitTargets = [];
    const pal = PALETTES[view.palette] || PALETTES.base;

    drawSky(w, h, pal);

    // Elementos especiais por fase
    if (view.palette === "summit") {
      // Raios dourados do amanhecer
      const sunX = w * 0.5;
      const sunY = h * 0.44;
      ctx.fillStyle = "rgba(255, 224, 130, 0.25)";
      ctx.beginPath();
      ctx.arc(sunX, sunY, 54 + Math.sin(tick * 2) * 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffe699";
      ctx.beginPath();
      ctx.arc(sunX, sunY, 26, 0, Math.PI * 2);
      ctx.fill();
    } else if (view.palette === "shadow") {
      // Lua pálida no Vale da Sombra
      ctx.fillStyle = "#e0d4f7";
      ctx.beginPath();
      ctx.arc(w * 0.82, h * 0.20, 14, 0, Math.PI * 2);
      ctx.fill();
    } else if (view.palette === "frost") {
      // Aurora boreal suave no céu gelado
      ctx.fillStyle = "rgba(114, 239, 221, 0.16)";
      for (let i = 0; i < w; i += 8) {
        const ah = 24 + Math.sin(tick * 1.8 + i * 0.04) * 14;
        ctx.fillRect(i, 12, 6, ah);
      }
    }

    // Montanhas de fundo
    drawMountainRidge(
      w, h,
      [[0, 0.72], [0.20, 0.44], [0.42, 0.62], [0.68, 0.34], [0.90, 0.56], [1, 0.68]],
      pal.farPeak,
      pal.snow,
      14
    );
    drawMountainRidge(
      w, h,
      [[0, 0.78], [0.28, 0.56], [0.55, 0.70], [0.84, 0.48], [1, 0.74]],
      pal.midPeak,
      pal.snow,
      10
    );

    // Chão / platô da trilha
    const groundY = Math.floor(h * 0.74);
    ctx.fillStyle = pal.ground;
    ctx.fillRect(0, groundY, w, h - groundY);
    ctx.fillStyle = pal.snow;
    ctx.fillRect(0, groundY, w, 7);

    // Detalhes de pedras/pinheiros na base
    if (view.palette === "base") {
      drawPixelTree(w * 0.10, groundY + 4, 2.5, "#1f4a3f");
      drawPixelTree(w * 0.90, groundY + 4, 2.5, "#1f4a3f");
    }

    // Chefe Emocional (Sombra do Passado) no centro-alto durante o Nível 2!
    if (view.bossActive && view.bossAlpha > 0.05) {
      ctx.save();
      ctx.globalAlpha = view.bossAlpha * (0.85 + Math.sin(tick * 4) * 0.15);
      const bossFloat = Math.sin(tick * 3) * 6;
      const bx = w * 0.5 - 32;
      const by = h * 0.20 + bossFloat;
      // Aura sombria
      ctx.fillStyle = "rgba(157, 78, 221, 0.22)";
      ctx.beginPath();
      ctx.arc(w * 0.5, by + 28, 36, 0, Math.PI * 2);
      ctx.fill();
      Sprites.drawCharacter(ctx, "boss", bx, by, 4, false);
      ctx.restore();
    }

    // Personagens (Namorado à esquerda, Namorada à direita)
    const bfBob = Math.sin(tick * 4) > 0 ? -2 : 0;
    const gfBob = Math.sin(tick * 4 + 1.5) > 0 ? -2 : 0;
    const scale = 3.4;
    const charY = groundY - 15 * scale + 4;

    // Aproxima o casal conforme o clima melhora!
    const isClose = view.gfMood === "love" || view.palette === "summit" || view.showBouquet;
    const bfX = isClose ? w * 0.30 : w * 0.21;
    const gfX = isClose ? w * 0.55 : w * 0.63;

    Sprites.drawCharacter(ctx, "boyfriend", bfX, charY + bfBob, scale, false);
    Sprites.drawCharacter(ctx, "girlfriend", gfX, charY + gfBob, scale, true);

    // Buquê de Margaridas e Lírios brilhando entre Keven e Lana!
    if (view.showBouquet) {
      const bqFloat = Math.sin(tick * 4) * 2;
      const bqX = w * 0.445;
      const bqY = charY + 14 + bqFloat;
      ctx.fillStyle = "rgba(255, 224, 130, 0.28)";
      ctx.beginPath();
      ctx.arc(bqX + 12, bqY + 11, 18 + Math.sin(tick * 3) * 2, 0, Math.PI * 2);
      ctx.fill();
      Sprites.drawBouquet(ctx, bqX, bqY, 2.5);
    }

    // Ícone de emoção acima dos personagens
    if (view.gfMood && view.gfMood !== "neutral") {
      const emoFloat = Math.sin(tick * 5) * 3;
      Sprites.drawEmotion(ctx, view.gfMood, gfX + 18, charY - 22 + emoFloat, 2.4);
    }
    if (view.bfMood === "happy") {
      const emoFloat = Math.sin(tick * 5 + 1) * 3;
      Sprites.drawEmotion(ctx, "happy", bfX + 18, charY - 20 + emoFloat, 2.1);
    }

    drawParticles(w, h, pal);
    if (view.petalMode) {
      drawPetals(w, h);
    }
  }

  // ---- MODO 3: TABERNA / REFÚGIO DA MONTANHA ----
  function renderTavern(w, h) {
    hitTargets = [];
    // Paredes de madeira acolhedora
    ctx.fillStyle = "#3a2318";
    ctx.fillRect(0, 0, w, h);

    // Tábuas horizontais de madeira
    ctx.fillStyle = "#4a2e1f";
    for (let y = 0; y < h * 0.68; y += 16) {
      ctx.fillRect(0, y, w, 13);
    }

    // Janela com neve caindo lá fora
    const winX = Math.floor(w * 0.08);
    const winY = 22;
    ctx.fillStyle = "#22334a";
    ctx.fillRect(winX, winY, 46, 38);
    ctx.strokeStyle = "#26150c";
    ctx.lineWidth = 4;
    ctx.strokeRect(winX, winY, 46, 38);
    ctx.beginPath();
    ctx.moveTo(winX + 23, winY);
    ctx.lineTo(winX + 23, winY + 38);
    ctx.moveTo(winX, winY + 19);
    ctx.lineTo(winX + 46, winY + 19);
    ctx.stroke();

    // Lareira de pedra crepitando no centro-fundo
    const fpX = Math.floor(w * 0.42);
    const fpY = 28;
    ctx.fillStyle = "#5c5c66";
    ctx.fillRect(fpX, fpY, 64, 62);
    ctx.fillStyle = "#1b1414";
    ctx.fillRect(fpX + 12, fpY + 20, 40, 42);

    // Fogo animado na lareira
    const flameH = 18 + Math.sin(tick * 14) * 5;
    ctx.fillStyle = "rgba(255, 145, 0, 0.22)";
    ctx.beginPath();
    ctx.arc(fpX + 32, fpY + 44, 52 + Math.sin(tick * 8) * 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e85d04";
    ctx.fillRect(fpX + 18, fpY + 60 - flameH, 28, flameH);
    ctx.fillStyle = "#ffba08";
    ctx.fillRect(fpX + 23, fpY + 60 - flameH * 0.65, 18, flameH * 0.65);

    // Chão de madeira
    const floorY = Math.floor(h * 0.66);
    ctx.fillStyle = "#5e3a24";
    ctx.fillRect(0, floorY, w, h - floorY);
    ctx.fillStyle = "#2b190f";
    ctx.fillRect(0, floorY, w, 4);

    // Balcão à esquerda
    ctx.fillStyle = "#7a4b2a";
    ctx.fillRect(10, floorY - 12, 82, 26);
    ctx.fillStyle = "#9c6644";
    ctx.fillRect(8, floorY - 15, 86, 6);

    // Lanternas penduradas
    [0.24, 0.78].forEach((lxRatio, idx) => {
      const lx = w * lxRatio + Math.sin(tick * 2 + idx) * 2;
      ctx.fillStyle = "#221810";
      ctx.fillRect(lx, 0, 2, 18);
      ctx.fillStyle = "rgba(255, 209, 102, 0.25)";
      ctx.beginPath();
      ctx.arc(lx + 1, 22, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffd166";
      ctx.fillRect(lx - 4, 18, 10, 10);
    });

    // Desenha os 3 NPCs da taberna (clicáveis diretamente no canvas!)
    const npcPositions = [0.20, 0.50, 0.80];
    view.tavernNpcs.forEach((npc, i) => {
      const nx = Math.floor(w * (npcPositions[i] || 0.5) - 24);
      const ny = floorY - 38 + (Math.sin(tick * 3.5 + i) > 0 ? -1 : 0);
      Sprites.drawCharacter(ctx, npc.sprite, nx, ny, 3.0, i === 2);

      // Marcador "!" amarelo se ainda não conversou (tem item/dica!), ou "✓" verde
      const badgeY = ny - 16 + Math.sin(tick * 5 + i) * 2;
      if (!npc.talked) {
        Sprites.drawEmotion(ctx, "alert", nx + 16, badgeY, 2.2);
      } else {
        ctx.fillStyle = "#52b788";
        ctx.font = "bold 12px monospace";
        ctx.textAlign = "center";
        ctx.fillText("✓", nx + 24, badgeY + 10);
      }

      // Nome do NPC
      ctx.fillStyle = "rgba(20, 12, 8, 0.82)";
      ctx.fillRect(nx - 6, floorY + 12, 60, 14);
      ctx.fillStyle = npc.talked ? "#b7e4c7" : "#ffd166";
      ctx.font = "bold 9px monospace";
      ctx.textAlign = "center";
      ctx.fillText(npc.name, nx + 24, floorY + 22);

      hitTargets.push({
        type: "npc",
        id: npc.id,
        x: nx - 12,
        y: ny - 20,
        w: 72,
        h: 82
      });
    });

    // Namorado e Namorada descansando no cantinho inferior da taberna
    Sprites.drawCharacter(ctx, "boyfriend", w * 0.34, floorY + 22, 2.1, false);
    Sprites.drawCharacter(ctx, "girlfriend", w * 0.56, floorY + 22, 2.1, true);
  }

  // ---- PARTÍCULAS DE CLIMA ----
  function drawParticles(w, h, pal) {
    ctx.fillStyle = pal.particleColor;
    particles.forEach((p) => {
      p.y += p.speed;
      p.x += pal.windX * 0.0025 + Math.sin(tick * 2 + p.phase) * 0.0008;
      if (p.y > 1) { p.y = 0; p.x = Math.random(); }
      if (p.x > 1) p.x = 0;
      if (p.x < 0) p.x = 1;
      ctx.fillRect(Math.floor(p.x * w), Math.floor(p.y * h), p.size, p.size);
    });
  }

  // ---- PÉTALAS DE MARGARIDAS E LÍRIOS ----
  function drawPetals(w, h) {
    petals.forEach((p) => {
      p.y += p.speedY;
      p.x += Math.sin(tick * 1.9 + p.phase) * p.swayAmp + 0.0004;
      if (p.y > 1.05) { p.y = -0.05; p.x = Math.random(); }
      if (p.x > 1.05) p.x = -0.05;
      if (p.x < -0.05) p.x = 1.05;

      const px = Math.floor(p.x * w);
      const py = Math.floor(p.y * h);
      const s = p.size;

      if (p.kind === "daisy") {
        // Pétala/mini-margarida branca com toque dourado
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(px, py, s + 2, s);
        ctx.fillStyle = "#ffd166";
        ctx.fillRect(px + Math.floor(s / 2), py + Math.floor(s / 3), 2, 2);
      } else {
        // Pétala delicada de lírio (marfim com centro rosa-suave)
        ctx.fillStyle = "#fff0f6";
        ctx.fillRect(px, py, s + 3, s);
        ctx.fillStyle = "#ffb3c6";
        ctx.fillRect(px + 1, py + 1, Math.max(2, s - 1), Math.max(1, s - 2));
      }
    });
  }

  // ---- EFEITO DE AVALANCHE E TEXTOS FLUTUANTES ----
  function drawOverlays(w, h, dt) {
    // Textos flutuantes (+XP, +Amor, -Risco)
    for (let i = view.floaters.length - 1; i >= 0; i--) {
      const f = view.floaters[i];
      f.y -= dt * 0.035;
      f.life -= dt * 0.0009;
      if (f.life <= 0) {
        view.floaters.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.min(1, f.life * 1.4);
      ctx.font = "bold 13px monospace";
      ctx.textAlign = "center";
      ctx.fillStyle = "#0b0d17";
      ctx.fillText(f.text, f.x + 1, f.y + 1);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    }

    // Tempestade branca/vermelha de Avalanche
    if (view.avalancheAnim > 0) {
      const intensity = Math.min(1, view.avalancheAnim / 900);
      ctx.fillStyle = `rgba(255, 255, 255, ${(intensity * 0.55).toFixed(2)})`;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = `rgba(230, 57, 70, ${(intensity * 0.25).toFixed(2)})`;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < 28; i++) {
        const ax = Math.random() * w;
        const ay = Math.random() * h;
        ctx.fillRect(ax, ay, 8 + Math.random() * 14, 4 + Math.random() * 8);
      }
    }
  }

  function render(dt) {
    if (!ctx || !canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.save();

    if (view.shakeTime > 0) {
      const mag = Math.min(7, view.shakeTime * 0.015);
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
    }

    if (view.mode === "map") {
      renderMap(w, h);
    } else if (view.mode === "tavern") {
      renderTavern(w, h);
    } else {
      renderScene(w, h);
    }

    drawOverlays(w, h, dt);
    ctx.restore();
  }

  function lerpHex(a, b, t) {
    const ah = parseInt(a.slice(1), 16);
    const bh = parseInt(b.slice(1), 16);
    const ar = (ah >> 16) & 255, ag = (ah >> 8) & 255, ab = ah & 255;
    const br = (bh >> 16) & 255, bg = (bh >> 8) & 255, bb = bh & 255;
    const rr = Math.round(ar + (br - ar) * t);
    const rg = Math.round(ag + (bg - ag) * t);
    const rb = Math.round(ab + (bb - ab) * t);
    return `rgb(${rr}, ${rg}, ${rb})`;
  }

  return {
    init,
    setState,
    triggerShake,
    triggerAvalancheVisual,
    spawnFloater
  };
})();
