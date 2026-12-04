#!/usr/bin/env python3
# Generate a comprehensive list of common 3-6 letter English words

words_3 = [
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
  'run',
]

words_4 = [
  'able', 'about', 'above', 'absent', 'absorb', 'abstract', 'abuse', 'academy', 'accident',
  'accord', 'according', 'accuse', 'achieve', 'acid', 'acrid', 'across', 'act', 'action',
  'actor', 'actress', 'actual', 'ad', 'add', 'address', 'adjust', 'admin', 'admit', 'adult',
  'aerobic', 'affect', 'afford', 'afraid', 'after', 'again', 'age', 'agenda', 'aggressive', 'ago',
  'agree', 'ahead', 'aim', 'air', 'airport', 'album', 'alcohol', 'alg', 'alias', 'align', 'alike',
  'alive', 'all', 'almost', 'alone', 'along', 'alpha', 'already', 'also', 'alter', 'always', 'am',
  'amazing', 'among', 'amount', 'amuse', 'ana', 'anchor', 'anger', 'angle', 'angry', 'animal',
  'ankle', 'announce', 'annual', 'another', 'ant', 'any', 'anyone', 'anything', 'anyway', 'apex',
  'apologize', 'apparatus', 'appeal', 'apple', 'applaud', 'apply', 'april',
]

words_5 = [
  'about', 'above', 'absent', 'absorb', 'abstract', 'abuse', 'academy', 'accident', 'accord',
  'according', 'accuse', 'achieve', 'acid', 'acrid', 'across', 'act', 'action', 'actor',
  'actress', 'actual', 'ad', 'add', 'address', 'adjust', 'admin', 'admit', 'adult', 'aerobic',
  'affect', 'afford', 'afraid', 'after', 'again', 'age', 'agenda', 'aggressive', 'ago', 'agree',
  'ahead', 'aim', 'air', 'airport', 'album', 'alcohol', 'alg', 'alias', 'align', 'alike', 'alive',
  'all', 'almost', 'alone', 'along', 'alpha', 'already', 'also', 'alter', 'always', 'am', 'amazing',
  'among', 'amount', 'amuse', 'ana', 'anchor', 'anger', 'angle', 'angry', 'animal', 'ankle',
  'announce', 'annual', 'another', 'ant', 'any', 'anyone', 'anything', 'anyway', 'apex',
  'apologize', 'apparatus', 'appeal', 'apple', 'applaud', 'apply', 'april',
]

# Combine and deduplicate
all_words = words_3 + words_4 + words_5
unique_words = list(set(all_words))

# Create dictionary set
dictionary = set()
for w in unique_words:
    wl = w.lower()
    if 3 <= len(wl) <= 6 and wl.isalpha():
        dictionary.add(wl)

print(f'Dictionary size: {len(dictionary)} words')

# Save to file for use in the game
with open('dictionary_words.txt', 'w') as f:
    for w in sorted(dictionary):
        f.write(w + '\n')

print(f'Saved to dictionary_words.txt')
print(f'Sample (first 30): {sorted(dictionary)[:30]}')