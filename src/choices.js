// ═══════════════════════════════════════════
//  CHOICES — Sistema de escolhas do jogador
// ═══════════════════════════════════════════

import { G } from './state.js';
import { $ } from './screens.js';
import { addAffection } from './hud.js';

/**
 * Exibe opções de escolha na tela de diálogo.
 * @param {Array} options - Array de { text, affection }
 * @param {Function} onChoose - Callback com a opção escolhida
 */
export function showChoices(options, onChoose) {
  if (!options || options.length === 0) {
    onChoose(null);
    return;
  }

  G.waitingChoice = true;
  const wrap = $('choices-wrap');
  wrap.style.display = 'flex';
  wrap.innerHTML = '';

  $('dlg-advance').style.display = 'none';

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = opt.text;
    btn.onclick = () => {
      addAffection(opt.affection || 0);
      wrap.style.display = 'none';
      G.waitingChoice = false;
      onChoose(opt);
    };
    wrap.appendChild(btn);
  });
}

/**
 * Esconde as escolhas.
 */
export function hideChoices() {
  const wrap = $('choices-wrap');
  if (wrap) {
    wrap.style.display = 'none';
    wrap.innerHTML = '';
  }
  G.waitingChoice = false;
}
