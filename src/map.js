// ═══════════════════════════════════════════
//  MAP — Mapa, navegação e ações
// ═══════════════════════════════════════════

import { G, saveGame, levelUpSkill } from './state.js';
import { LOCATIONS, getAllLocationIds, canTravelTo } from './data/locations.js';
import { consumeAction, canAct, getTimeCssClass } from './time.js';
import { getNpcsAtPlayerLocation, getAllNpcLocations, getUzumeDialogue } from './characters.js';
import { startDialogue, advanceDialogue } from './dialogue.js';
import { showChoices, hideChoices } from './choices.js';
import { updateHUD } from './hud.js';
import { showScreen, $ } from './screens.js';
import { spawnParticles } from './particles.js';
import { launchMinigame } from './minigames.js';
import { openArena } from './battle.js';
import { findEligibleEvent, completeEvent, applyRewards } from './events.js';
import { showSkillUpFeedback } from './ui/toasts.js';
import { openMirror, openWardrobe } from './dormitory.js';

// ────────── PUBLIC API ──────────

export function renderMap() {
  updateHUD();
  renderBackground();
  renderMapNodes();
  renderLocationInfo();
  renderActionButtons();
  applyTimeOverlay();
  checkForEvents();
}

export function showMap() {
  showScreen('screen-map');
  spawnParticles('map-particles', 12);
  renderMap();
}

// ────────── BACKGROUND ──────────

function renderBackground() {
  const loc = LOCATIONS[G.playerLocation];
  const bg = $('map-bg');
  if (bg && loc) bg.className = 'bg ' + loc.bgClass;
}

function applyTimeOverlay() {
  const overlay = $('time-overlay');
  if (!overlay) return;
  overlay.className = 'time-overlay';
  overlay.classList.add(getTimeCssClass());
}

// ────────── MAP NODES ──────────

function renderMapNodes() {
  const nodesWrap = $('map-nodes');
  if (!nodesWrap) return;
  nodesWrap.innerHTML = '';

  const npcLocs = getAllNpcLocations();
  const allIds = getAllLocationIds();

  // SVG connections
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'map-connections');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('preserveAspectRatio', 'none');

  const drawn = new Set();
  allIds.forEach(id => {
    allIds.forEach(oid => {
      if (id === oid) return;
      const key = [id, oid].sort().join('-');
      if (drawn.has(key)) return;
      drawn.add(key);
      const a = LOCATIONS[id], b = LOCATIONS[oid];
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', a.mapPos.x); line.setAttribute('y1', a.mapPos.y);
      line.setAttribute('x2', b.mapPos.x); line.setAttribute('y2', b.mapPos.y);
      line.setAttribute('class', 'map-line');
      svg.appendChild(line);
    });
  });
  nodesWrap.appendChild(svg);

  // Build NPC indicators per location
  const npcsByLoc = {};
  for (const [npcId, npc] of Object.entries(npcLocs)) {
    const loc = npc.currentLocation;
    if (!npcsByLoc[loc]) npcsByLoc[loc] = [];
    npcsByLoc[loc].push(npc);
  }

  // Nodes
  allIds.forEach(id => {
    const loc = LOCATIONS[id];
    const node = document.createElement('button');
    const isCurrent = id === G.playerLocation;
    node.className = 'map-node' + (isCurrent ? ' current' : ' reachable');
    node.style.left = `${loc.mapPos.x}%`;
    node.style.top = `${loc.mapPos.y}%`;

    // Build NPC markers for this location
    const npcsHere = npcsByLoc[id] || [];
    const npcMarkers = npcsHere
      .map(n => `<span class="map-node-npc" title="${n.name} está aqui">${n.icon}</span>`)
      .join('');

    node.innerHTML = `
      <span class="map-node-icon">${loc.icon}</span>
      <span class="map-node-name">${loc.name}</span>
      ${npcMarkers ? `<span class="map-node-npcs">${npcMarkers}</span>` : ''}
    `;
    if (!isCurrent) node.onclick = () => moveToLocation(id);
    nodesWrap.appendChild(node);
  });
}

