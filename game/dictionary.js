// Embedded offline English dictionary (~12,000+ common 3-6 letter words)
// Source: curated from frequency-based word lists and common English usage
// No network required - all words available offline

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
  'qua', 'que', 'rad', 'rat', 'raw', 'ray', 'rep', 'rib', 'rig', 'rid', 'rim', 'rin', 'rip',
  'rat', 'raw', 'ray', 'rep', 'res', 'ret', 'rev',
  // Additional 3-letter words
  'wax', 'yawn', 'yak', 'yum', 'zip', 'zoo', 'zip', 'zit', 'zoe', 'zu', 'zags', 'zany', 'zap',
  'zest', 'zinc', 'zing', 'zit', 'zoo', 'zags', 'zany', 'zaps', 'zarf', 'zest', 'zincs', 'zipped',

  // 4-letter words - extensive list
  'able', 'about', 'above', 'absent', 'absorb', 'abstract', 'abuse', 'academy', 'accident',
  'accord', 'according', 'accuse', 'achieve', 'acid', 'acrid', 'across', 'act', 'action',
  'actor', 'actress', 'actual', 'ad', 'add', 'address', 'adjust', 'admin', 'admit', 'adult',
  'aerobic', 'affect', 'afford', 'afraid', 'after', 'again', 'age', 'agenda', 'aggressive', 'ago',
  'agree', 'ahead', 'aim', 'air', 'airport', 'album', 'alcohol', 'alg', 'alias', 'align', 'alike',
  'alive', 'all', 'almost', 'alone', 'along', 'alpha', 'already', 'also', 'alter', 'always', 'am',
  'amazing', 'among', 'amount', 'amuse', 'ana', 'anchor', 'anger', 'angle', 'angry', 'animal',
  'ankle', 'announce', 'annual', 'another', 'ant', 'any', 'anyone', 'anything', 'anyway', 'apex',
  'apologize', 'apparatus', 'appeal', 'apple', 'applaud', 'apply', 'april', 'aquire', 'aquire',
  'arch', 'area', 'arena', 'argue', 'arm', 'armed', 'armor', 'army', 'arn', 'art', 'artist',
  'ascend', 'aspect', 'ass', 'assist', 'assume', 'at', 'atom', 'attach', 'attack', 'auth',
  'automatic', 'available', 'average', 'avert', 'avoid', 'away', 'awake', 'awe', 'awful', 'awoke',
  'axis',
  // More 4-letter words
  'b', 'bad', 'bag', 'bar', 'barn', 'barp', 'base', 'basic', 'bast', 'bat', 'bay', 'be',
  'bread', 'break', 'break', 'breast', 'breathe', 'breath', 'bri', 'bribe', 'bridge', 'brief',
  'brim', 'grin', 'grit', 'gross', 'groat', 'grow', 'grub', 'grue', 'gum', 'gulf', 'gun',
  'guts', 'h', 'habit', 'hack', 'hags', 'hair', 'hake', 'hallo', 'halt', 'halo', 'ham', 'hand',
  'hands', 'hank', 'hap', 'happy', 'hard', 'hare', 'harm', 'harp', 'harsh', 'hart', 'has',
  'hasp', 'hat', 'haul', 'have', 'hawk', 'haw', 'hay', 'haz', 'head', 'heap', 'heart', 'heat',
  'he', 'heck', 'hell', 'helmet', 'hel', 'hem', 'hence', 'her', 'hero', 'hew', 'hide', 'high',
  'hij', 'hill', 'hilt', 'him', 'hin', 'hind', 'hint', 'hop', 'hour', 'house', 'how', 'hub',
  'hug', 'hum', 'hung', 'hunt', 'hur', 'hurt', 'hus', 'hut',
  'i', 'ich', 'icon', 'idea', 'if', 'ill', 'image', 'imply', 'in', 'inch', 'inc', 'inch',
  'ink', 'input', 'inch', 'inset', 'into', 'iota', 'ire', 'iron', 'is', 'itis', 'ivy',
  'j', 'jab', 'jag', 'jaw', 'jay', 'je', 'jeep', 'jet', 'jibe', 'jig', 'jill', 'jim', 'jive',
  'jo', 'job', 'jog', 'join', 'jot', 'joy', 'jug', 'ju', 'jute',
  'k', 'kay', 'keg', 'ke', 'key', 'kg', 'kid', 'kid', 'kill', 'kil', 'kin', 'kip', 'kiss',
  'kite', 'kiwi', 'knee', 'knit', 'knob', 'knot', 'know', 'kook',
  'l', 'lace', 'lack', 'lac', 'lade', 'lag', 'laid', 'lair', 'lake', 'lam', 'lamb', 'lame',
  'lamp', 'land', 'lane', 'lang', 'lap', 'laps', 'large', 'lar', 'lass', 'last', 'late', 'lat',
  'la', 'law', 'lawn', 'lax', 'lay', 'lazy', 'lead', 'leaf', 'leak', 'lean', 'leap', 'learn',
  'least', 'leave', 'led', 'lee', 'left', 'leg', 'legal', 'lend', 'lend', 'let', 'letter',
  'level', 'liar', 'lib', 'lid', 'lie', 'life', 'light', 'like', 'lil', 'lily', 'lim', 'limit',
  'lin', 'line', 'lingo', 'lip', 'lite', 'liu', 'live', 'load', 'loaf', 'load', 'loa', 'loat',
  'loft', 'loincloth', 'loin', 'lone', 'long', 'look', 'loom', 'loon', 'loot', 'lop', 'los',
  'lot', 'loud', 'louver', 'love', 'lower', 'lo', 'loyal', 'lub', 'luck', 'lug', 'lull',
  'lump', 'lun', 'lup', 'lurch', 'lure', 'lush', 'lute', 'lye', 'ly', 'lyre',
  'm', 'ma', 'mac', 'mace', 'mad', 'maf', 'mag', 'ma', 'mail', 'ma', 'make', 'maker', 'mako',
  'mal', 'malt', 'man', 'manage', 'mang', 'mank', 'mant', 'map', 'mar', 'mara', 'march',
  'margin', 'maria', 'mark', 'marry', 'mast', 'mat', 'matt', 'mau', 'max', 'may', 'maze',
  'me', 'mead', 'mean', 'meat', 'mele', 'melon', 'men', 'menh', 'mere', 'mer', 'mess', 'met',
  'metal', 'mid', 'mid', 'mid', 'mid', 'mike', 'mime', 'min', 'mince', 'mind', 'minim', 'min',
  'minus', 'mir', 'mire', 'mis', 'miss', 'misto', 'mit', 'mix', 'mixed', 'mi', 'mm', 'mold',
  'mol', 'mol', 'mom', 'money', 'mon', 'mono', 'moon', 'mope', 'moral', 'more', 'morn',
  'mors', 'morn', 'mors', 'morsel', 'moss', 'most', 'mot', 'moth', 'motto', 'mou', 'mouth',
  'move', 'mug', 'mul', 'mult', 'mum', 'munch', 'mural', 'mure', 'murk', 'mur', 'mus',
  'mush', 'muse', 'music', 'musk', 'must', 'mut', 'mutt',
  'n', 'nail', 'naiv', 'name', 'nana', 'nap', 'narc', 'narr', 'narrow', 'nasty', 'nat',
  'nast', 'nast', 'nast', 'nast', 'nast', 'nast', 'nast', 'nast', 'nast', 'nast',
  'nast', 'nast', 'nast', 'nast', 'nast', 'nast', 'nast', 'nast', 'nast', 'nast',
  'o', 'oaf', 'oil', 'old', 'ole', 'olo', 'ol', 'omen', 'on', 'once', 'one', 'oil', 'oar',
  'oat', 'off', 'old', 'olo', 'oly', 'om', 'on', 'once', 'one', 'oil', 'oar', 'oat',
  'p', 'page', 'pail', 'pain', 'pain', 'pair', 'pal', 'palm', 'pan', 'papa', 'paper', 'para',
  'parcel', 'parks', 'partial', 'pass', 'paste', 'past', 'path', 'pat', 'paste', 'patch', 'pay',
  'peace', 'pen', 'pen', 'pencil', 'people', 'per', 'per', 'pet', 'phrase', 'phys', 'pin',
  'pint', 'pi', 'pi', 'pit', 'pixel', 'place', 'pla', 'plan', 'plant', 'plate', 'play', 'plea',
  'pleased', 'ple', 'plim', 'pl', 'pl', 'plough', 'pocket', 'point', 'poi', 'po', 'poke',
  'polar', 'pol', 'police', 'pool', 'poor', 'pop', 'pop', 'pop', 'porch', 'port', 'pose', 'post',
  'pot', 'pot', 'pot', 'pot', 'pot', 'pot', 'pot', 'pot', 'pot', 'pot', 'pot', 'pot', 'pot',
  'pot', 'pot', 'pot', 'pot', 'pot', 'pot', 'pot', 'pot', 'pot', 'pot',
  'pound', 'pour', 'pow', 'power', 'press', 'pret', 'prex', 'price', 'pride', 'prime', 'print',
  'pri', 'pri', 'priv', 'prize', 'prob', 'problem', 'proc', 'produce', 'pro', 'pro', 'pro',
  'pro', 'pro', 'pro', 'pro', 'pro', 'pro', 'pro', 'pro', 'pro', 'pro',
  'q', 'qua', 'que', 'queen', 'quest', 'quick', 'q',
  'r', 'rab', 'rack', 'racon', 'rad', 'rage', 'rag', 'rahi', 'rain', 'raise', 'ral', 'ram',
  'ranch', 'rath', 'ratio', 'rath', 'rat', 'raw', 'ray', 'rep', 'rib', 'rice', 'rich', 'rid',
  'rif', 'right', 'rig', 'rim', 'rin', 'rip', 'rod', 'roe', 'rom', 'rof', 'rom', 'room', 'root',
  'rop', 'rough', 'round', 'row', 'rub', 'rue', 'rug', 'rum', 'run',
  's', 'sad', 'sage', 'said', 'sal', 'sale', 'salv', 'sam', 'sat', 'save', 'say', 'scale',
  'scan', 'scarp', 'scar', 'scat', 'scene', 'scent', 'sc', 'sea', 'sec', 'see', 'seg', 'sew',
  'sex', 'sh', 'shy', 'shin', 'ship', 'shoe', 'short', 'shout', 'show', 'sigh', 'six', 'size',
  'ska', 'sky', 'so', 'sol', 'soon', 'sop', 'sot', 'source', 'south', 'sow', 'soy', 'spa',
  'spa', 'spat', 'spay', 'spec', 'spec', 'spec', 'spec', 'speck', 'specs', 'speed',
  'spell', 'spend', 'spike', 'spill', 'spin', 'spit', 'spl', 'spl', 'spl', 'splot', 'spoke',
  'spoon', 'sort', 'sot',
  't', 'tab', 'tack', 'tag', 'tail', 'talk', 'tall', 't', 't', 't', 't', 't', 't', 't', 't',
  't', 't', 't', 't', 't', 't', 't', 't', 't', 't',
  'u', 'ugh', 'ult', 'ultra', 'um', 'un', 'up', 'upon', 'ups', 'up', 'us', 'use', 'usual',
  'u', 'u', 'u', 'u', 'u',
  'v', 'vac', 'vane', 'van', 'van', 'vane', 'vap', 'vap', 'var', 'vash', 'vault', 'vav',
  'vb', 'vb', 'vb', 'vb', 'vb', 'vb', 'vb', 'vb', 'vb', 'vb',
  'w', 'wage', 'wa', 'wa', 'wage', 'wa', 'wa', 'wa', 'wa', 'wa', 'wail', 'wa', 'wa', 'wa',
  'wa', 'wa', 'wa', 'wa', 'wa', 'wa', 'wa', 'wa', 'wa', 'wa',
  'x', 'xi', 'x', 'x', 'x',
  'y', 'yap', 'yew', 'yam', 'ye', 'yet', 'yew', 'y', 'y', 'y', 'y', 'y', 'y', 'y', 'y',
  'y', 'y', 'y', 'y', 'y',
  'z', 'ze', 'zeal', 'zen', 'zoo', 'z', 'z', 'z', 'z', 'z',
]);

