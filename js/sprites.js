// ============================================================================
// A ESCALADA — Sprites Pixel-Art 16-bit (Desenhados em Grade Virtual Nítida)
// ============================================================================

window.Escalada = window.Escalada || {};

window.Escalada.Sprites = (function () {
  // Desenha uma matriz de strings onde cada caractere mapeia para uma cor
  function drawGrid(ctx, grid, palette, x, y, scale, flipX = false) {
    const h = grid.length;
    const w = grid[0].length;
    for (let row = 0; row < h; row++) {
      const line = grid[row];
      for (let col = 0; col < w; col++) {
        const ch = line[col];
        if (ch === "." || ch === " ") continue;
        const color = palette[ch];
        if (!color) continue;
        ctx.fillStyle = color;
        const drawCol = flipX ? (w - 1 - col) : col;
        ctx.fillRect(
          Math.floor(x + drawCol * scale),
          Math.floor(y + row * scale),
          Math.ceil(scale),
          Math.ceil(scale)
        );
      }
    }
  }

  // Namorado (escalador com mochila, jaqueta azul-marinho e cachecol vermelho)
  const BOYFRIEND_GRID = [
    "....hhhhhh......",
    "...hhhhhhhh.....",
    "...hhsssshh.....",
    "...hseesssh.....",
    "...hssssssh.....",
    "....ssssss......",
    "...rrrrrrrr.....",
    "..bbjjjjjjrr....",
    "..bbjjjjjjjj....",
    "..bbjjjjjjjj....",
    "..bbjjjjjjss....",
    "....pppppp......",
    "....pp..pp......",
    "....pp..pp......",
    "...ddd..ddd....."
  ];

  const BOYFRIEND_PALETTE = {
    h: "#2b211c", // cabelo
    s: "#f6c9a5", // pele
    e: "#1a1a2e", // olhos
    r: "#e04f5f", // cachecol
    j: "#3a6ea5", // jaqueta
    b: "#8c5a3c", // mochila
    p: "#2f3e4e", // calça
    d: "#1d222b"  // botas
  };

  // Namorada (cabelo longo castanho-dourado, casaco coral/vinho e cachecol creme)
  const GIRLFRIEND_GRID = [
    "...hhhhhhhh.....",
    "..hhhhhhhhhh....",
    "..hhsssssshh....",
    "..hhsesseshh....",
    "..hhsssssshh....",
    "..hh.ssss.hh....",
    "..hhcccccc.h....",
    "..h.aaaaaa......",
    "....aaaaaa......",
    "...saaaaaas.....",
    "....aaaaaa......",
    "....pppppp......",
    "....pp..pp......",
    "....pp..pp......",
    "...ddd..ddd....."
  ];

  const GIRLFRIEND_PALETTE = {
    h: "#5c3424", // cabelo
    s: "#f9d2b2", // pele
    e: "#1f1a24", // olhos
    c: "#fff1d0", // cachecol creme
    a: "#d95d7a", // casaco rosa-vinho
    p: "#353952", // calça
    d: "#291e26"  // botas
  };

  // Taverneiro Sábio (Seu Bento — barba branca, avental)
  const TAVERNKEEPER_GRID = [
    "....wwwwww......",
    "...wwwwwwww.....",
    "...wssssssw.....",
    "...wsesessw.....",
    "...wwssssww.....",
    "...wwwwwwww.....",
    "....wwwwww......",
    "..tttaaaattt....",
    "..tttaaaattt....",
    "..sttaaaatts....",
    "...ttaaaattt....",
    "....pppppp......",
    "....pp..pp......",
    "...ddd..ddd....."
  ];

  const TAVERNKEEPER_PALETTE = {
    w: "#e5e9f0", // cabelo/barba branca
    s: "#efc09a",
    e: "#231f20",
    t: "#7c4a2d", // túnica marrom
    a: "#f4e8c1", // avental claro
    p: "#3b322c",
    d: "#241d19"
  };

  // Viajante Experiente (Helena — capa esmeralda com capuz)
  const TRAVELER_GRID = [
    "...gggggggg.....",
    "..gggggggggg....",
    "..ggssssssgg....",
    "..ggsessesgg....",
    "..ggssssssgg....",
    "..ggyyyyyygg....",
    ".gggggggggggg...",
    ".gggggggggggg...",
    "..gggyyyyggg....",
    "..gggggggggg....",
    "...gggggggg.....",
    "....pp..pp......",
    "....pp..pp......",
    "...ddd..ddd....."
  ];

  const TRAVELER_PALETTE = {
    g: "#2f7d68", // capa verde floresta
    s: "#f2c6a0",
    e: "#1c1f2b",
    y: "#e3b23c", // broche/detalhe dourado
    p: "#2d3540",
    d: "#1d1a18"
  };

  // Bardo da Montanha (Lira — chapéu com pena e alaúde)
  const BARD_GRID = [
    "........yy......",
    "...pppppp.......",
    "..pppppppp......",
    "...hsssssh......",
    "...hsesesh......",
    "...hsssssh......",
    "...mmmmmmm..ll..",
    "..mmmmmmmm.lll..",
    "..smmmmmmslll...",
    "...mmmmmmlll....",
    "....pppppp......",
    "....pp..pp......",
    "....pp..pp......",
    "...ddd..ddd....."
  ];

  const BARD_PALETTE = {
    y: "#ffd166", // pena dourada
    p: "#6b3fa0", // chapéu/calça roxa
    h: "#3b2314",
    s: "#f7cca7",
    e: "#1e1b29",
    m: "#9b5de5", // capa bardo
    l: "#c98a4b", // alaúde
    d: "#261b2e"
  };

  // Chefe Emocional: Sombra do Passado (espectro escuro com olhos brilhantes)
  const BOSS_GRID = [
    ".....kkkkkk.....",
    "...kkkkkkkkkk...",
    "..kkkkkkkkkkkk..",
    ".kkkkkggggkkkkk.",
    ".kkkkggkkggkkkk.",
    ".kkkggggggggkkk.",
    "..kkggkggkggkk..",
    ".kkkkkggggkkkkk.",
    ".kkkkkkkkkkkkkk.",
    "..kkkkkkkkkkkk..",
    ".kkk.kkkkkk.kkk.",
    "..k..kkkkkk..k..",
    ".....kk..kk.....",
    "....k......k...."
  ];

  const BOSS_PALETTE = {
    k: "#1b1429",
    g: "#9d4edd"
  };

  // Coração Pixelado
  const HEART_GRID = [
    ".rr.rr.",
    "rrrrrrr",
    "rrrrrrr",
    ".rrrrr.",
    "..rrr..",
    "...r..."
  ];

  // Exclamação / Dica
  const EXCL_GRID = [
    "..yy..",
    "..yy..",
    "..yy..",
    "......",
    "..yy.."
  ];

  // Gota / Tristeza
  const DROP_GRID = [
    "..bb..",
    ".bbbb.",
    "bbbbbb",
    ".bbbb."
  ];

  // Flores pixeladas
  const FLOWER_GRID = [
    ".pp.yy.",
    "ppppyyy",
    ".pp.yy.",
    "..g.g..",
    "...g..."
  ];

  const MAP = {
    boyfriend: { grid: BOYFRIEND_GRID, palette: BOYFRIEND_PALETTE },
    girlfriend: { grid: GIRLFRIEND_GRID, palette: GIRLFRIEND_PALETTE },
    tavernkeeper: { grid: TAVERNKEEPER_GRID, palette: TAVERNKEEPER_PALETTE },
    traveler: { grid: TRAVELER_GRID, palette: TRAVELER_PALETTE },
    bard: { grid: BARD_GRID, palette: BARD_PALETTE },
    boss: { grid: BOSS_GRID, palette: BOSS_PALETTE }
  };

  function drawCharacter(ctx, key, x, y, scale, flipX = false) {
    const def = MAP[key];
    if (!def) return;
    // Sombra oval no chão
    const w = def.grid[0].length * scale;
    const h = def.grid.length * scale;
    ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
    ctx.fillRect(Math.floor(x + w * 0.15), Math.floor(y + h - scale * 0.7), Math.floor(w * 0.7), Math.ceil(scale * 1.1));
    drawGrid(ctx, def.grid, def.palette, x, y, scale, flipX);
  }

  function drawEmotion(ctx, mood, x, y, scale) {
    if (mood === "love" || mood === "happy") {
      drawGrid(ctx, HEART_GRID, { r: mood === "love" ? "#ff4d6d" : "#ff8fa3" }, x, y, scale);
    } else if (mood === "sad" || mood === "hurt" || mood === "worried") {
      drawGrid(ctx, DROP_GRID, { b: mood === "hurt" ? "#ef476f" : "#64b5f6" }, x, y, scale);
    } else if (mood === "alert") {
      drawGrid(ctx, EXCL_GRID, { y: "#ffd166" }, x, y, scale);
    } else if (mood === "flowers") {
      drawGrid(ctx, FLOWER_GRID, { p: "#ff5d8f", y: "#ffd166", g: "#52b788" }, x, y, scale);
    }
  }

  // Buquê de Margaridas e Lírios (pixel-art para cenas especiais e Cume)
  const BOUQUET_GRID = [
    "....ll....",
    "...lppl...",
    ".wwllylww.",
    "wywllllwyw",
    ".wwggggww.",
    "..gg..gg..",
    "...grrg...",
    "...gppg...",
    "....gg...."
  ];

  const BOUQUET_PALETTE = {
    w: "#ffffff", // pétalas de margarida
    y: "#ffd166", // miolo dourado da margarida / estames
    l: "#fff0f5", // lírio branco-rosado
    p: "#ff9ebb", // detalhe rosa do lírio / laço
    g: "#40916c", // folhas e caules
    r: "#ff5d8f"  // fita do buquê
  };

  function drawBouquet(ctx, x, y, scale) {
    drawGrid(ctx, BOUQUET_GRID, BOUQUET_PALETTE, x, y, scale, false);
  }

  // Renderiza um mini retrato (avatar) para a caixa de diálogo
  function renderPortraitToCanvas(canvas, key) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const def = MAP[key];
    if (!def) {
      // Ícone de montanha para o Narrador
      ctx.fillStyle = "#1b2838";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#8ecae6";
      ctx.beginPath();
      ctx.moveTo(6, 40);
      ctx.lineTo(24, 12);
      ctx.lineTo(42, 40);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(18, 21);
      ctx.lineTo(24, 12);
      ctx.lineTo(30, 21);
      ctx.fill();
      return;
    }

    const scale = 2.6;
    const w = def.grid[0].length * scale;
    const ox = (canvas.width - w) / 2;
    const oy = 4;
    drawGrid(ctx, def.grid, def.palette, ox, oy, scale, false);
  }

  return {
    drawCharacter,
    drawEmotion,
    drawBouquet,
    renderPortraitToCanvas
  };
})();
