# 🏯 Palácio — Mapa Completo do Código Uzume Academy

> **Propósito**: este arquivo serve como referência central para localizar e entender cada parte do código.
> Leia isto primeiro ao iniciar qualquer tarefa no projeto.

---

## Visão Geral

Uzume Academy é um jogo web estático (HTML/CSS/JS puro, sem framework) no estilo **visual novel / dating sim** ambientado em uma academia de magia. O jogador explora locais, conversa com NPCs, faz mini-jogos e progride em skills e afinidade.

**Para rodar**: `python server.py` → `http://127.0.0.1:7778`

---

## Estrutura de Diretórios

```
uzume-academy/
│
├── index.html              → Página única (SPA) — contém todas as telas do jogo
├── style.css               → CSS raiz (importa todos os outros)
├── server.py               → Servidor local simples (Python)
├── palacio.md              → ESTE ARQUIVO — mapa do código
├── README.md               → Instruções básicas e cheat codes
│
├── assets/                 → Recursos visuais
│   ├── bg/                 → Fundos 2D dos locais (para diálogos)
│   │   ├── dormitory.png
│   │   ├── garden.png
│   │   ├── hallway.png
│   │   ├── library.png
│   │   ├── rooftop.png
│   │   └── a editar/      → Imagens originais antes de edição
│   ├── characters/         → Sprites dos personagens
│   │   ├── uzume.png       → Sprite principal (Uzume, com fundo removido)
│   │   ├── lynn.png        → Sprite recortado via rembg
│   │   ├── frosty.png      → Sprite recortado via rembg
│   │   ├── Vaela.png       → Imagem original da Vaela (arte completa)
│   │   └── npc_generico.png → Sprite chapado rosa (placeholder genérico)
│   └── inimigos/           → (Reservado para futuros sprites de combate)
│
├── css/                    → Estilos separados por responsabilidade
│   ├── tokens.css          → Design tokens (cores, fontes, variáveis CSS)
│   ├── backgrounds.css     → Gradientes procedurais dos locais (mapa)
│   ├── map.css             → Layout e estilo do mapa/navegação
│   ├── dialogue.css        → Estilo da tela de diálogo (visual novel)
│   ├── minigames.css       → Estilo dos mini-jogos
│   ├── modals.css          → Modais (espelho, debug console)
│   ├── ritual.css          → Estilo do terminal arcano
│   ├── title.css           → Tela título
│   ├── wardrobe.css        → Armário do dormitório
│   └── responsive.css      → Media queries para responsividade
│
├── src/                    → Código JS modular (ES Modules)
│   ├── main.js             → Entry point — registra window.*, teclado, init
│   ├── screens.js          → showScreen(), $() — gerencia telas ativas
│   ├── state.js            → G (estado global), save/load, skills
│   ├── time.js             → Ciclo de tempo (períodos, ações)
│   ├── map.js              → Mapa/navegação, botões, falar com NPCs, atividades
│   ├── characters.js       → Queries de NPCs (quem está onde, quem pode falar)
│   ├── dialogue.js         → Engine de diálogo (typewriter, linhas, avanço)
│   ├── choices.js          → Sistema de escolhas de diálogo
│   ├── hud.js              → Interface de status (estrelas, corações, tempo)
│   ├── particles.js        → Partículas decorativas
│   ├── minigames.js        → 3 mini-jogos (Círculo Mágico, Poção Lunar, Leitura Estelar)
│   ├── events.js           → Motor de eventos condicionais
│   ├── dormitory.js        → Espelho, armário, ritual arcano
│   ├── ritual.js           → Terminal lovecraftiano + debug console
│   │
│   ├── data/               → Dados puros (sem lógica de renderização)
│   │   ├── schedules.js    → NPCS{} — sprites, schedules, disponibilidade
│   │   ├── dialogues.js    → DIALOGUES{} — diálogos contextuais da Uzume
│   │   ├── locations.js    → LOCATIONS{} — locais navegáveis do mundo
│   │   └── events.js       → EVENTS[] — eventos condicionais com recompensas
│   │
│   └── ui/
│       └── toasts.js       → Feedback visual de skill-up
│
├── project/                → Ferramentas e documentação de desenvolvimento
│   ├── docs/
│   │   ├── guide.md        → Regras de arquitetura e princípios do código
│   │   ├── tasks.md        → Tarefas, bugs e progresso
│   │   ├── como_adicionar_novos_locais.md → Tutorial passo-a-passo
│   │   └── characters/     → Fichas de personagem
│   │       ├── uzume.md    → Ficha completa (personalidade, diálogos, eventos)
│   │       ├── lynn.md     → Ficha completa
│   │       └── frosty.md   → Ficha completa
│   └── scripts/
│       └── crop_characters.py → Script rembg para recortar personagens
│
└── .github/workflows/      → GitHub Actions para deploy no Pages
```

