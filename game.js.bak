// ═══════════════════════════════════════════════════════════
//  Yuki — Frontend: Engine completo do dating sim Uzume Academy
// ═══════════════════════════════════════════════════════════

// ────────── STATE ──────────
const G = {
  affection: 0,
  stars: 0,
  currentScene: 0,
  currentLine: 0,
  typing: false,
  typeTimer: null,
  waitingChoice: false,
  minigameIndex: 0,   // which minigame just ran (0,1,2)
  minigameStars: [0, 0, 0],
  skipAll: false,
  bgName: '',
};

// ────────── STORY DATA ──────────
const SCENES = [
  // ── 0: ABERTURA ──
  {
    bg: 'title',
    char: false,
    lines: [
      { narrator: true, text: 'Academia de Magia Uzume. Fundada há trezentos anos por uma bruxa errante, dizem que aqui as mais talentosas aprendem a dobrar o tecido do mundo com suas palavras.' },
      { narrator: true, text: 'Você mal acredita que a carta de aceitação era real.' },
      { narrator: true, text: '— Novato de novo, hein? —, você pensa, segurando a carta com mais força do que deveria.' },
      { narrator: true, text: 'A academia se ergue à sua frente: torres de pedra escura, janelas que brilham com luz própria, e o cheiro de algo entre lavanda e relâmpago no ar.' },
    ]
  },

  // ── 1: BIBLIOTECA ──
  {
    bg: 'library',
    char: true,
    transition: true,
    lines: [
      { narrator: true, italic: true, text: 'A biblioteca fica no terceiro piso da torre principal. Estantes do chão ao teto, velas que flutuam sozinhas entre os livros.' },
      { narrator: true, text: 'Você mal entrou quando quase tropeça em alguém ajoelhada no corredor, rodeada de livros abertos.' },
      { char: 'Uzume', text: 'Cuidado.' },
      { char: 'Uzume', text: '...você quase pisou no Tomo das Marés. Ele não gosta de ser perturbado.' },
      { narrator: true, text: 'A garota levanta os olhos — cabelos claros, óculos ligeiramente tortos, um chapéu de bruxa com uma pena presa nele.' },
      { narrator: true, text: 'Ela parece estar esperando alguma reação sua.' },
    ]
  },

  // ── 2: CHOICE #1 ──
  {
    bg: 'library',
    char: true,
    choice: true,
    prompt: { char: null, text: 'O que você responde?' },
    options: [
      { text: '"Desculpa... estou procurando a seção de feitiços básicos."', affection: 1, next: 3 },
      { text: '"Que tipo de livro é esse? Parece importante."', affection: 2, next: 3 },
      { text: '"..."', affection: 0, next: 3 },
    ]
  },

  // ── 3: APRESENTAÇÃO ──
  {
    bg: 'library',
    char: true,
    lines: [
      { char: 'Uzume', text: 'Feitiços básicos. Você é caloura, então.' },
      { narrator: true, italic: true, text: 'Ela fecha o livro com um estalo suave e se levanta.' },
      { char: 'Uzume', text: 'Eu sou Uzume. Terceiro ano, especialização em magia de encantamento.' },
      { char: 'Uzume', text: 'E você... parece perdida.' },
      { narrator: true, text: 'Não é exatamente um insulto. Ela diz com uma curiosidade genuína, inclinando a cabeça.' },
      { char: 'Uzume', text: 'Quer que eu te mostre como um feitiço de verdade funciona?' },
      { char: 'Uzume', text: 'A base é o círculo. Vem.' },
    ]
  },

  // ── 4: PRÉ-MINIGAME 1 ──
  {
    bg: 'library',
    char: true,
    lines: [
      { char: 'Uzume', text: 'Um círculo mágico é a forma como a bruxa conversa com o mundo. Cada nó é uma palavra.' },
      { char: 'Uzume', text: 'Você precisa ativá-los na ordem certa antes que a energia se dissipe. Caso contrário...' },
      { narrator: true, italic: true, text: 'Ela pisca, levemente divertida.' },
      { char: 'Uzume', text: 'Bem, nada explode. Mas é constrangedor.' },
      { narrator: true, text: 'Você sente uma leve vibração no ar. O círculo começa a brilhar no espaço à sua frente.' },
      { type: 'minigame', id: 0 },
    ]
  },

  // ── 5: PÓS-MINIGAME 1 ──
  {
    bg: 'library',
    char: true,
    dynamic: 'mg0',
    lines: {
      3: [
        { char: 'Uzume', text: '...impressionante.' },
        { char: 'Uzume', text: 'Para uma caloura, você tem um talento natural. Muito natural.' },
        { narrator: true, italic: true, text: 'Ela anota algo num caderno pequeno.' },
        { char: 'Uzume', text: 'Isso é... interessante.' },
      ],
      2: [
        { char: 'Uzume', text: 'Não está mal para uma primeira vez.' },
        { char: 'Uzume', text: 'Com um pouco de prática, você chega lá.' },
      ],
      1: [
        { char: 'Uzume', text: 'Hehe.' },
        { char: 'Uzume', text: 'Pelo menos você terminou. Tentativa é o primeiro passo.' },
      ],
      0: [
        { char: 'Uzume', text: 'Não desanima. Círculos levam tempo.' },
        { char: 'Uzume', text: 'Vamos tentar de novo mais tarde.' },
      ],
    }
  },

  // ── 6: JARDIM ──
  {
    bg: 'garden',
    char: true,
    transition: true,
    lines: [
      { char: 'Uzume', text: 'Vem comigo. Tem algo que quero te mostrar.' },
      { narrator: true, italic: true, text: 'O jardim da academia fica atrás da torre principal. Flores que brilham à noite, ervas com nomes impossíveis.' },
      { char: 'Uzume', text: 'Esta aqui é a Flor da Lua.' },
      { narrator: true, text: 'Ela aponta para uma flor prateada com pétalas translúcidas.' },
      { char: 'Uzume', text: 'Ela só floresce quando percebe intenção pura. Uma caloura nunca consegue fazê-la reagir no primeiro dia.' },
      { narrator: true, text: 'Mas quando você se aproxima, a flor abre levemente, um brilho suave pulsando no centro.' },
      { char: 'Uzume', text: '...' },
      { narrator: true, italic: true, text: 'Seus olhos se arregalaram.' },
      { char: 'Uzume', text: 'Você é interessante.' },
    ]
  },

  // ── 7: CHOICE #2 ──
  {
    bg: 'garden',
    char: true,
    choice: true,
    prompt: { char: null, text: '— O que você diz? —' },
    options: [
      { text: '"Talvez eu tenha sorte de principiante."', affection: 1, next: 8 },
      { text: '"Ou talvez ela reconheça sua presença também."', affection: 3, next: 8 },
      { text: '"Não entendo o que aconteceu."', affection: 0, next: 8 },
    ]
  },

  // ── 8: POÇÃO ──
  {
    bg: 'garden',
    char: true,
    lines: [
      { narrator: true, italic: true, text: 'Uzume olha para você por um momento, como se estivesse calculando algo.' },
      { char: 'Uzume', text: 'Preciso fazer uma Poção Lunar para a professora amanhã.' },
      { char: 'Uzume', text: 'Mas ela precisa de dois conjuradores para ficar perfeita.' },
      { char: 'Uzume', text: 'Você me ajuda?' },
      { narrator: true, text: 'É menos uma pergunta do que uma afirmação. Ela já está andando em direção ao laboratório.' },
      { char: 'Uzume', text: 'Ah — você vai precisar memorizar a ordem dos ingredientes. Não pode errar.' },
      { type: 'minigame', id: 1 },
    ]
  },

  // ── 9: PÓS-MINIGAME 2 ──
  {
    bg: 'garden',
    char: true,
    dynamic: 'mg1',
    lines: {
      3: [
        { char: 'Uzume', text: 'Perfeita. A cor está exatamente certa.' },
        { char: 'Uzume', text: 'A professora vai adorar isso.' },
        { narrator: true, italic: true, text: 'Ela parece genuinamente satisfeita. Talvez até orgulhosa.' },
      ],
      2: [
        { char: 'Uzume', text: 'Ficou levemente turva, mas ainda funciona.' },
        { char: 'Uzume', text: 'Boa para uma primeira vez.' },
      ],
      1: [
        { char: 'Uzume', text: 'Bem...' },
        { char: 'Uzume', text: 'A professora vai entender. Espero.' },
      ],
      0: [
        { char: 'Uzume', text: 'Vamos reformular. Não precisa se sentir mal — poções são difíceis.' },
      ],
    }
  },

  // ── 10: TERRAÇO ──
  {
    bg: 'rooftop',
    char: true,
    transition: true,
    lines: [
      { char: 'Uzume', text: 'Você não tem nada à noite, tem?' },
      { narrator: true, italic: true, text: 'Sem esperar resposta, ela sobe a escada em espiral da torre.' },
      { narrator: true, text: 'No topo, a cidade inteira se abre abaixo de vocês — como uma constelação no chão.' },
      { char: 'Uzume', text: 'Quando eu era pequena, minha avó me ensinou a ler as estrelas.' },
      { narrator: true, italic: true, text: 'Ela fala mais devagar agora. Algo mudou no tom.' },
      { char: 'Uzume', text: 'Ela dizia que o destino de cada bruxa está escrito em algum lugar no céu.' },
      { char: 'Uzume', text: 'Só precisa saber onde olhar.' },
    ]
  },

  // ── 11: CHOICE #3 ──
  {
    bg: 'rooftop',
    char: true,
    choice: true,
    prompt: { char: null, text: '— O que você responde? —' },
    options: [
      { text: '"Qual é a sua constelação?"', affection: 2, next: 12 },
      { text: '"Você acredita mesmo nisso?"', affection: 1, next: 12 },
      { text: '"Parece solitário, olhar as estrelas sozinha."', affection: 2, next: 12 },
    ]
  },

  // ── 12: LEITURA ESTELAR ──
  {
    bg: 'rooftop',
    char: true,
    lines: [
      { narrator: true, italic: true, text: 'Uzume levanta a mão e traça um padrão no céu escuro. As estrelas pulsam levemente onde seu dedo passa.' },
      { char: 'Uzume', text: 'Olha — esta aqui é a Bruxa Dançante.' },
      { char: 'Uzume', text: 'Conecta as estrelas na ordem que a constelação pede... e ela te conta algo sobre você.' },
      { narrator: true, text: 'Você sente que não é só um jogo.' },
      { type: 'minigame', id: 2 },
    ]
  },

  // ── 13: FINAL ──
  {
    bg: 'rooftop',
    char: true,
    dynamic: 'mg2',
    lines: {
      3: [
        { char: 'Uzume', text: 'Você viu?' },
        { narrator: true, italic: true, text: 'A constelação brilhou em arco acima de vocês.' },
        { char: 'Uzume', text: 'A Bruxa Dançante. Ela representa alguém em transformação — entre o que é e o que pode ser.' },
        { char: 'Uzume', text: '...Combina com você.' },
      ],
      2: [
        { char: 'Uzume', text: 'Quase perfeito.' },
        { char: 'Uzume', text: 'Com mais tempo, você teria acertado todos.' },
      ],
      1: [
        { char: 'Uzume', text: 'As estrelas são temperamentais. Mas você chegou perto.' },
      ],
      0: [
        { char: 'Uzume', text: 'As estrelas hoje estavam difíceis. Não é culpa sua.' },
      ],
    }
  },

  // ── 14: ENDING (calculado dinamicamente) ──
  { type: 'ending' },
];

