// ═══════════════════════════════════════════
//  MAIN — Entry point do jogo
// ═══════════════════════════════════════════

import { G, resetState, loadSave, saveGame } from './state.js';
import { showScreen, $, isScreenActive } from './screens.js';
import { showMap, advanceDialogue } from './map.js';
import { spawnParticles } from './particles.js';
import { updateHUD } from './hud.js';
import { continueAfterMinigame, cleanupMinigames } from './minigames.js';
import { skipTypewriter } from './dialogue.js';
import './dormitory.js';                         // Registra window.* do dormitório
import { setRitualReturnFn } from './ritual.js'; // Registra window.* do ritual
import { closeBattleResult } from './battle.js';         // Arena: resultado
import { loadHermesDialogues } from './data/hermes_loader.js'; // Ponte Hermes

// Liga o ritual ao mapa (evita dependência circular)
setRitualReturnFn(() => showMap());

// Carrega diálogos do Hermes em background (falha silenciosa se ausente)
loadHermesDialogues();

// ────────── GAME ACTIONS ──────────

/**
 * Inicia um novo jogo.
 */
window.startGame = function() {
  resetState();
  saveGame();
  showMap();
};

/**
 * Carrega save existente ou inicia novo.
 */
window.loadGame = function() {
  if (loadSave()) {
    showMap();
  } else {
    window.startGame();
  }
};

/**
 * Volta para a tela título.
 */
window.goToTitle = function() {
  spawnParticles('title-particles', 20);
  showScreen('screen-title');
};

/**
 * Avança diálogo — chamado pelo onclick do dlg-inner.
 */
window.advanceVN = function() {
  advanceDialogue();
};

/**
 * Pula typewriter — chamado pelo botão PULAR.
 */
window.skipTypewriter = function(e) {
  skipTypewriter(e);
};

/**
 * Continua após minigame.
 */
window.continueAfterMinigame = function() {
  continueAfterMinigame();
  showMap();
};

/**
 * Fecha resultado da batalha e volta ao mapa.
 */
window.closeBattleResult = function() {
  closeBattleResult();
  showMap();
};

/**
 * Cancela seleção de parceiro e volta ao mapa.
 */
window.cancelArena = function() {
  showMap();
};

// ────────── KEYBOARD ──────────

document.addEventListener('keydown', e => {
  if (e.code === 'Space' || e.code === 'Enter') {
    if (isScreenActive('screen-dialogue')) advanceDialogue();
    if (isScreenActive('screen-result')) {
      continueAfterMinigame();
      showMap();
    }
  }
  if (e.code === 'Escape') {
    if (isScreenActive('screen-minigame')) {
      cleanupMinigames();
      showMap();
    }
    if (isScreenActive('screen-dialogue')) {
      showMap();
    }
  }
});

// ────────── INIT ──────────

spawnParticles('title-particles', 20);