---

## Camadas do Sistema

### 1. Dados (`src/data/`)

Arquivos que contêm **apenas definições**, sem lógica.

| Arquivo | O que contém | Estrutura-chave |
|---------|-------------|-----------------|
| `schedules.js` | Definição de cada NPC (id, nome, ícone, sprite, schedule por período, períodos disponíveis) | `NPCS{}` |
| `dialogues.js` | Diálogos contextuais da Uzume organizados por local → período → nível de afinidade | `DIALOGUES{}`, `GENERIC_DIALOGUES[]` |
| `locations.js` | Locais do mapa (nome, ícone, descrição, posição, atividade) | `LOCATIONS{}` |
| `events.js` | Eventos condicionais gatilhados por contexto (local, período, stats) | `EVENTS[]` |

### 2. Estado (`src/state.js`)

O objeto `G` é o estado global mutable do jogo:

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `affection` | number (0–10) | Afinidade com Uzume |
| `stars` | number | Estrelas do jogador |
| `playerLocation` | string | ID do local atual |
| `skills` | object | {foco, magia, herbalismo, leitura} |
| `day` | number | Dia atual |
| `period` | number (0–4) | 0=Manhã, 1=Dia, 2=Tarde, 3=Noite, 4=Madrugada |
| `actionsLeft` | number | Ações restantes no período |
| `completedEvents` | Set | IDs de eventos já vistos |

Salva/carrega do `localStorage` com chave `uzume_save`.

### 3. Sistemas

| Módulo | Responsabilidade |
|--------|-----------------|
| `time.js` | Ciclo de tempo: consume ações, avança períodos/dias |
| `characters.js` | Consultas: quais NPCs estão no local? Onde estão todos? |
| `events.js` | Verifica condições, dispara eventos, aplica recompensas |
| `dialogue.js` | Engine de typewriter, avanço de linhas, skip |
| `choices.js` | Mostra/esconde opções de escolha no diálogo |

### 4. UI & Renderização

| Módulo | Responsabilidade |
|--------|-----------------|
| `map.js` | **Cérebro principal** — renderiza mapa, botões, inicia conversas, atividades, eventos |
| `hud.js` | Atualiza estrelas, corações de afinidade, tempo, ações |
| `screens.js` | Troca entre telas (title, map, dialogue, minigame, result) |
| `particles.js` | Efeito de partículas decorativas |
| `ui/toasts.js` | Pop-up de feedback de skills |
| `dormitory.js` | Espelho (status), armário, portal para ritual |
| `ritual.js` | Terminal arcano lovecraftiano + debug console |
| `minigames.js` | Círculo Mágico, Poção Lunar, Leitura Estelar |

---

## NPCs — Como o Sistema Funciona

### Registro
NPCs são definidos em `src/data/schedules.js` no objeto `NPCS`:

```js
vaela: {
  id: 'vaela',
  name: 'Vaela',
  icon: '🌸',
  sprite: 'assets/characters/npc_generico.png',
  schedule: { 0: 'hallway', 1: 'garden', ... },
  available: [0, 1, 2, 3],
}
```

