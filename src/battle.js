// ═══════════════════════════════════════════
//  BATTLE — Combate estilo Pokémon
// ═══════════════════════════════════════════
//
//  Sempre: O Leitor + 1 protagonista vs 1 inimigo
//  Tela de seleção → batalha turno a turno → resultado

import { G, saveGame } from './state.js';
import { showScreen, $ } from './screens.js';
import { updateHUD } from './hud.js';
import { PLAYER_FIGHTER, PROTAGONISTS, ENEMIES, MOVES } from './data/fighters.js';

// ────────── ESTADO DA BATALHA ──────────

let battleState = null;

function createFighterInstance(template) {
  return {
    ...template,
    hp: template.maxHp,
    attack: template.baseAttack,
    defense: template.baseDefense,
    buffs: [],    // [{ stat, amount, turns }]
    debuffs: [],
    dot: null,    // dano contínuo
    stunned: 0,   // turnos atordoado
  };
}

// ────────── API PÚBLICA ──────────

/**
 * Inicia a tela de seleção de parceiro antes da batalha.
 * onFinish(result): 'win' | 'lose' | 'flee'
 */
export function openArena(enemyIndex = -1, onFinish) {
  G._battleCallback = onFinish || null;

  // Monta seleção de parceiro
  renderPartnerSelect(enemyIndex);
  showScreen('screen-partner-select');
}

// ────────── SELEÇÃO DE PARCEIRO ──────────

function renderPartnerSelect(enemyIndex) {
  const wrap = $('partner-cards');
  if (!wrap) return;
  wrap.innerHTML = '';

  const keys = Object.keys(PROTAGONISTS);
  for (const key of keys) {
    const p = PROTAGONISTS[key];
    const card = document.createElement('button');
    card.className = 'partner-card';
    card.innerHTML = `
      <div class="pc-icon">${p.icon}</div>
      <div class="pc-name">${p.name}</div>
      <div class="pc-desc">${p.desc}</div>
      <div class="pc-stats">
        <span>❤️ ${p.maxHp}</span>
        <span>⚔️ ${p.baseAttack}</span>
        <span>🛡️ ${p.baseDefense}</span>
      </div>
    `;
    card.onclick = () => startBattle(key, enemyIndex);
    wrap.appendChild(card);
  }
}

// ────────── INÍCIO DA BATALHA ──────────

function pickEnemy(index) {
  if (index >= 0 && index < ENEMIES.length) return ENEMIES[index];
  // Arena: cicla pelos inimigos conforme vitórias
  const wins = G.battleWins || 0;
  return ENEMIES[Math.min(wins, ENEMIES.length - 1)];
}

function startBattle(protagonistKey, enemyIndex) {
  const protagonistTemplate = PROTAGONISTS[protagonistKey];
  const enemyTemplate = pickEnemy(enemyIndex);

  battleState = {
    player:   createFighterInstance(PLAYER_FIGHTER),
    partner:  createFighterInstance(protagonistTemplate),
    enemy:    createFighterInstance(enemyTemplate),
    enemyTemplate,
    turn: 0,          // par = vez do jogador, ímpar = ver da IA/inimigo
    phase: 'player',  // 'player' | 'partner_auto' | 'enemy' | 'end'
    activeFighter: 'player',  // quem o jogador está controlando
    log: [],
    animating: false,
    stunTurns: { player: 0, partner: 0, enemy: 0 },
  };

  showScreen('screen-battle');
  renderBattle();
  addLog(`⚔️ ${enemyTemplate.intro}`);
  addLog(`🎮 Escolha a ação de O Leitor!`);
  renderLog();
}

// ────────── RENDERIZAÇÃO ──────────