// ────────── BACKGROUNDS ──────────
const BG_CLASSES = {
  title:   'bg-title',
  library: 'bg-library',
  garden:  'bg-garden',
  rooftop: 'bg-rooftop',
};

// ────────── SCREENS ──────────
const $ = id => document.getElementById(id);

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

// ────────── PARTICLES ──────────
function spawnParticles(containerId, count = 15) {
  const c = $(containerId);
  if (!c) return;
  c.innerHTML = '';
  const colors = ['#c084fc','#67e8f9','#f9a8d4','#fcd34d','#a5f3fc'];
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random()*100}%;
      width: ${2 + Math.random()*4}px;
      height: ${2 + Math.random()*4}px;
      background: ${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration: ${5 + Math.random()*12}s;
      animation-delay: ${Math.random()*8}s;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
    `;
    c.appendChild(p);
  }
}

// ────────── TITLE ──────────
function startGame() {
  G.affection = 0; G.stars = 0;
  G.currentScene = 0; G.currentLine = 0;
  G.minigameStars = [0, 0, 0];
  updateHUD();
  showScreen('screen-vn');
  runScene(0);
}

function loadGame() {
  const s = localStorage.getItem('uzume_save');
  if (!s) { startGame(); return; }
  Object.assign(G, JSON.parse(s));
  updateHUD();
  showScreen('screen-vn');
  runScene(G.currentScene);
}

function saveGame() {
  localStorage.setItem('uzume_save', JSON.stringify({
    affection: G.affection, stars: G.stars,
    currentScene: G.currentScene, currentLine: G.currentLine,
    minigameStars: G.minigameStars,
  }));
}

function goToTitle() {
  spawnParticles('title-particles', 20);
  showScreen('screen-title');
}

// ────────── HUD ──────────
function updateHUD() {
  $('stars-count').textContent = G.stars;
  const hearts = document.querySelectorAll('.heart');
  hearts.forEach((h, i) => {
    const threshold = (i + 1) * 2;
    h.classList.toggle('filled', G.affection >= threshold);
  });
}

function addAffection(n) {
  G.affection = Math.min(10, G.affection + n);
  updateHUD();
  if (n > 0) pulseHearts();
}

function pulseHearts() {
  const wrap = $('hearts-wrap');
  wrap.style.transform = 'scale(1.3)';
  setTimeout(() => wrap.style.transform = '', 300);
}

// ────────── SCENE ENGINE ──────────
function runScene(sceneIdx) {
  G.currentScene = sceneIdx;
  G.currentLine = 0;
  const scene = SCENES[sceneIdx];
  if (!scene) { showEnding(); return; }
  if (scene.type === 'ending') { showEnding(); return; }

  // Background transition
  if (scene.bg) setBackground(scene.bg);

  // Character
  const charWrap = $('char-wrap');
  if (scene.char) {
    charWrap.classList.remove('hidden');
  } else {
    charWrap.classList.add('hidden');
  }

  if (scene.transition) {
    fadeIn(() => playLines(scene));
  } else {
    playLines(scene);
  }
  saveGame();
}

function setBackground(name) {
  const bg = $('vn-bg');
  bg.className = 'bg ' + (BG_CLASSES[name] || '');
  G.bgName = name;
}

function fadeIn(cb) {
  const ov = $('vn-overlay');
  ov.style.opacity = '1';
  ov.style.transition = 'none';
  setTimeout(() => {
    ov.style.transition = 'opacity 0.7s ease';
    ov.style.opacity = '0';
    setTimeout(cb, 700);
  }, 50);
}

function playLines(scene) {
  if (scene.choice) {
    showChoice(scene);
    return;
  }

  // Dynamic scene (result depends on minigame stars)
  let lines = scene.lines;
  if (scene.dynamic) {
    const mgIdx = parseInt(scene.dynamic.replace('mg', ''));
    const s = G.minigameStars[mgIdx];
    const key = s >= 3 ? 3 : s >= 2 ? 2 : s >= 1 ? 1 : 0;
    lines = scene.lines[key] || scene.lines[0];
  }

  showDialogueLine(lines, 0, scene);
}

function showDialogueLine(lines, idx, scene) {
  G.currentLine = idx;
  if (idx >= lines.length) {
    // Scene done — advance
    advanceScene();
    return;
  }

  const line = lines[idx];

  if (line.type === 'minigame') {
    launchMinigame(line.id);
    return;
  }

  const nameEl  = $('dlg-name');
  const textEl  = $('dlg-text');
  const advEl   = $('dlg-advance');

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

  // Store for advancing
  G._lines = lines;
  G._lineIdx = idx;
  G._scene = scene;

  typewriterEffect(textEl, line.text, () => {
    advEl.style.display = 'block';
    G.typing = false;
  });
}

function typewriterEffect(el, text, onDone) {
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
      onDone(); return;
    }
    if (i >= text.length) {
      cursor.remove();
      onDone(); return;
    }
    el.insertBefore(document.createTextNode(text[i++]), cursor);
    G.typeTimer = setTimeout(tick, 22);
  }
  tick();
}

function advanceVN() {
  if (G.waitingChoice) return;
  if (G.typing) {
    skipTypewriter();
    return;
  }
  if (!G._lines) return;
  showDialogueLine(G._lines, G._lineIdx + 1, G._scene);
}

function skipTypewriter(e) {
  if (e) e.stopPropagation();
  G.skipAll = true;
}

function advanceScene() {
  const next = G.currentScene + 1;
  if (next >= SCENES.length) { showEnding(); return; }
  runScene(next);
}

// ────────── CHOICES ──────────
function showChoice(scene) {
  G.waitingChoice = true;
  const wrap = $('choices-wrap');
  const dlg  = $('dlg-box');
  dlg.style.display = 'block';

  // Show prompt in dialogue
  if (scene.prompt) {
    const nameEl = $('dlg-name');
    const textEl = $('dlg-text');
    nameEl.style.display = 'none';
    textEl.classList.add('italic');
    textEl.textContent = scene.prompt.text;
    $('dlg-advance').style.display = 'none';
  }

  wrap.style.display = 'flex';
  wrap.innerHTML = '';
  scene.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = opt.text;
    btn.onclick = () => {
      addAffection(opt.affection);
      wrap.style.display = 'none';
      G.waitingChoice = false;
      runScene(opt.next);
    };
    wrap.appendChild(btn);
  });
}

// ════════════════════════════════════════════════════════
//  MINI-GAMES
// ════════════════════════════════════════════════════════
const MINIGAMES = [
  { id: 0, name: '✦ Círculo Mágico', bg: 'bg-library' },
  { id: 1, name: '⚗ Poção Lunar',     bg: 'bg-garden' },
  { id: 2, name: '✦ Leitura Estelar', bg: 'bg-rooftop' },
];

function launchMinigame(id) {
  G.minigameIndex = id;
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

// ── RESULT ──
function showResult(stars) {
  showScreen('screen-result');
  const msgs = [
    { title: 'Tente novamente!',     msg: 'Foi por pouco. Com mais prática, você vai dominar isso.' },
    { title: 'Bom esforço!',         msg: 'Você está aprendendo. Uzume claramente ficou impressionada com sua persistência.' },
    { title: 'Muito bem!',           msg: 'Quase perfeito. Uzume anota algo no caderninho dela.' },
    { title: 'Perfeito! ✨',          msg: 'Excelente! Uzume te olha com uma curiosidade que vai além da magia.' },
  ];
  const m = msgs[Math.min(stars, 3)];
  $('result-title').textContent = m.title;
  $('result-msg').textContent   = m.msg;
  const starEls = document.querySelectorAll('.result-star');
  starEls.forEach(s => s.classList.remove('lit'));
  for (let i = 0; i < stars; i++) {
    setTimeout(() => starEls[i].classList.add('lit'), 300 + i * 250);
  }
}

function continueAfterMinigame() {
  showScreen('screen-vn');
  advanceScene();
}

// ════════════════════════════════════════════
//  MINI-GAME 1: SPELL CIRCLE
// ════════════════════════════════════════════
let spellState = {};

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

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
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
        if (spellState.current >= nodes.length) {
          spellCircleDone();
        } else {
          drawSpellCircle();
        }
      } else {
        // wrong click — penalty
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
  const total = spellState.nodes.length;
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

  // Outer ring
  ctx.strokeStyle = 'rgba(192,132,252,0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.36 + 18, 0, Math.PI * 2);
  ctx.stroke();

  // Inner ring
  ctx.strokeStyle = 'rgba(103,232,249,0.15)';
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.36 - 18, 0, Math.PI * 2);
  ctx.stroke();

  // Draw lines between clicked nodes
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

  // Draw nodes
  nodes.forEach(n => {
    const isNext = n.order === current;
    const isDone = n.clicked;
    const r = 16;

    // Glow for next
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

    // Number
    ctx.fillStyle = isDone ? '#86efac' : isNext ? '#e9d5ff' : 'rgba(255,255,255,0.4)';
    ctx.font = `bold ${r}px var(--font-ui, sans-serif)`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(n.order + 1, n.x, n.y);
  });

  // Center symbol
  ctx.fillStyle = 'rgba(192,132,252,0.6)';
  ctx.font = `${size * 0.08}px serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✦', cx, cy);
}

