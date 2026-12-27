// ============================================================================
// A ESCALADA — Gerenciamento de Estado e Salvamento Automático (localStorage)
// ============================================================================

window.Escalada = window.Escalada || {};

window.Escalada.State = (function () {
  const CONFIG = window.Escalada.CONFIG;

  function createDefaultState(names) {
    return {
      boyfriendName: (names && names.boyfriend) || CONFIG.defaultNames.boyfriend,
      girlfriendName: (names && names.girlfriend) || CONFIG.defaultNames.girlfriend,
      xp: CONFIG.initialStats.xp,
      love: CONFIG.initialStats.love,
      avalancheRisk: CONFIG.initialStats.avalancheRisk,
      unlockedNodeIndex: 0, // Índice máximo desbloqueado em CONFIG.mapNodes
      completedNodes: [],   // IDs dos nós concluídos
      items: [],            // IDs de Itens de Carinho coletados
      clues: [],            // Objetos { id, title, text } coletados
      talkedNpcs: [],       // IDs de NPCs com quem já conversou
      avalanchesSuffered: 0,
      gameCompleted: false
    };
  }

  let current = createDefaultState();

  function load() {
    try {
      const raw = localStorage.getItem(CONFIG.storageKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.xp !== "number") return null;
      current = Object.assign(createDefaultState(), parsed);
      return current;
    } catch (err) {
      console.warn("Não foi possível ler o save:", err);
      return null;
    }
  }

  function save() {
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(current));
    } catch (err) {
      console.warn("Não foi possível salvar progresso:", err);
    }
  }

  function hasSave() {
    try {
      return !!localStorage.getItem(CONFIG.storageKey);
    } catch (_) {
      return false;
    }
  }

  function reset(names) {
    current = createDefaultState(names);
    save();
    return current;
  }

  function get() {
    return current;
  }

  function getEmotionalLevel(xpVal) {
    const xp = xpVal !== undefined ? xpVal : current.xp;
    const levels = CONFIG.emotionalLevels;
    let info = levels[0];
    let next = levels[1] || null;

    for (let i = 0; i < levels.length; i++) {
      if (xp >= levels[i].xpRequired) {
        info = levels[i];
        next = levels[i + 1] || null;
      }
    }

    const baseXp = info.xpRequired;
    const targetXp = next ? next.xpRequired : info.xpRequired;
    const progress = next
      ? Math.min(100, Math.max(0, Math.round(((xp - baseXp) / (targetXp - baseXp)) * 100)))
      : 100;

    return {
      level: info.level,
      title: info.title,
      xp,
      nextXp: next ? next.xpRequired : null,
      progress
    };
  }

  // Aplica mudanças de XP, Amor e Risco de Avalanche; retorna se houve Level Up ou Avalanche
  function applyDelta({ xp = 0, love = 0, risk = 0 }) {
    const prevLevel = getEmotionalLevel().level;

    current.xp = Math.max(0, current.xp + xp);
    current.love = Math.max(0, Math.min(100, current.love + love));
    current.avalancheRisk = Math.max(0, Math.min(100, current.avalancheRisk + risk));

    const newLevel = getEmotionalLevel().level;
    const leveledUp = newLevel > prevLevel;
    const avalancheTriggered = current.avalancheRisk >= 100;

    if (avalancheTriggered) {
      current.avalanchesSuffered += 1;
    }

    save();
    return { leveledUp, newLevel, avalancheTriggered };
  }

  function recoverFromAvalanche() {
    current.avalancheRisk = 25;
    current.love = Math.max(15, current.love - 5);
    save();
  }

  function addItem(itemId) {
    if (!itemId) return false;
    if (!current.items.includes(itemId)) {
      current.items.push(itemId);
      save();
      return true;
    }
    return false;
  }

  function addClue(clueObj) {
    if (!clueObj || !clueObj.id) return false;
    if (!current.clues.some((c) => c.id === clueObj.id)) {
      current.clues.push(clueObj);
      save();
      return true;
    }
    return false;
  }

  function markNpcTalked(npcId) {
    if (!current.talkedNpcs.includes(npcId)) {
      current.talkedNpcs.push(npcId);
      save();
    }
  }

  function completeNode(nodeId) {
    if (!current.completedNodes.includes(nodeId)) {
      current.completedNodes.push(nodeId);
    }
    const idx = CONFIG.mapNodes.findIndex((n) => n.id === nodeId);
    if (idx >= 0 && idx + 1 > current.unlockedNodeIndex) {
      current.unlockedNodeIndex = Math.min(CONFIG.mapNodes.length - 1, idx + 1);
    }
    if (nodeId === "level-4") {
      current.gameCompleted = true;
    }
    save();
  }

  // Substitui {BF} e {GF} pelos nomes atuais
  function formatText(text) {
    if (!text) return "";
    return text
      .replace(/\{BF\}/g, current.boyfriendName)
      .replace(/\{GF\}/g, current.girlfriendName);
  }

  return {
    load,
    save,
    hasSave,
    reset,
    get,
    getEmotionalLevel,
    applyDelta,
    recoverFromAvalanche,
    addItem,
    addClue,
    markNpcTalked,
    completeNode,
    formatText
  };
})();