function renderBattle() {
  if (!battleState) return;
  const { player, partner, enemy, enemyTemplate, activeFighter } = battleState;

  // ── Inimigo ──
  const enemyName = $('battle-enemy-name');
  const enemyHpBar = $('battle-enemy-hp-bar');
  const enemyHpText = $('battle-enemy-hp-text');
  const enemySprite = $('battle-enemy-sprite');
  const enemyStatus = $('battle-enemy-status');
  const partnerSprite = $('battle-partner-sprite');
  const cmdHeader = $('battle-command-header');

  if (enemyName)  enemyName.textContent = `${enemyTemplate.icon} ${enemy.name || enemyTemplate.name}`;
  if (enemyHpBar) {
    const pct = Math.max(0, (enemy.hp / enemy.maxHp) * 100);
    enemyHpBar.style.width = `${pct}%`;
    enemyHpBar.classList.toggle('low-hp', pct < 25);
  }
  if (enemyHpText) enemyHpText.textContent = `${Math.max(0, enemy.hp)}/${enemy.maxHp}`;
  if (enemySprite) enemySprite.style.backgroundImage = `url('${enemyTemplate.sprite}')`;
  if (enemyStatus) enemyStatus.textContent = enemy.dot ? '☠️ Envenenado' : enemy.stunned > 0 ? '💫 Atordoado' : '';

  // Sprite da parceira
  if (partnerSprite && battleState.partner.sprite) {
    partnerSprite.style.backgroundImage = `url('${battleState.partner.sprite}')`;
    partnerSprite.dataset.character = battleState.partner.id;
  }

  // Header do menu
  if (cmdHeader) {
    const activeName = battleState.activeFighter === 'player' ? 'O Leitor' : battleState.partner.name;
    cmdHeader.textContent = battleState.phase === 'player'
      ? `⚔️ ${activeName} — Escolha um comando`
      : '⏳ Aguardando...';
  }

  // ── Jogador (O Leitor) ──
  renderFighterCard('player', player, activeFighter === 'player');

  // ── Parceiro ──
  renderFighterCard('partner', partner, activeFighter === 'partner');

  // ── Moves ──
  renderMoveButtons();
}

function renderFighterCard(slot, fighter, isActive) {
  const prefix = `battle-${slot}`;
  const nameEl   = $(`${prefix}-name`);
  const hpBar    = $(`${prefix}-hp-bar`);
  const hpText   = $(`${prefix}-hp-text`);
  const cardEl   = $(`${prefix}-card`);
  const statusEl = $(`${prefix}-status`);

  const template = slot === 'player' ? PLAYER_FIGHTER : battleState.partner;
  const displayName = slot === 'player' ? PLAYER_FIGHTER.name : fighter.name;

  if (nameEl) nameEl.textContent = `${fighter.icon || template.icon} ${displayName}`;
  if (hpBar) {
    const pct = Math.max(0, (fighter.hp / fighter.maxHp) * 100);
    hpBar.style.width = `${pct}%`;
    hpBar.classList.toggle('low-hp', pct < 25);
  }
  if (hpText)   hpText.textContent = `${Math.max(0, fighter.hp)}/${fighter.maxHp}`;
  if (cardEl)   cardEl.classList.toggle('active-fighter', isActive);
  if (statusEl) statusEl.textContent = fighter.dot ? '☠️' : fighter.stunned > 0 ? '💫' : '';
}

function renderMoveButtons() {
  const wrap = $('battle-moves');
  if (!wrap || !battleState) return;
  wrap.innerHTML = '';

  const { activeFighter, player, partner, phase, animating } = battleState;
  if (phase !== 'player' || animating) {
    wrap.innerHTML = '<div class="battle-waiting">Aguardando...</div>';
    return;
  }

  const fighter = activeFighter === 'player' ? player : partner;
  const moveIds = activeFighter === 'player'
    ? PLAYER_FIGHTER.moves
    : battleState.partner.moves;

  for (const moveId of moveIds) {
    const move = MOVES[moveId];
    if (!move) continue;
    const btn = document.createElement('button');
    btn.className = `battle-move-btn move-type-${move.type}`;
    btn.innerHTML = `
      <span class="move-icon">${move.icon}</span>
      <span class="move-name">${move.name}</span>
      <span class="move-desc">${move.desc}</span>
    `;
    btn.disabled = fighter.hp <= 0;
    btn.onclick = () => playerUsesMove(moveId);
    wrap.appendChild(btn);
  }

  // Botão fugir
  const fleeBtn = document.createElement('button');
  fleeBtn.className = 'battle-move-btn move-type-flee';
  fleeBtn.innerHTML = `<span class="move-icon">🏃</span><span class="move-name">Fugir</span><span class="move-desc">Abandonar o combate.</span>`;
  fleeBtn.onclick = () => playerFlees();
  wrap.appendChild(fleeBtn);
}

