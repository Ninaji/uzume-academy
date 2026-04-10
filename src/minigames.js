// ═══════════════════════════════════════════
//  MINIGAMES — Todos os minigames extraídos
// ═══════════════════════════════════════════
//  (Mantidos do código original para uso futuro)

import { G, saveGame } from './state.js';
import { $ } from './screens.js';
import { updateHUD } from './hud.js';
import { showScreen } from './screens.js';

// ────────── COMMON ──────────

const MINIGAMES = [
  { id: 0, name: '✦ Círculo Mágico', bg: 'bg-library' },
  { id: 1, name: '⚗ Poção Lunar',     bg: 'bg-garden' },
  { id: 2, name: '✦ Leitura Estelar', bg: 'bg-rooftop' },
];

export function launchMinigame(id, onFinish) {
  G.minigameIndex = id;
  G._minigameCallback = onFinish;
  const mg = MINIGAMES[id];
  $('mg-title').textContent = mg.name;
  $('mg-bg').className = 'bg ' + mg.bg;
  $('mg-canvas').style.display = 'none';
  $('potion-ui').style.display = 'none';
  showScreen('screen-minigame');

  if (id === 0) startSpellCircle();
  if (id === 1) startPotion();
  if (id === 2) startStarReading();
}

function finishMinigame(stars) {
  G.minigameStars[G.minigameIndex] = stars;
  G.stars += stars;
  updateHUD();
  showResult(stars);
}

function showResult(stars) {
  showScreen('screen-result');
  const msgs = [
    { title: 'Tente novamente!',   msg: 'Foi por pouco. Com mais prática, você vai dominar isso.' },
    { title: 'Bom esforço!',       msg: 'Você está aprendendo. Uzume ficou impressionada com sua persistência.' },
    { title: 'Muito bem!',         msg: 'Quase perfeito. Uzume anota algo no caderninho dela.' },
    { title: 'Perfeito! ✨',        msg: 'Excelente! Uzume te olha com uma curiosidade que vai além da magia.' },
  ];
  const m = msgs[Math.min(stars, 3)];
  $('result-title').textContent = m.title;
  $('result-msg').textContent = m.msg;
  const starEls = document.querySelectorAll('.result-star');
  starEls.forEach(s => s.classList.remove('lit'));
  for (let i = 0; i < stars; i++) {
    setTimeout(() => starEls[i].classList.add('lit'), 300 + i * 250);
  }
}

export function continueAfterMinigame() {
  if (G._minigameCallback) {
    G._minigameCallback(G.minigameStars[G.minigameIndex]);
    G._minigameCallback = null;
  }
}

// ────────── SPELL CIRCLE ──────────
let spellState = {};

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startSpellCircle() {
  const canvas = $('mg-canvas');
  canvas.style.display = 'block';
  const size = Math.min(window.innerWidth * 0.7, window.innerHeight * 0.7, 520);
  canvas.width = canvas.height = size;

  const N = 8;
  const cx = size / 2, cy = size / 2, R = size * 0.36;
  const nodes = [];
  const order = shuffle([...Array(N).keys()]);

  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 - Math.PI / 2;
    nodes.push({ x: cx + R * Math.cos(a), y: cy + R * Math.sin(a), idx: i, order: order[i] });
  }
  nodes.sort((a, b) => a.order - b.order);

  spellState = { nodes, current: 0, time: 20, done: false, canvas, cx, cy, size };
  $('mg-instruction').textContent = 'Clique nos nós na ordem ① → ② → … → ⑧ antes do tempo acabar!';

  canvas.onclick = spellCircleClick;
  drawSpellCircle();
  spellState.interval = setInterval(spellCircleTick, 1000);
}

function spellCircleClick(e) {
  if (spellState.done) return;
  const rect = spellState.canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left, my = e.clientY - rect.top;
  const { nodes, current } = spellState;
  for (const n of nodes) {
    const dx = mx - n.x, dy = my - n.y;
    if (dx * dx + dy * dy < 22 * 22) {
      if (n.order === current) {
        n.clicked = true;
        spellState.current++;
        if (spellState.current >= nodes.length) spellCircleDone();
        else drawSpellCircle();
      } else {
        spellState.time = Math.max(0, spellState.time - 3);
        spellState.canvas.classList.add('shake');
        setTimeout(() => spellState.canvas.classList.remove('shake'), 400);
        drawSpellCircle();
      }
      return;
    }
  }
}

