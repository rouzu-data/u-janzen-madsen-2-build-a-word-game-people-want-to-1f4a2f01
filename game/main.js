/*
 * WORD WEAVE - game logic
 * Two parallel words, one hand of tiles. Play a tile into either word and the
 * letter it displaces drops straight back into your hand. Reach both target
 * words within PAR to complete the round.
 */

'use strict';

const LEVELS = [
  {
    len: 3,
    start: { top: 'CAT', bottom: 'DOG' },
    target: { top: 'COT', bottom: 'DIG' },
    hand: ['O', 'I'],
    par: 3,
    title: 'First Weave',
    solution: [
      { row: 'top', index: 1, letter: 'O' },
      { row: 'bottom', index: 1, letter: 'I' },
    ],
  },
  {
    len: 3,
    start: { top: 'SUN', bottom: 'HAT' },
    target: { top: 'RUN', bottom: 'HOT' },
    hand: ['R', 'O'],
    par: 3,
    title: 'Warm Up',
    solution: [
      { row: 'top', index: 0, letter: 'R' },
      { row: 'bottom', index: 1, letter: 'O' },
    ],
  },
  {
    len: 4,
    start: { top: 'COLD', bottom: 'LAMP' },
    target: { top: 'CORD', bottom: 'LAMB' },
    hand: ['R', 'B'],
    par: 4,
    title: 'Cord & Lamb',
    solution: [
      { row: 'top', index: 2, letter: 'R' },
      { row: 'bottom', index: 3, letter: 'B' },
    ],
  },
  {
    len: 4,
    start: { top: 'HARE', bottom: 'WIND' },
    target: { top: 'HARD', bottom: 'WING' },
    hand: ['D', 'G'],
    par: 4,
    title: 'Hard Wind',
    solution: [
      { row: 'top', index: 3, letter: 'D' },
      { row: 'bottom', index: 3, letter: 'G' },
    ],
  },
  {
    len: 4,
    start: { top: 'GAME', bottom: 'HOME' },
    target: { top: 'GATE', bottom: 'HOPE' },
    hand: ['T', 'P'],
    par: 5,
    title: 'Open Gate',
    solution: [
      { row: 'top', index: 2, letter: 'T' },
      { row: 'bottom', index: 2, letter: 'P' },
    ],
  },
  {
    len: 4,
    start: { top: 'STAR', bottom: 'PLAY' },
    target: { top: 'STIR', bottom: 'PRAY' },
    hand: ['I', 'R'],
    par: 6,
    title: 'Stir the Stars',
    solution: [
      { row: 'top', index: 2, letter: 'I' },
      { row: 'bottom', index: 1, letter: 'R' },
    ],
  },
  {
    len: 4,
    start: { top: 'TIME', bottom: 'LIFE' },
    target: { top: 'TIDE', bottom: 'LIKE' },
    hand: ['D', 'K'],
    par: 6,
    title: 'Tide of Life',
    solution: [
      { row: 'top', index: 2, letter: 'D' },
      { row: 'bottom', index: 2, letter: 'K' },
    ],
  },
  {
    len: 5,
    start: { top: 'WORLD', bottom: 'HEART' },
    target: { top: 'WOULD', bottom: 'HEARD' },
    hand: ['U', 'D'],
    par: 7,
    title: 'World Heart',
    solution: [
      { row: 'top', index: 2, letter: 'U' },
      { row: 'bottom', index: 4, letter: 'D' },
    ],
  },
  {
    len: 5,
    start: { top: 'DREAM', bottom: 'DAILY' },
    target: { top: 'CREAM', bottom: 'DAIRY' },
    hand: ['C', 'R'],
    par: 7,
    title: 'Cream Daily',
    solution: [
      { row: 'top', index: 0, letter: 'C' },
      { row: 'bottom', index: 3, letter: 'R' },
    ],
  },
  {
    len: 5,
    start: { top: 'STONE', bottom: 'CLEAN' },
    target: { top: 'SHONE', bottom: 'CLEAR' },
    hand: ['H', 'R'],
    par: 8,
    title: 'Shone Clear',
    solution: [
      { row: 'top', index: 1, letter: 'H' },
      { row: 'bottom', index: 4, letter: 'R' },
    ],
  },
  {
    len: 5,
    start: { top: 'QUICK', bottom: 'SPEED' },
    target: { top: 'QUACK', bottom: 'SPEND' },
    hand: ['A', 'N'],
    par: 8,
    title: 'Quick Spend',
    solution: [
      { row: 'top', index: 2, letter: 'A' },
      { row: 'bottom', index: 3, letter: 'N' },
    ],
  },
  {
    len: 6,
    start: { top: 'ROCKET', bottom: 'PLANET' },
    target: { top: 'POCKET', bottom: 'PLANES' },
    hand: ['P', 'S'],
    par: 8,
    title: 'Rocket Planet',
    solution: [
      { row: 'top', index: 0, letter: 'P' },
      { row: 'bottom', index: 5, letter: 'S' },
    ],
  },
];