// ────────── LOCATION INFO ──────────

function renderLocationInfo() {
  const loc = LOCATIONS[G.playerLocation];
  if (!loc) return;
  const nameEl = $('location-name');
  const descEl = $('location-desc');
  if (nameEl) nameEl.textContent = `${loc.icon} ${loc.name}`;
  if (descEl) descEl.textContent = loc.description;
}

// ────────── ACTION BUTTONS ──────────

function renderActionButtons() {
  const wrap = $('action-buttons');
  if (!wrap) return;
  wrap.innerHTML = '';

  const loc = LOCATIONS[G.playerLocation];
  const locId = G.playerLocation;

  // Dormitório
  if (locId === 'dormitory') {
    appendBtn(wrap, '🪞 Espelho (Status)', 'btn-dorm', () => openMirror());
    appendBtn(wrap, '💾 Salvar Progresso', 'btn-dorm', (btn) => {
      saveGame();
      btn.textContent = '✅ Salvo!';
      setTimeout(() => btn.innerHTML = '💾 Salvar Progresso', 1500);
    });
    appendBtn(wrap, '👗 Armário', 'btn-dorm', () => openWardrobe());
  }

  // NPCs — conversar com todos que estão aqui
  const npcsHere = getNpcsAtPlayerLocation();
  for (const npc of npcsHere) {
    if (npc.canTalk) {
      const btn = appendBtn(wrap, `${npc.icon} Conversar com ${npc.name}`, 'btn-talk', () => talkToNpc(npc));
      if (!canAct()) btn.disabled = true;
    } else {
      appendInfo(wrap, `💤 ${npc.name} não quer conversar agora...`);
    }
  }

  // Atividade
  if (loc.activity) {
    const btn = appendBtn(wrap, `${loc.activity.icon} ${loc.activity.name}`, 'btn-activity', () => doActivity(loc.activity));
    if (!canAct()) btn.disabled = true;
  }

  // Info — NPCs não presentes
  const npcLocs = getAllNpcLocations();
  const presentIds = new Set(npcsHere.map(n => n.id));
  for (const [npcId, npc] of Object.entries(npcLocs)) {
    if (presentIds.has(npcId)) continue;
    const npcLoc = LOCATIONS[npc.currentLocation];
    if (npcLoc) appendInfo(wrap, `${npc.icon} ${npc.name} está em: ${npcLoc.icon} ${npcLoc.name}`);
  }

  // Arena: debug de batalha (sem custo de ação)
  if (locId === 'arena') {
    appendBtn(wrap, '⚔️ Iniciar Batalha (DEBUG)', 'btn-activity', () => {
      openArena(-1, () => showMap());
    });
    appendInfo(wrap, '🔧 Arena de testes — sem custo de ação');
  }

  // Avançar Tempo
  if (!canAct()) {
    appendBtn(wrap, '⏳ Avançar Tempo', 'btn-wait', () => { consumeAction(); showMap(); });
  }
}

function appendBtn(wrap, html, extraClass, onclick) {
  const btn = document.createElement('button');
  btn.className = `btn-action ${extraClass}`;
  btn.innerHTML = html;
  btn.onclick = () => onclick(btn);
  wrap.appendChild(btn);
  return btn;
}

function appendInfo(wrap, html) {
  const info = document.createElement('div');
  info.className = 'action-info';
  info.innerHTML = `<span class="info-muted">${html}</span>`;
  wrap.appendChild(info);
}

// ────────── EVENTS ──────────

let _eventCooldown = false;