function spellCircleTick() {
  if (spellState.done) return;
  spellState.time--;
  const t = $('mg-timer');
  t.textContent = spellState.time;
  t.className = 'mg-timer' + (spellState.time <= 5 ? ' urgent' : '');
  if (spellState.time <= 0) spellCircleDone(true);
  else drawSpellCircle();
}

function spellCircleDone(timeout = false) {
  spellState.done = true;
  clearInterval(spellState.interval);
  spellState.canvas.onclick = null;
  const completed = spellState.current;
  let stars;
  if (timeout) {
    stars = completed >= 6 ? 1 : 0;
  } else {
    const t = spellState.time;
    stars = t >= 12 ? 3 : t >= 6 ? 2 : 1;
  }
  drawSpellCircle(true);
  setTimeout(() => finishMinigame(stars), 800);
}

function drawSpellCircle(final = false) {
  const { canvas, nodes, cx, cy, size, current } = spellState;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(192,132,252,0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.36 + 18, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(103,232,249,0.15)';
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.36 - 18, 0, Math.PI * 2);
  ctx.stroke();

  const clicked = nodes.filter(n => n.clicked).sort((a, b) => a.order - b.order);
  if (clicked.length > 1) {
    ctx.strokeStyle = 'rgba(192,132,252,0.6)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(clicked[0].x, clicked[0].y);
    for (let i = 1; i < clicked.length; i++) ctx.lineTo(clicked[i].x, clicked[i].y);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  nodes.forEach(n => {
    const isNext = n.order === current;
    const isDone = n.clicked;
    const r = 16;

    if (isNext && !final) {
      const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 2.5);
      g.addColorStop(0, 'rgba(192,132,252,0.4)');
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(n.x, n.y, r * 2.5, 0, Math.PI * 2); ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
    ctx.fillStyle = isDone ? 'rgba(134,239,172,0.25)' : isNext ? 'rgba(192,132,252,0.3)' : 'rgba(255,255,255,0.06)';
    ctx.strokeStyle = isDone ? '#86efac' : isNext ? '#c084fc' : 'rgba(255,255,255,0.2)';
    ctx.lineWidth = isDone ? 2 : isNext ? 2.5 : 1;
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = isDone ? '#86efac' : isNext ? '#e9d5ff' : 'rgba(255,255,255,0.4)';
    ctx.font = `bold ${r}px var(--font-ui, sans-serif)`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(n.order + 1, n.x, n.y);
  });

  ctx.fillStyle = 'rgba(192,132,252,0.6)';
  ctx.font = `${size * 0.08}px serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✦', cx, cy);
}

// ────────── POTION ──────────
const INGREDIENTS = [
  { emoji: '🌸', name: 'Flor' },
  { emoji: '🌙', name: 'Lua' },
  { emoji: '✨', name: 'Centelha' },
  { emoji: '💎', name: 'Cristal' },
  { emoji: '🍃', name: 'Erva' },
];
let potionState = {};

function startPotion() {
  $('potion-ui').style.display = 'flex';
  $('mg-instruction').textContent = 'Observe a sequência e repita na mesma ordem!';

  potionState = {
    sequence: [], playerSeq: [],
    level: 0, maxLevel: 6,
    showing: false, done: false, mistakes: 0,
  };
  $('mg-timer').textContent = '—';

  const btnsWrap = $('ingredient-btns');
  btnsWrap.innerHTML = '';
  INGREDIENTS.forEach((ing, i) => {
    const btn = document.createElement('button');
    btn.className = 'ingredient-btn';
    btn.textContent = ing.emoji;
    btn.title = ing.name;
    btn.dataset.idx = i;
    btn.onclick = () => potionClick(i);
    btnsWrap.appendChild(btn);
  });

  updateSeqDisplay();
  setTimeout(() => nextPotionLevel(), 800);
}

function updateSeqDisplay() {
  const display = $('seq-display');
  display.innerHTML = '';
  potionState.sequence.forEach((idx, i) => {
    const dot = document.createElement('div');
    dot.className = 'seq-dot' + (i < potionState.playerSeq.length ? ' done' : '');
    dot.textContent = INGREDIENTS[idx].emoji;
    display.appendChild(dot);
  });
}

function nextPotionLevel() {
  if (potionState.done) return;
  potionState.level++;
  if (potionState.level > potionState.maxLevel) { potionDone(); return; }
  potionState.sequence.push(Math.floor(Math.random() * INGREDIENTS.length));
  potionState.playerSeq = [];
  updateSeqDisplay();
  $('potion-status').textContent = 'Observando...';
  potionState.showing = true;
  showPotionSequence(0);
}

function showPotionSequence(idx) {
  if (idx >= potionState.sequence.length) {
    potionState.showing = false;
    $('potion-status').textContent = 'Sua vez! Repita a sequência.';
    updateSeqDisplay();
    return;
  }
  const ingIdx = potionState.sequence[idx];
  const btn = document.querySelector(`.ingredient-btn[data-idx="${ingIdx}"]`);
  if (btn) {
    btn.classList.add('active');
    setTimeout(() => {
      btn.classList.remove('active');
      setTimeout(() => showPotionSequence(idx + 1), 200);
    }, 500);
  }
}

function potionClick(ingIdx) {
  if (potionState.showing || potionState.done) return;
  const expected = potionState.sequence[potionState.playerSeq.length];
  const btn = document.querySelector(`.ingredient-btn[data-idx="${ingIdx}"]`);

  if (ingIdx === expected) {
    potionState.playerSeq.push(ingIdx);
    if (btn) { btn.classList.add('correct'); setTimeout(() => btn.classList.remove('correct'), 400); }
    updateSeqDisplay();
    if (potionState.playerSeq.length === potionState.sequence.length) {
      $('potion-status').textContent = `Nível ${potionState.level} completo! ✨`;
      setTimeout(() => nextPotionLevel(), 800);
    }
  } else {
    potionState.mistakes++;
    if (btn) { btn.classList.add('wrong'); setTimeout(() => btn.classList.remove('wrong'), 500); }
    $('potion-status').textContent = 'Errou! Tente novamente...';
    potionState.playerSeq = [];
    updateSeqDisplay();
    setTimeout(() => {
      if (potionState.mistakes >= 3) { potionDone(true); return; }
      potionState.showing = true;
      $('potion-status').textContent = 'Repetindo sequência...';
      setTimeout(() => showPotionSequence(0), 500);
    }, 800);
  }
}

function potionDone(failed = false) {
  potionState.done = true;
  const level = potionState.level - 1;
  let stars;
  if (failed) stars = level >= 3 ? 1 : 0;
  else stars = level >= 6 ? 3 : level >= 4 ? 2 : 1;
  finishMinigame(stars);
}

// ────────── STAR READING ──────────
let starState = {};

function startStarReading() {
  const canvas = $('mg-canvas');
  canvas.style.display = 'block';
  const W = Math.min(window.innerWidth * 0.85, 700);
  const H = Math.min(window.innerHeight * 0.65, 500);
  canvas.width = W; canvas.height = H;

  const constellationOrder = [
    { rx: 0.50, ry: 0.10 }, { rx: 0.45, ry: 0.25 }, { rx: 0.55, ry: 0.25 },
    { rx: 0.35, ry: 0.40 }, { rx: 0.65, ry: 0.40 }, { rx: 0.50, ry: 0.50 },
    { rx: 0.40, ry: 0.70 }, { rx: 0.60, ry: 0.70 }, { rx: 0.50, ry: 0.88 },
  ];

  const decoys = [];
  for (let i = 0; i < 18; i++) {
    decoys.push({ rx: 0.05 + Math.random() * 0.9, ry: 0.05 + Math.random() * 0.9, decoy: true });
  }

  const stars = constellationOrder.map((s, i) => ({
    x: s.rx * W, y: s.ry * H, order: i, clicked: false,
  }));
  const allStars = [...stars, ...decoys.map(d => ({ x: d.rx * W, y: d.ry * H, decoy: true }))];

  starState = {
    canvas, stars, allStars, current: 0,
    time: 30, done: false, phase: 'preview',
  };

  $('mg-timer').textContent = '30';
  $('mg-instruction').textContent = 'Memorize a constelação e conecte as estrelas em ordem!';
  canvas.onclick = starClick;

  drawStarfield(true);
  setTimeout(() => {
    starState.phase = 'play';
    starState.interval = setInterval(starTick, 1000);
    drawStarfield(false);
  }, 3000);
}

function starClick(e) {
  if (starState.done || starState.phase !== 'play') return;
  const rect = starState.canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left, my = e.clientY - rect.top;
  const { stars, current } = starState;

  for (const s of stars) {
    if (s.clicked) continue;
    const dx = mx - s.x, dy = my - s.y;
    if (dx * dx + dy * dy < 24 * 24) {
      if (s.order === current) {
        s.clicked = true;
        starState.current++;
        if (starState.current >= stars.length) starDone();
        else drawStarfield(false);
      } else {
        starState.time = Math.max(0, starState.time - 4);
        drawStarfield(false);
      }
      return;
    }
  }
}

function starTick() {
  if (starState.done) return;
  starState.time--;
  const t = $('mg-timer');
  t.textContent = starState.time;
  t.className = 'mg-timer' + (starState.time <= 7 ? ' urgent' : '');
  if (starState.time <= 0) starDone(true);
  else drawStarfield(false);
}

function starDone(timeout = false) {
  starState.done = true;
  clearInterval(starState.interval);
  starState.canvas.onclick = null;
  const completed = starState.current;
  let stars;
  if (timeout) {
    stars = completed >= 7 ? 2 : completed >= 4 ? 1 : 0;
  } else {
    const t = starState.time;
    stars = t >= 18 ? 3 : t >= 8 ? 2 : 1;
  }
  drawStarfield(false, true);
  setTimeout(() => finishMinigame(stars), 800);
}

function drawStarfield(preview = false, final = false) {
  const { canvas, stars, allStars, current } = starState;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const sky = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, W/2);
  sky.addColorStop(0, 'rgba(15,10,40,0.95)');
  sky.addColorStop(1, 'rgba(5,3,18,0.98)');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const clicked = stars.filter(s => s.clicked).sort((a, b) => a.order - b.order);
  if (clicked.length > 1 || preview) {
    ctx.strokeStyle = 'rgba(192,132,252,0.5)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    const toShow = preview ? stars : clicked;
    if (toShow.length > 1) {
      ctx.moveTo(toShow[0].x, toShow[0].y);
      for (let i = 1; i < toShow.length; i++) ctx.lineTo(toShow[i].x, toShow[i].y);
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }

  if (!preview) {
    allStars.filter(s => s.decoy).forEach(s => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2 + Math.random(), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(200,200,255,0.25)';
      ctx.fill();
    });
  }

  stars.forEach(s => {
    const isNext = s.order === current && !preview;
    const isDone = s.clicked;
    const r = preview ? 5 : 9;

    if (preview || isNext || isDone) {
      const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 3);
      g.addColorStop(0, preview ? 'rgba(252,211,77,0.4)' : isDone ? 'rgba(134,239,172,0.4)' : 'rgba(192,132,252,0.4)');
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(s.x, s.y, r * 3, 0, Math.PI * 2); ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
    ctx.fillStyle = preview ? 'rgba(252,211,77,0.9)' : isDone ? '#86efac' : isNext ? '#c084fc' : 'rgba(200,200,255,0.6)';
    ctx.fill();

    if (!preview) {
      ctx.fillStyle = isDone ? '#86efac' : isNext ? '#e9d5ff' : 'rgba(255,255,255,0.5)';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(s.order + 1, s.x, s.y - 16);
    }
  });

  if (preview) {
    ctx.fillStyle = 'rgba(252,211,77,0.8)';
    ctx.font = 'bold 14px var(--font-ui, sans-serif)';
    ctx.textAlign = 'center';
    ctx.fillText('✦ MEMORIZE A CONSTELAÇÃO ✦', W / 2, H - 16);
  }
}

// Export cleanup for keyboard handler
export function cleanupMinigames() {
  clearInterval(spellState.interval);
  clearInterval(starState.interval);
}
