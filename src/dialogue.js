// ═══════════════════════════════════════════
//  DIALOGUE — Engine de diálogo (typewriter)
// ═══════════════════════════════════════════

import { G } from './state.js';
import { $ } from './screens.js';

/**
 * Efeito typewriter — escreve o texto letra por letra.
 * @param {HTMLElement} el - Elemento onde o texto será escrito
 * @param {string} text - Texto a exibir
 * @param {Function} onDone - Callback ao terminar
 */
export function typewriterEffect(el, text, onDone) {
  G.typing = true;
  G.skipAll = false;
  clearTimeout(G.typeTimer);
  el.innerHTML = '';
  let i = 0;
  const cursor = document.createElement('span');
  cursor.className = 'dlg-cursor';
  el.appendChild(cursor);

  function tick() {
    if (G.skipAll) {
      el.innerHTML = '';
      el.textContent = text;
      G.typing = false;
      onDone();
      return;
    }
    if (i >= text.length) {
      cursor.remove();
      onDone();
      return;
    }
    el.insertBefore(document.createTextNode(text[i++]), cursor);
    G.typeTimer = setTimeout(tick, 22);
  }
  tick();
}

/**
 * Exibe uma linha de diálogo no box.
 * @param {Array} lines - Array de linhas
 * @param {number} idx - Índice da linha atual
 * @param {Function} onEnd - Callback quando todas as linhas terminam
 */
export function showDialogueLine(lines, idx, onEnd) {
  G._lineIdx = idx;

  if (idx >= lines.length) {
    onEnd();
    return;
  }

  const line = lines[idx];
  const nameEl = $('dlg-name');
  const textEl = $('dlg-text');
  const advEl = $('dlg-advance');

  advEl.style.display = 'none';

  if (line.narrator) {
    nameEl.textContent = '';
    nameEl.style.display = 'none';
    textEl.classList.toggle('italic', !!line.italic);
  } else {
    nameEl.textContent = line.char || '';
    nameEl.style.display = line.char ? 'block' : 'none';
    nameEl.className = 'dlg-name';
    textEl.classList.remove('italic');
  }

  // Armazena para avanço
  G._lines = lines;
  G._lineIdx = idx;
  G._onDialogueEnd = onEnd;

  typewriterEffect(textEl, line.text, () => {
    advEl.style.display = 'block';
    G.typing = false;
  });
}

/**
 * Avança para a próxima linha ou finaliza.
 */
export function advanceDialogue() {
  if (G.waitingChoice) return;

  if (G.typing) {
    skipTypewriter();
    return;
  }

  if (!G._lines) return;
  showDialogueLine(G._lines, G._lineIdx + 1, G._onDialogueEnd);
}

/**
 * Pula o efeito typewriter.
 */
export function skipTypewriter(e) {
  if (e) e.stopPropagation();
  G.skipAll = true;
}

/**
 * Configura o diálogo para exibir um conjunto de linhas.
 * Mostra a tela de diálogo e inicia a primeira linha.
 * @param {Array} lines - Linhas do diálogo
 * @param {boolean} showChar - Se mostra o sprite da personagem
 * @param {Function} onEnd - Callback ao terminar
 */
export function startDialogue(lines, showChar, onEnd) {
  const charWrap = $('char-wrap');

  if (showChar) {
    charWrap.classList.remove('hidden');
  } else {
    charWrap.classList.add('hidden');
  }

  showDialogueLine(lines, 0, onEnd);
}
