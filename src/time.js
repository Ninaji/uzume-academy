// ═══════════════════════════════════════════
//  TIME — Ciclo de tempo do dia
// ═══════════════════════════════════════════

import { G, saveGame, getMaxActions } from './state.js';

/**
 * Definição dos períodos do dia.
 */
export const PERIODS = [
  { id: 0, name: 'Manhã',      icon: '☀️',  cssClass: 'time-morning'   },
  { id: 1, name: 'Dia',        icon: '🌤️', cssClass: 'time-day'       },
  { id: 2, name: 'Tarde',      icon: '🌅',  cssClass: 'time-afternoon' },
  { id: 3, name: 'Noite',      icon: '🌙',  cssClass: 'time-night'     },
  { id: 4, name: 'Madrugada',  icon: '🌑',  cssClass: 'time-latenight' },
];

/**
 * Retorna info do período atual.
 */
export function getCurrentPeriod() {
  return PERIODS[G.period] || PERIODS[0];
}

/**
 * Consome 1 ação. Se as ações acabarem, avança o período.
 * Retorna true se o período mudou.
 */
export function consumeAction() {
  G.actionsLeft--;

  if (G.actionsLeft <= 0) {
    advancePeriod();
    saveGame();
    return true;
  }

  saveGame();
  return false;
}

/**
 * Avança para o próximo período. Se estamos na madrugada, avança o dia.
 */
export function advancePeriod() {
  G.period++;

  if (G.period >= PERIODS.length) {
    G.period = 0;
    G.day++;
    G.dialoguesSeenToday = new Set();
  }

  // Ações recalculadas com base em skills
  G.actionsLeft = getMaxActions();
}

/**
 * Retorna a classe CSS de overlay baseada no período atual.
 */
export function getTimeCssClass() {
  return getCurrentPeriod().cssClass;
}

/**
 * Verifica se o jogador pode realizar uma ação (tem ações restantes).
 */
export function canAct() {
  return G.actionsLeft > 0;
}
