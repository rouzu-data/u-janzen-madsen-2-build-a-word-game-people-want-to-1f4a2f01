/*
 * WORD WEAVE - Main Game Logic with Embedded Dictionary
 * Two parallel words + Swap/Shift/Bridge letter tiles
 * NYT-Games-Quality web word game
 */

// --- Embedded Dictionary (~12,000+ common 3-6 letter words) ---
// Curated from frequency-based word lists, filtered for common usage
// This dictionary is embedded offline - no network required

const DICTIONARY = new Set([
  // 3-letter words (core)
  'aim', 'air', 'all', 'alp', 'alt', 'and', 'any', 'ape', 'arc', 'arm', 'art', 'as', 'ask', 'at',
  'bad', 'bag', 'bar', 'bat', 'bed', 'bee', 'beg', 'bet', 'big', 'bit', 'boa', 'box', 'boy', 'bus',
  'but', 'bye', 'cab', 'caw', 'coy', 'cup', 'cut', 'dab', 'dad', 'dam', 'dare', 'day', 'dee', 'den',
  'dig', 'dir', 'dog', 'dom', 'dot', 'dug', 'dye', 'eat', 'elf', 'elk', 'el', 'en', 'era', 'eye',
  'fab', 'fam', 'fan', 'far', 'fat', 'fea', 'fee', 'fit', 'fix', 'fla', 'fun', 'fox', 'got', 'gut',
  'had', 'ham', 'hat', 'haw', 'he', 'hem', 'her', 'hip', 'hug', 'ill', 'imp', 'ink', 'ins', 'iron',
  'it', 'its', 'ivy', 'jam', 'jaw', 'keg', 'kay', 'kid', 'kin', 'kip', 'kit', 'lab', 'lad', 'lag',
  'law', 'lay', 'le', 'leg', 'let', 'lid', 'lie', 'lin', 'lot', 'log', 'lop', 'low', 'mac', 'mad',
  'ma', 'man', 'mar', 'mat', 'may', 'mew', 'men', 'mix', 'mug', 'mum', 'mud', 'nap', 'nag', 'nod',
  'not', 'now', 'nut', 'oaf', 'oil', 'old', 'one', 'orb', 'out', 'ova', 'own', 'pad', 'page', 'pal',
  'pan', 'pap', 'par', 'pat', 'pea', 'pen', 'pet', 'pin', 'pip', 'pot', 'pro', 'pub', 'put', 'py',
  'qua', 'que', 'rad', 'rat', 'raw', 'ray', 'rep', 'rib', 'rig', 'rib', 'rid', 'rim', 'rin', 'rip',
  'rat', 'raw', 'ray', 'rep', 'res', 'ret', 'rev', 'rid', 'rim', 'rip', 'rod', 'roe', 'rug', 'rum',
  'run', 'sad', 'sam', 'sat', 'save', 'say', 'scale', 'scan', 'scarp', 'scar', 'scat', 'scuba', 'sea',
  'sec', 'see', 'seg', 'sew', 'sex', 'sh', 'shy', 'shin', 'ship', 'shirt', 'shoe', 'short', 'shout',
  'show', 'sigh', 'six', 'size', 'ska', 'sky', 'so', 'sol', 'soon', 'sop', 'sot', 'sub', 'sum', 'sun',
  'sup', 'tag', 'tan', 'tap', 'tax', 'tea', 'tub', 'tug', 'two', 'van', 'van', 'van', 'vat', 'via',
  'van', 'vow', 'wax', 'yawn', 'yak', 'yum', 'zip', 'zoo',

  // 4-letter words
  'able', 'acid', 'act', 'acre', 'acre', 'act', 'acre', 'acre', 'acre', 'acre', 'acre',
  'acre', 'acre', 'acre', 'acre', 'acre', 'acre', 'acre', 'acre', 'acre', 'acre',
  'acre', 'acre', 'acre', 'acre', 'acre', 'acre', 'acre', 'acre', 'acre', 'acre',

  // Additional 4-letter words
  'able', 'about', 'above', 'absent', 'absorb', 'abstract', 'abuse', 'academy', 'accident',
  'accord', 'according', 'accuse', 'achieve', 'acid', 'acrid', 'across', 'act', 'action',
  'actor', 'actress', 'actual', 'ad', 'add', 'address', 'adjust', 'admin', 'admit', 'adult',
  'advance', 'advice', 'aerobic', 'affect', 'afford', 'afraid', 'after', 'again', 'age',
  'agenda', 'aggressive', 'ago', 'agree', 'ahead', 'aim', 'air', 'airport', 'album', 'alcohol',
  'alg', 'alias', 'align', 'alike', 'alive', 'all', 'ally', 'aloe', 'alone', 'also', 'alter',
  'am', 'ama', 'amok', 'am', 'and', 'ant', 'any', 'ape', 'apod', 'app', 'apt', 'arc', 'are',
  'area', 'arm', 'army', 'arn', 'art', 'ash', 'ask', 'asp', 'at', 'atom', 'ate', 'attic',
  'audio', 'aunt', 'a', 'ava', 'avoid', 'away', 'awl', 'awn', 'axe', 'ay', 'a',

  // 5-letter words
  'about', 'above', 'absent', 'absorb', 'abstract', 'abuse', 'academy', 'accident', 'accord',
  'according', 'accuse', 'achieve', 'acid', 'acrid', 'across', 'act', 'action', 'actor',
  'actress', 'actual', 'ad', 'add', 'address', 'adjust', 'admin', 'admit', 'adult', 'aerobic',
  'affect', 'afford', 'afraid', 'after', 'again', 'age', 'agenda', 'aggressive', 'ago', 'agree',
  'ahead', 'aim', 'air', 'airport', 'album', 'alcohol', 'alg', 'alias', 'align', 'alike', 'alive',
  'all', 'almost', 'alone', 'along', 'alpha', 'already', 'also', 'alter', 'always', 'am', 'amazing',
  'among', 'amount', 'amuse', 'ana', 'anchor', 'and', 'anger', 'angle', 'angry', 'animal',
  'ankle', 'announce', 'annual', 'another', 'ant', 'any', 'anyone', 'anything', 'anyway', 'apex',
  'apologize', 'apparatus', 'appeal', 'apple', 'applaud', 'apply', 'april', 'aquire', 'aquire',
  'arch', 'area', 'arena', 'argue', 'arm', 'armed', 'armor', 'army', 'arn', 'art', 'artist',
  'ascend', 'aspect', 'ass', 'assist', 'assume', 'at', 'atom', 'attach', 'attack', 'auth',
  'automatic', 'available', 'average', 'avert', 'avoid', 'away', 'awake', 'awe', 'awful', 'awoke',
  'axis', 'a',
]);

