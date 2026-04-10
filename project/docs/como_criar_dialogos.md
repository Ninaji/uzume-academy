# 💬 Como Criar Diálogos

> Referência completa do sistema de diálogos do Uzume Academy.

---

## Visão Geral

O sistema tem dois tipos de diálogo:

| Tipo | Onde fica | Quando usar |
|------|-----------|-------------|
| **Contextual (Uzume)** | `src/data/dialogues.js` | Diálogos ricos da Uzume, que mudam por local, período e afinidade |
| **Placeholder (outros NPCs)** | `src/map.js → PLACEHOLDER_DIALOGUES` | Diálogos simples para Lynn, Frosty e outros NPCs |

---

## Anatomia de um Bloco de Diálogo

```js
{
  id: 'lib_manha_0',       // ID único — use snake_case (local_periodo_numero)
  minAffection: 0,         // Afinidade mínima para este bloco aparecer
  lines: [ ... ],          // Array de linhas
  choices: [ ... ],        // Array de escolhas (pode ser [] para sem escolha)
}
```

---

## Tipos de Linha (`lines`)

### Linha de personagem

```js
{ char: 'Uzume', text: 'Esse tomo é sobre encantamentos de proteção.' }
```

Exibe o **nome** da personagem acima da caixa de texto.

### Linha de narrador

```js
{ narrator: true, italic: true, text: 'Ela sorri de leve, sem tirar os olhos do livro.' }
```

| Propriedade | Tipo | Efeito |
|-------------|------|--------|
| `narrator: true` | bool | Esconde o nome, exibe como narração |
| `italic: true` | bool | Texto em itálico (recomendado para narração) |

### Linha de narrador sem itálico

```js
{ narrator: true, text: 'Talvez seja melhor esperar o amanhecer.' }
```

---

## Choices (Escolhas)

```js
choices: [
  { text: '"Claro, me mostra!"',               affection: 1 },
  { text: '"Talvez depois. Só estou passando."', affection: 0 },
]
```

| Propriedade | Tipo | Descrição |
|-------------|------|-----------|
| `text` | string | Texto do botão de escolha |
| `affection` | number | Pontos de afinidade ganhos ao escolher (pode ser 0) |

> Para diálogos **sem escolha**, use `choices: []`. O jogador avança automaticamente após a última linha.

---

## 1. Adicionar Diálogo da Uzume (`dialogues.js`)

Os diálogos da Uzume são organizados por **local → período → nível de afinidade**.

### Estrutura

```
DIALOGUES[location][period] = [ bloco0, bloco1, bloco2, ... ]
```

O sistema seleciona automaticamente o bloco com **maior `minAffection`** que o jogador atende.

### Períodos

| Número | Nome |
|--------|------|
| `0` | Manhã |
| `1` | Dia |
| `2` | Tarde |
| `3` | Noite |
| `4` | Madrugada |

### Locais disponíveis

| ID | Local |
|----|-------|
| `library` | Biblioteca |
| `garden` | Jardim |
| `hallway` | Corredor Principal |
| `rooftop` | Terraço |
| `dormitory` | Dormitório |

### Exemplo completo — novo local e período

Em `src/data/dialogues.js`, dentro de `DIALOGUES`:

```js
rooftop: {
  0: [ // Manhã no Terraço
    {
      id: 'roof_manha_0',      // IDs únicos — não repita
      minAffection: 0,
      lines: [
        { narrator: true, italic: true, text: 'O sol ainda está nascendo. Uzume observa o horizonte.' },
        { char: 'Uzume', text: 'Você acorda cedo. Isso é raro por aqui.' },
      ],
      choices: [
        { text: '"Não consigo dormir muito."', affection: 1 },
        { text: '"Vim ver o amanhecer."',      affection: 1 },
      ],
    },
    {
      id: 'roof_manha_1',
      minAffection: 4,          // só aparece com afinidade ≥ 4
      lines: [
        { char: 'Uzume', text: 'Você já estava aqui quando cheguei.' },
        { narrator: true, italic: true, text: 'Ela se senta ao seu lado sem ser convidada.' },
        { char: 'Uzume', text: 'Acho que estou começando a gostar dessa hora do dia.' },
      ],
      choices: [
        { text: '"Por minha causa?"',  affection: 2 },
        { text: '"O silêncio é bom."', affection: 1 },
      ],
    },
  ],
},
```