### Aparecimento no Mapa
`characters.js → getAllNpcLocations()` é chamado por `map.js → renderMapNodes()` para colocar ícones dos NPCs nos nós do mapa.

### Conversação
Quando clica em "Conversar com [NPC]":
1. `map.js → talkToNpc(npc)`
2. Se é Uzume → `getUzumeDialogue()` busca diálogos contextuais em `dialogues.js`
3. Se é outro NPC → `getPlaceholderDialogue(npc)` pega do `PLACEHOLDER_DIALOGUES{}` em `map.js`
4. Abre tela de diálogo com `startDialogue()`
5. Seta o sprite via `charImg.src = npc.sprite`

### Vaela (NPC Genérico Rosa)
- **Sprite**: `npc_generico.png` — silhueta rosa chapada (placeholder)
- **Tipo**: NPC genérico com diálogos placeholder em `map.js`
- **Personalidade**: enigmática, etérea, fala pouco, referencia segredos da academia
- **Schedule**: Corredor → Jardim → Terraço → Biblioteca → Dormitório
- **Pode falar**: sim, nos períodos 0 a 3

---

## Locais

| ID | Nome | Atividade | Fundo |
|----|------|-----------|-------|
| `dormitory` | Dormitório | Espelho, salvar, armário | `dormitory.png` |
| `hallway` | Corredor Principal | Praticar Feitiços (magia) | `hallway.png` |
| `library` | Biblioteca | Estudar (leitura) | `library.png` |
| `garden` | Jardim | Colher Ervas (herbalismo) | `garden.png` |
| `rooftop` | Terraço | Meditar (foco) | `rooftop.png` |

Fundos 2D (`assets/bg/*.png`) carregam automaticamente via CSS variable `--dlg-bg-img`.
Gradientes procedurais (`css/backgrounds.css`) usam classes `.bg-*` no mapa.

---

## Fluxo de Jogo

```
TÍTULO → startGame()/loadGame()
   ↓
MAPA (loop principal)
   ├── Renderiza fundo, nós, NPCs, botões, overlay de tempo
   ├── Verifica eventos condicionais
   │
   ├── [Conversar] → DIÁLOGO → escolhas → volta ao mapa
   ├── [Atividade] → MINIGAME → resultado → skill up → volta ao mapa
   ├── [Dormitório] → Espelho | Salvar | Armário
   │                            └── Ritual Arcano (cheats/debug)
   └── [Avançar Tempo] → Muda período/dia
```

---

## CSS — Design System

- `tokens.css`: variáveis globais (cores, gradientes, fontes, sombras)
- Cada arquivo CSS é responsável por **uma tela ou componente**
- Overlay de tempo muda opacidade/cor conforme período (morning, day, night, etc.)
- Fundos 2D dos diálogos: `background-image: var(--dlg-bg-img)` com `cover`

---

## Adicionando Conteúdo

### Novo local
→ Leia `project/docs/como_adicionar_novos_locais.md`

### Novo NPC
1. Adicione em `src/data/schedules.js` → `NPCS{}`
2. Coloque sprite em `assets/characters/`
3. Adicione diálogos placeholder em `map.js` → `PLACEHOLDER_DIALOGUES{}`
4. (Opcional) Crie ficha em `project/docs/characters/`
5. (Opcional) Adicione diálogos contextuais ricos em `src/data/dialogues.js`

### Novo evento
→ Copie um bloco em `src/data/events.js` e ajuste condições/linhas/recompensas

---

## Cheat Codes

Acessados pelo **Dormitório → Armário → Invocar um Deus Antigo**:

| Comando | Efeito |
|---------|--------|
| `debug` / `rosebud` / `iddqd` | Abre Debug Console |
| `iä! iä!` | +10 estrelas |
| `cthulhu fhtagn` | +5 em todas as skills |