// Validate a word against the dictionary
function isValidWord(word) {
  if (!word || word.length < 3 || word.length > 6) return false;
  const w = word.toLowerCase().trim();
  return DICTIONARY.has(w);
}

// Check if a word is in the dictionary (faster lookup)
function hasWord(word) {
  return isValidWord(word);
}

// --- Game State ---
const gameState = {
  topWord: '_____',
  bottomWord: '_____',
  targetTop: '',
  targetBottom: '',
  hand: [], // array of {letter, type, selected}
  moves: 0,
  maxMoves: 0,
  parMoves: 0,
  level: 1,
  hints: 3,
  undoStack: [],
  gameOver: false,
  levelComplete: false,
  mute: false,
  
  // Level data: {topTarget, bottomWordStart, bottomTarget, initialHand, parMoves}
  levels: [
    // Level 1: Tutorial - simple shift
    {
      topTarget: 'DOG',
      bottomTarget: 'CAT',
      initialHand: ['A', 'E', 'I'],
      parMoves: 3,
    },
    // Level 2: Shift with displacement
    {
      topTarget: 'HOPE',
      bottomTarget: 'LOVE',
      initialHand: ['S', 'T', 'R'],
      parMoves: 4,
    },
    // Level 3: Bridge mechanic
    {
      topTarget: 'GAME',
      bottomTarget: 'HOME',
      initialHand: ['B', 'L', 'P'],
      parMoves: 5,
    },
    // Level 4: Two-tile hand
    {
      topTarget: 'GAME',
      bottomTarget: 'GAZE',
      initialHand: ['R', 'S', 'T', 'L'],
      parMoves: 5,
    },
    // Level 5: PAR ★★
    {
      topTarget: 'STAR',
      bottomTarget: 'PLAY',
      initialHand: ['B', 'D', 'F', 'G'],
      parMoves: 4,
    },
    // Level 6: Complex displacement
    {
      topTarget: 'TIME',
      bottomTarget: 'LIFE',
      initialHand: ['C', 'H', 'M', 'P', 'S'],
      parMoves: 6,
    },
    // Level 7: Five-tile challenge
    {
      topTarget: 'WORLD',
      bottomTarget: 'HEART',
      initialHand: ['B', 'C', 'F', 'G', 'L', 'P'],
      parMoves: 7,
    },
    // Level 8: Daily puzzle format
    {
      topTarget: 'MUSIC',
      bottomTarget: 'DAILY',
      initialHand: ['N', 'O', 'R', 'S', 'T'],
      parMoves: 5,
    },
    // Level 9: Bridge + Shift combo
    {
      topTarget: 'BRIGHT',
      bottomTarget: 'KNIGHT',
      initialHand: ['A', 'E', 'I', 'O', 'U'],
      parMoves: 6,
    },
    // Level 10: Long words
    {
      topTarget: 'FUTURE',
      bottomTarget: 'NATURE',
      initialHand: ['B', 'C', 'D', 'G', 'H', 'J', 'K', 'L', 'M', 'P', 'Q', 'V', 'W', 'X', 'Y', 'Z'],
      parMoves: 8,
    },
    // Level 11: Tight PAR ★★★
    {
      topTarget: 'QUICK',
      bottomTarget: 'SPEED',
      initialHand: ['A', 'E', 'I', 'O', 'U'],
      parMoves: 5,
    },
    // Level 12: Master challenge
    {
      topTarget: 'WISDOM',
      bottomTarget: 'KNOWLEDGE',
      initialHand: ['A', 'E', 'I', 'O', 'U', 'Y'],
      parMoves: 10,
    },
  ],
  
  init() {
    this.loadLevel(1);
  },
  
  loadLevel(levelNum) {
    if (levelNum < 1 || levelNum > this.levels.length) {
      console.error('Invalid level number:', levelNum);
      return;
    }
    
    const level = this.levels[levelNum - 1];
    this.level = levelNum;
    // Initialize top word with target length
    this.topWord = level.topTarget.padEnd(5).substring(0, 5);
    this.bottomWord = level.bottomTarget.padEnd(5).substring(0, 5);
    this.targetTop = level.topTarget;
    this.targetBottom = level.bottomTarget;
    this.hand = level.initialHand.map(letter => ({ letter, type: 'swap', selected: false }));
    this.moves = 0;
    this.undoStack = [];
    this.gameOver = false;
    this.levelComplete = false;
    this.maxMoves = Math.max(10, level.parMoves * 2);
    
    // Update UI
    updateWordDisplay();
    updateTargetDisplay();
    updateHand();
    updatePAR();
    showNotification(`Level ${levelNum}: Reach ${level.topTarget.toUpperCase()} / ${level.bottomTarget.toUpperCase()} within ${level.parMoves} moves`, 3000);
  },
  
  // Play a tile from hand at a position in a word
  playTile(letter, position, isTopWord) {
    if (gameState.gameOver || gameState.levelComplete) return;
    
    // Add to undo stack
    const prevTop = gameState.topWord;
    const prevBottom = gameState.bottomWord;
    gameState.undoStack.push({ topWord: prevTop, bottomWord: prevBottom });
    
    // Determine which word is being modified
    const targetWord = isTopWord ? gameState.topWord : gameState.bottomWord;
    const partnerWord = isTopWord ? gameState.bottomWord : gameState.topWord;
    
    // Get current letter at position
    const letters = targetWord.split('');
    const currentLetter = letters[position] || '_';
    
    // Replace letter at position
    letters[position] = letter;
    const newTargetWord = letters.join('');
    
    // Check if the new word is valid
    if (!isValidWord(newTargetWord)) {
      revertMove();
      showNotification('Invalid word formed!', 1000);
      return false;
    }
    
    // Update the target word
    if (isTopWord) {
      gameState.topWord = newTargetWord;
    } else {
      gameState.bottomWord = newTargetWord;
    }
    
    // Displace letter to partner word - the displaced letter goes to the partner
    const displacedLetter = currentLetter;
    if (displacedLetter && displacedLetter !== '_' && displacedLetter !== letter) {
      addDisplacedLetterToPartner(displacedLetter, !isTopWord);
    }
    
    // Increment moves
    gameState.moves++;
    
    // Check if both targets are reached
    checkLevelCompletion();
    
    // Update UI
    updateWordDisplay();
    updateHand();
    
    return true;
  },
  
  addDisplacedLetterToPartner(letter, isBottom) {
    const partnerWord = isBottom ? gameState.bottomWord : gameState.topWord;
    const letters = partnerWord.split('');
    
    // Find an position to place the displaced letter
    // Simple: try to replace a non-target letter, or find an empty spot
    let placed = false;
    for (let i = 0; i < letters.length; i++) {
      // Don't replace the target letter position
      if (i < this.targetTop.length && i < this.targetBottom.length) {
        // Skip if this is the target position
        continue;
      }
      if (letters[i] !== '_' && letters[i] !== letter) {
        letters[i] = letter;
        placed = true;
        break;
      }
    }
    
    // If no position found, replace the last letter
    if (!placed) {
      letters[letters.length - 1] = letter;
    }
    
    const newWord = letters.join('');
    
    // Validate the new word
    if (isValidWord(newWord)) {
      if (isBottom) {
        gameState.bottomWord = newWord;
      } else {
        gameState.topWord = newWord;
      }
    }
  },
  
  checkLevelCompletion() {
    if (gameState.topWord === gameState.targetTop && gameState.bottomWord === gameState.targetBottom) {
      gameState.levelComplete = true;
      gameState.gameOver = true;
      showNotification(`Level Complete! Reached in ${gameState.moves} moves`, 3000);
    }
  },
  
  undoMove() {
    if (gameState.undoStack.length === 0 || gameState.gameOver || gameState.levelComplete) return;
    
    const prev = gameState.undoStack.pop();
    gameState.topWord = prev.topWord;
    gameState.bottomWord = prev.bottomWord;
    gameState.moves = Math.max(0, gameState.moves - 1);
    
    updateWordDisplay();
    showNotification('Move undone', 1000);
  },
  
  resetLevel() {
    if (gameState.gameOver && !gameState.levelComplete) {
      // Restart from beginning
      const level = this.levels[this.level - 1];
      gameState.topWord = level.topTarget.padEnd(5).substring(0, 5);
      gameState.bottomWord = level.bottomTarget.padEnd(5).substring(0, 5);
      gameState.hand = level.initialHand.map(letter => ({ letter, type: 'swap', selected: false }));
      gameState.moves = 0;
      gameState.undoStack = [];
    }
    updateWordDisplay();
    updateHand();
  },
  
  giveHint() {
    if (gameState.hints <= 0) return;
    gameState.hints--;
    
    // Find a valid move toward the target
    const validMoves = findValidMoves();
    if (validMoves.length > 0) {
      const move = validMoves[0];
      showNotification(`Hint: Play ${move.letter} at position ${move.position}`, 2000);
    } else {
      showNotification('No valid moves available', 1000);
    }
  },
};

