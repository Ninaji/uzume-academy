// ═══════════════════════════════════════════
//  STATE — Estado global do jogo sandbox
// ═══════════════════════════════════════════

export const G = {
  // --- Jogador ---
  affection: 0,
  stars: 0,
  playerLocation: 'dormitory',

  // --- Skills ---
  skills: {
    foco: 0,        // Aumenta ações por período (base 2 + floor(foco/3))
    magia: 0,       // Melhora performance nos minigames
    herbalismo: 0,  // Desbloqueia receitas no jardim
    leitura: 0,     // Desbloqueia diálogos extras na biblioteca
  },

  // --- Tempo ---
  day: 1,
  period: 0,          // 0=Manhã, 1=Dia, 2=Tarde, 3=Noite, 4=Madrugada
  actionsLeft: 2,

  // --- Diálogo ---
  typing: false,
  typeTimer: null,
  waitingChoice: false,
  skipAll: false,
  _lines: null,
  _lineIdx: 0,
  _scene: null,
  _onDialogueEnd: null,

  // --- Minigames ---
  minigameIndex: 0,
  minigameStars: [0, 0, 0],

  // --- Tracking ---
  dialoguesSeenToday: new Set(),
  completedEvents: new Set(),
  totalDialogues: 0,

  // --- Arena ---
  battleWins: 0,
};

/**
 * Calcula o máximo de ações por período baseado em skills.
 * Base: 2, +1 a cada 3 níveis de foco.
 */
export function getMaxActions() {
  return 2 + Math.floor(G.skills.foco / 3);
}

/**
 * Salva o estado no localStorage.
 */
export function saveGame() {
  const data = {
    affection: G.affection,
    stars: G.stars,
    playerLocation: G.playerLocation,
    skills: { ...G.skills },
    day: G.day,
    period: G.period,
    actionsLeft: G.actionsLeft,
    minigameStars: G.minigameStars,
    totalDialogues: G.totalDialogues,
    completedEvents: [...G.completedEvents],
    battleWins: G.battleWins,
  };
  localStorage.setItem('uzume_save', JSON.stringify(data));
}

/**
 * Carrega o estado do localStorage. Retorna true se havia save.
 */
export function loadSave() {
  const raw = localStorage.getItem('uzume_save');
  if (!raw) return false;
  try {
    const data = JSON.parse(raw);
    Object.assign(G, data);
    if (data.skills) G.skills = { ...G.skills, ...data.skills };
    G.dialoguesSeenToday = new Set();
    G.completedEvents = new Set(data.completedEvents || []);
    G.battleWins = data.battleWins || 0;
    return true;
  } catch {
    return false;
  }
}

/**
 * Reseta estado para novo jogo.
 */
export function resetState() {
  G.affection = 0;
  G.stars = 0;
  G.playerLocation = 'dormitory';
  G.skills = { foco: 0, magia: 0, herbalismo: 0, leitura: 0 };
  G.day = 1;
  G.period = 0;
  G.actionsLeft = 2;
  G.typing = false;
  G.typeTimer = null;
  G.waitingChoice = false;
  G.skipAll = false;
  G._lines = null;
  G._lineIdx = 0;
  G._scene = null;
  G._onDialogueEnd = null;
  G.minigameIndex = 0;
  G.minigameStars = [0, 0, 0];
  G.dialoguesSeenToday = new Set();
  G.completedEvents = new Set();
  G.totalDialogues = 0;
  G.battleWins = 0;
}

/**
 * Incrementa uma skill e retorna o novo valor.
 */
export function levelUpSkill(skillName, amount = 1) {
  if (G.skills[skillName] !== undefined) {
    G.skills[skillName] += amount;
    return G.skills[skillName];
  }
  return 0;
}
