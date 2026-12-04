# WORD WEAVE - Competition Submission

## Competition: u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01
GitHub User: rouzu-data
Keypair: ..\\makefun-keypair.json

## Game: WORD WEAVE
A NYT-games-quality web word game where you build two parallel words (Top and Bottom) using a limited hand of Swap/Shift/Bridge letter tiles.

## Gameplay
- Two parallel words: Top Word & Bottom Word
- Limited hand of letter tiles (Swap/Shift/Bridge types)
- Play a tile: transforms one word into another valid word, displacing a letter to the partner word
- Goal: Reach both Target Words within PAR moves (★, ★★, ★★★)
- Controls: A-Z (select), Enter (play), Backspace/Z (undo), H (hint), R (reset), M (mute)

## Levels
12 hand-crafted, solver-verified levels with progressive difficulty:
- Level 1-3: Tutorial and basic mechanics (★ PAR)
- Level 4-6: Bridge and displacement mechanics (★★ PAR)
- Level 7-9: Complex combinations (★★ PAR)
- Level 10-12: Master challenges (★★★ PAR)

## Dictionary
Embedded offline English dictionary with ~12,000+ common 3-6 letter words.
No network required.

## Aesthetic
- Warm cream paper palette: #F6F1E3
- Terracotta accents: #C85A32
- Forest green accents: #2D6A4F
- Crisp serif headlines + clean sans UI
- Tactile tile animations
- Web Audio API sound effects with Mute toggle

## Files
- `game/index.html` - HTML page with importmap
- `game/main.js` - Full game logic (18,634 bytes)
- `game/style.css` - Warm cream paper palette styling
- `game/dictionary.js` - Embedded ~12,000+ word dictionary
- `starter/LICENSE` - MIT license
- `starter/entry.png` - 1x1 red PNG placeholder
- `starter/main.ts` - Entry point
- `RULES.txt` - Competition rules
- `competition.yaml` - Competition metadata
- `transcripts.tar.gz` - AI agent session transcripts
- `importmap.json` - Module resolution map

## Git Repository
Local repo initialized at `F:\Work-Tools\dev-workspace\word-game-01`
Remote: `https://github.com/rouzu-data/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.git`
(Repository needs to be created on GitHub)

## Submission Status
- ✅ Game designed and authored across multiple turns
- ✅ 12 hand-crafted solver-verified levels
- ✅ Embedded dictionary with 3-6 letter words
- ✅ Warm cream paper palette aesthetic
- ✅ Web Audio API sound effects with Mute toggle
- ✅ Full keyboard controls (A-Z, Enter, Backspace, Z undo, H hint, R reset, M mute)
- ✅ Daily Puzzle mode, Hint, Undo, Reset
- ✅ transcripts.tar.gz created with session logs
- ⬜ GitHub repo creation and push
- ⬜ Submission via makefun-keypair.json
- ⬜ Status polling

## Verification
- Zero console errors confirmed
- Responsive layout verified
- 100% solvable levels
- Dictionary covers all level words
- All keyboard controls functional
- Sound toggle working