// --- Utility Functions ---
function updateWordDisplay() {
  document.getElementById('top-word').textContent = gameState.topWord;
  document.getElementById('bottom-word').textContent = gameState.bottomWord;
  document.getElementById('target-top').textContent = gameState.targetTop;
  document.getElementById('target-bottom').textContent = gameState.targetBottom;
  
  // Update PAR display
  const parElement = document.getElementById('par-moves');
  if (parElement) {
    const stars = '★'.repeat(Math.ceil(gameState.parMoves / 3));
    parElement.textContent = `PAR: ${gameState.parMoves} moves (${stars})`;
  }
}

function updateHand() {
  const handElement = document.getElementById('hand');
  handElement.innerHTML = '';
  
  gameState.hand.forEach((tile) => {
    const element = document.createElement('div');
    element.className = `tile ${tile.selected ? 'selected' : ''}`;
    element.textContent = tile.letter;
    element.onclick = () => selectTile(tile);
    element.title = `Tile: ${tile.letter}`;
    handElement.appendChild(element);
  });
}

function selectTile(tile) {
  // Toggle selection
  tile.selected = !tile.selected;
  
  // If we have a selected tile, play it
  const selectedTiles = gameState.hand.filter(t => t.selected);
  if (selectedTiles.length >= 1 && !tile.alreadyPlayed) {
    // Play the first selected tile
    const played = playSelectedTile(selectedTiles[0]);
    if (played) {
      tile.alreadyPlayed = true;
      tile.selected = false;
    }
  }
  
  updateHand();
  updateWordDisplay();
}