function renderLog() {
  const logEl = $('battle-log');
  if (!logEl || !battleState) return;
  const recent = battleState.log.slice(-4);
  logEl.innerHTML = recent.map(l => `<div class="battle-log-line">${l}</div>`).join('');
  logEl.scrollTop = logEl.scrollHeight;
}

function addLog(msg) {
  if (!battleState) return;
  battleState.log.push(msg);
}

// ────────── COMBATE: AÇÕES DO JOGADOR ──────────

function playerUsesMove(moveId) {
  if (!battleState || battleState.animating || battleState.phase !== 'player') return;
  battleState.animating = true;

  const move = MOVES[moveId];
  const { activeFighter, player, partner, enemy } = battleState;
  const attacker = activeFighter === 'player' ? player : partner;
  const attackerName = activeFighter === 'player' ? 'O Leitor' : partner.name;

  if (attacker.stunned > 0) {
    attacker.stunned--;
    addLog(`💫 ${attackerName} está atordoado e não pode agir!`);
    afterPlayerTurn();
    return;
  }

  executeMoveOnTarget(move, attacker, enemy, attackerName, enemy.name || battleState.enemyTemplate.name, false);
  checkDeaths();

  if (battleState.phase === 'end') {
    finalizeTurn();
    return;
  }

  // Alterna ativo: se foi 'player', agora é 'partner'
  if (activeFighter === 'player') {
    battleState.activeFighter = 'partner';
    addLog(`🎮 Agora escolha a ação de ${partner.name}!`);
    battleState.animating = false;
    renderBattle();
    renderLog();
  } else {
    afterPlayerTurn();
  }
}

function afterPlayerTurn() {
  // Turno do inimigo após ambos os jogadores agirem
  setTimeout(() => {
    enemyTurn();
  }, 400);
}

// ────────── TURNO DO INIMIGO ──────────

function enemyTurn() {
  if (!battleState) return;
  const { enemy, player, partner, enemyTemplate } = battleState;

  if (enemy.stunned > 0) {
    enemy.stunned--;
    addLog(`💫 ${enemyTemplate.name} está atordoado e perde o turno!`);
    endOfRound();
    return;
  }

  // IA: escolhe move aleatório ponderado
  const moves = enemyTemplate.moves;
  const move = moves[Math.floor(Math.random() * moves.length)];

  // Ataca alvo com mais HP (mais ameaçador) ou aleatório
  const targets = [player, partner].filter(f => f.hp > 0);
  if (targets.length === 0) { endOfRound(); return; }

  const target = targets[Math.floor(Math.random() * targets.length)];
  const targetName = target === player ? 'O Leitor' : partner.name;

  executeMoveOnTarget(move, enemy, target, enemyTemplate.name, targetName, true);
  checkDeaths();
  endOfRound();
}

// ────────── EXECUÇÃO DE MOVIMENTO ──────────