> **Regra de progressão**: blocos com `minAffection` maior sempre substituem os anteriores quando o jogador atinge o requisito. Crie no mínimo um bloco com `minAffection: 0` (fallback).

---

## 2. Adicionar Diálogo de NPC Genérico (`map.js`)

Lynn, Frosty e outros NPCs usam diálogos simples em `src/map.js → PLACEHOLDER_DIALOGUES`.

```js
const PLACEHOLDER_DIALOGUES = {
  lynn: [
    {
      lines: [
        { char: 'Lynn', text: 'Olá! Você gosta de plantas?' },
        { char: 'Lynn', text: 'Tenho uma nova muda de Flor das Sombras. Quer ver?' },
      ],
      choices: [
        { text: '"Adoraria!"',          affection: 1 },
        { text: '"Talvez na próxima."', affection: 0 },
      ],
    },
    // Adicione mais blocos — um aleatório é escolhido a cada conversa
  ],

  novo_npc: [  // adicione o id do NPC aqui
    {
      lines: [
        { char: 'Nome do NPC', text: 'Texto do diálogo.' },
      ],
      choices: [],
    },
  ],
};
```

> Nos NPCs genéricos, **um bloco aleatório** é sorteado a cada conversa (sem progressão por afinidade).
> Para progressão de afinidade, o NPC precisa de diálogos contextuais como os da Uzume.

---

## 3. Chamar `startDialogue()` Diretamente

Para diálogos avulsos em eventos, cutscenes ou situações especiais:

```js
import { startDialogue } from './dialogue.js';
import { showChoices, hideChoices } from './choices.js';
import { showScreen } from './screens.js';

const linhas = [
  { narrator: true, italic: true, text: 'Uma voz ecoa pelos corredores...' },
  { char: 'Uzume', text: 'Você ouviu isso?' },
  { char: 'Uzume', text: 'Parece vir da biblioteca.' },
];

const escolhas = [
  { text: '"Vamos ver o que é."', affection: 1 },
  { text: '"Melhor ignorar."',    affection: 0 },
];

// showChar: true = exibe o sprite da personagem no canto
startDialogue(linhas, true, () => {
  showChoices(escolhas, (opcaoEscolhida) => {
    hideChoices();
    // após a escolha: volta ao mapa ou inicia próxima cena
    showScreen('screen-map');
  });
});
```

| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `lines` | `Array` | Linhas do diálogo |
| `showChar` | `boolean` | `true` = exibe sprite; `false` = esconde sprite |
| `onEnd` | `function` | Chamado após a última linha (antes das choices) |

---

## 4. Diálogos dentro de Eventos (`src/data/events.js`)

Eventos usam a mesma estrutura de `lines` e `choices` diretamente no objeto do evento:

```js
{
  id: 'meu_evento',
  condition: (G) => G.day === 3 && G.affection >= 2,
  character: 'uzume',             // exibe sprite da Uzume
  location: 'library',
  period: [0, 1],
  lines: [
    { narrator: true, italic: true, text: 'Uzume aparece com um livro antigo.' },
    { char: 'Uzume', text: 'Encontrei algo sobre você neste tomo.' },
  ],
  choices: [
    { text: '"Sobre mim?"', affection: 1 },
  ],
  reward: { affection: 1, stars: 1 },
  repeatable: false,
}
```

> Eventos com `character` definido mostram o sprite automaticamente.
> Veja `src/data/events.js` para mais exemplos e condições disponíveis.

---

## Dicas e Boas Práticas

**IDs únicos**: use o padrão `local_periodo_numero` (ex: `lib_manha_2`). IDs duplicados podem causar conflitos futuros.

**Progressão natural**: cada local/período deve ter pelo menos 3 blocos — afinidade 0, 3 e 6 — criando uma curva de relacionamento gradual.

**Tom da Uzume**: ela é reservada, inteligente e ligeiramente irônica. Evite exclamações excessivas. Emoções aparecem nas linhas de narrador, não nas falas dela.

**Linhas de narrador**: use para descrever ações, expressões e atmosfera. Sempre em itálico (`italic: true`). Escreva na terceira pessoa.

**Choices vazias**: use `choices: []` apenas quando o diálogo é puramente narrativo (sem impacto em afinidade). Prefira sempre oferecer ao menos uma escolha.

**Afinidade máxima**: o teto atual é `10`. Blocos com `minAffection: 7+` são para os momentos mais íntimos da narrativa.