const DAILY_LEVELS = [
  {
    len: 3,
    start: { top: 'BED', bottom: 'CUP' },
    target: { top: 'BID', bottom: 'CAP' },
    hand: ['I', 'A'],
    par: 3,
    title: 'Daily · Bed & Cup',
    solution: [
      { row: 'top', index: 1, letter: 'I' },
      { row: 'bottom', index: 1, letter: 'A' },
    ],
  },
  {
    len: 4,
    start: { top: 'SAND', bottom: 'WALK' },
    target: { top: 'SEND', bottom: 'WALL' },
    hand: ['E', 'L'],
    par: 4,
    title: 'Daily · Sand & Walk',
    solution: [
      { row: 'top', index: 1, letter: 'E' },
      { row: 'bottom', index: 3, letter: 'L' },
    ],
  },
  {
    len: 4,
    start: { top: 'MINT', bottom: 'CAKE' },
    target: { top: 'MIST', bottom: 'LAKE' },
    hand: ['S', 'L'],
    par: 4,
    title: 'Daily · Mint & Cake',
    solution: [
      { row: 'top', index: 2, letter: 'S' },
      { row: 'bottom', index: 0, letter: 'L' },
    ],
  },
  {
    len: 5,
    start: { top: 'RIVER', bottom: 'CLOUD' },
    target: { top: 'RIVET', bottom: 'CLOUT' },
    hand: ['T', 'T'],
    par: 4,
    title: 'Daily · River & Cloud',
    solution: [
      { row: 'top', index: 4, letter: 'T' },
      { row: 'bottom', index: 4, letter: 'T' },
    ],
  },
  {
    len: 5,
    start: { top: 'STONE', bottom: 'CLEAN' },
    target: { top: 'STORE', bottom: 'CLEAR' },
    hand: ['R', 'R'],
    par: 4,
    title: 'Daily · Stone & Clear',
    solution: [
      { row: 'top', index: 3, letter: 'R' },
      { row: 'bottom', index: 4, letter: 'R' },
    ],
  },
  {
    len: 6,
    start: { top: 'ROCKET', bottom: 'PLANET' },
    target: { top: 'POCKET', bottom: 'PLANES' },
    hand: ['P', 'S'],
    par: 6,
    title: 'Daily · Rocket & Planet',
    solution: [
      { row: 'top', index: 0, letter: 'P' },
      { row: 'bottom', index: 5, letter: 'S' },
    ],
  },
  {
    len: 6,
    start: { top: 'BRIGHT', bottom: 'WINTER' },
    target: { top: 'FRIGHT', bottom: 'WINNER' },
    hand: ['F', 'N'],
    par: 6,
    title: 'Daily · Bright & Winter',
    solution: [
      { row: 'top', index: 0, letter: 'F' },
      { row: 'bottom', index: 3, letter: 'N' },
    ],
  },
];

const STORAGE_KEY = 'wordweave.stats.v1';
const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

const state = {
  mode: 'level',
  levelIndex: 0,
  level: null,
  top: '',
  bottom: '',
  targetTop: '',
  targetBottom: '',
  hand: [],
  selectedTile: null,
  selectedSlot: null,
  hintSlot: null,
  hintTile: null,
  moves: 0,
  par: 0,
  combo: 0,
  bestCombo: 0,
  movePoints: 0,
  score: 0,
  levelScore: 0,
  wordsFound: [],
  hintsUsed: 0,
  complete: false,
  history: [],
  dailyIndex: 0,
  muted: false,
  audioCtx: null,
};

/* ----------------------------- helpers ----------------------------- */

const $ = (id) => document.getElementById(id);

function pad(value) {
  return String(value).padStart(2, '0');
}

function dayNumber(date = new Date()) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
}

