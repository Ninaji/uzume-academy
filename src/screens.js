// ═══════════════════════════════════════════
//  SCREENS — Gerenciamento de telas
// ═══════════════════════════════════════════

const $ = id => document.getElementById(id);

/**
 * Mostra uma tela e esconde todas as outras.
 * @param {string} id - ID do elemento da tela
 */
export function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

/**
 * Verifica se uma tela específica está ativa.
 */
export function isScreenActive(id) {
  return $(id).classList.contains('active');
}

export { $ };