function executeMoveOnTarget(move, attacker, target, attackerName, targetName, isEnemy) {
  const hit = Math.random() < (move.accuracy ?? 1);
  if (!hit) {
    addLog(`❌ ${attackerName} usou ${move.name} — errou!`);
    return;
  }

  // Calcula buffs ativos
  const atkBonus  = getActiveBuffValue(attacker, 'attack');
  const defBonus  = getActiveBuffValue(target, 'defense');
  const totalAtk  = attacker.attack + atkBonus;
  const totalDef  = Math.max(0, target.defense + defBonus);

  switch (move.type) {
    case 'atk': {
      let dmg = randRange(move.power[0], move.power[1]);
      dmg = Math.max(1, dmg + Math.floor(totalAtk / 4) - Math.floor(totalDef / 6));
      target.hp = Math.max(0, target.hp - dmg);
      addLog(`${move.icon || '⚔️'} ${attackerName} usou ${move.name} — ${dmg} de dano a ${targetName}! (HP: ${target.hp})`);
      if (move.dot) {
        target.dot = { ...move.dot };
        addLog(`☠️ ${targetName} está sofrendo dano contínuo!`);
      }
      break;
    }
    case 'heal': {
      const heal = randRange(move.power[0], move.power[1]);
      const healTarget = (move.healTarget === 'ally' && !isEnemy)
        ? (attacker === battleState.player ? battleState.partner : battleState.player)
        : attacker;
      const healName  = healTarget === battleState.player ? 'O Leitor'
                      : healTarget === battleState.partner ? battleState.partner.name
                      : targetName;
      const healed = Math.min(healTarget.maxHp - healTarget.hp, heal);
      healTarget.hp = Math.min(healTarget.maxHp, healTarget.hp + heal);
      addLog(`${move.icon || '💚'} ${attackerName} usou ${move.name} — ${healed} de cura em ${healName}! (HP: ${healTarget.hp})`);
      break;
    }
    case 'buff': {
      const buff = { stat: move.buffStat, amount: move.buffAmount, turns: 3 };
      attacker.buffs.push(buff);
      applyBuff(attacker, buff);
      addLog(`${move.icon || '⬆️'} ${attackerName} usou ${move.name} — ${move.buffStat} aumentou em ${move.buffAmount}!`);
      break;
    }
    case 'special': {
      // Combina efeitos especiais
      if (move.power[1] > 0) {
        let dmg = randRange(move.power[0], move.power[1]);
        dmg = Math.max(1, dmg + Math.floor(totalAtk / 4) - Math.floor(totalDef / 6));
        target.hp = Math.max(0, target.hp - dmg);
        addLog(`${move.icon || '💥'} ${attackerName} usou ${move.name} — ${dmg} de dano a ${targetName}! (HP: ${target.hp})`);
        if (move.healSelf) {
          const stolen = Math.floor(dmg * 0.4);
          attacker.hp = Math.min(attacker.maxHp, attacker.hp + stolen);
          addLog(`🩸 ${attackerName} roubou ${stolen} HP!`);
        }
      }
      if (move.stun) {
        target.stunned = move.stun;
        addLog(`💫 ${targetName} ficou atordoado por ${move.stun} turno(s)!`);
      }
      if (move.dot) {
        target.dot = { ...move.dot };
        addLog(`☠️ ${targetName} foi amaldiçoado — dano contínuo ativado!`);
      }
      if (move.debuff) {
        target.debuffs.push({ ...move.debuff });
        addLog(`⬇️ ${targetName} teve seu ${move.debuff.stat} reduzido!`);
      }
      break;
    }
  }
}

// ────────── FIM DE ROUND ──────────

function endOfRound() {
  if (!battleState) return;
  const { player, partner, enemy } = battleState;

  // Aplica DoT
  applyDot(player, 'O Leitor');
  applyDot(partner, partner.name);
  applyDot(enemy, battleState.enemyTemplate.name);

  // Decrementa buffs
  tickBuffs(player);
  tickBuffs(partner);
  tickBuffs(enemy);

  checkDeaths();

  battleState.turn++;
  battleState.activeFighter = 'player';
  battleState.phase = 'player';
  battleState.animating = false;

  renderBattle();
  renderLog();
}

function finalizeTurn() {
  renderBattle();
  renderLog();
}

function applyDot(fighter, name) {
  if (!fighter.dot) return;
  fighter.hp = Math.max(0, fighter.hp - fighter.dot.dmg);
  addLog(`☠️ ${name} sofreu ${fighter.dot.dmg} de dano contínuo! (HP: ${fighter.hp})`);
  fighter.dot.turns--;
  if (fighter.dot.turns <= 0) { fighter.dot = null; }
}

function tickBuffs(fighter) {
  fighter.buffs = fighter.buffs.filter(b => {
    b.turns--;
    if (b.turns <= 0) {
      fighter[b.stat === 'attack' ? 'attack' : 'defense'] -= b.amount;
      return false;
    }
    return true;
  });
  fighter.debuffs = fighter.debuffs.filter(b => {
    b.turns--;
    if (b.turns <= 0) {
      fighter[b.stat === 'attack' ? 'attack' : 'defense'] -= b.amount; // remove debuff (amount já negativo)
      return false;
    }
    return true;
  });
}

