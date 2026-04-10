// ═══════════════════════════════════════════
//  EVENTS — Motor de eventos condicionais
// ═══════════════════════════════════════════

import { G, saveGame, levelUpSkill } from './state.js';
import { EVENTS } from './data/events.js';
import { addAffection } from './hud.js';

/**
 * Verifica se um evento pode ser trigado no contexto atual.
 * @param {object} event - Definição do evento
 * @returns {boolean}
 */
function checkConditions(event) {
  const c = event.conditions;
  if (!c) return true;

  // Localização
  if (event.location && event.location !== G.playerLocation) return false;

  // Período
  if (event.period !== null && event.period !== undefined && event.period !== G.period) return false;

  // Já visto (oneTime)
  if (event.oneTime && G.completedEvents.has(event.id)) return false;

  // Stats mínimos
  if (c.minStars !== undefined && G.stars < c.minStars) return false;
  if (c.minDays !== undefined && G.day < c.minDays) return false;
  if (c.minAffection !== undefined && G.affection < c.minAffection) return false;

  // Skills mínimas
  if (c.minSkills) {
    for (const [skill, minVal] of Object.entries(c.minSkills)) {
      if ((G.skills[skill] || 0) < minVal) return false;
    }
  }

  return true;
}

/**
 * Busca o primeiro evento elegível para o contexto atual.
 * @returns {object|null} O evento ou null
 */
export function findEligibleEvent() {
  for (const event of EVENTS) {
    if (checkConditions(event)) {
      return event;
    }
  }
  return null;
}

/**
 * Marca um evento como completado.
 */
export function completeEvent(eventId) {
  G.completedEvents.add(eventId);
  saveGame();
}

/**
 * Aplica as recompensas de um evento.
 */
export function applyRewards(event) {
  if (!event.rewards) return;

  const r = event.rewards;

  if (r.stars) {
    G.stars += r.stars;
  }

  if (r.affection) {
    addAffection(r.affection);
  }

  if (r.skills) {
    for (const [skill, amount] of Object.entries(r.skills)) {
      levelUpSkill(skill, amount);
    }
  }

  saveGame();
}

/**
 * Verifica condições de um evento por ID (para debug).
 */
export function getEventStatus(eventId) {
  const event = EVENTS.find(e => e.id === eventId);
  if (!event) return null;

  return {
    id: event.id,
    eligible: checkConditions(event),
    completed: G.completedEvents.has(event.id),
    conditions: event.conditions,
  };
}

/**
 * Retorna todos os eventos com seu status.
 */
export function getAllEventsStatus() {
  return EVENTS.map(e => getEventStatus(e.id));
}