function checkForEvents() {
  if (_eventCooldown) return;
  const event = findEligibleEvent();
  if (!event) return;

  _eventCooldown = true;
  setTimeout(() => _eventCooldown = false, 1000);

  const banner = document.createElement('div');
  banner.className = 'event-banner';
  banner.innerHTML = `
    <span class="event-banner-icon">✦</span>
    <span class="event-banner-text">Evento Especial!</span>
  `;
  document.body.appendChild(banner);
  requestAnimationFrame(() => banner.classList.add('show'));

  setTimeout(() => {
    banner.classList.add('hide');
    setTimeout(() => banner.remove(), 500);
    triggerEvent(event);
  }, 1500);
}

function triggerEvent(event) {
  completeEvent(event.id);
  showScreen('screen-dialogue');
  updateHUD();
  spawnParticles('dlg-particles', 15);

  const loc = LOCATIONS[G.playerLocation];
  const bg = $('dlg-bg');
  if (bg && loc) {
    bg.className = 'bg has-custom-bg ' + loc.bgClass;
    bg.style.setProperty('--dlg-bg-img', `url('assets/bg/${G.playerLocation}.png')`);
  }
  const overlay = $('dlg-time-overlay');
  if (overlay) { overlay.className = 'time-overlay'; overlay.classList.add(getTimeCssClass()); }

  const showChar = !!event.character;
  startDialogue(event.lines, showChar, () => {
    if (event.choices && event.choices.length > 0) {
      showChoices(event.choices, () => {
        hideChoices();
        applyRewards(event);
        showSkillUpFeedback('Evento', 0, 0, event);
        showMap();
      });
    } else {
      applyRewards(event);
      setTimeout(() => showMap(), 500);
    }
  });
}

// ────────── MOVE (FREE) ──────────

function moveToLocation(locId) {
  if (!canTravelTo(locId) || locId === G.playerLocation) return;
  G.playerLocation = locId;
  saveGame();
  const ov = $('map-transition');
  if (ov) {
    ov.classList.add('active');
    setTimeout(() => { renderMap(); setTimeout(() => ov.classList.remove('active'), 50); }, 300);
  } else renderMap();
}

// ────────── TALK ──────────

/**
 * Conversa com um NPC genérico.
 * Por enquanto, Uzume tem diálogos contextuais ricos.
 * Lynn e Frosty usam diálogos placeholder até o user preencher.
 */
function talkToNpc(npc) {
  if (!canAct() || !npc.canTalk) return;
  consumeAction();
  G.totalDialogues++;

  // Seleciona diálogo baseado no NPC
  let dialogue;
  if (npc.id === 'uzume') {
    dialogue = getUzumeDialogue();
  } else {
    dialogue = getPlaceholderDialogue(npc);
  }
  if (!dialogue) return;

  showScreen('screen-dialogue');
  updateHUD();
  spawnParticles('dlg-particles', 10);

  const loc = LOCATIONS[G.playerLocation];
  const bg = $('dlg-bg');
  if (bg && loc) {
    bg.className = 'bg has-custom-bg ' + loc.bgClass;
    bg.style.setProperty('--dlg-bg-img', `url('assets/bg/${G.playerLocation}.png')`);
  }
  const ov = $('dlg-time-overlay');
  if (ov) { ov.className = 'time-overlay'; ov.classList.add(getTimeCssClass()); }

  // Set character sprite
  const charImg = $('char-sprite');
  if (charImg) charImg.src = npc.sprite;

  startDialogue(dialogue.lines, true, () => {
    if (dialogue.choices && dialogue.choices.length > 0) {
      showChoices(dialogue.choices, () => { hideChoices(); showMap(); });
    } else setTimeout(() => showMap(), 500);
  });
}

/**
 * Diálogos placeholder para NPCs sem diálogos contextuais ainda.
 */
