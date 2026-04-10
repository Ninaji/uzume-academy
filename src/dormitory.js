// ═══════════════════════════════════════════
//  DORMITORY — Espelho, armário, cheats
// ═══════════════════════════════════════════

import { G, saveGame } from './state.js';
import { updateHUD } from './hud.js';
import { $ } from './screens.js';

// ────────── MIRROR (ESPELHO) ──────────

export function openMirror() {
  const modal = $('stats-modal');
  if (!modal) return;
  $('stat-day').textContent = G.day;
  $('stat-affection').textContent = G.affection;
  $('stat-stars').textContent = G.stars;
  $('stat-dialogues').textContent = G.totalDialogues;
  $('stat-foco').textContent = G.skills.foco;
  $('stat-magia').textContent = G.skills.magia;
  $('stat-herbalismo').textContent = G.skills.herbalismo;
  $('stat-leitura').textContent = G.skills.leitura;
  modal.classList.add('open');
}

window.closeMirror = function () {
  const m = $('stats-modal');
  if (m) m.classList.remove('open');
};

// ────────── WARDROBE (ARMÁRIO) ──────────

export function openWardrobe() {
  const modal = $('wardrobe-modal');
  if (modal) modal.classList.add('open');
}

window.closeWardrobe = function () {
  const m = $('wardrobe-modal');
  if (m) m.classList.remove('open');
};

// ────────── CHEAT / DEBUG PANEL ──────────

window.openCheats = function () {
  const modal = $('cheat-modal');
  if (modal) modal.classList.add('open');
  updateCheatDisplay();
};

window.closeCheats = function () {
  const m = $('cheat-modal');
  if (m) m.classList.remove('open');
};

window.cheatSet = function (field, value) {
  const v = parseInt(value) || 0;
  if (field === 'stars') G.stars = v;
  else if (field === 'affection') G.affection = Math.min(10, v);
  else if (field === 'day') G.day = Math.max(1, v);
  else if (field === 'period') G.period = Math.min(4, Math.max(0, v));
  else if (field === 'actionsLeft') G.actionsLeft = Math.max(0, v);
  else if (G.skills[field] !== undefined) G.skills[field] = v;
  saveGame();
  updateHUD();
  updateCheatDisplay();
};

function updateCheatDisplay() {
  const el = $('cheat-values');
  if (!el) return;
  el.innerHTML = `
    stars=${G.stars} | affection=${G.affection} | day=${G.day} | period=${G.period} | actions=${G.actionsLeft}
    <br>foco=${G.skills.foco} | magia=${G.skills.magia} | herbalismo=${G.skills.herbalismo} | leitura=${G.skills.leitura}
    <br>events: [${[...G.completedEvents].join(', ')}]
  `;
}

window.cheatResetEvents = function () {
  G.completedEvents = new Set();
  saveGame();
  updateCheatDisplay();
};
