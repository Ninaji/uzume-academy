# 🌉 Ponte Hermes → Diálogos do Jogo

> Documento para o **Hermes** (cron de escrita de diálogos).
> Explica onde escrever, o formato exato e como o jogo consome.

---

## Onde Escrever

```
uzume-academy-v2/assets/dialogues/hermes_pool.json
```

**Apenas este arquivo.** O jogo lê automaticamente ao iniciar.
Não é necessário alterar nenhum arquivo `.js`.

---

## Formato JSON

O arquivo é um **array** de objetos de diálogo:

```json
[
  { ... diálogo 1 ... },
  { ... diálogo 2 ... },
  { ... diálogo N ... }
]
```

### Estrutura de cada diálogo

```json
{
  "id": "hermes_library_003",
  "character": "uzume",
  "sprite": "assets/characters/uzume.png",
  "location": "library",
  "period": 0,
  "minAffection": 2,
  "trigger": "location",
  "lines": [
    { "char": "Uzume", "text": "Você leu aquele capítulo que eu marquei?" },
    { "narrator": true, "italic": true, "text": "Ela olha para você com expectativa genuína." },
    { "char": "Uzume", "text": "Não minta. Eu sei quando alguém não leu." }
  ],
  "choices": [
    { "text": "\"Li sim. Foi impressionante.\"",  "affection": 2 },
    { "text": "\"Ainda não tive tempo...\"",       "affection": 0 }
  ]
}
```

---

## Campos Obrigatórios

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | string | ID único. Use `hermes_local_numero` (ex: `hermes_garden_007`) |
| `trigger` | string | `"location"` ou `"id"` (ver abaixo) |
| `lines` | array | Array de linhas do diálogo |

## Campos Opcionais

| Campo | Tipo | Padrão | Descrição |
|-------|------|--------|-----------|
| `character` | string | — | ID do personagem (`"uzume"`, `"lynn"`, `"frosty"`) |
| `sprite` | string | — | Caminho do sprite (ex: `"assets/characters/uzume.png"`) |
| `location` | string | — | ID do local — obrigatório se `trigger: "location"` |
| `period` | number | — | Período do dia — obrigatório se `trigger: "location"` |
| `minAffection` | number | `0` | Afinidade mínima para este diálogo aparecer |
| `choices` | array | `[]` | Opções de resposta (pode ser array vazio) |
| `fallback` | object | — | Local alternativo se `location` não existir ainda no jogo (ver abaixo) |

---

## Tipos de Linha (`lines`)

### Fala de personagem
```json
{ "char": "Uzume", "text": "O que você estava pensando?" }
```

### Narração (itálico — para ações e atmosfera)
```json
{ "narrator": true, "italic": true, "text": "Ela desvia o olhar, levemente corada." }
```

### Narração simples (sem itálico)
```json
{ "narrator": true, "text": "O sino da academia ecoa ao longe." }
```

---

## Tipos de Choices (`choices`)

```json
{ "text": "\"O que você quer dizer com isso?\"", "affection": 1 }
```

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `text` | string | Texto exibido no botão |
| `affection` | number | Pontos de afinidade ganhos (0 a 3) |

Para diálogo **sem escolha**: `"choices": []`

---

## Tipos de Trigger (`trigger`)

## Campo `fallback`

Usado quando o local principal (`location`) ainda não existe no jogo. O loader tentará registrar o diálogo no local de fallback no lugar.

```json
"fallback": { "location": "hallway", "period": 2 }
```

- `location`: local alternativo **que já existe** no jogo (obrigatório)
- `period`: período alternativo. Se omitido, usa o `period` do diálogo principal.

Se nem o local principal nem o fallback existirem, o diálogo é ignorado para trigger `"location"` (mas ainda fica em `HERMES_MAP` para disparo manual por ID).

> **Quando usar**: sempre que o diálogo acontecer em um local fora da academia que ainda não foi implementado (ex: cidade, ruínas, templo). Use um local da academia como fallback provisório.

---

## Arquivo de Sugestões (`hermes_suggestions.json`)

Quando você escrever um diálogo para um local, personagem ou inimigo que **não existe** no jogo, registre a sugestão em:

```
uzume-academy-v2/assets/dialogues/hermes_suggestions.json
```

Este arquivo **não é lido pela engine** — serve como log de pedidos para a equipe de desenvolvimento adicionar o conteúdo real.

### Estrutura do arquivo