function applyBuff(fighter, buff) {
  if (buff.stat === 'attack')  fighter.attack  += buff.amount;
  if (buff.stat === 'defense') fighter.defense += buff.amount;
}

function getActiveBuffValue(fighter, stat) {
  let total = 0;
  for (const b of fighter.buffs)   if (b.stat === stat) total += b.amount;
  for (const b of fighter.debuffs) if (b.stat === stat) total += b.amount;
  return total;
}

// ────────── VERIFICAÇÃO DE FIM ──────────

function checkDeaths() {
  if (!battleState) return;
  const { player, partner, enemy } = battleState;

  const playersDead = player.hp <= 0 && partner.hp <= 0;
  const enemyDead   = enemy.hp <= 0;

  if (enemyDead) {
    battleState.phase = 'end';
    const reward = battleState.enemyTemplate.reward;
    G.stars     = (G.stars || 0) + reward.stars;
    G.affection = (G.affection || 0) + reward.affection;
    G.battleWins = (G.battleWins || 0) + 1;
    addLog(`🏆 ${battleState.enemyTemplate.name} foi derrotado!`);
    addLog(`🌟 +${reward.stars} estrelas  ♥ +${reward.affection} afinidade`);
    updateHUD();
    saveGame();
    setTimeout(() => showBattleResult('win'), 600);
    return;
  }

  if (playersDead) {
    battleState.phase = 'end';
    addLog(`💀 Sua equipe foi derrotada...`);
    setTimeout(() => showBattleResult('lose'), 600);
    return;
  }

  // Parceiro caiu — avisa
  if (partner.hp <= 0 && battleState.activeFighter === 'partner') {
    battleState.activeFighter = 'player';
    addLog(`💔 ${partner.name} não pode mais lutar!`);
  }
  if (player.hp <= 0 && battleState.activeFighter === 'player') {
    battleState.activeFighter = 'partner';
    addLog(`💔 O Leitor não pode mais lutar! ${partner.name} continua!`);
  }
}

// ────────── FUGA ──────────

function playerFlees() {
  if (!battleState || battleState.animating) return;
  addLog('🏃 Você fugiu do combate...');
  battleState.phase = 'end';
  renderLog();
  setTimeout(() => showBattleResult('flee'), 400);
}

// ────────── RESULTADO ──────────

function showBattleResult(result) {
  showScreen('screen-battle-result');

  const titleEl   = $('battle-result-title');
  const msgEl     = $('battle-result-msg');
  const starsEl   = $('battle-result-stars');
  const affEl     = $('battle-result-affection');

  const reward = battleState?.enemyTemplate?.reward;

  if (result === 'win') {
    if (titleEl) titleEl.textContent = '🏆 Vitória!';
    if (msgEl)   msgEl.textContent   = `${battleState.partner.name} sorri satisfeita. "Foi bem, para um iniciante."`;
    if (starsEl && reward) starsEl.textContent = `+${reward.stars} ⭐`;
    if (affEl   && reward) affEl.textContent   = `+${reward.affection} ♥`;
  } else if (result === 'lose') {
    if (titleEl) titleEl.textContent = '💀 Derrota...';
    if (msgEl)   msgEl.textContent   = 'A equipe caiu. Haverá uma próxima vez.';
    if (starsEl) starsEl.textContent = '';
    if (affEl)   affEl.textContent   = '';
  } else {
    if (titleEl) titleEl.textContent = '🏃 Fuga';
    if (msgEl)   msgEl.textContent   = 'Você escolheu recuar. Às vezes isso é sabedoria.';
    if (starsEl) starsEl.textContent = '';
    if (affEl)   affEl.textContent   = '';
  }
}

export function closeBattleResult() {
  battleState = null;
  if (G._battleCallback) {
    G._battleCallback('done');
    G._battleCallback = null;
  }
}

// ────────── UTILITÁRIOS ──────────

function randRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