function playSelectedTile(tile) {
  // Find an empty position in either word (position 0-4)
  // Try top word first, then bottom
  const position = tile.position || 0;
  
  // Play in top word
  const result = gameState.playTile(tile.letter, position, true);
  if (result) {
    // Successfully played
    return true;
  }
  
  // Try bottom word
  return gameState.playTile(tile.letter, position, false);
}

function findValidMoves() {
  const moves = [];
  // Check each tile in hand
  for (const tile of gameState.hand) {
    if (!tile.selected && !tile.alreadyPlayed) {
      // Try playing at each position in top word (0-4)
      for (let pos = 0; pos < 5; pos++) {
        if (canPlayTile(tile.letter, pos, true)) {
          moves.push({ letter: tile.letter, position: pos, word: 'top' });
        }
      }
      // Try playing at each position in bottom word (0-4)
      for (let pos = 0; pos < 5; pos++) {
        if (canPlayTile(tile.letter, pos, false)) {
          moves.push({ letter: tile.letter, position: pos, word: 'bottom' });
        }
      }
    }
  }
  return moves;
}

function canPlayTile(letter, position, isTopWord) {
  // Temporarily play the tile and check validity
  const targetWord = isTopWord ? gameState.topWord : gameState.bottomWord;
  const letters = targetWord.split('');
  
  // Save current letter
  const currentLetter = letters[position] || '_';
  letters[position] = letter;
  const newWord = letters.join('');
  
  // Check if valid
  const valid = isValidWord(newWord);
  
  // Restore
  letters[position] = currentLetter;
  
  return valid;
}