```json
{
  "locais": [
    {
      "id": "marketplace",
      "nome": "Mercado da Cidade Baixa",
      "descricao": "...",
      "atmosfera": "...",
      "periodos_sugeridos": [1, 2],
      "dialogos_pendentes": ["hermes_market_001"],
      "prioridade": "media"
    }
  ],
  "personagens": [
    {
      "id": "mira",
      "nome": "Mira Ashveil",
      "papel": "Professora de Alquimia",
      "descricao": "...",
      "sprite_sugerido": "assets/characters/mira.png",
      "locais_sugeridos": ["laboratory", "library"],
      "dialogos_pendentes": ["hermes_ev_mira_encontro"],
      "prioridade": "alta"
    }
  ],
  "inimigos": [
    {
      "id": "golem_cristal",
      "nome": "Golem de Cristal",
      "descricao": "...",
      "stats_sugeridos": { "hp": 80, "atk": 15, "def": 12 },
      "sprite_sugerido": "assets/enemies/golem_cristal.png",
      "dialogos_pendentes": ["hermes_ev_ruinas_001"],
      "prioridade": "baixa"
    }
  ]
}
```

**Regra**: nunca remova entradas existentes — apenas adicione novas. Use `prioridade`: `"alta"`, `"media"` ou `"baixa"`.

---

### `"location"` — Automático por local e período

O diálogo entra na fila normal do jogo. Aparece quando a jogadora conversa com a Uzume no local e período corretos, competindo com os diálogos existentes pelo `minAffection`.

```json
{
  "id": "hermes_rooftop_001",
  "trigger": "location",
  "location": "rooftop",
  "period": 3,
  "minAffection": 4,
  ...
}
```

**Locais válidos**: `library`, `garden`, `hallway`, `rooftop`, `dormitory`

**Períodos válidos**:
| Número | Nome |
|--------|------|
| `0` | Manhã |
| `1` | Dia |
| `2` | Tarde |
| `3` | Noite |
| `4` | Madrugada |

### `"id"` — Disparado manualmente pelo ID

O diálogo **não** aparece automaticamente. Precisa ser chamado de um evento ou script com:

```js
import { startHermesDialogue } from './data/hermes_loader.js';
startHermesDialogue('hermes_special_001', () => showMap());
```

Use para cutscenes, eventos especiais, ou diálogos únicos vinculados a condições específicas que o jogo controla.

---

## Regras de ID

- Sempre únicos em todo o arquivo
- Padrão: `hermes_[local]_[numero]` para trigger location
- Padrão: `hermes_ev_[descricao]` para trigger id
- Exemplos válidos: `hermes_library_012`, `hermes_ev_uzume_confissao`

---

## Como o Jogo Consome

1. Ao iniciar, `main.js` chama `loadHermesDialogues()` em background
2. O loader lê `hermes_pool.json` via `fetch()`
3. Diálogos com `trigger: "location"` são inseridos em `DIALOGUES[location][period]`
4. Todos os diálogos entram em `HERMES_MAP[id]` para acesso por ID
5. A engine existente os trata igualmente aos diálogos hardcoded

**Atualização**: basta sobrescrever `hermes_pool.json`. O próximo carregamento do jogo já usa a versão nova.

---

## Exemplo Completo de pool

```json
[
  {
    "id": "hermes_garden_001",
    "character": "uzume",
    "sprite": "assets/characters/uzume.png",
    "location": "garden",
    "period": 1,
    "minAffection": 0,
    "trigger": "location",
    "lines": [
      { "char": "Uzume", "text": "As ervas cresceram mais rápido essa semana." },
      { "narrator": true, "italic": true, "text": "Ela observa as folhas com uma atenção quase meditativa." },
      { "char": "Uzume", "text": "Acho que elas respondem a quem as cuida." }
    ],
    "choices": [
      { "text": "\"Como você sabe que sou eu quem cuida?\"", "affection": 2 },
      { "text": "\"Plantas são sensíveis mesmo.\"",           "affection": 1 }
    ]
  },
  {
    "id": "hermes_ev_segredo_uzume",
    "character": "uzume",
    "sprite": "assets/characters/uzume.png",
    "trigger": "id",
    "lines": [
      { "narrator": true, "italic": true, "text": "Uzume hesita antes de falar, como se pesasse cada palavra." },
      { "char": "Uzume", "text": "Tem uma coisa que nunca contei a ninguém aqui." },
      { "char": "Uzume", "text": "Mas com você... parece diferente." }
    ],
    "choices": [
      { "text": "\"Pode confiar em mim.\"",   "affection": 3 },
      { "text": "\"Só conta se quiser.\"",    "affection": 2 }
    ]
  }
]
```

---

## Checklist antes de escrever

- [ ] ID único (não repetir nenhum já existente no arquivo)
- [ ] `trigger` definido (`"location"` ou `"id"`)
- [ ] Se `trigger: "location"`: `location` e `period` preenchidos com valores válidos
- [ ] Pelo menos uma linha em `lines`
- [ ] JSON válido (sem vírgula final, aspas duplas em todos os campos)
