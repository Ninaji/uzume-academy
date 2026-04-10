// ═══════════════════════════════════════════
//  CHARACTERS — NPCs, schedule, encontros
// ═══════════════════════════════════════════

import { G } from './state.js';
import { NPCS, getAllNpcIds, getNpcLocation, isNpcAvailable, getUzumeLocation, isUzumeAvailable } from './data/schedules.js';
import { getDialogue, GENERIC_DIALOGUES } from './data/dialogues.js';

// ────────── MULTI-NPC QUERIES ──────────

/**
 * Retorna a lista de NPCs presentes no local do jogador.
 * Cada item: { id, name, icon, sprite, canTalk }
 */
export function getNpcsAtPlayerLocation() {
  const result = [];
  for (const id of getAllNpcIds()) {
    const npc = NPCS[id];
    const loc = getNpcLocation(id, G.period);
    if (loc === G.playerLocation) {
      result.push({
        id: npc.id,
        name: npc.name,
        icon: npc.icon,
        sprite: npc.sprite,
        canTalk: isNpcAvailable(id, G.period),
      });
    }
  }
  return result;
}

/**
 * Retorna todos os NPCs com seus locais atuais (para marcar no mapa).
 */
export function getAllNpcLocations() {
  const result = {};
  for (const id of getAllNpcIds()) {
    result[id] = {
      ...NPCS[id],
      currentLocation: getNpcLocation(id, G.period),
    };
  }
  return result;
}

// ────────── UZUME COMPAT (backward-compatible) ──────────

export function isUzumeHere() {
  return getUzumeLocation(G.period) === G.playerLocation;
}

export function canTalkToUzume() {
  return isUzumeHere() && isUzumeAvailable(G.period);
}

export function getUzumeDialogue() {
  const dialogue = getDialogue(G.playerLocation, G.period, G.affection);
  if (dialogue) return dialogue;

  const generic = GENERIC_DIALOGUES
    .filter(d => G.affection >= d.minAffection)
    .sort((a, b) => b.minAffection - a.minAffection);

  return generic[0] || GENERIC_DIALOGUES[0];
}

export function getUzumeCurrentLocation() {
  return getUzumeLocation(G.period);
}