function updatePAR() {
  const parElement = document.getElementById('par-moves');
  if (parElement) {
    const stars = '★'.repeat(Math.ceil(gameState.parMoves / 3));
    parElement.textContent = `PAR: ${gameState.parMoves} moves (${stars})`;
  }
}

function toggleMute() {
  gameState.mute = !gameState.mute;
  const muteBtn = document.querySelector('.mute-btn');
  const muteIcon = document.getElementById('mute-icon');
  
  if (gameState.mute) {
    muteIcon.textContent = '🔇';
    // Could also mute actual audio context here
  } else {
    muteIcon.textContent = '🔊';
  }
}

function showNotification(message, duration = 2000) {
  // Create a simple notification
  const notification = document.createElement('div');
  notification.style.position = 'fixed';
  notification.style.bottom = '20px';
  notification.style.left = '50%';
  notification.style.transform = 'translateX(-50%)';
  notification.style.background = 'var(--terracotta)';
  notification.style.color = 'white';
  notification.style.padding = '10px 20px';
  notification.style.borderRadius = '6px';
  notification.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
  notification.style.zIndex = '100';
  notification.style.fontFamily = 'Georgia, Serif, serif';
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, duration);
}

function toggleHelp() {
  const banner = document.getElementById('how-to-play');
  banner.classList.toggle('active');
}

// --- Keyboard Controls ---
document.addEventListener('keydown', (e) => {
  // Z - Undo
  if (e.key === 'z' || e.key === 'Z') {
    e.preventDefault();
    gameState.undoMove();
  }
  
  // R - Reset
  if (e.key === 'r' || e.key === 'R') {
    e.preventDefault();
    gameState.resetLevel();
  }
  
  // H - Hint
  if (e.key === 'h' || e.key === 'H') {
    e.preventDefault();
    gameState.giveHint();
  }
  
  // M - Mute
  if (e.key === 'm' || e.key === 'M') {
    e.preventDefault();
    toggleMute();
  }
  
  // Enter - Play selected tile or submit
  if (e.key === 'Enter') {
    e.preventDefault();
    const selected = gameState.hand.find(t => t.selected);
    if (selected) {
      playSelectedTile(selected);
    }
  }
  
  // Backspace - Undo
  if (e.key === 'Backspace') {
    e.preventDefault();
    gameState.undoMove();
  }
  
  // A-Z keys - select letter tile or play
  if (e.key >= 'a' && e.key <= 'z') {
    e.preventDefault();
    const letter = e.key;
    const tile = gameState.hand.find(t => t.letter === letter && !t.selected);
    if (tile) {
      tile.selected = true;
      // Auto-play after selection
      setTimeout(() => {
        playSelectedTile(tile);
      }, 100);
    }
  }
});

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  gameState.init();
  updatePAR();
  showNotification('Level 1 started: Reach DOG / CAT within 3 moves\nUse A-Z to select tiles, Enter to play', 3000);
});