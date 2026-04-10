# ⚔️ Como Adicionar Novos Combates

> Leia `src/AVISO_COMBATE.md` antes de qualquer alteração nos arquivos de combate.

---

## Visão Geral do Sistema

O combate é **turno a turno estilo Pokémon**:
- **Sempre**: O Leitor (jogador fixo) + 1 protagonista escolhida vs 1 inimigo
- **Fluxo de fases**: `player → partner → enemy → fim de round → repete`
- **Resultado**: `'win'` | `'lose'` | `'flee'`

```
openArena(enemyIndex, onFinish)
   ↓
Tela de seleção de parceira (screen-partner-select)
   ↓
startBattle(protagonistKey, enemyIndex)
   ↓
Loop de turnos: player → partner → enemy → endOfRound
   ↓
showBattleResult('win'|'lose'|'flee')
   ↓
closeBattleResult() → chama onFinish(result)
```

---

## Arquivos Envolvidos

| Arquivo | O que editar |
|---------|-------------|
| `src/data/fighters.js` | Adicionar movimentos, inimigos, ajustar protagonistas |
| `src/battle.js` | Lógica de turnos — só mexer se souber o que está fazendo |
| `css/battle.css` | Visual dos sprites e layout |

---

## 1. Adicionar um Novo Movimento

Em `src/data/fighters.js`, dentro do objeto `MOVES`:

```js
meu_movimento: {
  id: 'meu_movimento',
  name: 'Nome do Movimento',
  icon: '🔥',
  type: 'atk',          // 'atk' | 'heal' | 'buff' | 'special'
  power: [15, 25],      // [dano_min, dano_max]
  accuracy: 0.9,        // 0.0 a 1.0 (chance de acertar)
  desc: 'Descrição curta para o menu.',
},
```

### Propriedades extras por tipo

**`atk`** — dano simples:
```js
dot: { turns: 2, dmg: 8 }   // dano contínuo (opcional)
```

**`heal`** — cura:
```js
healTarget: 'ally'   // cura o aliado em vez de si mesmo (opcional)
```

**`buff`** — fortalecimento:
```js
buffStat: 'attack',   // 'attack' | 'defense'
buffAmount: 8,        // valor adicionado por 3 turnos
```

**`special`** — efeitos combinados:
```js
power: [10, 20],             // dano (use [0,0] se não tiver dano)
healSelf: true,              // rouba HP do alvo (40% do dano)
stun: 1,                     // turnos que o alvo fica atordoado
dot: { turns: 2, dmg: 6 },  // dano contínuo
debuff: { stat: 'attack', amount: -8, turns: 2 }, // enfraquece o alvo
```

---

## 2. Adicionar um Novo Inimigo

Em `src/data/fighters.js`, no array `ENEMIES`:

```js
{
  id: 'nome_id',
  name: 'Nome Exibido',
  icon: '👾',
  sprite: 'assets/inimigos/arquivo.png',  // sprite PNG com fundo removido
  maxHp: 80,
  baseAttack: 12,
  baseDefense: 6,
  reward: { stars: 2, affection: 2 },     // recompensa ao vencer
  difficulty: 2,                           // 1=fácil, 2=médio, 3=difícil
  moves: [
    { name: 'Golpe', power: [10, 18], type: 'atk', desc: 'Ataque simples.' },
    { name: 'Defesa', power: [0, 0], type: 'buff', buffStat: 'defense', buffAmount: 6, desc: 'Se fortalece.' },
  ],
  intro: 'Texto de introdução quando o combate começa...',
},
```

> **Ordem no array `ENEMIES[]`**: a Arena cicla pelos inimigos em ordem conforme `G.battleWins`.
> `ENEMIES[0]` = primeiro combate, `ENEMIES[1]` = segundo, etc.
> Para um combate específico, passe o índice diretamente em `openArena()`.

---

## 3. Chamar um Combate a partir de Eventos ou Mapa

### Importar