const PLACEHOLDER_DIALOGUES = {
  lynn: [
    {
      lines: [
        { char: 'Lynn', text: 'Ah, olá! Você gosta de plantas?' },
        { char: 'Lynn', text: 'Eu estou cuidando de um sapinho que mora na minha cabeça. Ele é tímido.' },
      ],
      choices: [
        { text: '"Que fofo!"', affection: 1 },
        { text: '"Isso é... diferente."', affection: 0 },
      ],
    },
    {
      lines: [
        { char: 'Lynn', text: 'Sabe, as plantas daqui são mágicas de verdade.' },
        { narrator: true, italic: true, text: 'Ela sorri gentilmente e mostra uma flor brilhante.' },
        { char: 'Lynn', text: 'Essa aqui cura pequenos ferimentos. Legal, né?' },
      ],
      choices: [
        { text: '"Incrível! Me ensina?"', affection: 1 },
        { text: '"Vou lembrar disso."', affection: 0 },
      ],
    },
  ],
  frosty: [
    {
      lines: [
        { narrator: true, italic: true, text: 'Frosty te olha com seus olhos vermelhos. Não parece hostil, apenas... avaliando.' },
        { char: 'Frosty', text: '...' },
        { char: 'Frosty', text: 'Você é persistente. Isso é bom ou ruim, depende.' },
      ],
      choices: [
        { text: '"Eu escolho bom."', affection: 1 },
        { text: '"..."', affection: 0 },
      ],
    },
    {
      lines: [
        { char: 'Frosty', text: 'Não tenho tempo para conversa fiada.' },
        { narrator: true, italic: true, text: 'Apesar das palavras, ela não se afasta.' },
        { char: 'Frosty', text: '...Mas se quiser ficar aí, faça como quiser.' },
      ],
      choices: [
        { text: '"Vou ficar."', affection: 1 },
        { text: '"Entendi, até logo."', affection: 0 },
      ],
    },
  ],
  vaela: [
    {
      lines: [
        { narrator: true, italic: true, text: 'Uma silhueta rosada observa você de longe. Quando você se aproxima, ela se vira lentamente.' },
        { char: 'Vaela', text: '...Ah. Você me vê.' },
        { char: 'Vaela', text: 'A maioria não percebe. Interessante.' },
      ],
      choices: [
        { text: '"Quem é você?"', affection: 1 },
        { text: '"Achei que estava sozinha aqui..."', affection: 0 },
      ],
    },
    {
      lines: [
        { char: 'Vaela', text: 'De novo por aqui? Você tem um hábito de aparecer quando eu menos espero.' },
        { narrator: true, italic: true, text: 'Ela segura um livro grosso, mas as páginas parecem estar em branco.' },
        { char: 'Vaela', text: 'Não se preocupe com o livro. Ele ainda está escrevendo a si mesmo.' },
      ],
      choices: [
        { text: '"Um livro que se escreve sozinho?"', affection: 1 },
        { text: '"Você é estranha, sabia?"', affection: 0 },
      ],
    },
    {
      lines: [
        { narrator: true, italic: true, text: 'Vaela está parada em um canto, quase invisível. Há algo etéreo na forma como a luz a atravessa.' },
        { char: 'Vaela', text: 'A academia tem segredos. Muitos deles estão escondidos à vista de todos.' },
        { char: 'Vaela', text: '...Talvez um dia eu te mostre. Talvez.' },
      ],
      choices: [
        { text: '"Eu adoraria."', affection: 1 },
        { text: '"Segredos geralmente são perigosos."', affection: 0 },
      ],
    },
  ],
};

function getPlaceholderDialogue(npc) {
  const pool = PLACEHOLDER_DIALOGUES[npc.id];
  if (!pool || pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

// ────────── ACTIVITY ──────────

function doActivity(activity) {
  if (!canAct()) return;
  consumeAction();
  launchMinigame(activity.minigameId, (stars) => {
    const gain = stars >= 3 ? 2 : stars >= 1 ? 1 : 0;
    if (gain > 0) {
      const nv = levelUpSkill(activity.skill, gain);
      showSkillUpFeedback(activity.skill, gain, nv);
    }
    saveGame();
    showMap();
  });
}

export { advanceDialogue };