function todayKey(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function dateKey(date) {
  return todayKey(date);
}

function starsForPar(par) {
  if (par <= 3) return 1;
  if (par <= 6) return 2;
  return 3;
}

function starsForMoves(moves, par) {
  if (moves <= par) return 3;
  if (moves <= par + 2) return 2;
  return 1;
}

function getDailyIndex() {
  return dayNumber() % DAILY_LEVELS.length;
}

function levelFor(mode, index) {
  return mode === 'daily' ? DAILY_LEVELS[index] : LEVELS[index];
}

function copyLevel(level) {
  return {
    ...level,
    start: { ...level.start },
    target: { ...level.target },
    hand: [...level.hand],
    solution: level.solution.map((move) => ({ ...move })),
  };
}

function snapshot() {
  return {
    top: state.top,
    bottom: state.bottom,
    hand: state.hand.map((tile) => ({ ...tile })),
    moves: state.moves,
    combo: state.combo,
    bestCombo: state.bestCombo,
    movePoints: state.movePoints,
    score: state.score,
    wordsFound: [...state.wordsFound],
  };
}

function restore(snap) {
  state.top = snap.top;
  state.bottom = snap.bottom;
  state.hand = snap.hand.map((tile) => ({ ...tile }));
  state.moves = snap.moves;
  state.combo = snap.combo;
  state.bestCombo = snap.bestCombo;
  state.movePoints = snap.movePoints;
  state.score = snap.score;
  state.wordsFound = [...snap.wordsFound];
}

function playTone(frequency, duration, type = 'sine', gainValue = 0.045) {
  if (state.muted) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!state.audioCtx) state.audioCtx = new Ctx();
    const ctx = state.audioCtx;
    if (ctx.state === 'suspended') {
      const resumed = ctx.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(gainValue, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (error) {
    /* Audio is a nice-to-have; never let it break the game. */
  }
}

/* ----------------------------- state ----------------------------- */

function loadLevel(index, mode = 'level') {
  const safeIndex = Math.max(0, Math.min(index, (mode === 'daily' ? DAILY_LEVELS : LEVELS).length - 1));
  const level = copyLevel(levelFor(mode, safeIndex));

  state.mode = mode;
  state.levelIndex = safeIndex;
  state.level = level;
  state.top = level.start.top;
  state.bottom = level.start.bottom;
  state.targetTop = level.target.top;
  state.targetBottom = level.target.bottom;
  state.hand = level.hand.map((letter, i) => ({ letter, key: `${letter}-${i}-${Date.now()}-${i}` }));
  state.selectedTile = null;
  state.selectedSlot = null;
  state.hintSlot = null;
  state.hintTile = null;
  state.moves = 0;
  state.par = level.par;
  state.combo = 0;
  state.bestCombo = 0;
  state.movePoints = 0;
  state.levelScore = 0;
  state.wordsFound = [];
  state.hintsUsed = 0;
  state.complete = false;
  state.history = [];

  closeOverlay('howto');
  closeOverlay('complete');
  closeOverlay('daily');
  renderAll();
  feedback(
    mode === 'daily'
      ? `Daily Weave: make ${level.target.top} and ${level.target.bottom} within ${level.par} moves.`
      : `Level ${safeIndex + 1} · ${level.title}: reach ${level.target.top} and ${level.target.bottom} within ${level.par} moves.`,
    'info'
  );
}

/* ----------------------------- render ----------------------------- */

function renderAll() {
  renderStatus();
  renderGoals();
  renderWords();
  renderHand();
}

function renderStatus() {
  const levelLabel = state.mode === 'daily' ? 'DAILY WEAVE' : `LEVEL ${state.levelIndex + 1} / ${LEVELS.length}`;
  const parStars = starsForPar(state.par);

  const levelEl = $('level-label');
  if (levelEl) levelEl.textContent = levelLabel;

  const parEl = $('par-stars');
  if (parEl) {
    parEl.textContent = '★'.repeat(parStars) + '☆'.repeat(3 - parStars);
    parEl.setAttribute('aria-label', `PAR ${state.par} moves, ${parStars} of 3 stars`);
  }

  const movesEl = $('moves-count');
  if (movesEl) movesEl.textContent = `${state.moves} / ${state.par}`;

  const scoreEl = $('score-value');
  if (scoreEl) scoreEl.textContent = state.score.toLocaleString('en-US');

  const comboEl = $('combo-value');
  if (comboEl) {
    comboEl.textContent = state.combo > 0 ? `×${state.combo}` : '—';
    comboEl.classList.toggle('is-hot', state.combo > 1);
  }

  const done = (state.top === state.targetTop ? 1 : 0) + (state.bottom === state.targetBottom ? 1 : 0);
  const progressEl = $('goal-progress');
  if (progressEl) progressEl.textContent = `${done} / 2`;
}

function renderGoals() {
  const topEl = $('target-top');
  const bottomEl = $('target-bottom');
  if (topEl) {
    topEl.textContent = state.targetTop;
    topEl.classList.toggle('is-reached', state.top === state.targetTop);
  }
  if (bottomEl) {
    bottomEl.textContent = state.targetBottom;
    bottomEl.classList.toggle('is-reached', state.bottom === state.targetBottom);
  }

  const topCard = $('goal-top');
  const bottomCard = $('goal-bottom');
  if (topCard) topCard.classList.toggle('is-reached', state.top === state.targetTop);
  if (bottomCard) bottomCard.classList.toggle('is-reached', state.bottom === state.targetBottom);
}

function renderWords() {
  ['top', 'bottom'].forEach((row) => {
    const word = row === 'top' ? state.top : state.bottom;
    const target = row === 'top' ? state.targetTop : state.targetBottom;
    const container = $(`${row}-word`);
    if (!container) return;
    container.innerHTML = '';

    [...word].forEach((letter, i) => {
      const slot = document.createElement('button');
      slot.type = 'button';
      slot.className = 'slot';
      slot.dataset.row = row;
      slot.dataset.index = String(i);
      slot.setAttribute('aria-label', `${row} word, slot ${i + 1}: ${letter}. Target letter ${target[i]}.`);

      if (letter === target[i]) slot.classList.add('is-on-target');
      if (state.selectedSlot && state.selectedSlot.row === row && state.selectedSlot.index === i) {
        slot.classList.add('is-selected');
      }
      if (state.hintSlot && state.hintSlot.row === row && state.hintSlot.index === i) {
        slot.classList.add('is-hint');
      }
      if (state.selectedTile !== null) {
        const tile = state.hand[state.selectedTile];
        if (tile && tile.letter !== letter && isWord(word.slice(0, i) + tile.letter + word.slice(i + 1))) {
          slot.classList.add('is-valid');
        }
      }

      const letterEl = document.createElement('span');
      letterEl.className = 'slot-letter';
      letterEl.textContent = letter;
      slot.appendChild(letterEl);

      if (target[i] !== letter) {
        const goalEl = document.createElement('span');
        goalEl.className = 'slot-goal';
        goalEl.textContent = target[i];
        slot.appendChild(goalEl);
      }

      slot.addEventListener('click', () => onSlotClick(row, i));
      container.appendChild(slot);
    });
  });
}

function renderHand() {
  const hand = $('hand');
  if (!hand) return;
  hand.innerHTML = '';

  state.hand.forEach((tile, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tile';
    button.textContent = tile.letter;
    button.setAttribute('aria-label', `Tile ${tile.letter}`);
    if (state.selectedTile === i) button.classList.add('is-selected');
    if (state.hintTile === i) button.classList.add('is-hint');
    button.addEventListener('click', () => onTileClick(i));
    hand.appendChild(button);
  });
}

function feedback(message, kind = 'info') {
  const el = $('feedback');
  if (!el) return;
  el.textContent = message;
  el.dataset.kind = kind;
  el.classList.remove('is-pop');
  if (!reduceMotion) {
    // restart the small entrance animation
    void el.offsetWidth;
    el.classList.add('is-pop');
  }
}

/* ----------------------------- moves ----------------------------- */

function onTileClick(index) {
  if (state.complete) return;
  if (state.selectedTile === index) {
    state.selectedTile = null;
    state.hintTile = null;
    renderWords();
    renderHand();
    feedback('Tile set down. Choose a tile when you are ready.');
    return;
  }

  state.selectedTile = index;
  state.hintTile = null;
  state.selectedSlot = null;
  const tile = state.hand[index];
  renderWords();
  renderHand();
  feedback(`Tile ${tile.letter} in hand — highlighted slots make a real word.`, 'info');
  playTone(360, 0.05, 'triangle', 0.02);
}

function onSlotClick(row, index) {
  if (state.complete) return;

  if (state.selectedTile === null) {
    state.selectedSlot = { row, index };
    state.hintSlot = null;
    renderWords();
    feedback(`Slot ${index + 1} of the ${row} word selected — now pick a tile.`, 'info');
    return;
  }

  attemptMove(state.selectedTile, row, index);
}

function attemptMove(tileIndex, row, index) {
  if (state.complete) return false;
  const tile = state.hand[tileIndex];
  if (!tile) return false;

  const word = row === 'top' ? state.top : state.bottom;
  const displaced = word[index];
  if (typeof displaced !== 'string') return false;

  if (tile.letter === displaced) {
    state.combo = 0;
    renderStatus();
    feedback(`The ${tile.letter} tile is already in that slot — try another position.`, 'warn');
    return false;
  }

  const nextWord = word.slice(0, index) + tile.letter + word.slice(index + 1);
  if (!isWord(nextWord)) {
    state.combo = 0;
    state.selectedSlot = null;
    renderAll();
    feedback(`“${nextWord.toUpperCase()}” is not in the dictionary. Try another slot or tile.`, 'warn');
    playTone(155, 0.12, 'sawtooth', 0.03);
    return false;
  }

  state.history.push(snapshot());
  if (state.history.length > 40) state.history.shift();

  if (row === 'top') {
    state.top = nextWord;
  } else {
    state.bottom = nextWord;
  }

  state.hand = state.hand.map((item, i) => (i === tileIndex ? { ...item, letter: displaced } : item));
  state.moves += 1;
  state.combo += 1;
  state.bestCombo = Math.max(state.bestCombo, state.combo);

  const gain = 40 + Math.max(0, state.level.len - 3) * 10 + Math.max(0, state.combo - 1) * 10;
  state.movePoints += gain;
  state.score += gain;
  if (!state.wordsFound.includes(nextWord)) state.wordsFound.push(nextWord);

  state.selectedTile = null;
  state.selectedSlot = null;
  state.hintSlot = null;
  state.hintTile = null;

  renderAll();
  feedback(`${nextWord.toUpperCase()} is valid · +${gain} · ${displaced} returned to your hand.`, 'good');
  playTone(state.combo > 1 ? 560 : 480, 0.09, 'triangle', 0.035);

  if (state.top === state.targetTop && state.bottom === state.targetBottom) {
    completeLevel();
  }
  return true;
}

function undoMove() {
  if (state.complete) return;
  if (!state.history.length) {
    feedback('Nothing to undo yet.', 'info');
    return;
  }
  restore(state.history.pop());
  state.selectedTile = null;
  state.selectedSlot = null;
  state.hintSlot = null;
  state.hintTile = null;
  renderAll();
  feedback('Move undone — the hand is whole again.', 'info');
  playTone(300, 0.06, 'sine', 0.02);
}

function resetLevel() {
  const index = state.mode === 'daily' ? state.dailyIndex : state.levelIndex;
  const mode = state.mode;
  loadLevel(index, mode);
  feedback('Round reset. Fresh tiles, same target words.', 'info');
}

function giveHint() {
  if (state.complete) return;
  const solution = state.level.solution;
  let pick = null;

  for (const move of solution) {
    const word = move.row === 'top' ? state.top : state.bottom;
    if (word[move.index] === move.letter) continue;
    if (isWord(word.slice(0, move.index) + move.letter + word.slice(move.index + 1))) {
      pick = move;
      break;
    }
  }

  if (!pick) {
    feedback('Both words already match the next step. Try any valid move, or reset the round.', 'info');
    return;
  }

  const tileIndex = state.hand.findIndex((tile) => tile.letter === pick.letter);
  if (tileIndex === -1) {
    feedback(`The ${pick.letter} tile is not in your hand right now. Undo a move or reset to recover it.`, 'warn');
    return;
  }

  state.hintsUsed += 1;
  state.selectedTile = tileIndex;
  state.selectedSlot = { row: pick.row, index: pick.index };
  state.hintSlot = { row: pick.row, index: pick.index };
  state.hintTile = tileIndex;
  renderAll();
  feedback(`Hint: play ${pick.letter} in the ${pick.row} word, slot ${pick.index + 1}.`, 'info');
  playTone(700, 0.08, 'sine', 0.025);
}

/* ----------------------------- completion ----------------------------- */

function completeLevel() {
  state.complete = true;
  const stars = starsForMoves(state.moves, state.par);
  const parBonus = Math.max(0, state.par - state.moves) * 60;
  const starBonus = stars * 150;
  state.levelScore = state.movePoints + parBonus + starBonus;
  state.score += parBonus + starBonus;

  if (state.mode === 'daily') {
    recordDaily(state.dailyIndex, state.moves, stars);
  }

  renderAll();
  feedback('Both target words reached — the weave is complete!', 'good');
  playTone(660, 0.1, 'triangle', 0.04);
  setTimeout(() => playTone(880, 0.16, 'triangle', 0.035), 110);

  setTimeout(() => showComplete(stars, parBonus, starBonus), reduceMotion ? 0 : 420);
}

function showComplete(stars, parBonus, starBonus) {
  const daily = state.mode === 'daily';
  const titleEl = $('complete-title');
  if (titleEl) titleEl.textContent = daily ? 'DAILY WEAVE COMPLETE' : 'LEVEL COMPLETE';

  const subEl = $('complete-sub');
  if (subEl) {
    subEl.textContent = `Solved in ${state.moves} ${state.moves === 1 ? 'move' : 'moves'} · PAR ${state.par}`;
  }

  const starsEl = $('complete-stars');
  if (starsEl) {
    starsEl.innerHTML = '';
    for (let i = 0; i < 3; i += 1) {
      const span = document.createElement('span');
      span.className = i < stars ? 'star is-filled' : 'star';
      span.textContent = '★';
      starsEl.appendChild(span);
    }
  }

  const wordsEl = $('complete-words');
  if (wordsEl) {
    wordsEl.innerHTML = '';
    [
      { label: 'TOP', from: state.level.start.top, to: state.targetTop, ok: state.top === state.targetTop },
      { label: 'BOTTOM', from: state.level.start.bottom, to: state.targetBottom, ok: state.bottom === state.targetBottom },
    ].forEach((item) => {
      const row = document.createElement('div');
      row.className = 'complete-word-row';
      row.innerHTML = `<span class="complete-word-label">${item.label}</span>
        <span class="complete-word-from">${item.from}</span>
        <span class="complete-word-arrow">→</span>
        <span class="complete-word-to">${item.to}</span>
        <span class="complete-word-check">${item.ok ? '✓' : '·'}</span>`;
      wordsEl.appendChild(row);
    });
  }

  const breakdownEl = $('score-breakdown');
  if (breakdownEl) {
    const rows = [
      ['Word points', state.movePoints],
      ['PAR bonus', parBonus],
      ['Star bonus', starBonus],
    ];
    breakdownEl.innerHTML = rows
      .map(([label, value]) => `<div class="score-row"><span>${label}</span><strong>+${value}</strong></div>`)
      .join('');
    const total = document.createElement('div');
    total.className = 'score-row score-total';
    total.innerHTML = `<span>Round score</span><strong>${state.levelScore}</strong>`;
    breakdownEl.appendChild(total);
  }

  const nextBtn = $('next-btn');
  const replayLabel = $('replay-btn');
  if (daily) {
    if (nextBtn) nextBtn.textContent = 'Back to levels';
    if (replayLabel) replayLabel.textContent = 'Replay daily';
  } else {
    if (nextBtn) nextBtn.textContent = state.levelIndex + 1 < LEVELS.length ? 'Next level' : 'Play again';
    if (replayLabel) replayLabel.textContent = 'Replay round';
  }

  openOverlay('complete');
}

function goNext() {
  closeOverlay('complete');
  if (state.mode === 'daily') {
    loadLevel(0, 'level');
    return;
  }
  const next = state.levelIndex + 1 < LEVELS.length ? state.levelIndex + 1 : 0;
  loadLevel(next, 'level');
}

function replayRound() {
  closeOverlay('complete');
  const index = state.mode === 'daily' ? state.dailyIndex : state.levelIndex;
  loadLevel(index, state.mode);
}

/* ----------------------------- daily ----------------------------- */

function loadStats() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      solved: parsed && typeof parsed.solved === 'object' && parsed.solved ? parsed.solved : {},
      best: typeof parsed.best === 'number' ? parsed.best : null,
    };
  } catch (error) {
    return { solved: {}, best: null };
  }
}