Em qualquer módulo JS que precise iniciar um combate:

```js
import { openArena } from './battle.js';
```

### Chamar

```js
openArena(enemyIndex, (result) => {
  if (result === 'win') {
    // jogador venceu — continue a história, dê recompensas extras, etc.
  } else if (result === 'lose') {
    // jogador perdeu
  } else {
    // result === 'flee' — fugiu
  }
});
```

| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `enemyIndex` | `number` | Índice em `ENEMIES[]`. Use `-1` para modo Arena (cicla por vitórias) |
| `onFinish` | `function(result)` | Callback chamado após fechar a tela de resultado |

---

## 4. Chamar Combate de um Evento (`src/data/events.js`)

Os eventos usam o motor de `events.js`. Para disparar um combate via evento, chame `openArena` dentro do `onTrigger` do evento. Exemplo em `src/events.js` ou `src/map.js`:

```js
// Em map.js ou events.js, após verificar condição:
import { openArena } from './battle.js';

openArena(0, (result) => {  // 0 = Sombra Errante (primeiro inimigo)
  if (result === 'win') {
    G.completedEvents.add('meu_evento_combate');
    addLog('Você derrotou a criatura e ganhou acesso à área secreta.');
  }
  showScreen('screen-map');
  renderMap();
});
```

---

## 5. Adicionar Protagonista como Parceira de Combate

Em `src/data/fighters.js`, dentro de `PROTAGONISTS`:

```js
nova_personagem: {
  id: 'nova_personagem',
  name: 'Nome',
  icon: '✨',
  sprite: 'assets/characters/nova.png',
  maxHp: 90,
  baseAttack: 18,
  baseDefense: 9,
  moves: ['move1', 'move2', 'move3', 'move4'],  // IDs de MOVES
  color: '#a5f3fc',
  desc: 'Descrição para a tela de seleção.',
  aiStrategy: 'aggressive',  // 'aggressive' | 'support' | 'tank'
},
```

> O sprite aparece automaticamente na batalha via `data-character="nova_personagem"`.
> Para ajustar o tamanho/posição do sprite, adicione uma regra em `css/battle.css`:
> ```css
> .battle-party-sprite[data-character="nova_personagem"] {
>   background-size: 220% auto;
>   background-position: 42% bottom;
> }
> ```

---

## 6. Ajustar Sprites de Personagens na Batalha

Os sprites da equipe usam `background-image` + `data-character` para ajustes individuais.

```css
/* Em css/battle.css, na seção "AJUSTES POR PERSONAGEM" */
.battle-party-sprite[data-character="id_da_personagem"] {
  background-size: auto 90%;          /* altura relativa ao container */
  background-position: center bottom; /* ancoragem */
  animation: uzume-idle 3.5s ease-in-out infinite; /* animação de flutuação */
}
```

**Referência de tamanhos**:
- Imagens **paisagem** (largas, ex: 2754×1536): use `background-size: 200% auto`
- Imagens **retrato** (altas, ex: 827×1535): use `background-size: auto 90%`

---

## Inimigos Disponíveis

| Índice | ID | Nome | Dificuldade | Recompensa |
|--------|----|------|-------------|------------|
| 0 | `sombra_errante` | Sombra Errante | ⭐ Fácil | 1 estrela, 1 afinidade |
| 1 | `guardiao_pedra` | Guardião de Pedra | ⭐⭐ Médio | 2 estrelas, 2 afinidade |
| 2 | `bruxo_rival` | Bruxo Rival | ⭐⭐⭐ Difícil | 3 estrelas, 3 afinidade |

---

## Protagonistas Disponíveis como Parceiras

| Key | Nome | Estilo | Ponto Forte |
|-----|------|--------|-------------|
| `uzume` | Uzume | Agressivo | Alto ataque, cura aliado |
| `lynn` | Lynn | Suporte | Cura forte, controle de status |
| `frosty` | Frosty | Tank | Alta defesa, debuff inimigo |
