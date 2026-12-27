// ============================================================================
// A ESCALADA — Tabernas, Refúgios e NPCs (Investigação Emocional)
// Os NPCs trazem conselhos reais e PISTAS SUTIS sobre o que a Lana ama
// (como margaridas e lírios!) para o Keven prestar atenção e lembrar depois.
// ============================================================================

window.Escalada = window.Escalada || {};

window.Escalada.TAVERNS = {
  "tavern-1": {
    id: "tavern-1",
    name: "Taberna do Pinheiro",
    subtitle: "Refúgio da Primeira Encosta",
    intro: "O cheiro de lenha queimando e canela envolve vocês dois. {GF} senta perto da lareira para aquecer as mãos enquanto alguns viajantes experientes acenam para {BF} no balcão.",
    leaveText: "Sair para a Trilha",
    npcs: [
      {
        id: "bento_1",
        name: "Seu Bento",
        role: "Taverneiro Sábio",
        sprite: "tavernkeeper",
        greeting: "Bem-vindo, {BF}. Vejo a neve nos seus ombros… e um peso ainda maior nos seus olhos.",
        dialogues: [
          {
            speaker: "Seu Bento",
            text: "Muita gente acha que avalanches começam por causa de uma única tempestade. Mentira. Elas começam por pequenas camadas de gelo ignoradas."
          },
          {
            speaker: "Seu Bento",
            text: "Quando {GF} te conta algo que a machucou, ela não quer um advogado se defendendo. Ela quer sentir que você enxerga o valor dela e que ela não está lutando por esse relacionamento sozinha."
          },
          {
            speaker: "Seu Bento",
            text: "Leve isto com você antes de entrar no Vale da Sombra. Ouvir com o coração aberto salva qualquer escalada."
          }
        ],
        clue: {
          id: "clue_escuta",
          title: "O Segredo das Avalanches",
          text: "Não responda na defensiva. Validar o que {GF} sente antes de se explicar derruba o Risco de Avalanche."
        },
        rewardItem: "escuta_ativa",
        repeatDialogue: "Lembre-se, {BF}: ouvir para entender, não para rebater. O Vale da Sombra testa a coragem de quem ainda segura o passado."
      },
      {
        id: "helena_1",
        name: "Helena",
        role: "Viajante Experiente",
        sprite: "traveler",
        greeting: "Você vai subir pelo Vale da Sombra? Já vi muitos escaladores travarem lá…",
        dialogues: [
          {
            speaker: "Helena",
            text: "Lá em cima ecoa uma frase perigosa: 'Eu não consigo mais ser como era antes porque me machucaram no passado'."
          },
          {
            speaker: "Helena",
            text: "Escuta bem, {BF}: proteger o próprio coração é humano. Mas fazer {GF} pagar uma conta que outra pessoa deixou é injusto demais com quem só quer te amar inteiro."
          },
          {
            speaker: "Helena",
            text: "Pegue este papel e esta caneta. Às vezes, escrever a verdade tira o monstro da cabeça e transforma medo em honestidade."
          }
        ],
        clue: {
          id: "clue_passado",
          title: "A Armadilha do Passado",
          text: "No Vale da Sombra, pare de dizer 'eu não consigo mais'. Assuma a responsabilidade de escolher o presente com {GF}."
        },
        rewardItem: "carta_sincera",
        repeatDialogue: "Quem ama hoje não tem culpa das cicatrizes de ontem. Use a Carta Sincera quando a sombra apertar!"
      },
      {
        id: "lira_1",
        name: "Lira",
        role: "Bardo da Montanha",
        sprite: "bard",
        greeting: "♪ Um acorde quente para corações que sobem no frio… Sabe o que reparei enquanto afinava meu alaúde, {BF}?",
        dialogues: [
          {
            speaker: "Lira",
            text: "Enquanto você tirava a neve das botas, {GF} ficou olhando um desenho antigo na parede da taberna. Ela sorriu baixinho e comentou que rosas são bonitas, mas que nada ganha da leveza das margaridas…"
          },
          {
            speaker: "Lira",
            text: "O amor mora nesses detalhes que passam despercebidos por quem vive com pressa. Quem presta atenção no que faz os olhos de {GF} brilharem nunca fica sem saber como aquecer o coração dela."
          },
          {
            speaker: "Lira",
            text: "Toma também este chocolate quente que preparei para vocês. Pequenos gestos espontâneos derretem grandes distâncias."
          }
        ],
        clue: {
          id: "clue_detalhes",
          title: "Um Detalhe na Parede",
          text: "Lira comentou que {GF} sorriu ao falar de flores simples e leves — bem diferente dos clichês comuns. Vale guardar na memória!"
        },
        rewardItem: "chocolate_quente",
        repeatDialogue: "♪ Ela disse que nada supera a leveza das margaridas… Guarde os pequenos comentários de {GF} no coração, {BF}!"
      }
    ]
  },

  "tavern-2": {
    id: "tavern-2",
    name: "Cabana da Neblina",
    subtitle: "Refúgio antes da Encosta Fria",
    intro: "Vocês venceram o Vale da Sombra! O ar está mais fino aqui em cima, mas a cabana brilha com lanternas douradas. O vento lá fora uiva — a Encosta Fria exige iniciativa e atenção de verdade.",
    leaveText: "Continuar Subida",
    npcs: [
      {
        id: "bento_2",
        name: "Seu Bento",
        role: "Taverneiro Sábio",
        sprite: "tavernkeeper",
        greeting: "Olha só quem chegou até a Cabana da Neblina! Você parece mais leve, {BF}.",
        dialogues: [
          {
            speaker: "Seu Bento",
            text: "Superar o passado foi gigante. Agora vem o trecho onde muitos tropeçam por comodismo: a Encosta Fria."
          },
          {
            speaker: "Seu Bento",
            text: "Não há nada mais doloroso numa montanha do que dar o melhor de si por alguém e sentir que essa pessoa não te dá o devido valor — que ela distribui simpatia pra todo mundo lá fora, mas deixa quem a ama no escuro e implorando pelo mínimo."
          },
          {
            speaker: "Seu Bento",
            text: "Guarde o celular no fundo da mochila. Estar presente de corpo e alma vale mais do que qualquer discurso."
          }
        ],
        clue: {
          id: "clue_presenca",
          title: "Iniciativa sem Cobrança",
          text: "Na Encosta Fria, antecipe o carinho: surpreenda, elogie e guarde as distrações antes que {GF} precise pedir."
        },
        rewardItem: "noite_sem_celular",
        repeatDialogue: "Quando {GF} não precisa pedir para ser notada, o gelo derrete antes mesmo de virar tempestade."
      },
      {
        id: "helena_2",
        name: "Helena",
        role: "Viajante Experiente",
        sprite: "traveler",
        greeting: "Você encarou a Sombra de frente, {BF}! Poucos têm essa coragem.",
        dialogues: [
          {
            speaker: "Helena",
            text: "Logo na entrada da Encosta Fria existe uma clareira aquecida por nascentes onde crescem vários tipos de flores — rosas vermelhas, girassóis, margaridas e lírios."
          },
          {
            speaker: "Helena",
            text: "Mais cedo, tomando chá aqui perto do fogo, {GF} me contou com um brilho lindo no olhar que o perfume suave dos lírios, juntos com margaridas, é a coisa que mais a faz se sentir especial."
          },
          {
            speaker: "Helena",
            text: "Não vou montar nenhum buquê por você, {BF} — a graça é você lembrar sozinho lá na frente! Leve este Olhar Atento com você."
          }
        ],
        clue: {
          id: "clue_flores_favoritas",
          title: "A Clareira da Encosta",
          text: "Antes de enfrentar o frio da próxima fase, há uma clareira cheia de flores diferentes. Preste atenção no que Lira e Helena revelaram sobre o gosto da {GF}!"
        },
        rewardItem: "olhar_atento",
        repeatDialogue: "Na clareira lá fora você vai poder escolher flores para {GF}. Pense bem no que faz os olhos dela brilharem — não pegue qualquer opção genérica!"
      },
      {
        id: "lira_2",
        name: "Lira",
        role: "Bardo da Montanha",
        sprite: "bard",
        greeting: "♪ O Cume já pode ser visto entre as nuvens! Sente a luz mudando, {BF}?",
        dialogues: [
          {
            speaker: "Lira",
            text: "No topo da montanha existe um enigma antigo: 'Fazer tudo ou fazer nada'."
          },
          {
            speaker: "Lira",
            text: "Amar é ter disposição para viver grandes aventuras juntos… mas também achar paz absoluta em simplesmente existir lado a lado com {GF}, sem pressa, fazendo nada."
          },
          {
            speaker: "Lira",
            text: "Fique com este Fio de Estrelas. Entregue no Cume quando sentir que a parceria de vocês é inteira."
          }
        ],
        clue: {
          id: "clue_cume",
          title: "Fazer Tudo ou Fazer Nada",
          text: "No Cume, mostre que sua felicidade não depende do roteiro perfeito — e sim da companhia de {GF} em qualquer momento."
        },
        rewardItem: "anel_promessa",
        repeatDialogue: "♪ Quando estar junto basta, qualquer lugar do mundo vira o topo da montanha."
      }
    ]
  }
};
