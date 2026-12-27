// ============================================================================
// A ESCALADA — Motor Principal do RPG (Telas, Diálogos, Taberna e Fases)
// ============================================================================

window.Escalada = window.Escalada || {};

window.Escalada.App = (function () {
  const { CONFIG, ITEMS, TAVERNS, LEVELS, Audio, Sprites, Renderer, State } = window.Escalada;

  // Referências DOM
  const els = {};

  // Estado da sessão ativa (tela / diálogo / digitação)
  let screen = "title"; // "title" | "map" | "tavern" | "level" | "avalanche" | "ending"
  let selectedNodeId = "level-1";

  // Estado de fase ativa
  let activeLevel = null;
  let levelPhase = "intro"; // "intro" | "scene" | "response" | "outro"
  let sceneIndex = 0;
  let usedItemsInLevel = [];

  // Estado de taberna ativa
  let activeTavern = null;
  let activeNpc = null;

  // Fila de diálogos + efeito typewriter
  let dialogueQueue = [];
  let dialogueCallback = null;
  let typingTimer = null;
  let currentFullText = "";
  let currentDisplayed = "";
  let isTyping = false;

  function cacheDom() {
    const ids = [
      "title-screen", "game-screen", "input-bf", "input-gf",
      "btn-continue", "save-summary", "btn-new-game",
      "hud-level-badge", "hud-level-title", "hud-xp-fill",
      "hud-love-label", "hud-love-val", "hud-love-fill", "hud-risk-val", "hud-risk-fill", "hud-risk-box",
      "btn-inventory", "badge-items", "btn-clues", "badge-clues", "btn-mute", "btn-menu", "btn-back-map",
      "game-canvas", "scene-banner", "scene-banner-title", "scene-banner-sub",
      "toast-banner", "petal-overlay",
      "map-panel", "map-node-list", "map-selected-title", "map-selected-sub", "map-selected-status", "btn-enter-node",
      "dialogue-panel", "portrait-canvas", "speaker-name", "dialogue-text", "dialogue-next-hint",
      "choices-container", "item-bar", "tavern-actions", "tavern-npc-buttons", "btn-leave-tavern",
      "avalanche-panel", "avalanche-text", "btn-retry-level",
      "ending-panel", "ending-bouquet-badge", "ending-rank", "ending-message", "ending-dedication", "ending-stats", "btn-ending-map", "btn-ending-replay",
      "modal-overlay", "modal-title", "modal-body", "btn-close-modal"
    ];
    ids.forEach((id) => {
      els[id] = document.getElementById(id);
    });
  }

  function init() {
    cacheDom();
    Renderer.init(els["game-canvas"]);
    Renderer.setState({
      onNodeTap: (nodeId) => {
        Audio.tap();
        selectMapNode(nodeId);
      },
      onNpcTap: (npcId) => {
        if (screen === "tavern" && !activeNpc) {
          Audio.tap();
          talkToNpc(npcId);
        }
      }
    });

    bindEvents();
    setupTitleScreen();
  }

  function bindEvents() {
    els["btn-continue"].addEventListener("click", () => {
      Audio.tap();
      State.load();
      enterGame();
    });

    els["btn-new-game"].addEventListener("click", () => {
      Audio.tap();
      const bf = (els["input-bf"].value || "").trim() || CONFIG.defaultNames.boyfriend;
      const gf = (els["input-gf"].value || "").trim() || CONFIG.defaultNames.girlfriend;
      State.reset({ boyfriend: bf, girlfriend: gf });
      enterGame();
    });

    els["btn-enter-node"].addEventListener("click", () => {
      Audio.tap();
      enterSelectedNode();
    });

    els["btn-back-map"].addEventListener("click", () => {
      Audio.tap();
      showMapScreen();
    });

    els["btn-leave-tavern"].addEventListener("click", () => {
      Audio.tap();
      if (activeTavern) {
        State.completeNode(activeTavern.id);
      }
      showMapScreen();
    });

    // Tocar na caixa de diálogo acelera o texto ou avança para a próxima fala
    document.getElementById("dialogue-box").addEventListener("click", () => {
      handleDialogueTap();
    });

    els["btn-retry-level"].addEventListener("click", () => {
      Audio.tap();
      State.recoverFromAvalanche();
      updateHud();
      if (activeLevel) {
        startLevel(activeLevel.id);
      } else {
        showMapScreen();
      }
    });

    els["btn-ending-map"].addEventListener("click", () => {
      Audio.tap();
      showMapScreen();
    });

    els["btn-ending-replay"].addEventListener("click", () => {
      Audio.tap();
      const s = State.get();
      State.reset({ boyfriend: s.boyfriendName, girlfriend: s.girlfriendName });
      showMapScreen();
      showToast("Nova escalada iniciada! Boa sorte!");
    });

    // HUD Buttons
    els["btn-inventory"].addEventListener("click", () => {
      Audio.tap();
      openInventoryModal();
    });
    els["btn-clues"].addEventListener("click", () => {
      Audio.tap();
      openCluesModal();
    });
    els["btn-mute"].addEventListener("click", () => {
      const muted = Audio.toggleMute();
      els["btn-mute"].textContent = muted ? "🔇" : "🔊";
    });
    els["btn-menu"].addEventListener("click", () => {
      Audio.tap();
      openSettingsModal();
    });
    els["btn-close-modal"].addEventListener("click", closeModal);
    els["modal-overlay"].addEventListener("click", (e) => {
      if (e.target === els["modal-overlay"]) closeModal();
    });

    // Suporte a teclado no Desktop (Enter/Espaço avança diálogo)
    window.addEventListener("keydown", (e) => {
      if (els["modal-overlay"].classList.contains("open")) {
        if (e.key === "Escape") closeModal();
        return;
      }
      if ((e.key === "Enter" || e.key === " ") && !els["dialogue-panel"].classList.contains("hidden")) {
        if (els["choices-container"].classList.contains("hidden") && els["tavern-actions"].classList.contains("hidden")) {
          e.preventDefault();
          handleDialogueTap();
        }
      }
    });
  }

  // ---- TELA INICIAL ----
  function setupTitleScreen() {
    stopPetalOverlay();
    const saved = State.load();
    if (saved) {
      els["input-bf"].value = saved.boyfriendName;
      els["input-gf"].value = saved.girlfriendName;
      const lvl = State.getEmotionalLevel(saved.xp);
      els["save-summary"].textContent = `NV ${lvl.level} (${lvl.title}) · ❤️ ${saved.love}% · ${saved.completedNodes.length}/${CONFIG.mapNodes.length} etapas`;
      els["btn-continue"].classList.remove("hidden");
    } else {
      els["input-bf"].value = CONFIG.defaultNames.boyfriend;
      els["input-gf"].value = CONFIG.defaultNames.girlfriend;
      els["btn-continue"].classList.add("hidden");
    }
    els["title-screen"].classList.remove("hidden");
    els["game-screen"].classList.add("hidden");
  }

  function enterGame() {
    els["title-screen"].classList.add("hidden");
    els["game-screen"].classList.remove("hidden");
    updateHud();
    showMapScreen();
  }

  // ---- ATUALIZAÇÃO DO HUD ----
  function updateHud() {
    const s = State.get();
    const lvl = State.getEmotionalLevel();

    els["hud-level-badge"].textContent = `${s.boyfriendName} · NV ${lvl.level}`;
    els["hud-level-title"].textContent = lvl.title;
    els["hud-xp-fill"].style.width = `${lvl.progress}%`;

    els["hud-love-label"].textContent = `❤️ ${s.boyfriendName} & ${s.girlfriendName}`;
    els["hud-love-val"].textContent = `${s.love}%`;
    els["hud-love-fill"].style.width = `${s.love}%`;

    els["hud-risk-val"].textContent = `${s.avalancheRisk}%`;
    els["hud-risk-fill"].style.width = `${s.avalancheRisk}%`;

    els["hud-risk-box"].classList.remove("risk-warn", "risk-danger");
    if (s.avalancheRisk >= 70) {
      els["hud-risk-box"].classList.add("risk-danger");
    } else if (s.avalancheRisk >= 40) {
      els["hud-risk-box"].classList.add("risk-warn");
    }

    els["badge-items"].textContent = String(s.items.length);
    els["badge-clues"].textContent = String(s.clues.length);
  }

  function hideAllBottomPanels() {
    els["map-panel"].classList.add("hidden");
    els["dialogue-panel"].classList.add("hidden");
    els["avalanche-panel"].classList.add("hidden");
    els["ending-panel"].classList.add("hidden");
  }

  // ---- MAPA DA MONTANHA ----
  function showMapScreen() {
    stopTyping();
    screen = "map";
    activeLevel = null;
    activeTavern = null;
    activeNpc = null;

    hideAllBottomPanels();
    els["map-panel"].classList.remove("hidden");
    els["btn-back-map"].classList.add("hidden");

    const s = State.get();
    const mappedNodes = CONFIG.mapNodes.map((n, idx) => {
      let status = "locked";
      if (s.completedNodes.includes(n.id)) status = "done";
      else if (idx <= s.unlockedNodeIndex) status = "current";
      return Object.assign({}, n, { status });
    });

    // Seleciona automaticamente o próximo nó pendente (ou o último)
    const currentNode = mappedNodes.find((n) => n.status === "current") || mappedNodes[mappedNodes.length - 1];
    selectedNodeId = currentNode.id;

    Renderer.setState({
      mode: "map",
      mapNodes: mappedNodes,
      bossActive: false,
      showBouquet: false,
      petalMode: false
    });
    stopPetalOverlay();

    els["scene-banner-title"].textContent = "MAPA DA MONTANHA";
    els["scene-banner-sub"].textContent = "Toque em um ponto desbloqueado para escalar";

    renderMapNodePills(mappedNodes);
    selectMapNode(selectedNodeId);
    updateHud();
  }

  function renderMapNodePills(mappedNodes) {
    els["map-node-list"].innerHTML = "";
    mappedNodes.forEach((n) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `map-pill status-${n.status}`;
      btn.dataset.nodeId = n.id;
      const icon = n.status === "done" ? "★" : n.status === "locked" ? "🔒" : n.type === "tavern" ? "☕" : `N${n.number}`;
      btn.innerHTML = `<span class="pill-icon">${icon}</span><span>${n.name}</span>`;
      btn.disabled = n.status === "locked";
      btn.addEventListener("click", () => {
        Audio.tap();
        selectMapNode(n.id);
      });
      els["map-node-list"].appendChild(btn);
    });
  }

  function selectMapNode(nodeId) {
    const s = State.get();
    const idx = CONFIG.mapNodes.findIndex((n) => n.id === nodeId);
    if (idx < 0 || idx > s.unlockedNodeIndex) return;

    selectedNodeId = nodeId;
    const node = CONFIG.mapNodes[idx];
    const isDone = s.completedNodes.includes(node.id);

    els["map-selected-title"].textContent = node.type === "tavern"
      ? `☕ ${node.name}`
      : `🏔️ Nível ${node.number}: ${node.name}`;
    els["map-selected-sub"].textContent = node.subtitle;

    if (isDone) {
      els["map-selected-status"].textContent = node.type === "tavern" ? "Visitada (pode voltar para dicas)" : "Concluído ★ (pode rejogar)";
      els["btn-enter-node"].textContent = node.type === "tavern" ? "Entrar na Taberna" : "Rejogar Nível";
    } else {
      els["map-selected-status"].textContent = node.type === "tavern" ? "Refúgio disponível — fale com os NPCs!" : "Próximo desafio da escalada";
      els["btn-enter-node"].textContent = node.type === "tavern" ? "Entrar no Refúgio" : "Iniciar Escalada";
    }

    // Destaca o pill selecionado
    els["map-node-list"].querySelectorAll(".map-pill").forEach((el) => {
      el.classList.toggle("selected", el.dataset.nodeId === nodeId);
    });
  }

  function enterSelectedNode() {
    const node = CONFIG.mapNodes.find((n) => n.id === selectedNodeId);
    if (!node) return;
    if (node.type === "tavern") {
      startTavern(node.id);
    } else {
      startLevel(node.id);
    }
  }

  // ---- TABERNA / REFÚGIO DA MONTANHA ----
  function startTavern(tavernId) {
    const tavern = TAVERNS[tavernId];
    if (!tavern) return;
    screen = "tavern";
    activeTavern = tavern;
    activeNpc = null;

    hideAllBottomPanels();
    els["dialogue-panel"].classList.remove("hidden");
    els["choices-container"].classList.add("hidden");
    els["item-bar"].classList.add("hidden");
    els["btn-back-map"].classList.remove("hidden");

    els["scene-banner-title"].textContent = tavern.name.toUpperCase();
    els["scene-banner-sub"].textContent = tavern.subtitle;

    syncTavernRenderer();
    els["btn-leave-tavern"].textContent = `🏔️ ${tavern.leaveText}`;

    // Mostra introdução da taberna e depois os botões dos NPCs
    els["tavern-actions"].classList.add("hidden");
    playDialogueQueue(
      [{ speaker: "Narrador", sprite: "narrator", text: tavern.intro }],
      () => {
        showTavernMenu();
      }
    );
  }

  function syncTavernRenderer() {
    if (!activeTavern) return;
    const s = State.get();
    Renderer.setState({
      mode: "tavern",
      bossActive: false,
      tavernNpcs: activeTavern.npcs.map((npc) => ({
        id: npc.id,
        name: npc.name,
        sprite: npc.sprite,
        talked: s.talkedNpcs.includes(npc.id)
      }))
    });
  }

  function showTavernMenu() {
    if (!activeTavern) return;
    activeNpc = null;
    syncTavernRenderer();

    els["choices-container"].classList.add("hidden");
    els["item-bar"].classList.add("hidden");
    els["tavern-actions"].classList.remove("hidden");
    els["dialogue-next-hint"].classList.add("hidden");

    const s = State.get();
    const allTalked = activeTavern.npcs.every((npc) => s.talkedNpcs.includes(npc.id));

    if (allTalked) {
      setDialogueBoxImmediate(
        "Narrador",
        "narrator",
        `Você já ouviu todos os viajantes daqui, ${s.boyfriendName}. Guarde o que eles disseram: quem ama não deixa ${s.girlfriendName} se sentir desvalorizada ou como algo garantido. Toque no botão dourado abaixo para seguir a escalada!`
      );
      els["btn-leave-tavern"].textContent = "🏔️ Seguir para o Próximo Nível ▶";
      els["btn-leave-tavern"].classList.add("pulse-next");
    } else {
      setDialogueBoxImmediate(
        "Narrador",
        "narrator",
        `Com quem ${s.boyfriendName} quer conversar? Toque em um personagem com (!) acima ou escolha abaixo para ouvir conselhos e ganhar Itens de Carinho.`
      );
      els["btn-leave-tavern"].textContent = `🏔️ ${activeTavern.leaveText}`;
      els["btn-leave-tavern"].classList.remove("pulse-next");
    }
    els["tavern-npc-buttons"].innerHTML = "";
    activeTavern.npcs.forEach((npc) => {
      const talked = s.talkedNpcs.includes(npc.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `npc-btn ${talked ? "talked" : "fresh"}`;
      btn.innerHTML = `
        <span class="npc-badge">${talked ? "✓" : "!"}</span>
        <span class="npc-info">
          <strong>${npc.name}</strong>
          <small>${npc.role}</small>
        </span>
      `;
      btn.addEventListener("click", () => {
        Audio.tap();
        talkToNpc(npc.id);
      });
      els["tavern-npc-buttons"].appendChild(btn);
    });
  }

  function talkToNpc(npcId) {
    if (!activeTavern) return;
    const npc = activeTavern.npcs.find((n) => n.id === npcId);
    if (!npc) return;

    activeNpc = npc;
    els["tavern-actions"].classList.add("hidden");

    const s = State.get();
    const alreadyTalked = s.talkedNpcs.includes(npc.id);

    if (alreadyTalked) {
      playDialogueQueue(
        [{ speaker: npc.name, sprite: npc.sprite, text: npc.repeatDialogue }],
        () => showTavernMenu()
      );
      return;
    }

    const lines = [
      { speaker: npc.name, sprite: npc.sprite, text: npc.greeting },
      ...npc.dialogues.map((d) => ({
        speaker: d.speaker,
        sprite: npc.sprite,
        text: d.text
      }))
    ];

    playDialogueQueue(lines, () => {
      State.markNpcTalked(npc.id);
      let rewardMessages = [];

      if (npc.clue) {
        const addedClue = State.addClue({
          id: npc.clue.id,
          title: npc.clue.title,
          text: State.formatText(npc.clue.text)
        });
        if (addedClue) {
          rewardMessages.push(`📖 Nova Pista: ${npc.clue.title}`);
        }
      }

      if (npc.rewardItem && ITEMS[npc.rewardItem]) {
        const addedItem = State.addItem(npc.rewardItem);
        if (addedItem) {
          const item = ITEMS[npc.rewardItem];
          rewardMessages.push(`${item.icon} Item obtido: ${item.name}!`);
          Renderer.spawnFloater(`${item.icon} ${item.name}`, "#ffd166");
        }
      }

      // Pequeno bônus de XP por investigar na taberna + leve redução no risco
      const delta = State.applyDelta({ xp: 10, love: 4, risk: -6 });
      Audio.itemGet();
      Renderer.spawnFloater("+10 XP · -6% Risco", "#72efdd");
      if (delta.leveledUp) {
        Audio.levelUp();
        showToast(`⭐ Subiu para Nível Emocional ${delta.newLevel}!`);
      } else if (rewardMessages.length) {
        showToast(rewardMessages.join(" · "));
      }

      // Se conversou com pelo menos 1 NPC, já marca a taberna como visitada/desbloqueia o próximo nível
      State.completeNode(activeTavern.id);
      updateHud();
      showTavernMenu();
    });
  }

  // ---- FASES / ENCONTROS EMOCIONAIS ----
  function startLevel(levelId) {
    const level = LEVELS[levelId];
    if (!level) return;

    screen = "level";
    activeLevel = level;
    levelPhase = "intro";
    sceneIndex = 0;
    usedItemsInLevel = [];

    hideAllBottomPanels();
    els["dialogue-panel"].classList.remove("hidden");
    els["tavern-actions"].classList.add("hidden");
    els["choices-container"].classList.add("hidden");
    els["item-bar"].classList.add("hidden");
    els["btn-back-map"].classList.remove("hidden");

    els["scene-banner-title"].textContent = level.name.toUpperCase();
    els["scene-banner-sub"].textContent = level.subtitle;

    Renderer.setState({
      mode: "scene",
      palette: level.palette,
      bfMood: "neutral",
      gfMood: "neutral",
      bossActive: !!level.boss,
      bossAlpha: level.boss ? 1 : 0,
      showBouquet: false,
      petalMode: level.id === "level-4"
    });
    stopPetalOverlay();

    const introLines = level.intro.map((line) => ({
      speaker: line.speaker,
      sprite: resolveSpeakerSprite(line.speaker),
      mood: line.mood,
      text: line.text
    }));

    playDialogueQueue(introLines, () => {
      presentCurrentScene();
    });
  }

  function presentCurrentScene() {
    if (!activeLevel) return;
    if (sceneIndex >= activeLevel.scenes.length) {
      playLevelOutro();
      return;
    }

    levelPhase = "scene";
    const scene = activeLevel.scenes[sceneIndex];
    els["scene-banner-sub"].textContent = scene.title;

    Renderer.setState({
      gfMood: scene.gfMood || "neutral",
      bfMood: "neutral",
      bossActive: !!scene.bossActive,
      bossAlpha: scene.bossActive ? (sceneIndex === 0 ? 1 : 0.65) : 0
    });

    els["choices-container"].classList.add("hidden");
    els["item-bar"].classList.add("hidden");

    playDialogueQueue(
      [{
        speaker: scene.prompt.speaker,
        sprite: resolveSpeakerSprite(scene.prompt.speaker),
        text: scene.prompt.text
      }],
      () => {
        renderSceneChoices(scene);
      }
    );
  }

  function renderSceneChoices(scene) {
    els["dialogue-next-hint"].classList.add("hidden");

    // 1. Barra de Itens de Carinho aplicáveis nesta cena
    const s = State.get();
    const usableItems = Object.keys(scene.itemResponses || {}).filter(
      (id) => s.items.includes(id) && !usedItemsInLevel.includes(id)
    );

    els["item-bar"].innerHTML = "";
    if (usableItems.length > 0) {
      els["item-bar"].classList.remove("hidden");
      usableItems.forEach((itemId) => {
        const item = ITEMS[itemId];
        if (!item) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "item-action-btn";
        const iconMarkup = item.svgIcon ? item.svgIcon : `<span>${item.icon}</span>`;
        btn.innerHTML = `<span class="item-sparkle">✨ Usar Carinho:</span> <strong class="item-btn-right">${iconMarkup} ${item.name}</strong>`;
        btn.addEventListener("click", () => {
          Audio.itemGet();
          usedItemsInLevel.push(itemId);
          resolveChoiceOutcome(scene.itemResponses[itemId], true, item.name);
        });
        els["item-bar"].appendChild(btn);
      });
    } else {
      els["item-bar"].classList.add("hidden");
    }

    // 2. Opções de diálogo
    els["choices-container"].innerHTML = "";
    els["choices-container"].classList.remove("hidden");
    scene.choices.forEach((choice) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.innerHTML = `
        <span class="choice-label">${State.formatText(choice.label)}</span>
        <span class="choice-sub">${State.formatText(choice.sublabel)}</span>
      `;
      btn.addEventListener("click", () => {
        resolveChoiceOutcome(choice, false);
      });
      els["choices-container"].appendChild(btn);
    });
  }

  function resolveChoiceOutcome(outcome, usedItem = false, itemName = "") {
    els["choices-container"].classList.add("hidden");
    els["item-bar"].classList.add("hidden");
    levelPhase = "response";

    const isPositive = outcome.risk <= 0;
    let grantedItemObj = null;
    if (outcome.grantItem && ITEMS[outcome.grantItem]) {
      const added = State.addItem(outcome.grantItem);
      grantedItemObj = ITEMS[outcome.grantItem];
      Audio.itemGet();
      if (added) {
        showToast(`🌼 Item Especial conquistado: ${grantedItemObj.name}!`);
        Renderer.spawnFloater(`🌼 ${grantedItemObj.name}!`, "#ffd166");
      }
    } else if (usedItem) {
      showToast(`✨ Usou ${itemName}!`);
    } else if (isPositive) {
      Audio.goodChoice();
    } else {
      Audio.badChoice();
      Renderer.triggerShake(420);
    }

    // Atualiza humor, buquê e pétalas na cena
    Renderer.setState({
      gfMood: outcome.gfMood || "neutral",
      bfMood: outcome.bfMood || "neutral",
      bossAlpha: activeLevel && activeLevel.boss && isPositive ? 0.35 : (activeLevel && activeLevel.boss ? 1 : 0),
      showBouquet: !!outcome.showBouquet,
      petalMode: !!outcome.triggerPetals || (activeLevel && activeLevel.id === "level-4")
    });
    if (outcome.triggerPetals) {
      startPetalOverlay(14);
    }

    // Flutuadores visuais de feedback
    if (outcome.love > 0) Renderer.spawnFloater(`+${outcome.love}% ❤️`, "#ff6b8b");
    else if (outcome.love < 0) Renderer.spawnFloater(`${outcome.love}% ❤️`, "#ef476f");

    if (outcome.risk > 0) Renderer.spawnFloater(`+${outcome.risk}% Risco ❄️`, "#ff9f1c");
    else if (outcome.risk < 0) Renderer.spawnFloater(`${outcome.risk}% Risco ☀️`, "#72efdd");

    if (outcome.xp > 0) Renderer.spawnFloater(`+${outcome.xp} XP`, "#ffd166");

    const result = State.applyDelta({
      xp: outcome.xp || 0,
      love: outcome.love || 0,
      risk: outcome.risk || 0
    });
    updateHud();

    if (result.leveledUp) {
      setTimeout(() => {
        Audio.levelUp();
        showToast(`⭐ Subiu para Nível Emocional ${result.newLevel}!`);
      }, 350);
    }

    const lines = outcome.response.map((line) => ({
      speaker: line.speaker,
      sprite: resolveSpeakerSprite(line.speaker),
      text: line.text
    }));

    playDialogueQueue(lines, () => {
      if (result.avalancheTriggered) {
        triggerAvalanche();
      } else {
        sceneIndex += 1;
        presentCurrentScene();
      }
    });
  }

  function triggerAvalanche() {
    screen = "avalanche";
    Audio.avalanche();
    Renderer.triggerAvalancheVisual();
    stopPetalOverlay();

    hideAllBottomPanels();
    els["avalanche-panel"].classList.remove("hidden");
    els["avalanche-text"].textContent = State.formatText(
      (activeLevel && activeLevel.avalancheMessage) ||
      "A tensão cresceu demais e uma avalanche bloqueou o caminho. Respirem fundo e recomeçem o trecho com mais empatia."
    );
  }

  function playLevelOutro() {
    levelPhase = "outro";
    if (activeLevel.boss) {
      Renderer.setState({ bossActive: false, bossAlpha: 0, gfMood: "love", bfMood: "happy" });
    } else {
      Renderer.setState({ gfMood: "love", bfMood: "happy" });
    }

    const lines = activeLevel.outro.map((line) => ({
      speaker: line.speaker,
      sprite: resolveSpeakerSprite(line.speaker),
      text: line.text
    }));

    playDialogueQueue(lines, () => {
      State.completeNode(activeLevel.id);
      updateHud();

      if (activeLevel.id === "level-4") {
        showEndingScreen();
      } else {
        Audio.levelUp();
        showToast(`🏔️ ${activeLevel.name} concluído! Nova etapa desbloqueada!`);
        showMapScreen();
      }
    });
  }

  // ---- TELA FINAL (O TOPO DA MONTANHA) ----
  function showEndingScreen() {
    screen = "ending";
    Audio.victory();
    hideAllBottomPanels();
    els["ending-panel"].classList.remove("hidden");
    els["btn-back-map"].classList.add("hidden");

    const s = State.get();
    const lvl = State.getEmotionalLevel();
    const hasBouquet = s.items.includes("buque_margaridas_lirios");

    Renderer.setState({
      mode: "scene",
      palette: "summit",
      bfMood: "happy",
      gfMood: "love",
      bossActive: false,
      showBouquet: true,
      petalMode: true
    });
    startPetalOverlay(22);

    els["scene-banner-title"].textContent = "O TOPO DA MONTANHA";
    els["scene-banner-sub"].textContent = `${s.boyfriendName} & ${s.girlfriendName} · Amanhecer Dourado`;

    const bouquetItem = ITEMS.buque_margaridas_lirios;
    els["ending-bouquet-badge"].innerHTML = `${bouquetItem ? bouquetItem.svgIcon : "🌼"} <span>Margaridas &amp; Lírios no Cume</span>`;

    let rank = "🌅 Amanhecer Dourado — Amor Inteiro e Recíproco";
    let msg = `${s.boyfriendName} e ${s.girlfriendName} alcançaram o topo da montanha de mãos dadas, sob uma chuva leve de pétalas de margaridas e lírios. Cada barreira enfrentada ao longo do caminho se transformou em confiança, cuidado e presença real.`;

    if (s.love < 65) {
      rank = "🌤️ Horizonte Sereno — Parceria em Crescimento";
      msg = `${s.boyfriendName} e ${s.girlfriendName} venceram a escalada juntos! Mesmo com ventos frios pelo caminho, a escolha de ouvir, ceder e continuar tentando abriu um novo amanhecer para os dois.`;
    }

    const bouquetNote = hasBouquet
      ? ` Você até lembrou das margaridas e lírios favoritos dela sem que ela precisasse pedir — provando que o verdadeiro carinho vive nos detalhes.`
      : ` Lembre sempre dos pequenos detalhes que fazem os olhos dela brilharem, como margaridas e lírios num dia comum.`;

    els["ending-rank"].textContent = rank;
    els["ending-message"].textContent = msg;
    els["ending-dedication"].textContent =
      `“${s.boyfriendName}, essa montanha só foi vencida porque você finalmente abriu os olhos para o valor imenso que a ${s.girlfriendName} tem. Amar de verdade não é tratar quem está do seu lado como algo garantido — é deixar o passado para trás, prestar atenção em quem ela é, valorizar cada esforço dela e entregar o carinho inteiro que ela merece sem que ela precise implorar.${bouquetNote} Nunca mais deixe a ${s.girlfriendName} duvidar do quanto ela é valiosa pra você.”`;

    els["ending-stats"].innerHTML = `
      <div class="stat-chip"><span>Nível de ${escapeHtml(s.boyfriendName)}</span><strong>NV ${lvl.level} · ${lvl.title}</strong></div>
      <div class="stat-chip"><span>Conexão Final</span><strong>❤️ ${s.love}%</strong></div>
      <div class="stat-chip"><span>Itens de Carinho</span><strong>🎒 ${s.items.length}/${Object.keys(ITEMS).length}</strong></div>
      <div class="stat-chip"><span>Avalanches Superadas</span><strong>❄️ ${s.avalanchesSuffered}</strong></div>
    `;
  }

  // ---- CHUVA LEVE DE PÉTALAS DE MARGARIDAS E LÍRIOS (DOM OVERLAY) ----
  function startPetalOverlay(count = 18) {
    const overlay = els["petal-overlay"];
    if (!overlay) return;
    overlay.innerHTML = "";
    overlay.classList.remove("hidden");

    const daisySvg = `<svg viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges"><rect x="6" y="1" width="4" height="4" fill="#fff"/><rect x="6" y="11" width="4" height="4" fill="#fff"/><rect x="1" y="6" width="4" height="4" fill="#fff"/><rect x="11" y="6" width="4" height="4" fill="#fff"/><rect x="5" y="5" width="6" height="6" fill="#ffd166"/></svg>`;
    const lilySvg = `<svg viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges"><rect x="6" y="1" width="4" height="5" fill="#fff5f8"/><rect x="3" y="5" width="10" height="5" fill="#ffe3ec"/><rect x="5" y="10" width="6" height="4" fill="#ffb3c6"/><rect x="7" y="5" width="2" height="4" fill="#ffd166"/></svg>`;

    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "falling-petal";
      el.innerHTML = i % 2 === 0 ? daisySvg : lilySvg;
      el.style.left = `${(Math.random() * 96).toFixed(1)}%`;
      el.style.setProperty("--dur", `${(6.5 + Math.random() * 5.5).toFixed(2)}s`);
      el.style.setProperty("--delay", `${(Math.random() * 5).toFixed(2)}s`);
      el.style.setProperty("--drift", `${(Math.random() * 50 - 25).toFixed(0)}px`);
      overlay.appendChild(el);
    }
  }

  function stopPetalOverlay() {
    const overlay = els["petal-overlay"];
    if (!overlay) return;
    overlay.classList.add("hidden");
    overlay.innerHTML = "";
  }

  // ---- SISTEMA DE DIÁLOGO & TYPEWRITER ----
  function resolveSpeakerSprite(speaker) {
    if (!speaker) return "narrator";
    if (speaker === "{BF}") return "boyfriend";
    if (speaker === "{GF}") return "girlfriend";
    if (speaker.includes("Sombra")) return "boss";
    if (speaker.includes("Bento")) return "tavernkeeper";
    if (speaker.includes("Helena")) return "traveler";
    if (speaker.includes("Lira")) return "bard";
    return "narrator";
  }

  function playDialogueQueue(lines, onDone) {
    dialogueQueue = lines.slice();
    dialogueCallback = onDone || null;
    nextDialogueLine();
  }

  function nextDialogueLine() {
    if (dialogueQueue.length === 0) {
      const cb = dialogueCallback;
      dialogueCallback = null;
      if (cb) cb();
      return;
    }

    const line = dialogueQueue.shift();
    const speakerLabel = State.formatText(line.speaker || "Narrador");
    const spriteKey = line.sprite || resolveSpeakerSprite(line.speaker);

    if (line.mood && screen === "level") {
      Renderer.setState({ gfMood: line.mood === "boss" ? "worried" : line.mood });
    }

    els["speaker-name"].textContent = speakerLabel;
    Sprites.renderPortraitToCanvas(els["portrait-canvas"], spriteKey);

    startTyping(State.formatText(line.text), spriteKey);
  }

  function startTyping(fullText, spriteKey) {
    stopTyping();
    currentFullText = fullText;
    currentDisplayed = "";
    isTyping = true;
    els["dialogue-text"].textContent = "";
    els["dialogue-next-hint"].classList.add("hidden");

    const pitch = spriteKey === "girlfriend" ? 560 : spriteKey === "boss" ? 190 : 410;
    let idx = 0;

    typingTimer = setInterval(() => {
      idx += 1;
      currentDisplayed = currentFullText.slice(0, idx);
      els["dialogue-text"].textContent = currentDisplayed;
      if (idx % 3 === 0) Audio.blip(pitch);

      if (idx >= currentFullText.length) {
        finishTyping();
      }
    }, 20);
  }

  function finishTyping() {
    stopTyping();
    currentDisplayed = currentFullText;
    els["dialogue-text"].textContent = currentFullText;
    isTyping = false;
    els["dialogue-next-hint"].classList.remove("hidden");
  }

  function stopTyping() {
    if (typingTimer) {
      clearInterval(typingTimer);
      typingTimer = null;
    }
    isTyping = false;
  }

  function setDialogueBoxImmediate(speaker, spriteKey, text) {
    stopTyping();
    els["speaker-name"].textContent = State.formatText(speaker);
    Sprites.renderPortraitToCanvas(els["portrait-canvas"], spriteKey);
    els["dialogue-text"].textContent = State.formatText(text);
  }

  function handleDialogueTap() {
    if (isTyping) {
      finishTyping();
      return;
    }
    // Só avança se não houver escolhas ou menu de taberna abertos esperando clique
    const waitingChoice = !els["choices-container"].classList.contains("hidden");
    const waitingTavern = !els["tavern-actions"].classList.contains("hidden");
    if (!waitingChoice && !waitingTavern) {
      Audio.tap();
      nextDialogueLine();
    }
  }

  // ---- MODAIS (INVENTÁRIO, PISTAS, MENU) ----
  function openModal(title, htmlContent) {
    els["modal-title"].textContent = title;
    els["modal-body"].innerHTML = htmlContent;
    els["modal-overlay"].classList.add("open");
  }

  function closeModal() {
    els["modal-overlay"].classList.remove("open");
  }

  function openInventoryModal() {
    const s = State.get();
    if (s.items.length === 0) {
      openModal(
        "🎒 Itens de Carinho",
        `<p class="empty-msg">Você ainda não conquistou nenhum Item de Carinho.<br><br>Visite as <strong>Tabernas / Refúgios</strong> na montanha e converse com os viajantes para desbloquear gestos que ajudam nas barreiras difíceis!</p>`
      );
      return;
    }

    const cards = s.items.map((id) => {
      const item = ITEMS[id];
      if (!item) return "";
      const iconMarkup = item.svgIcon
        ? item.svgIcon
        : `<span class="modal-card-icon">${item.icon}</span>`;
      return `
        <div class="modal-card ${item.special ? "special-item" : ""}">
          <div class="modal-card-head">
            ${iconMarkup}
            <div>
              <strong>${item.name}</strong>
              <span class="modal-tag">${item.tag}</span>
            </div>
          </div>
          <p>${State.formatText(item.description)}</p>
          <small class="modal-hint">💡 ${State.formatText(item.hint)}</small>
        </div>
      `;
    }).join("");

    openModal(`🎒 Itens de Carinho (${s.items.length}/${Object.keys(ITEMS).length})`, cards);
  }

  function openCluesModal() {
    const s = State.get();
    if (s.clues.length === 0) {
      openModal(
        "📖 Caderno de Pistas",
        `<p class="empty-msg">Nenhuma pista anotada ainda.<br><br>Converse com <strong>Seu Bento</strong>, <strong>Helena</strong> e <strong>Lira</strong> nas Tabernas para aprender como evitar avalanches e fortalecer o relacionamento.</p>`
      );
      return;
    }

    const cards = s.clues.map((c) => `
      <div class="modal-card">
        <strong>📌 ${c.title}</strong>
        <p>${State.formatText(c.text)}</p>
      </div>
    `).join("");

    openModal(`📖 Caderno de Pistas (${s.clues.length})`, cards);
  }

  function openSettingsModal() {
    const s = State.get();
    openModal(
      "⚙️ Menu da Escalada",
      `
        <div class="settings-group">
          <label>Nome do Protagonista (Namorado)</label>
          <input id="modal-bf-name" type="text" maxlength="18" value="${escapeHtml(s.boyfriendName)}" />
          <label>Nome da Acompanhante (Namorada)</label>
          <input id="modal-gf-name" type="text" maxlength="18" value="${escapeHtml(s.girlfriendName)}" />
          <button id="btn-save-names" type="button" class="pixel-btn primary full">Salvar Nomes</button>
        </div>
        <hr class="modal-divider" />
        <div class="settings-actions">
          <button id="btn-go-title" type="button" class="pixel-btn secondary full">Voltar à Tela Inicial</button>
          <button id="btn-reset-save" type="button" class="pixel-btn danger full">Apagar Progresso e Reiniciar</button>
        </div>
      `
    );

    document.getElementById("btn-save-names").addEventListener("click", () => {
      const bf = (document.getElementById("modal-bf-name").value || "").trim() || CONFIG.defaultNames.boyfriend;
      const gf = (document.getElementById("modal-gf-name").value || "").trim() || CONFIG.defaultNames.girlfriend;
      s.boyfriendName = bf;
      s.girlfriendName = gf;
      State.save();
      updateHud();
      closeModal();
      showToast("Nomes atualizados!");
    });

    document.getElementById("btn-go-title").addEventListener("click", () => {
      closeModal();
      setupTitleScreen();
    });

    document.getElementById("btn-reset-save").addEventListener("click", () => {
      if (confirm("Deseja mesmo apagar todo o progresso salvo e começar do Nível 1?")) {
        State.reset({ boyfriend: s.boyfriendName, girlfriend: s.girlfriendName });
        closeModal();
        showMapScreen();
        showToast("Progresso reiniciado.");
      }
    });
  }

  // ---- TOAST DE NOTIFICAÇÃO ----
  let toastTimer = null;
  function showToast(message) {
    els["toast-banner"].textContent = message;
    els["toast-banner"].classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els["toast-banner"].classList.remove("show");
    }, 3200);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }

  return { init };
})();

window.addEventListener("DOMContentLoaded", () => {
  window.Escalada.App.init();
});
