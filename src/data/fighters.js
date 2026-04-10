// ═══════════════════════════════════════════
//  FIGHTERS — Dados de combate (Batalha Arena)
// ═══════════════════════════════════════════
//
//  Sempre: O Leitor (jogador) + 1 das 3 protagonistas
//  Inimigos: criaturas da Academia

// ────────── MOVIMENTOS ──────────
// type: 'atk' | 'heal' | 'buff' | 'special'
// power: [min, max] de dano/cura
// accuracy: 0–1 (chance de acertar)

export const MOVES = {
  // ── O Leitor ──
  golpe_arcano: {
    id: 'golpe_arcano',
    name: 'Golpe Arcano',
    icon: '⚡',
    type: 'atk',
    power: [12, 20],
    accuracy: 0.95,
    desc: 'Conjura energia arcana bruta no inimigo.',
  },
  escudo_palavras: {
    id: 'escudo_palavras',
    name: 'Escudo de Palavras',
    icon: '📖',
    type: 'buff',
    power: [0, 0],
    accuracy: 1,
    buffStat: 'defense',
    buffAmount: 5,
    desc: 'Usa o poder da leitura para criar uma barreira temporária. +5 defesa por 3 turnos.',
  },
  leitura_rapida: {
    id: 'leitura_rapida',
    name: 'Leitura Rápida',
    icon: '✨',
    type: 'heal',
    power: [15, 25],
    accuracy: 1,
    desc: 'Foca a mente e recupera energia vital.',
  },
  improviso: {
    id: 'improviso',
    name: 'Improviso',
    icon: '🎲',
    type: 'special',
    power: [5, 40],
    accuracy: 0.8,
    desc: 'Ação imprevisível — pode ser fraca ou devastadora.',
  },

  // ── Uzume ──
  chama_estelar: {
    id: 'chama_estelar',
    name: 'Chama Estelar',
    icon: '✦',
    type: 'atk',
    power: [18, 28],
    accuracy: 0.9,
    desc: 'Invoca fogo das estrelas.',
  },
  vinculo_mistico: {
    id: 'vinculo_mistico',
    name: 'Vínculo Místico',
    icon: '🔗',
    type: 'heal',
    power: [10, 18],
    accuracy: 1,
    healTarget: 'ally',
    desc: 'Restaura HP do aliado com energia espiritual.',
  },
  bencao_lunar: {
    id: 'bencao_lunar',
    name: 'Bênção Lunar',
    icon: '🌙',
    type: 'buff',
    power: [0, 0],
    accuracy: 1,
    buffStat: 'attack',
    buffAmount: 8,
    desc: 'A lua eleva o ataque da equipe. +8 ataque por 2 turnos.',
  },
  explosao_espiritual: {
    id: 'explosao_espiritual',
    name: 'Explosão Espiritual',
    icon: '💥',
    type: 'special',
    power: [25, 40],
    accuracy: 0.75,
    desc: 'Libera toda energia espiritual acumulada — altamente poderoso mas impreciso.',
  },

  // ── Lynn ──
  esporo_curativo: {
    id: 'esporo_curativo',
    name: 'Esporo Curativo',
    icon: '🌿',
    type: 'heal',
    power: [20, 30],
    accuracy: 1,
    desc: 'Esporeia poeira curativa que regenera HP.',
  },
  trepadeira: {
    id: 'trepadeira',
    name: 'Trepadeira',
    icon: '🌱',
    type: 'atk',
    power: [10, 16],
    accuracy: 1,
    dot: { turns: 2, dmg: 6 },
    desc: 'Vinhas enredadas causam dano contínuo por 2 turnos.',
  },
  pocao_de_ervas: {
    id: 'pocao_de_ervas',
    name: 'Poção de Ervas',
    icon: '⚗️',
    type: 'heal',
    power: [30, 40],
    accuracy: 1,
    healTarget: 'ally',
    desc: 'Cura significativa para o aliado com poção artesanal.',
  },
  raiz_presa: {
    id: 'raiz_presa',
    name: 'Raiz Presa',
    icon: '🌳',
    type: 'special',
    power: [8, 14],
    accuracy: 0.85,
    stun: 1,
    desc: 'Raízes imobilizam o inimigo, fazendo-o perder 1 turno.',
  },

  // ── Frosty ──
  garra_gelo: {
    id: 'garra_gelo',
    name: 'Garra de Gelo',
    icon: '🐉',
    type: 'atk',
    power: [20, 30],
    accuracy: 0.9,
    desc: 'Ataque físico brutal com garras congelantes.',
  },
  escama_dragonica: {
    id: 'escama_dragonica',
    name: 'Escama Dracônica',
    icon: '🛡️',
    type: 'buff',
    power: [0, 0],
    accuracy: 1,
    buffStat: 'defense',
    buffAmount: 10,
    desc: 'Endurece as escamas. +10 defesa por 2 turnos.',
  },
  rugido_intimidador: {
    id: 'rugido_intimidador',
    name: 'Rugido Intimidador',
    icon: '😤',
    type: 'special',
    power: [0, 0],
    accuracy: 0.9,
    debuff: { stat: 'attack', amount: -8, turns: 2 },
    desc: 'Rugido aterrorizante reduz o ataque do inimigo por 2 turnos.',
  },
  ventania_glacial: {
    id: 'ventania_glacial',
    name: 'Ventania Glacial',
    icon: '❄️',
    type: 'atk',
    power: [15, 22],
    accuracy: 0.95,
    aoe: true,
    desc: 'Vento gelado atinge o campo inteiro.',
  },
};