function saveStats(stats) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch (error) {
    /* private mode: keep playing without persistence */
  }
}

function recordDaily(index, moves, stars) {
  const stats = loadStats();
  const key = todayKey();
  const previous = stats.solved[key];
  if (!previous || moves < previous.moves) {
    stats.solved[key] = { moves, stars, puzzle: index };
  }
  if (typeof stats.best !== 'number' || moves < stats.best) stats.best = moves;
  saveStats(stats);
}

function streakFor(stats) {
  let streak = 0;
  const cursor = new Date();
  for (;;) {
    const key = dateKey(cursor);
    if (!stats.solved[key]) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function weekCount(stats) {
  let count = 0;
  const cursor = new Date();
  for (let i = 0; i < 7; i += 1) {
    if (stats.solved[dateKey(cursor)]) count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

function renderDaily() {
  const now = new Date();
  const dailyLevel = DAILY_LEVELS[state.dailyIndex];
  const stats = loadStats();
  const key = todayKey(now);
  const todayResult = stats.solved[key];
  const streak = streakFor(stats);
  const solvedTotal = Object.keys(stats.solved).length;
  const weekly = weekCount(stats);

  const dateEl = $('daily-date');
  if (dateEl) {
    dateEl.textContent = now.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }

  const numberEl = $('daily-number');
  if (numberEl) numberEl.textContent = `PUZZLE #${dayNumber(now)} · ${dailyLevel.len} LETTERS · PAR ${dailyLevel.par}`;

  const calMonthEl = $('daily-cal-month');
  if (calMonthEl) calMonthEl.textContent = now.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const calDayEl = $('daily-cal-day');
  if (calDayEl) calDayEl.textContent = pad(now.getDate());

  const statusEl = $('daily-today-status');
  if (statusEl) {
    if (todayResult) {
      statusEl.innerHTML = `<span class="status-dot is-done"></span> Solved today in <strong>${todayResult.moves}</strong> moves · <strong>${todayResult.stars}★</strong>`;
    } else {
      statusEl.innerHTML = `<span class="status-dot"></span> Today's weave is still open — two words are waiting.`;
    }
  }

  const statsEl = $('daily-stats');
  if (statsEl) {
    const cards = [
      { label: 'Current streak', value: `${streak}`, unit: streak === 1 ? 'day' : 'days' },
      { label: 'Daily solves', value: `${solvedTotal}`, unit: 'all time' },
      { label: 'Best round', value: stats.best == null ? '—' : `${stats.best}`, unit: stats.best == null ? 'no runs yet' : 'moves' },
      { label: 'This week', value: `${weekly}/7`, unit: 'days solved' },
    ];
    statsEl.innerHTML = cards
      .map(
        (card) => `<div class="stat-card">
          <span class="stat-label">${card.label}</span>
          <span class="stat-value">${card.value}</span>
          <span class="stat-unit">${card.unit}</span>
        </div>`
      )
      .join('');
  }

  const dotsEl = $('daily-dots');
  if (dotsEl) {
    dotsEl.innerHTML = '';
    const days = [];
    const cursor = new Date();
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() - i);
      days.push(d);
    }
    days.forEach((d) => {
      const k = dateKey(d);
      const wrap = document.createElement('div');
      wrap.className = 'day-dot';
      if (stats.solved[k]) wrap.classList.add('is-solved');
      if (k === key) wrap.classList.add('is-today');
      wrap.innerHTML = `<span class="day-name">${d.toLocaleDateString('en-US', { weekday: 'narrow' })}</span>
        <span class="day-circle">${stats.solved[k] ? '✓' : d.getDate()}</span>`;
      dotsEl.appendChild(wrap);
    });
  }

  const previewEl = $('daily-preview');
  if (previewEl) {
    previewEl.innerHTML = `
      <div class="preview-row"><span class="preview-label">TOP</span><span class="preview-from">${dailyLevel.start.top}</span><span class="preview-arrow">→</span><span class="preview-to">${dailyLevel.target.top}</span></div>
      <div class="preview-row"><span class="preview-label">BOTTOM</span><span class="preview-from">${dailyLevel.start.bottom}</span><span class="preview-arrow">→</span><span class="preview-to">${dailyLevel.target.bottom}</span></div>
      <div class="preview-hand">Hand: ${dailyLevel.hand.map((l) => `<span class="mini-tile">${l}</span>`).join('')}</div>`;
  }

  const playBtn = $('daily-play');
  if (playBtn) playBtn.textContent = todayResult ? "Replay today's weave" : "Play today's weave";
}

function startDaily() {
  closeOverlay('daily');
  closeOverlay('howto');
  closeOverlay('complete');
  state.dailyIndex = getDailyIndex();
  loadLevel(state.dailyIndex, 'daily');
}

/* ----------------------------- overlays ----------------------------- */

function openOverlay(id) {
  const el = $(id);
  if (el) el.classList.add('is-open');
  document.body.classList.add('has-overlay');
}

function closeOverlay(id) {
  const el = $(id);
  if (el) el.classList.remove('is-open');
  if (!document.querySelector('.overlay.is-open')) document.body.classList.remove('has-overlay');
}

function openHowTo() {
  openOverlay('howto');
}

function openDaily() {
  renderDaily();
  openOverlay('daily');
}

function closeAll() {
  ['howto', 'complete', 'daily'].forEach(closeOverlay);
}

function toggleSound() {
  state.muted = !state.muted;
  const icon = $('sound-icon');
  if (icon) icon.textContent = state.muted ? '🔇' : '🔊';
  const button = $('sound-btn');
  if (button) button.setAttribute('aria-pressed', String(state.muted));
  if (!state.muted) playTone(520, 0.08, 'sine', 0.03);
}

/* ----------------------------- keyboard ----------------------------- */

function onKeyDown(event) {
  if (event.defaultPrevented) return;
  const tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : '';
  if (tag === 'input' || tag === 'textarea') return;

  const key = event.key;
  const lower = key.toLowerCase();

  if (key === 'Escape') {
    closeAll();
    return;
  }

  if (/^[a-z]$/.test(lower)) {
    event.preventDefault();
    const index = state.hand.findIndex((tile) => tile.letter.toLowerCase() === lower);
    if (index !== -1) {
      if (state.selectedSlot) {
        attemptMove(index, state.selectedSlot.row, state.selectedSlot.index);
      } else {
        onTileClick(index);
      }
    } else {
      feedback(`No ${lower.toUpperCase()} tile in your hand.`, 'warn');
    }
    return;
  }

  if (key === 'Enter') {
    event.preventDefault();
    if (state.selectedTile !== null && state.selectedSlot) {
      attemptMove(state.selectedTile, state.selectedSlot.row, state.selectedSlot.index);
    } else if (state.selectedTile !== null) {
      feedback('Choose a highlighted slot, then press Enter to weave.', 'info');
    }
    return;
  }

  if (key === 'Backspace' || lower === 'z') {
    event.preventDefault();
    undoMove();
    return;
  }
  if (lower === 'h') {
    event.preventDefault();
    giveHint();
    return;
  }
  if (lower === 'r') {
    event.preventDefault();
    resetLevel();
    return;
  }
  if (lower === 'd') {
    event.preventDefault();
    startDaily();
    return;
  }
  if (lower === 'm') {
    event.preventDefault();
    toggleSound();
  }
}

/* ----------------------------- init ----------------------------- */

function bind(id, event, handler) {
  const el = $(id);
  if (el) el.addEventListener(event, handler);
}

function init() {
  state.dailyIndex = getDailyIndex();

  bind('help-btn', 'click', openHowTo);
  bind('howto-close', 'click', () => closeOverlay('howto'));
  bind('howto-start', 'click', () => closeOverlay('howto'));
  bind('daily-btn', 'click', openDaily);
  bind('daily-close', 'click', () => closeOverlay('daily'));
  bind('daily-play', 'click', startDaily);
  bind('reset-btn', 'click', resetLevel);
  bind('undo-btn', 'click', undoMove);
  bind('hint-btn', 'click', giveHint);
  bind('sound-btn', 'click', toggleSound);
  bind('next-btn', 'click', goNext);
  bind('replay-btn', 'click', replayRound);
  bind('complete-stats', 'click', () => {
    closeOverlay('complete');
    openDaily();
  });

  document.addEventListener('keydown', onKeyDown);
  loadLevel(0, 'level');

  // Small, stable API used by the capture harness and by curious players.
  window.WordWeave = {
    ready: true,
    get state() {
      return state;
    },
    get levels() {
      return LEVELS;
    },
    get dailyLevels() {
      return DAILY_LEVELS;
    },
    get dailyIndex() {
      return getDailyIndex();
    },
    loadLevel,
    startDaily,
    openDaily,
    openHowTo,
    closeAll,
    attemptMove,
    undoMove,
    resetLevel,
    giveHint,
    toggleSound,
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
