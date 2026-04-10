// ═══════════════════════════════════════════
//  RITUAL — Invocação Ancestral (Lovecraft)
// ═══════════════════════════════════════════

import { G, saveGame } from './state.js';
import { updateHUD } from './hud.js';
import { showScreen, $ } from './screens.js';

let _showMapFn = null;

/**
 * Registra a função de retorno ao mapa.
 * Evita dependência circular com map.js.
 */
export function setRitualReturnFn(fn) {
  _showMapFn = fn;
}

// ────────── OPEN / CLOSE ──────────

window.openRitual = function () {
  showScreen('screen-ritual');
  drawPentagram();
  const input = $('ritual-input');
  if (input) { input.value = ''; input.focus(); }
};

window.closeRitual = function () {
  if (_showMapFn) _showMapFn();
};

// ────────── TERMINAL COMMANDS ──────────

window.executeRitual = function (e) {
  if (e && e.key !== 'Enter') return;
  const input = $('ritual-input');
  const cmd = (input ? input.value.trim() : '').toLowerCase();
  const log = $('ritual-log');

  if (cmd === '') {
    appendLog(log, 'Ph\'nglui mglw\'nafh Cthulhu R\'lyeh wgah\'nagl fhtagn...');
  } else if (cmd === 'iä! iä!') {
    appendLog(log, 'As estrelas se alinham. O véu se abre. Algo observa de volta.', 'eldritch');
    G.stars += 10;
    saveGame(); updateHUD();
    appendLog(log, '⭐ +10 estrelas absorvidas do vazio.', 'reward');
  } else if (cmd === 'cthulhu fhtagn') {
    appendLog(log, 'O chão treme. Uma presença ancestral reconhece sua devoção.', 'eldritch');
    for (const s of Object.keys(G.skills)) G.skills[s] += 5;
    saveGame(); updateHUD();
    appendLog(log, 'Todas as skills +5. O conhecimento proibido é seu.', 'reward');
  } else if (cmd === 'debug' || cmd === 'rosebud' || cmd === 'iddqd') {
    appendLog(log, 'O véu revela a teia da realidade. Console de depuração ativado.', 'eldritch');
    setTimeout(() => window.openCheats(), 300);
  } else {
    appendLog(log, `O vazio ecoa: "${cmd}"... mas nada acontece.`);
  }

  if (input) input.value = '';
  if (log) log.scrollTop = log.scrollHeight;
};

function appendLog(log, text, type) {
  if (!log) return;
  const cls = type ? `ritual-line ritual-${type}` : 'ritual-line';
  log.innerHTML += `<div class="${cls}">${text}</div>`;
}

// ────────── PENTAGRAM CANVAS ──────────

function drawPentagram() {
  const canvas = $('ritual-canvas');
  if (!canvas) return;

  const size = Math.min(window.innerWidth * 0.6, window.innerHeight * 0.5, 400);
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext('2d');
  const cx = size / 2, cy = size / 2, R = size * 0.42;
  const runes = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛝᛟᛞ';

  // Precompute star points
  const pts = [];
  for (let i = 0; i < 5; i++) {
    const angle = (i * 2 * Math.PI * 2 / 5) - Math.PI / 2;
    pts.push({
      x: cx + R * 0.72 * Math.cos(angle),
      y: cy + R * 0.72 * Math.sin(angle),
    });
  }

  // Initial draw
  drawFrame(ctx, cx, cy, R, pts, runes, size, 0);

  // Animation loop
  let phase = 0;
  function animate() {
    if (!$('screen-ritual')?.classList.contains('active')) return;
    phase += 0.02;
    drawFrame(ctx, cx, cy, R, pts, runes, size, phase);
    requestAnimationFrame(animate);
  }
  animate();
}

function drawFrame(ctx, cx, cy, R, pts, runes, size, phase) {
  ctx.clearRect(0, 0, size, size);

  // Pulsing outer glow
  const pulse = 0.06 + Math.sin(phase) * 0.04;
  const glow = ctx.createRadialGradient(cx, cy, R * 0.5, cx, cy, R * 1.4);
  glow.addColorStop(0, `rgba(0,255,100,${pulse})`);
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  // Outer circle
  ctx.shadowColor = 'rgba(0,255,100,0.8)';
  ctx.shadowBlur = 12 + Math.sin(phase * 1.5) * 5;
  ctx.strokeStyle = `rgba(0,255,100,${0.5 + Math.sin(phase) * 0.2})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();

  // Inner circle
  ctx.strokeStyle = `rgba(0,255,100,${0.3 + Math.sin(phase + 1) * 0.15})`;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.75, 0, Math.PI * 2);
  ctx.stroke();

  // Pentagram star
  ctx.strokeStyle = `rgba(0,255,100,${0.7 + Math.sin(phase * 0.8) * 0.3})`;
  ctx.lineWidth = 2;
  ctx.shadowBlur = 18 + Math.sin(phase * 2) * 8;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i <= 5; i++) ctx.lineTo(pts[i % 5].x, pts[i % 5].y);
  ctx.closePath();
  ctx.stroke();

  // Rotating runes
  ctx.shadowBlur = 0;
  ctx.fillStyle = `rgba(0,255,100,${0.2 + Math.sin(phase + 2) * 0.15})`;
  ctx.font = '10px serif';
  ctx.textAlign = 'center';
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 + phase * 0.1;
    ctx.fillText(runes[i], cx + (R + 10) * Math.cos(a), cy + (R + 10) * Math.sin(a));
  }
}
