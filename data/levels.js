// ============================================================================
// A ESCALADA — Os 4 Níveis da Montanha (Keven & Lana)
//
// Recursos especiais nas escolhas:
// - `grantItem`: desbloqueia um Item de Carinho na hora (ex: buque_margaridas_lirios)
// - `triggerPetals`: ativa chuva suave de pétalas de margaridas e lírios na tela!
// - `showBouquet`: exibe o buquê pixel-art de margaridas e lírios no Canvas!
// ============================================================================

window.Escalada = window.Escalada || {};

window.Escalada.LEVELS = {
  // --------------------------------------------------------------------------
  // NÍVEL 1 — A BASE (O Desencontro do Dia a Dia)
  // --------------------------------------------------------------------------
  "level-1": {
    id: "level-1",
    number: 1,
    name: "Nível 1: A Base",
    subtitle: "O Desencontro do Dia a Dia",
    palette: "base",
    boss: false,
    avalancheMessage: "Os pequenos desencontros viraram uma discussão cansativa na neve. {GF} cruzou os braços em silêncio e o clima congelou. {BF} e {GF} precisaram recuar até o acampamento base para respirar e tentar de novo com mais calma.",
    intro: [
      {
        speaker: "Narrador",
        mood: "neutral",
        text: "A trilha começa fria e cinzenta. A montanha à frente de {BF} e {GF} parece infinita — mas o primeiro obstáculo não é o gelo, e sim o jeito diferente como vocês dois encaram o dia a dia."
      },
      {
        speaker: "{GF}",
        mood: "sad",
        text: "{BF}… eu passei o dia inteiro tentando organizar nossas coisas para essa viagem, e parece que você nem notou. Quando eu falo o que me incomoda, você só diz que eu estou exagerando."
      }
    ],
    scenes: [
      {
        id: "l1_s1",
        title: "Barreira 1: Jeitos Diferentes",
        gfMood: "worried",
        prompt: {
          speaker: "{GF}",
          text: "O que funciona pra você nem sempre funciona pra mim, {BF}. Você prefere resolver tudo correndo e calado; eu preciso conversar e sentir que estamos decidindo juntos."
        },
        itemResponses: {
          chocolate_quente: {
            xp: 25,
            love: 18,
            risk: -18,
            gfMood: "happy",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Espera… antes de a gente se estressar, toma aqui. Fiz do jeitinho que você gosta. Vamos sentar cinco minutos e conversar com calma?" },
              { speaker: "{GF}", text: "Você lembrou até da canela… Obrigada, {BF}. Só de você parar para me ouvir já tira um peso enorme de mim." }
            ]
          },
          escuta_ativa: {
            xp: 25,
            love: 16,
            risk: -20,
            gfMood: "happy",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Você tem razão, {GF}. Eu vou parar de tentar atropelar tudo e só te ouvir de verdade agora. Me conta o que funcionaria melhor pra você." },
              { speaker: "{GF}", text: "É só isso que eu queria… sentir que meu ritmo também importa pra você." }
            ]
          }
        },
        choices: [
          {
            label: "Ceder e ouvir o jeito dela",
            sublabel: "“Me desculpa, {GF}. Vamos fazer no ritmo em que nós dois fiquemos bem.”",
            xp: 20,
            love: 14,
            risk: -12,
            gfMood: "happy",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Me desculpa por te apressar, {GF}. O meu jeito não é o único certo. Me mostra como você pensou em fazer — eu quero construir isso junto com você." },
              { speaker: "{GF}", text: "Obrigada por não brigar comigo por isso… Quando você cede um pouco, eu sinto que somos um time." }
            ]
          },
          {
            label: "Dizer que ela complica demais",
            sublabel: "“Pra que tanto drama? Do meu jeito é muito mais rápido.”",
            xp: 5,
            love: -12,
            risk: 35,
            gfMood: "hurt",
            bfMood: "worried",
            response: [
              { speaker: "{BF}", text: "Nossa, {GF}, você complica tudo! Do meu jeito a gente resolve em dois minutos sem precisar de reunião." },
              { speaker: "{GF}", text: "Viu? É exatamente disso que eu estou falando. Pra você tudo que eu sinto vira 'drama'…" }
            ]
          },
          {
            label: "Ficar calado e mudar de assunto",
            sublabel: "“Tá bom, tá bom, vamos logo antes que escureça.”",
            xp: 8,
            love: -6,
            risk: 22,
            gfMood: "sad",
            bfMood: "neutral",
            response: [
              { speaker: "{BF}", text: "Tá bom, não vamos discutir agora. Vamos andar logo que está esfriando." },
              { speaker: "{GF}", text: "Engolir o assunto não faz ele sumir, {BF}… só deixa a trilha mais pesada." }
            ]
          }
        ]
      },
      {
        id: "l1_s2",
        title: "Barreira 2: Os Pequenos Detalhes",
        gfMood: "sad",
        prompt: {
          speaker: "{GF}",
          text: "Mais cedo eu arrumei o cabelo diferente e coloquei esse cachecol que você disse que gostava. Você passou quase duas horas do meu lado e não falou nada…"
        },
        itemResponses: {
          chocolate_quente: {
            xp: 25,
            love: 18,
            risk: -15,
            gfMood: "love",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Eu fui distraído mesmo… Mas olha pra você agora, {GF}: você está linda com esse cachecol e esse sorriso ilumina tudo. Toma esse chocolate quente pra me perdoar?" },
              { speaker: "{GF}", text: "Agora sim! Hahaha. Não custa nada olhar pra mim de vez em quando, né?" }
            ]
          }
        },
        choices: [
          {
            label: "Olhar nos olhos e reparar de verdade",
            sublabel: "“Errei por estar distraído. Você está linda — e eu quero prestar mais atenção.”",
            xp: 22,
            love: 15,
            risk: -14,
            gfMood: "love",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Desculpa estar no piloto automático, {GF}. Olhando pra você agora… esse cachecol realçou seus olhos e você está maravilhosa. Vou treinar meu olhar pra nunca te deixar invisível." },
              { speaker: "{GF}", text: "Obrigada por assumir sem dar desculpa. Eu só queria me sentir enxergada por você, {BF}." }
            ]
          },
          {
            label: "Se justificar dizendo que é desligado mesmo",
            sublabel: "“Você sabe que eu não reparo, não é por mal.”",
            xp: 6,
            love: -8,
            risk: 28,
            gfMood: "hurt",
            bfMood: "worried",
            response: [
              { speaker: "{BF}", text: "Poxa, você sabe como eu sou desligado pra essas coisas! Não significa que eu não goste de você." },
              { speaker: "{GF}", text: "'Eu sou assim mesmo' machuca, {BF}. Porque parece que você nem quer tentar melhorar por mim." }
            ]
          },
          {
            label: "Fazer uma piada para fugir do assunto",
            sublabel: "“Eita, começou a prova surpresa de namorado?”",
            xp: 4,
            love: -14,
            risk: 38,
            gfMood: "hurt",
            bfMood: "worried",
            response: [
              { speaker: "{BF}", text: "Ih, começou a prova surpresa? Fala logo a resposta certa vai!" },
              { speaker: "{GF}", text: "Não é uma prova, {BF}. É só vontade de ser notada por quem eu amo…" }
            ]
          }
        ]
      }
    ],
    outro: [
      {
        speaker: "Narrador",
        mood: "happy",
        text: "A neblina da base se abre um pouco. {BF} percebeu que ceder nos pequenos detalhes não o diminui — fortalece os dois."
      },
      {
        speaker: "{GF}",
        mood: "happy",
        text: "Olha ali na frente, {BF}! As luzes da Taberna do Pinheiro estão acesas. Vamos descansar um pouco e conversar com o pessoal antes de enfrentar o Vale?"
      }
    ]
  },

  // --------------------------------------------------------------------------
  // NÍVEL 2 — O VALE DA SOMBRA (O Trauma da Ex — Chefe Emocional!)
  // --------------------------------------------------------------------------
  "level-2": {
    id: "level-2",
    number: 2,
    name: "Nível 2: O Vale da Sombra",
    subtitle: "O Trauma da Ex",
    palette: "shadow",
    boss: true,
    bossName: "A Sombra do Passado",
    avalancheMessage: "O fantasma do passado tomou conta da conversa. {GF} se sentiu comparada e rejeitada por erros que ela nunca cometeu. Uma avalanche de mágoa obrigou {BF} e {GF} a recuar até a entrada do Vale.",
    intro: [
      {
        speaker: "Narrador",
        mood: "worried",
        text: "O céu escurece em tons de violeta e cinza. Entre as rochas, uma névoa gelada toma forma — é a Sombra do Passado, feita de mágoas antigas que {BF} ainda carrega na mochila."
      },
      {
        speaker: "Sombra do Passado",
        mood: "boss",
        text: "“Lembra quando você se entregou antes e se machucou, {BF}? Feche o coração agora. Diga que você não consegue mais ser como era antes…”"
      },
      {
        speaker: "{GF}",
        mood: "sad",
        text: "{BF}… toda vez que a gente se aproxima de verdade, você levanta esse muro. Você me olha como se estivesse esperando eu te ferir igual ela fez."
      }
    ],
    scenes: [
      {
        id: "l2_s1",
        title: "Chefe Emocional: A Desculpa do Passado",
        gfMood: "hurt",
        bossActive: true,
        prompt: {
          speaker: "Sombra do Passado",
          text: "“Se você se abrir de novo, vai sofrer! Diga a {GF} que você mudou, que seu jeito frio agora é culpa do que você viveu antes!”"
        },
        itemResponses: {
          carta_sincera: {
            xp: 35,
            love: 22,
            risk: -24,
            gfMood: "love",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Eu escrevi isto porque às vezes minha voz trava: eu tive medo sim, {GF}. Mas a culpa não é sua. Eu não quero mais usar meu passado como desculpa pra te dar metade de mim." },
              { speaker: "{GF}", text: "Ler isso muda tudo, {BF}… Eu não quero que você finja que nunca doeu. Eu só quero que você me deixe caminhar com você no hoje." },
              { speaker: "Narrador", text: "A Sombra do Passado recua, enfraquecida pela honestidade de {BF}!" }
            ]
          },
          escuta_ativa: {
            xp: 28,
            love: 16,
            risk: -20,
            gfMood: "happy",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Me conta como você se sente quando eu me fecho assim, {GF}. Eu quero ouvir sem me esconder atrás da minha história antiga." },
              { speaker: "{GF}", text: "Eu me sinto punida por algo que eu não fiz… Mas te ouvir dizer isso agora me dá esperança de verdade." }
            ]
          }
        },
        choices: [
          {
            label: "Enfrentar o medo e separar passado de presente",
            sublabel: "“Eu me machuquei antes, mas você não é ela, {GF}. Eu escolho me abrir pra você.”",
            xp: 28,
            love: 18,
            risk: -16,
            gfMood: "happy",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Eu tenho cicatrizes, {GF}, não vou mentir. Mas você nunca me deu motivo pra duvidar de você. Eu não quero mais deixar minha ex ditar como eu te amo hoje." },
              { speaker: "{GF}", text: "Obrigada por finalmente olhar pra mim — e não pro fantasma de quem já foi embora." }
            ]
          },
          {
            label: "Ceder à Sombra: “Não consigo mais ser como antes”",
            sublabel: "“Eu já sofri demais, você precisa aceitar que hoje eu sou mais frio.”",
            xp: 5,
            love: -18,
            risk: 45,
            gfMood: "hurt",
            bfMood: "worried",
            response: [
              { speaker: "{BF}", text: "Eu já te expliquei: eu não consigo mais ser carinhoso como eu era antes. O passado me travou, você tem que entender." },
              { speaker: "{GF}", text: "Então a sua ex levou a melhor versão de você, e pra mim sobrou só a sobra com medo? Isso parte meu coração, {BF}…" }
            ]
          },
          {
            label: "Falar mal da ex para tentar justificar",
            sublabel: "“Se você soubesse tudo que ela me fez passar…”",
            xp: 6,
            love: -14,
            risk: 36,
            gfMood: "sad",
            bfMood: "worried",
            response: [
              { speaker: "{BF}", text: "Você não tem ideia do quanto ela me destruiu. Toda vez que lembro daquilo eu travo." },
              { speaker: "{GF}", text: "Enquanto ela ainda ocupa tanto espaço nas nossas conversas, não sobra espaço pra nós dois." }
            ]
          }
        ]
      },
      {
        id: "l2_s2",
        title: "Golpe Final: Escolher Seguir em Frente",
        gfMood: "worried",
        bossActive: true,
        prompt: {
          speaker: "Sombra do Passado",
          text: "“Se você deixar a armadura cair agora, vai ficar vulnerável! Você tem certeza de que quer deixar o passado para trás, {BF}?”"
        },
        itemResponses: {
          carta_sincera: {
            xp: 35,
            love: 20,
            risk: -22,
            gfMood: "love",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Tenho certeza absoluta. {GF}, eu deixo esse peso aqui no vale. Daqui pra frente, minha história é com você, de peito aberto." },
              { speaker: "Narrador", text: "A Sombra do Passado se desfaz em poeira de luz! Uma brisa morna varre o vale." }
            ]
          }
        },
        choices: [
          {
            label: "Largar a armadura e segurar a mão da Lana",
            sublabel: "“Prefiro arriscar amar inteiro do que perder você por medo.”",
            xp: 30,
            love: 20,
            risk: -20,
            gfMood: "love",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Eu prefiro ser vulnerável com você do que continuar protegido e sozinho. Eu escolho o nosso presente, {GF}. De verdade." },
              { speaker: "{GF}", text: "Você conseguiu… O ar até ficou mais leve! Eu estou aqui com você, {BF}." },
              { speaker: "Narrador", text: "A Sombra do Passado se dissipa completamente!" }
            ]
          },
          {
            label: "Prometer mudar 'um dia', sem compromisso",
            sublabel: "“Quem sabe com o tempo isso passa, não me pressiona.”",
            xp: 8,
            love: -10,
            risk: 32,
            gfMood: "sad",
            bfMood: "worried",
            response: [
              { speaker: "{BF}", text: "Olha, um dia isso melhora, só para de me cobrar agora." },
              { speaker: "{GF}", text: "O tempo sozinho não cura o que você escolhe continuar alimentando, {BF}…" }
            ]
          }
        ]
      }
    ],
    outro: [
      {
        speaker: "Narrador",
        mood: "happy",
        text: "{BF} venceu o Vale da Sombra! O peso antigo ficou para trás e seu coração subiu de nível."
      },
      {
        speaker: "{GF}",
        mood: "love",
        text: "Eu tenho muito orgulho da coragem que você teve aqui, {BF}. Vamos até a Cabana da Neblina antes de subir a Encosta Fria?"
      }
    ]
  },

  // --------------------------------------------------------------------------
  // NÍVEL 3 — A ENCOSTA FRIA (Não se Sentir Amada + As Flores Favoritas da Lana!)
  // --------------------------------------------------------------------------
  "level-3": {
    id: "level-3",
    number: 3,
    name: "Nível 3: A Encosta Fria",
    subtitle: "Não se Sentir Amada",
    palette: "frost",
    boss: false,
    avalancheMessage: "O vento gelado da indiferença cresceu demais. {GF} sentiu que estava carregando o romance sozinha e chorou na neve. Vocês recuaram para a base da encosta para recomeçar com iniciativa real.",
    intro: [
      {
        speaker: "Narrador",
        mood: "worried",
        text: "O vento corta a encosta com flocos de neve gelada. {BF} e {GF} já superaram o passado, mas agora surge outro perigo: o frio da rotina onde ela sente que precisa pedir pelo mínimo."
      },
      {
        speaker: "{GF}",
        mood: "sad",
        text: "{BF}… eu me esforço tanto por nós dois, me importo com cada detalhe seu, e muitas vezes sinto que você simplesmente não me dá o devido valor. Como se meu amor já estivesse garantido e você não precisasse mais fazer questão de mim."
      }
    ],
    scenes: [
      {
        id: "l3_s1",
        title: "Momento Decisivo: A Clareira das Flores",
        gfMood: "sad",
        prompt: {
          speaker: "Narrador",
          text: "Antes que o vento piore, {BF} avista a pequena clareira termal da encosta cheia de flores vivas. {GF} disse que detesta ter que pedir para receber um gesto de carinho. Esta é a chance de surpreendê-la mostrando que você realmente conhece quem ela é — o que você faz?"
        },
        itemResponses: {},
        choices: [
          {
            label: "Pegar rosas vermelhas comuns",
            sublabel: "“Rosas vermelhas são o clássico, toda namorada gosta, né?”",
            xp: 8,
            love: -10,
            risk: 26,
            gfMood: "sad",
            bfMood: "worried",
            response: [
              { speaker: "{BF}", text: "Trouxe umas rosas vermelhas pra você, {GF}. Achei que ia gostar." },
              { speaker: "{GF}", text: "Obrigada pelo gesto, {BF}… mas é meio triste perceber que você pegou a opção mais genérica possível. Eu já falei tantas vezes das flores que eu realmente amo…" }
            ]
          },
          {
            label: "Montar um Buquê de Margaridas e Lírios",
            sublabel: "“Lembrei exatamente das flores que fazem os olhos da {GF} brilharem!”",
            xp: 40,
            love: 28,
            risk: -28,
            gfMood: "love",
            bfMood: "happy",
            grantItem: "buque_margaridas_lirios",
            triggerPetals: true,
            showBouquet: true,
            response: [
              { speaker: "{BF}", text: "Antes que você precise pedir mais uma vez… eu colhi isto pensando só em você, {GF}. Margaridas pela sua leveza e lírios porque eu sei o quanto você ama o perfume deles." },
              { speaker: "Narrador", text: "Pétalas brancas e douradas dançam no ar gelado enquanto {GF} segura o Buquê de Margaridas e Lírios junto ao peito!" },
              { speaker: "{GF}", text: "{BF}… você lembrou das minhas favoritas?! Margaridas e lírios… Você não imagina o quanto é bom finalmente me sentir valorizada e notada de verdade, sem precisar implorar nem cobrar o mínimo. Meu coração até aqueceu inteiro!" }
            ]
          },
          {
            label: "Pegar uns girassóis aleatórios às pressas",
            sublabel: "“Qualquer flor bonita já conta como surpresa.”",
            xp: 6,
            love: -8,
            risk: 22,
            gfMood: "worried",
            bfMood: "neutral",
            response: [
              { speaker: "{BF}", text: "Olha, peguei essas aqui rapidinho no caminho pra você não dizer que eu nunca trago nada." },
              { speaker: "{GF}", text: "'Pra você não dizer que eu nunca trago nada'… {BF}, eu não quero um gesto feito pra cumprir tabela. Eu quero sentir que você presta atenção em quem eu sou." }
            ]
          },
          {
            label: "Não levar nada — seguir subindo logo",
            sublabel: "“Pra que flor nesse frio? Eu já estou aqui com você!”",
            xp: 4,
            love: -18,
            risk: 42,
            gfMood: "hurt",
            bfMood: "worried",
            response: [
              { speaker: "{BF}", text: "Ah, flor nesse frio só atrapalha a subida. Eu já estou aqui do seu lado, isso já basta." },
              { speaker: "{GF}", text: "Estar perto de corpo mas ausente de gesto faz a gente se sentir sozinha acompanhada, {BF}…" }
            ]
          }
        ]
      },
      {
        id: "l3_s2_tech",
        title: "Barreira 2: Transparência e Prioridade",
        gfMood: "hurt",
        prompt: {
          speaker: "{GF}",
          text: "{BF}… precisa sair do meu peito uma coisa que me machuca faz tempo. Você tem várias amigas da área de tech — a mesma área que eu — mas eu nem sei quem a maioria delas é. E o que mais dói é ver você super simpático, solícito e atencioso com todas elas, enquanto eu fico de fora da sua rotina sem me sentir sua prioridade."
        },
        itemResponses: {
          escuta_ativa: {
            xp: 34,
            love: 24,
            risk: -24,
            gfMood: "love",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Obrigado por ser sincera comigo, {GF}. Eu não vou me defender nem te chamar de exagerada. Você tem todo direito de querer transparência — vou te incluir na minha rotina, te apresentar quem convive comigo e garantir que a minha melhor atenção seja sempre sua." },
              { speaker: "{GF}", text: "Não é sobre proibir você de ter amizades, {BF}… é sobre me sentir segura, incluída e tratada como prioridade. Te ouvir assumir isso sem brigar comigo muda tudo." }
            ]
          },
          olhar_atento: {
            xp: 34,
            love: 24,
            risk: -24,
            gfMood: "love",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Caiu a ficha agora, {GF}. Não faz nenhum sentido eu distribuir simpatia e atenção pra todo mundo na área de tech e deixar justamente você — que caminha comigo e é incrível — se sentindo de fora. A partir de hoje, transparência total e você em primeiro lugar." },
              { speaker: "{GF}", text: "Era só essa segurança e esse respeito que eu precisava sentir de você, {BF}…" }
            ]
          }
        },
        choices: [
          {
            label: "Ficar na defensiva: “Você está com ciúme à toa!”",
            sublabel: "“São só colegas de tech, eu sou simpático com todo mundo. Não posso nem conversar?”",
            xp: 4,
            love: -16,
            risk: 40,
            gfMood: "hurt",
            bfMood: "worried",
            response: [
              { speaker: "{BF}", text: "Que exagero, {GF}! São só amigas da área de tech, eu sou educado com todo mundo. Tá vendo coisa onde não tem!" },
              { speaker: "{GF}", text: "Viu como você me invalida? Não é sobre proibir amizade — é sobre você esconder sua rotina e dar pros outros a leveza e a atenção que eu tenho que implorar pra receber." }
            ]
          },
          {
            label: "Dar transparência, incluir a Lana e fazê-la prioridade",
            sublabel: "“Me desculpa te deixar no escuro, {GF}. Vou te incluir na minha rotina e cuidar pra você se sentir segura e prioridade.”",
            xp: 32,
            love: 22,
            risk: -22,
            gfMood: "happy",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Me desculpa por te fazer sentir de fora, {GF}. Você não merece ficar adivinhando quem são as pessoas da minha rotina — muito menos sentir que eu dou minha melhor energia pros outros e deixo sobras pra você. Vou ser transparente, te apresentar as pessoas e te colocar como prioridade de verdade." },
              { speaker: "{GF}", text: "Obrigada por finalmente entender sem me julgar, {BF}. Quando existe transparência e cuidado, a insegurança desaparece e o amor respira." }
            ]
          },
          {
            label: "Desconversar: “Relaxa, um dia você conhece”",
            sublabel: "“Não precisa esquentar a cabeça com isso agora, deixa pra lá.”",
            xp: 6,
            love: -8,
            risk: 24,
            gfMood: "sad",
            bfMood: "neutral",
            response: [
              { speaker: "{BF}", text: "Relaxa, {GF}, não esquenta a cabeça com isso não. Um dia quando der eu te apresento o pessoal." },
              { speaker: "{GF}", text: "'Um dia' não traz segurança, {BF}… Quem valoriza a namorada não deixa ela se sentindo escondida." }
            ]
          }
        ]
      },
      {
        id: "l3_s3",
        title: "Barreira 3: Interesse Real em Quem Ela É",
        gfMood: "worried",
        prompt: {
          speaker: "Narrador",
          text: "Vocês param em um mirante coberto de gelo. {GF} começa a falar animada sobre um sonho pessoal que ela guarda há anos — ao mesmo tempo, uma notificação vibra no bolso de {BF}."
        },
        itemResponses: {
          noite_sem_celular: {
            xp: 35,
            love: 24,
            risk: -24,
            gfMood: "love",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Deixa o mundo esperar, {GF}. Eu coloquei no silencioso porque nada naquela tela é mais importante do que ouvir sobre os seus sonhos. Me conta cada detalhe!" },
              { speaker: "Narrador", text: "Os olhos de {GF} brilham enquanto ela conta tudo com entusiasmo. O frio da encosta parece desaparecer." }
            ]
          },
          olhar_atento: {
            xp: 30,
            love: 20,
            risk: -20,
            gfMood: "love",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Esquece o celular. Eu adoro ver o brilho nos seus olhos quando você fala do que ama, {GF} — quero lembrar de cada parte desse sonho pra caminhar nele com você." },
              { speaker: "{GF}", text: "Você realmente se interessa por quem eu sou… obrigada por estar aqui inteiro, {BF}." }
            ]
          }
        },
        choices: [
          {
            label: "Ignorar o celular e fazer perguntas sobre o sonho dela",
            sublabel: "“Esquece o telefone. Me conta como você imagina isso acontecendo, {GF}!”",
            xp: 28,
            love: 18,
            risk: -16,
            gfMood: "love",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Nem vou olhar o celular. Eu amo te ouvir falar das coisas que te fazem feliz — qual é o primeiro passo desse sonho? Quero te apoiar nisso." },
              { speaker: "{GF}", text: "Você não imagina o quanto me faz sentir amada quando você se interessa de verdade pelo meu mundo!" }
            ]
          },
          {
            label: "Checar o celular enquanto diz “uhum, tô ouvindo”",
            sublabel: "“Pode falar, eu consigo fazer duas coisas ao mesmo tempo.”",
            xp: 5,
            love: -15,
            risk: 40,
            gfMood: "hurt",
            bfMood: "worried",
            response: [
              { speaker: "{BF}", text: "Uhum… legal… só vou responder uma mensagem rápida aqui, continua falando." },
              { speaker: "{GF}", text: "Deixa pra lá, {BF}. Perdi a vontade de contar…" }
            ]
          }
        ]
      }
    ],
    outro: [
      {
        speaker: "Narrador",
        mood: "love",
        text: "Uma aurora suave pinta o céu gelado de rosa e dourado! Com iniciativa, presença e carinho espontâneo, {BF} e {GF} aqueceram a Encosta Fria."
      },
      {
        speaker: "{GF}",
        mood: "love",
        text: "Olha lá em cima, {BF}! O Cume está logo ali… e o sol está começando a nascer."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // NÍVEL 4 — O CUME (Fazer Tudo ou Fazer Nada)
  // --------------------------------------------------------------------------
  "level-4": {
    id: "level-4",
    number: 4,
    name: "Nível 4: O Cume",
    subtitle: "Fazer Tudo ou Fazer Nada",
    palette: "summit",
    boss: false,
    avalancheMessage: "Mesmo tão perto do topo, a pressa e a falta de sintonia criaram um tropeço emocional. Respirem fundo — {BF} e {GF} já chegaram longe demais para desistir agora.",
    intro: [
      {
        speaker: "Narrador",
        mood: "love",
        text: "{BF} e {GF} finalmente pisam no Cume da Montanha! Abaixo de vocês, um mar de nuvens reflete o dourado do amanhecer. O vento agora é suave, quente e perfumado."
      },
      {
        speaker: "{GF}",
        mood: "happy",
        text: "Olha tudo que a gente superou pra chegar aqui, {BF}… Os desencontros da base, as sombras do passado, o frio da encosta."
      }
    ],
    scenes: [
      {
        id: "l4_s1",
        title: "Prova Final: A Arte da Parceria",
        gfMood: "happy",
        prompt: {
          speaker: "{GF}",
          text: "Agora que chegamos no topo… não tem mais monstro nem tempestade. Só nós dois e um dia inteiro pela frente. O que você acha que faz um amor durar de verdade, {BF}?"
        },
        itemResponses: {
          anel_promessa: {
            xp: 40,
            love: 25,
            risk: -25,
            gfMood: "love",
            bfMood: "happy",
            triggerPetals: true,
            response: [
              { speaker: "{BF}", text: "Entrego o Fio de Estrelas pra você, {GF}: 'O que faz durar é escolher você todos os dias — tanto quando a gente sai pra conquistar o mundo quanto quando a gente só deita abraçado fazendo nada.'" },
              { speaker: "{GF}", text: "Ela sorri com os olhos marejados e entrelaça os dedos nos seus. 'É isso, {BF}. Fazer tudo ou fazer nada — desde que seja com você.'" }
            ]
          },
          buque_margaridas_lirios: {
            xp: 40,
            love: 26,
            risk: -25,
            gfMood: "love",
            bfMood: "happy",
            triggerPetals: true,
            showBouquet: true,
            response: [
              { speaker: "{BF}", text: "Olho para as margaridas e lírios nas suas mãos: 'É nunca deixar de te notar, {GF}. É lembrar dos detalhes que te fazem sorrir e estar inteiro com você — fazendo tudo ou fazendo nada.'" },
              { speaker: "{GF}", text: "Você me olhou de verdade, {BF}… Não existe lugar mais bonito do que estar ao seu lado aqui em cima." }
            ]
          },
          noite_sem_celular: {
            xp: 32,
            love: 20,
            risk: -20,
            gfMood: "love",
            bfMood: "happy",
            response: [
              { speaker: "{BF}", text: "Estar inteiro com você, sem pressa e sem distração. Se a gente quiser viajar o mundo, eu vou; se quiser ficar em silêncio olhando as nuvens, já é perfeito." },
              { speaker: "{GF}", text: "Isso é paz de verdade, {BF}…" }
            ]
          }
        },
        choices: [
          {
            label: "Fazer tudo — ou fazer absolutamente nada — juntos",
            sublabel: "“Amor é aventura nos grandes dias e paz em simplesmente estar do seu lado, {GF}.”",
            xp: 35,
            love: 22,
            risk: -20,
            gfMood: "love",
            bfMood: "happy",
            triggerPetals: true,
            response: [
              { speaker: "{BF}", text: "Eu aprendi nessa subida que o amor mora tanto nos gestos inesperados quanto na paz de ficar olhando o céu com você sem precisar fazer nada. Eu quero viver tudo com você — e o nada também." },
              { speaker: "{GF}", text: "Você não faz ideia de como meu coração está em paz agora, {BF}. Eu te amo." }
            ]
          },
          {
            label: "Focar só em conquistas grandiosas",
            sublabel: "“A gente tem que estar sempre fazendo algo incrível pra não cair na rotina.”",
            xp: 12,
            love: 4,
            risk: 15,
            gfMood: "worried",
            bfMood: "neutral",
            response: [
              { speaker: "{BF}", text: "Acho que o segredo é nunca parar! Sempre planejar grandes viagens e grandes eventos." },
              { speaker: "{GF}", text: "Aventuras são maravilhosas… mas eu também quero saber que a minha companhia basta nos domingos comuns." }
            ]
          },
          {
            label: "Dizer que agora já pode relaxar e parar de se esforçar",
            sublabel: "“Ufa, chegamos no topo! Agora não preciso mais me preocupar com nada.”",
            xp: 4,
            love: -16,
            risk: 40,
            gfMood: "hurt",
            bfMood: "worried",
            response: [
              { speaker: "{BF}", text: "Pronto, chegamos! Agora finalmente posso voltar pro piloto automático." },
              { speaker: "{GF}", text: "Ei… chegar ao topo não significa parar de cuidar um do outro, {BF}!" }
            ]
          }
        ]
      },
      {
        id: "l4_s2",
        title: "O Amanhecer no Topo",
        gfMood: "love",
        prompt: {
          speaker: "Narrador",
          text: "O sol dourado rompe o horizonte e aquece o rosto de {BF} e {GF}. Ela encosta a cabeça no ombro dele e pergunta baixinho: “E agora, {BF}?”"
        },
        itemResponses: {
          buque_margaridas_lirios: {
            xp: 38,
            love: 25,
            risk: -25,
            gfMood: "love",
            bfMood: "happy",
            triggerPetals: true,
            showBouquet: true,
            response: [
              { speaker: "{BF}", text: "Agora eu continuo te escolhendo todos os dias, {GF} — com margaridas, com lírios, com escuta, com presença e com o meu coração inteiro." },
              { speaker: "{GF}", text: "Com você assim, {BF}, até o silêncio é o lugar mais seguro do mundo." }
            ]
          },
          anel_promessa: {
            xp: 35,
            love: 25,
            risk: -25,
            gfMood: "love",
            bfMood: "happy",
            triggerPetals: true,
            response: [
              { speaker: "{BF}", text: "Agora a gente cuida desse amor todos os dias, como quem rega um jardim no alto da montanha. Obrigado por não desistir de mim, {GF}." },
              { speaker: "{GF}", text: "Obrigada por escolher crescer comigo, {BF}. Essa é só a nossa primeira montanha." }
            ]
          }
        },
        choices: [
          {
            label: "Abraçar forte e aproveitar o silêncio do amanhecer",
            sublabel: "“Agora a gente só fica aqui… fazendo nada, juntos, e depois vivemos o resto.”",
            xp: 35,
            love: 22,
            risk: -25,
            gfMood: "love",
            bfMood: "happy",
            triggerPetals: true,
            response: [
              { speaker: "{BF}", text: "Agora a gente só aproveita esse amanhecer, sem pressa nenhuma. E amanhã eu te escolho de novo — nos dias fáceis e nos dias de neblina." },
              { speaker: "{GF}", text: "Eu te amo muito, {BF}. Valeu cada passo até aqui." }
            ]
          },
          {
            label: "Prometer reciprocidade e cuidado diário",
            sublabel: "“Agora eu te dou o amor inteiro que você merece, todos os dias.”",
            xp: 34,
            love: 22,
            risk: -24,
            gfMood: "love",
            bfMood: "happy",
            triggerPetals: true,
            response: [
              { speaker: "{BF}", text: "Agora eu levo tudo que aprendi pra vida real: deixo o passado pra trás, presto atenção em quem você é e te surpreendo antes de você precisar pedir." },
              { speaker: "{GF}", text: "Um amor inteiro e recíproco de verdade… é tudo o que eu sempre sonhei, {BF}." }
            ]
          }
        ]
      }
    ],
    outro: [
      {
        speaker: "Narrador",
        mood: "love",
        text: "Pétalas de margaridas e lírios flutuam na brisa dourada do cume. {BF} e {GF} transformaram barreiras em pontes — e descobriram que amar é uma escalada feita de escolhas diárias."
      }
    ]
  }
};
