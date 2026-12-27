// ============================================================================
// A ESCALADA — Itens de Carinho (Inventário Emocional do Keven)
// Inclui o item especial "Buquê de Margaridas e Lírios" com SVG pixel-art!
// ============================================================================

window.Escalada = window.Escalada || {};

// Ícone SVG em estilo pixel-art caprichado: Buquê de Margaridas e Lírios
const DAISY_LILY_SVG = `
<svg class="pixel-svg-icon" viewBox="0 0 24 24" width="28" height="28" shape-rendering="crispEdges" aria-hidden="true">
  <!-- Folhas e caules -->
  <rect x="11" y="13" width="2" height="9" fill="#2d6a4f"/>
  <rect x="9" y="14" width="2" height="6" fill="#40916c"/>
  <rect x="13" y="14" width="2" height="6" fill="#40916c"/>
  <rect x="7" y="15" width="3" height="2" fill="#52b788"/>
  <rect x="14" y="15" width="3" height="2" fill="#52b788"/>
  <!-- Laço dourado/rosa do buquê -->
  <rect x="9" y="18" width="6" height="2" fill="#ff758f"/>
  <rect x="10" y="20" width="1" height="2" fill="#ff4d6d"/>
  <rect x="13" y="20" width="1" height="2" fill="#ff4d6d"/>
  <rect x="11" y="18" width="2" height="2" fill="#ffd166"/>

  <!-- Margarida esquerda (pétalas brancas + miolo dourado) -->
  <rect x="5" y="7" width="2" height="2" fill="#ffffff"/>
  <rect x="5" y="11" width="2" height="2" fill="#ffffff"/>
  <rect x="3" y="9" width="2" height="2" fill="#ffffff"/>
  <rect x="7" y="9" width="2" height="2" fill="#ffffff"/>
  <rect x="4" y="8" width="1" height="1" fill="#f1f5f9"/>
  <rect x="7" y="8" width="1" height="1" fill="#f1f5f9"/>
  <rect x="4" y="11" width="1" height="1" fill="#f1f5f9"/>
  <rect x="7" y="11" width="1" height="1" fill="#f1f5f9"/>
  <rect x="5" y="9" width="2" height="2" fill="#ffd166"/>

  <!-- Margarida direita -->
  <rect x="17" y="8" width="2" height="2" fill="#ffffff"/>
  <rect x="17" y="12" width="2" height="2" fill="#ffffff"/>
  <rect x="15" y="10" width="2" height="2" fill="#ffffff"/>
  <rect x="19" y="10" width="2" height="2" fill="#ffffff"/>
  <rect x="17" y="10" width="2" height="2" fill="#ffb703"/>

  <!-- Lírio central (cálice branco-rosado elegante + estames dourados) -->
  <rect x="11" y="2" width="2" height="3" fill="#fff5f8"/>
  <rect x="9" y="4" width="2" height="4" fill="#ffe3ec"/>
  <rect x="13" y="4" width="2" height="4" fill="#ffe3ec"/>
  <rect x="8" y="6" width="2" height="3" fill="#ffffff"/>
  <rect x="14" y="6" width="2" height="3" fill="#ffffff"/>
  <rect x="10" y="7" width="4" height="4" fill="#fff0f5"/>
  <rect x="11" y="5" width="2" height="3" fill="#ffb3c6"/>
  <rect x="10" y="4" width="1" height="2" fill="#ffd166"/>
  <rect x="13" y="4" width="1" height="2" fill="#ffd166"/>
</svg>`.trim();

window.Escalada.ITEMS = {
  chocolate_quente: {
    id: "chocolate_quente",
    name: "Chocolate Quente",
    icon: "☕",
    tag: "Pequeno Detalhe",
    description: "Lembrar exatamente como {GF} gosta da bebida em um dia frio. Prova que {BF} presta atenção nos detalhes.",
    hint: "Ótimo para quebrar o gelo nos desencontros do dia a dia."
  },
  escuta_ativa: {
    id: "escuta_ativa",
    name: "Escuta Ativa",
    icon: "👂",
    tag: "Empatia",
    description: "Ouvir sem interromper, sem se defender e sem tentar consertar tudo na hora — apenas acolher o que {GF} sente.",
    hint: "Reduz drasticamente o risco de avalanche em discussões."
  },
  carta_sincera: {
    id: "carta_sincera",
    name: "Carta Sincera",
    icon: "✉️",
    tag: "Vulnerabilidade",
    description: "Colocar no papel a coragem de assumir os próprios medos sem descontar o passado em {GF}.",
    hint: "Poderosa contra a Sombra do Passado no Vale da Sombra."
  },
  olhar_atento: {
    id: "olhar_atento",
    name: "Olhar Atento",
    icon: "🌟",
    tag: "Observação",
    description: "A sensibilidade de guardar na memória as coisas que fazem os olhos da {GF} brilharem — sem ela precisar repetir.",
    hint: "Ajuda {BF} a demonstrar interesse genuíno na Encosta Fria."
  },
  noite_sem_celular: {
    id: "noite_sem_celular",
    name: "Noite sem Celular",
    icon: "📵",
    tag: "Presença",
    description: "Desligar as distrações do mundo para estar 100% inteiro com {GF}, olhando nos olhos e aproveitando o agora.",
    hint: "Essencial para provar presença real na Encosta Fria e no Cume."
  },
  buque_margaridas_lirios: {
    id: "buque_margaridas_lirios",
    name: "Buquê de Margaridas e Lírios",
    icon: "🌼",
    svgIcon: DAISY_LILY_SVG,
    special: true,
    tag: "As Favoritas da Lana",
    description: "Um buquê delicado de margaridas brancas e lírios perfumados — as flores favoritas da {GF}, colhidas por {BF} porque ele realmente prestou atenção em quem ela é.",
    hint: "Símbolo de quem nota, lembra e surpreende sem precisar ouvir cobrança. Brilha ainda mais no Cume!"
  },
  anel_promessa: {
    id: "anel_promessa",
    name: "Fio de Estrelas",
    icon: "✨",
    tag: "Parceria",
    description: "Um pequeno amuleto da montanha que simboliza escolher um ao outro nos dias épicos e nos dias comuns.",
    hint: "Brilha com força máxima no Cume da Montanha."
  }
};