// ════════════════════════════════════════════
//  MINI-GAME 2: POTION (Simon Says)
// ════════════════════════════════════════════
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
    sequence: [],
    playerSeq: [],
    level: 0,
    maxLevel: 6,
    showing: false,
    done: false,
    mistakes: 0,
  };
  $('mg-timer').textContent = '—';

  // Build ingredient buttons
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

  // Build sequence display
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
  if (potionState.level > potionState.maxLevel) {
    potionDone();
    return;
  }
  // Add one to sequence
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

// ════════════════════════════════════════════
//  MINI-GAME 3: STAR READING
// ════════════════════════════════════════════
let starState = {};

function startStarReading() {
  const canvas = $('mg-canvas');
  canvas.style.display = 'block';
  const W = Math.min(window.innerWidth * 0.85, 700);
  const H = Math.min(window.innerHeight * 0.65, 500);
  canvas.width = W; canvas.height = H;

  // Constellation: the "Bruxa Dançante" — 9 stars
  const constellationOrder = [
    { rx: 0.50, ry: 0.10 }, // head
    { rx: 0.45, ry: 0.25 }, // neck-L
    { rx: 0.55, ry: 0.25 }, // neck-R
    { rx: 0.35, ry: 0.40 }, // arm-L
    { rx: 0.65, ry: 0.40 }, // arm-R
    { rx: 0.50, ry: 0.50 }, // waist
    { rx: 0.40, ry: 0.70 }, // leg-L
    { rx: 0.60, ry: 0.70 }, // leg-R
    { rx: 0.50, ry: 0.88 }, // foot
  ];

  // Add random decoy stars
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
    time: 30, done: false,
    phase: 'preview', // preview → play
  };

  $('mg-timer').textContent = '30';
  $('mg-instruction').textContent = 'Memorize a constelação e conecte as estrelas em ordem!';
  canvas.onclick = starClick;

  // Show preview for 3 seconds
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
        if (starState.current >= stars.length) {
          starDone();
        } else {
          drawStarfield(false);
        }
      } else {
        // wrong star — penalty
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
  const total = starState.stars.length;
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

  // Dark sky
  const sky = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, W/2);
  sky.addColorStop(0, 'rgba(15,10,40,0.95)');
  sky.addColorStop(1, 'rgba(5,3,18,0.98)');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Draw lines for clicked stars (constellation path)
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

  // Draw decoy stars (faint)
  if (!preview) {
    allStars.filter(s => s.decoy).forEach(s => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2 + Math.random(), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(200,200,255,0.25)';
      ctx.fill();
    });
  }

  // Draw constellation stars
  stars.forEach((s, i) => {
    const isNext = s.order === current && !preview;
    const isDone = s.clicked;
    const r = preview ? 5 : 9;

    // Glow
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

    // Show order number during play
    if (!preview) {
      ctx.fillStyle = isDone ? '#86efac' : isNext ? '#e9d5ff' : 'rgba(255,255,255,0.5)';
      ctx.font = `bold 10px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(s.order + 1, s.x, s.y - 16);
    }
  });

  // Preview label
  if (preview) {
    ctx.fillStyle = 'rgba(252,211,77,0.8)';
    ctx.font = 'bold 14px var(--font-ui, sans-serif)';
    ctx.textAlign = 'center';
    ctx.fillText('✦ MEMORIZE A CONSTELAÇÃO ✦', W / 2, H - 16);
  }
}

// ════════════════════════════════════════════
//  ENDING
// ════════════════════════════════════════════
function showEnding() {
  const totalStars = G.minigameStars.reduce((a, b) => a + b, 0);
  const aff = G.affection;

  let ending;
  if (aff >= 8 && totalStars >= 7) {
    ending = {
      badge: '💫',
      type: 'FIM — CAPÍTULO 1',
      title: 'O Início de Algo',
      text: '"Sabe, faz tempo que não mostro esse lugar para alguém."\n\nUzume olha para as estrelas um momento mais. Quando ela se vira, há um brilho diferente nos olhos dela — não o da magia, mas algo mais simples.\n\n"Amanhã tem aula de poções avançadas. Você vem, não vem?"',
    };
  } else if (aff >= 5 && totalStars >= 4) {
    ending = {
      badge: '⭐',
      type: 'FIM — CAPÍTULO 1',
      title: 'Uma Nova Parceira',
      text: '"Hoje foi... inesperado."\n\nEla estende a mão de um jeito formal, mas seus lábios estão levemente curvados.\n\n"Você não é uma caloura comum. Posso te chamar de parceira de treino?"',
    };
  } else {
    ending = {
      badge: '🌙',
      type: 'FIM — CAPÍTULO 1',
      title: 'Um Encontro Silencioso',
      text: '"Bem, já ficou tarde. Melhor voltarmos."\n\nUzume desce as escadas sem olhar para trás, mas você sente que algo começou aqui esta noite. Timidamente, mas começou.',
    };
  }

  $('ending-badge').textContent = ending.badge;
  $('ending-type').textContent  = ending.type;
  $('ending-title').textContent = ending.title;
  $('ending-text').textContent  = ending.text;
  $('end-hearts').textContent   = aff;
  $('end-stars').textContent    = totalStars;

  spawnParticles('ending-particles', 25);
  showScreen('screen-ending');

  // Clear save on completion
  localStorage.removeItem('uzume_save');
}

// ════════════════════════════════════════════
//  KEYBOARD
// ════════════════════════════════════════════
document.addEventListener('keydown', e => {
  if (e.code === 'Space' || e.code === 'Enter') {
    if ($('screen-vn').classList.contains('active')) advanceVN();
    if ($('screen-result').classList.contains('active')) continueAfterMinigame();
  }
  if (e.code === 'Escape') {
    if ($('screen-minigame').classList.contains('active')) {
      clearInterval(spellState.interval);
      clearInterval(starState.interval);
      showScreen('screen-title');
    }
  }
});

// ════════════════════════════════════════════
//  INIT
// ════════════════════════════════════════════
spawnParticles('title-particles', 20);
