// ═══════════════════════════════════════════
//  SCHEDULES — Onde cada NPC está por período
// ═══════════════════════════════════════════
//
//  Período: 0=Manhã, 1=Dia, 2=Tarde, 3=Noite, 4=Madrugada

/**
 * Dados de todos os NPCs.
 * Cada NPC tem: id, name, icon, sprite, schedule, available
 */
export const NPCS = {
  uzume: {
    id: 'uzume',
    name: 'Uzume',
    icon: '✦',
    sprite: 'assets/characters/uzume.png',
    schedule: {
      0: 'library',      // Manhã — estudando na biblioteca
      1: 'garden',       // Dia — cuidando das plantas
      2: 'hallway',      // Tarde — andando pela academia
      3: 'rooftop',      // Noite — olhando as estrelas
      4: 'dormitory',    // Madrugada — dormindo
    },
    available: [0, 1, 2, 3], // períodos em que pode conversar
  },

  lynn: {
    id: 'lynn',
    name: 'Lynn',
    icon: '🌿',
    sprite: 'assets/characters/lynn.png',
    schedule: {
      0: 'garden',       // Manhã — entre as plantas
      1: 'library',      // Dia — lendo sobre herbologia
      2: 'garden',       // Tarde — de volta ao jardim
      3: 'hallway',      // Noite — voltando pro quarto
      4: 'dormitory',    // Madrugada — dormindo
    },
    available: [0, 1, 2, 3],
  },

  frosty: {
    id: 'frosty',
    name: 'Frosty',
    icon: '🐉',
    sprite: 'assets/characters/frosty.png',
    schedule: {
      0: 'rooftop',      // Manhã — treino solo
      1: 'hallway',      // Dia — patrulhando
      2: 'library',      // Tarde — pesquisando runas
      3: 'rooftop',      // Noite — contemplando
      4: 'rooftop',      // Madrugada — dorme pouco
    },
    available: [0, 1, 2, 3],
  },

  vaela: {
    id: 'vaela',
    name: 'Vaela',
    icon: '🌸',
    sprite: 'assets/characters/npc_generico.png',
    schedule: {
      0: 'hallway',      // Manhã — passeando pelo corredor
      1: 'garden',       // Dia — observando as flores
      2: 'rooftop',      // Tarde — contemplando a vista
      3: 'library',      // Noite — leitura solitária
      4: 'dormitory',    // Madrugada — dormindo
    },
    available: [0, 1, 2, 3],
  },
};

/**
 * Retorna todos os IDs de NPCs.
 */
export function getAllNpcIds() {
  return Object.keys(NPCS);
}

/**
 * Retorna a localização de um NPC em um período.
 */
export function getNpcLocation(npcId, period) {
  const npc = NPCS[npcId];
  if (!npc) return 'dormitory';
  return npc.schedule[period] || 'dormitory';
}

/**
 * Verifica se um NPC está disponível para conversa nesse período.
 */
export function isNpcAvailable(npcId, period) {
  const npc = NPCS[npcId];
  if (!npc) return false;
  return npc.available.includes(period);
}

// ── Compat: funções originais da Uzume ──

export function getUzumeLocation(period) {
  return getNpcLocation('uzume', period);
}

export function isUzumeAvailable(period) {
  return isNpcAvailable('uzume', period);
}

export const UZUME_SCHEDULE = NPCS.uzume.schedule;
