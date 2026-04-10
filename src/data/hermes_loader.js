// ═══════════════════════════════════════════════════════════
//  HERMES LOADER — Ponte entre diálogos gerados pelo Hermes
//                  e o sistema de diálogos do jogo
// ═══════════════════════════════════════════════════════════
//
//  Arquivos lidos:
//    assets/dialogues/hermes_pool.json       → diálogos prontos
//    assets/dialogues/hermes_suggestions.json → sugestões de criação (log only)
//
//  Trigger types:
//    "location" → entra em DIALOGUES[location][period] automaticamente
//    "id"       → disparado só por startHermesDialogue(id)
//
//  Fallback:
//    Se o local/personagem primário não existir no jogo ainda,
//    o campo "fallback" define onde encaixar o diálogo até que
//    o conteúdo real seja implementado.

import { LOCATIONS } from './locations.js';
import { DIALOGUES } from './dialogues.js';
import { startDialogue } from '../dialogue.js';
import { showChoices, hideChoices } from '../choices.js';

// Mapa de todos os diálogos Hermes por ID
export const HERMES_MAP = {};

// IDs de locais que existem no jogo agora
function locationExists(id) {
  return id && !!LOCATIONS[id];
}

/**
 * Resolve qual location/period usar para um diálogo,
 * considerando fallback se o local primário não existir.
 * Retorna { location, period } ou null se nenhum funcionar.
 */
function resolveLocation(dlg) {
  if (locationExists(dlg.location)) {
    return { location: dlg.location, period: dlg.period };
  }

  if (dlg.fallback?.location && locationExists(dlg.fallback.location)) {
    const period = dlg.fallback.period ?? dlg.period;
    console.info(
      `[Hermes] "${dlg.id}": local "${dlg.location}" não existe → fallback para "${dlg.fallback.location}" (período ${period})`
    );
    return { location: dlg.fallback.location, period };
  }

  console.warn(
    `[Hermes] "${dlg.id}": local "${dlg.location}" não existe e sem fallback válido — diálogo ignorado para location trigger.`
  );
  return null;
}

/**
 * Carrega hermes_pool.json e integra ao sistema de diálogos.
 * Chamado uma vez no init do jogo (main.js).
 * Falha silenciosamente se o arquivo não existir.
 */
export async function loadHermesDialogues() {
  let pool;

  try {
    const res = await fetch('assets/dialogues/hermes_pool.json');
    if (!res.ok) return;
    pool = await res.json();
  } catch {
    return; // arquivo ausente ou JSON inválido — sem crash
  }

  if (!Array.isArray(pool)) return;

  let loaded = 0;
  let fallbacks = 0;
  let skipped = 0;

  for (const dlg of pool) {
    if (!dlg.id) continue;

    // Registra no mapa por ID (sempre, independente de trigger)
    HERMES_MAP[dlg.id] = dlg;

    // Integra ao DIALOGUES para disparo automático por local/período
    if (dlg.trigger === 'location') {
      const resolved = resolveLocation(dlg);

      if (!resolved) { skipped++; continue; }

      const { location, period } = resolved;
      if (resolved.location !== dlg.location) fallbacks++;

      if (!DIALOGUES[location])          DIALOGUES[location] = {};
      if (!DIALOGUES[location][period])  DIALOGUES[location][period] = [];

      const jaExiste = DIALOGUES[location][period].some(d => d.id === dlg.id);
      if (!jaExiste) {
        DIALOGUES[location][period].push(dlg);
      }
    }

    loaded++;
  }

  console.log(
    `[Hermes] ${loaded} diálogo(s) carregado(s)` +
    (fallbacks ? ` | ${fallbacks} em fallback` : '') +
    (skipped   ? ` | ${skipped} ignorado(s) sem local válido` : '')
  );
}

/**
 * Dispara um diálogo Hermes diretamente pelo ID.
 * Útil para eventos, cutscenes ou gatilhos manuais.
 *
 * @param {string} id - ID do diálogo em hermes_pool.json
 * @param {Function} onEnd - Callback após fim do diálogo (opcional)
 * @returns {boolean} true se encontrado e iniciado, false se não existir
 *
 * Exemplo:
 *   startHermesDialogue('hermes_ev_uzume_confissao', () => showMap());
 */
export function startHermesDialogue(id, onEnd) {
  const dlg = HERMES_MAP[id];
  if (!dlg) {
    console.warn(`[Hermes] Diálogo não encontrado: "${id}"`);
    return false;
  }

  const showChar = !!dlg.sprite;

  if (showChar && dlg.sprite) {
    const charImg = document.getElementById('char-sprite');
    if (charImg) charImg.src = dlg.sprite;
  }

  startDialogue(dlg.lines || [], showChar, () => {
    if (dlg.choices && dlg.choices.length > 0) {
      showChoices(dlg.choices, () => {
        hideChoices();
        if (onEnd) onEnd(dlg);
      });
    } else {
      if (onEnd) onEnd(dlg);
    }
  });

  return true;
}
