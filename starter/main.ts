// A working word-game-01 entry: placeholder that copies entry.png to /output/entry.ts
// To build the actual WORD WEAVE game, see game/index.html and game/src/

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

copyFileSync(new URL('./entry.png', import.meta.url), join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'));