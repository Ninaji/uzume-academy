// ═══════════════════════════════════════════
//  TOASTS — Notificações visuais de feedback
// ═══════════════════════════════════════════

const SKILL_NAMES = {
  foco: 'Foco',
  magia: 'Magia',
  herbalismo: 'Herbalismo',
  leitura: 'Leitura',
};

/**
 * Mostra toast de skill up ou recompensas de evento.
 * @param {string} skill - Nome da skill
 * @param {number} gain - Quantidade ganha
 * @param {number} newLevel - Novo nível
 * @param {object} [event] - Evento com rewards (opcional)
 */
export function showSkillUpFeedback(skill, gain, newLevel, event) {
  let text;

  if (event && event.rewards) {
    const parts = [];
    if (event.rewards.stars) parts.push(`⭐ +${event.rewards.stars}`);
    if (event.rewards.affection) parts.push(`♥ +${event.rewards.affection}`);
    if (event.rewards.skills) {
      for (const [s, v] of Object.entries(event.rewards.skills)) {
        parts.push(`${SKILL_NAMES[s] || s} +${v}`);
      }
    }
    text = parts.join(' · ') || 'Evento completo!';
  } else {
    text = `${SKILL_NAMES[skill] || skill} +${gain} → Nv.${newLevel}`;
  }

  const toast = document.createElement('div');
  toast.className = 'skill-toast';
  toast.innerHTML = `<span class="skill-toast-icon">⬆</span><span class="skill-toast-text">${text}</span>`;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.add('hide');
      setTimeout(() => toast.remove(), 500);
    }, 2500);
  });
}
