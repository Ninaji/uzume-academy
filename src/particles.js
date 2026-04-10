// ═══════════════════════════════════════════
//  PARTICLES — Sistema de partículas flutuantes
// ═══════════════════════════════════════════

import { $ } from './screens.js';

const COLORS = ['#c084fc', '#67e8f9', '#f9a8d4', '#fcd34d', '#a5f3fc'];

/**
 * Gera partículas flutuantes em um container.
 * @param {string} containerId - ID do elemento container
 * @param {number} count - Quantidade de partículas
 */
export function spawnParticles(containerId, count = 15) {
  const c = $(containerId);
  if (!c) return;
  c.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${2 + Math.random() * 4}px;
      height: ${2 + Math.random() * 4}px;
      background: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
      animation-duration: ${5 + Math.random() * 12}s;
      animation-delay: ${Math.random() * 8}s;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
    `;
    c.appendChild(p);
  }
}
