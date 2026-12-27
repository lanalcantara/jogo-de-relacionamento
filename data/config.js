// ============================================================================
// A ESCALADA — Configurações Gerais e Nomes dos Personagens
// Protagonista: Keven | Acompanhante: Lana
// ============================================================================

window.Escalada = window.Escalada || {};

window.Escalada.CONFIG = {
  gameTitle: "A ESCALADA",
  gameSubtitle: "Keven & Lana · O Topo da Montanha",
  storageKey: "a_escalada_keven_lana_v2",

  // Nomes dos personagens (também editáveis no menu)
  defaultNames: {
    boyfriend: "Keven",
    girlfriend: "Lana"
  },

  // Títulos de Nível Emocional do Keven conforme o XP sobe
  emotionalLevels: [
    { level: 1, xpRequired: 0,   title: "Viajante Fechado" },
    { level: 2, xpRequired: 35,  title: "Ouvinte Aprendiz" },
    { level: 3, xpRequired: 85,  title: "Coração Aberto" },
    { level: 4, xpRequired: 145, title: "Presença Genuína" },
    { level: 5, xpRequired: 215, title: "Parceiro de Cume" }
  ],

  // Valores iniciais do estado do jogo
  initialStats: {
    xp: 0,
    love: 30,          // 0 a 100 (Nível de Conexão / Amor)
    avalancheRisk: 20  // 0 a 100 (Risco de Avalanche — 100 dispara uma briga!)
  },

  // Nós do Mapa da Montanha (em ordem de subida)
  mapNodes: [
    {
      id: "level-1",
      type: "level",
      number: 1,
      name: "A Base",
      subtitle: "O Desencontro do Dia a Dia",
      x: 0.24,
      y: 0.84,
      palette: "base",
      icon: "tent"
    },
    {
      id: "tavern-1",
      type: "tavern",
      name: "Taberna do Pinheiro",
      subtitle: "Refúgio da Montanha",
      x: 0.68,
      y: 0.69,
      palette: "tavern",
      icon: "tavern"
    },
    {
      id: "level-2",
      type: "level",
      number: 2,
      name: "O Vale da Sombra",
      subtitle: "O Trauma da Ex",
      x: 0.30,
      y: 0.54,
      palette: "shadow",
      icon: "boss"
    },
    {
      id: "tavern-2",
      type: "tavern",
      name: "Cabana da Neblina",
      subtitle: "Refúgio das Estrelas",
      x: 0.72,
      y: 0.40,
      palette: "tavern",
      icon: "tavern"
    },
    {
      id: "level-3",
      type: "level",
      number: 3,
      name: "A Encosta Fria",
      subtitle: "Não se Sentir Amada",
      x: 0.34,
      y: 0.27,
      palette: "frost",
      icon: "peak"
    },
    {
      id: "level-4",
      type: "level",
      number: 4,
      name: "O Cume",
      subtitle: "Fazer Tudo ou Fazer Nada",
      x: 0.56,
      y: 0.13,
      palette: "summit",
      icon: "summit"
    }
  ]
};
