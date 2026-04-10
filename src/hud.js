// ═══════════════════════════════════════════
//  HUD — Interface de status do jogador
// ═══════════════════════════════════════════

import { G, getMaxActions } from './state.js';
import { getCurrentPeriod } from './time.js';
import { $ } from './screens.js';

/**
 * Atualiza todo o HUD (estrelas, afinidade, tempo).
 */
export function updateHUD() {
  updateStars();
  updateHearts();
  updateTimeDisplay();
  updateActionsDisplay();
}

function updateStars() {
  const el = $('stars-count');
  if (el) el.textContent = G.stars;
}

function updateHearts() {
  const hearts = document.querySelectorAll('#map-hearts .heart');
  hearts.forEach((h, i) => {
    const threshold = (i + 1) * 2;
    h.classList.toggle('filled', G.affection >= threshold);
  });

  // Also update dialogue screen hearts
  const dlgHearts = document.querySelectorAll('#dlg-hearts .heart');
  dlgHearts.forEach((h, i) => {
    const threshold = (i + 1) * 2;
    h.classList.toggle('filled', G.affection >= threshold);
  });
}

function updateTimeDisplay() {
  const period = getCurrentPeriod();
  const dayEl = $('day-display');
  const periodEl = $('period-display');

  if (dayEl) dayEl.textContent = `Dia ${G.day}`;
  if (periodEl) {
    periodEl.textContent = `${period.icon} ${period.name}`;
  }
}

function updateActionsDisplay() {
  const max = getMaxActions();
  const el = $('actions-display');
  if (el) {
    el.textContent = `${G.actionsLeft}/${max}`;
    el.classList.toggle('low', G.actionsLeft <= 1);
  }

  // Render dynamic action dots
  const dotsWrap = $('action-dots-wrap');
  if (dotsWrap) {
    dotsWrap.innerHTML = '';
    for (let i = 0; i < max; i++) {
      const dot = document.createElement('span');
      dot.className = 'action-dot' + (i >= G.actionsLeft ? ' spent' : '');
      dotsWrap.appendChild(dot);
    }
  }
}

/**
 * Adiciona afinidade e atualiza HUD.
 */
export function addAffection(n) {
  G.affection = Math.min(10, G.affection + n);
  updateHUD();
  if (n > 0) pulseHearts();
}

function pulseHearts() {
  const wraps = document.querySelectorAll('.affection-hearts');
  wraps.forEach(wrap => {
    wrap.style.transform = 'scale(1.3)';
    setTimeout(() => (wrap.style.transform = ''), 300);
  });
}