// ────────── LUTADORES JOGÁVEIS ──────────

export const PLAYER_FIGHTER = {
  id: 'leitor',
  name: 'O Leitor',
  icon: '📚',
  sprite: null,         // sem sprite — usa ícone
  maxHp: 80,
  baseAttack: 15,
  baseDefense: 8,
  moves: ['golpe_arcano', 'escudo_palavras', 'leitura_rapida', 'improviso'],
  color: '#c084fc',
  desc: 'Você — o leitor desta história. Sua força vem da imaginação.',
};

export const PROTAGONISTS = {
  uzume: {
    id: 'uzume',
    name: 'Uzume',
    icon: '✦',
    sprite: 'assets/characters/uzume.png',
    maxHp: 90,
    baseAttack: 20,
    baseDefense: 7,
    moves: ['chama_estelar', 'vinculo_mistico', 'bencao_lunar', 'explosao_espiritual'],
    color: '#f9a8d4',
    desc: 'A protagonista espiritual. Magia poderosa mas precisão variável.',
    aiStrategy: 'aggressive', // tende a atacar, cura aliado quando baixo
  },
  lynn: {
    id: 'lynn',
    name: 'Lynn',
    icon: '🌿',
    sprite: 'assets/characters/lynn.png',
    maxHp: 100,
    baseAttack: 12,
    baseDefense: 10,
    moves: ['esporo_curativo', 'trepadeira', 'pocao_de_ervas', 'raiz_presa'],
    color: '#86efac',
    desc: 'A natureza encarnada. Suporte e controle de campo exemplares.',
    aiStrategy: 'support',   // cura com frequência, usa controle de status
  },
  frosty: {
    id: 'frosty',
    name: 'Frosty',
    icon: '🐉',
    sprite: 'assets/characters/frosty.png',
    maxHp: 85,
    baseAttack: 22,
    baseDefense: 14,
    moves: ['garra_gelo', 'escama_dragonica', 'rugido_intimidador', 'ventania_glacial'],
    color: '#67e8f9',
    desc: 'A dracônica solitária. Alta defesa e ataque, poucas concessões.',
    aiStrategy: 'tank',      // buff defesa, debuff inimigo, ataque pesado
  },
};

// ────────── INIMIGOS ──────────
// sprites de assets/inimigos/

export const ENEMIES = [
  {
    id: 'sombra_errante',
    name: 'Sombra Errante',
    icon: '👻',
    sprite: 'assets/inimigos/Megapack III Void Gargoyle.png',
    maxHp: 60,
    baseAttack: 10,
    baseDefense: 4,
    reward: { stars: 1, affection: 1 },
    difficulty: 1,
    moves: [
      { name: 'Toque Sombrio', power: [8, 14], type: 'atk', desc: 'Ataque básico de trevas.' },
      { name: 'Grito Etéreo',  power: [5, 10], type: 'atk', debuff: { stat: 'attack', amount: -3, turns: 1 }, desc: 'Grito que enfraquece.' },
    ],
    intro: 'Uma sombra sem forma emerge das paredes da arena...',
  },
  {
    id: 'guardiao_pedra',
    name: 'Guardião de Pedra',
    icon: '🗿',
    sprite: 'assets/inimigos/Megapack III Behemoth.png',
    maxHp: 120,
    baseAttack: 14,
    baseDefense: 12,
    reward: { stars: 2, affection: 2 },
    difficulty: 2,
    moves: [
      { name: 'Pancada Granítica', power: [12, 20], type: 'atk', desc: 'Golpe pesado de pedra.' },
      { name: 'Barreira Rochosa',  power: [0, 0],   type: 'buff', buffStat: 'defense', buffAmount: 8, desc: 'Se fortalece.' },
      { name: 'Tremor',            power: [8, 16],   type: 'atk', aoe: true, desc: 'Tremor que atinge todos.' },
    ],
    intro: 'Um colosso de pedra desperta, seus olhos ardendo em âmbar...',
  },
  {
    id: 'bruxo_rival',
    name: 'Bruxo Rival',
    icon: '🧙',
    sprite: 'assets/inimigos/Megapack III Fallen Kings Arcane King Jeffroy.png',
    maxHp: 95,
    baseAttack: 18,
    baseDefense: 8,
    reward: { stars: 3, affection: 3 },
    difficulty: 3,
    moves: [
      { name: 'Raio Arcano',     power: [16, 26], type: 'atk', desc: 'Magia arcana precisa.' },
      { name: 'Maldição',        power: [0, 0],   type: 'special', dot: { turns: 3, dmg: 8 }, desc: 'Amaldiçoa — dano por 3 turnos.' },
      { name: 'Drenar Vida',     power: [12, 18], type: 'special', healSelf: true, desc: 'Rouba HP do alvo.' },
      { name: 'Tempestade Caos', power: [20, 32], type: 'atk', accuracy: 0.7, desc: 'Ataque massivo mas impreciso.' },
    ],
    intro: 'Um estudante rival materializa-se, sorriso torto no rosto...',
  },
];
