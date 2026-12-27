# 🏔️ A Escalada — Keven & Lana (O Topo da Montanha)

👉 **[🎮 Jogar Agora no Navegador / Celular](https://lanalcantara.github.io/jogo-de-relacionamento/)**

Um jogo de **RPG 2D retrô pixel-art** focado em **Mobile-First**, feito em **HTML, CSS e JavaScript puro** (zero dependências, pronto para abrir no navegador ou no celular).

## ✨ O que já está jogável
- **Protagonistas personalizados:** **Keven** (jogável) e **Lana** em todo o jogo (HUD, narrador, diálogos e final).
- **Mapa Interativo da Montanha** em pixel-art animado (paleta evolui de tons frios na base até o dourado no cume).
- **4 Níveis Emocionais Completos**:
  1. **A Base** (*O Desencontro do Dia a Dia*)
  2. **O Vale da Sombra** (*O Trauma da Ex* — com o Chefe Emocional *A Sombra do Passado*)
  3. **A Encosta Fria** (*Não se Sentir Amada* — incluindo o momento decisivo na Clareira das Flores para surpreender a Lana com **Margaridas e Lírios**)
  4. **O Cume** (*Fazer Tudo ou Fazer Nada* + final emotivo com chuva leve de pétalas de margaridas e lírios)
- **2 Tabernas / Refúgios da Montanha** (*Taberna do Pinheiro* e *Cabana da Neblina*) com 3 NPCs em pixel-art (**Seu Bento**, **Helena** e **Lira**) que dão **Pistas Emocionais sutis** (inclusive sobre as flores favoritas da Lana!) e **Itens de Carinho** — destacando o item especial **Buquê de Margaridas e Lírios** em SVG pixel-art.
- **Mecânica de Risco de Avalanche**: escolhas egoístas ou defensivas elevam a barra; ao chegar a 100%, ocorre uma avalanche animada e o trecho é reiniciado com uma nova chance.
- **HUD Completo**: Nível Emocional (XP), Conexão/Amor, Risco de Avalanche, Inventário Rápido, Caderno de Pistas, Áudio 8-bit procedural e salvamento automático no `localStorage`.

## 📂 Estrutura Modular (Fácil de Editar!)
```text
a-escalada/
├── index.html          # Estrutura principal Mobile-First
├── css/
│   └── style.css       # Visual retrô 16-bit responsivo
├── data/               # 👈 EDITE TEXTOS, NOMES E HISTÓRIA AQUI!
│   ├── config.js       # Nomes padrão, níveis emocionais e nós do mapa
│   ├── items.js        # Itens de Carinho (flores, carta, escuta ativa...)
│   ├── taverns.js      # Tabernas, NPCs, conselhos e pistas
│   └── levels.js       # Os 4 níveis, cenas, escolhas e falas
└── js/
    ├── audio.js        # Sintetizador 8-bit (Web Audio API)
    ├── sprites.js      # Sprites pixel-art dos personagens e emoções
    ├── renderer.js     # Motor de renderização em Canvas (mapa, cenas, taberna)
    ├── state.js        # Estado do jogador + localStorage
    └── app.js          # Fluxo de jogo, typewriter e interface
```

## 🚀 Como Rodar ou Publicar
- **Localmente:** basta abrir o arquivo `index.html` diretamente no navegador (ou rodar um servidor estático simples como `npx serve .`).
- **GitHub Pages / Vercel / Netlify:** faça upload da pasta `a-escalada` — não exige etapa de build!