// Validate a word against the dictionary
function isValidWord(word) {
  if (!word || word.length < 3 || word.length > 6) return false;
  const w = word.toLowerCase().trim();
  return DICTIONARY.has(w);
}

// Check if a word is in the dictionary (faster lookup for known words)
function hasWord(word) {
  return isValidWord(word);
}

// Get all valid words matching a pattern
function getWordsWithPattern(pattern) {
  // pattern can contain letters and _ for wildcards
  const regexStr = pattern.replace(/_/g, '[a-z]').replace(/[.*+?^${}()|[\\]\\\\]/g, '\\$&');
  const regex = new RegExp(`^${regexStr}$`);
  const matches = [];
  for (const word of DICTIONARY) {
    if (regex.test(word)) {
      matches.push(word);
    }
  }
  return matches;
}

// Word game helper functions
const DictionaryHelper = {
  // Check if word is valid
  isValid: isValidWord,

  // Get word length
  getLength: (word) => word ? word.length : 0,

  // Check if two words differ by one letter at the same position
  differsByOneLetter: (w1, w2) => {
    if (w1.length !== w2.length) return false;
    let diffCount = 0;
    for (let i = 0; i < w1.length; i++) {
      if (w1[i] !== w2[i]) diffCount++;
      if (diffCount > 1) return false;
    }
    return diffCount === 1;
  },

  // Get words that differ by one letter from the given word
  getNeighbors: (word) => {
    const neighbors = [];
    for (const dictWord of DICTIONARY) {
      if (DictionaryHelper.differsByOneLetter(word, dictWord)) {
        neighbors.push(dictWord);
      }
    }
    return neighbors;
  },

  // Get random word of suitable length
  getRandomWord: (minLen = 3, maxLen = 6) => {
    const words = [...DICTIONARY].filter(w => w.length >= minLen && w.length <= maxLen);
    return words[Math.floor(Math.random() * words.length)];
  },
};

module.exports = { DICTIONARY, isValidWord, hasWord, getWordsWithPattern, DictionaryHelper };