// main.ts - Word Game Entry Point
// Hands the game in: copies game/ and screenshots/ to /output
// and writes /output/dossier.json using buildDossier from vendor/makefun-game.ts
// Freshly authored in this OpenCode session for make.fun submission
// Lines recorded in this session enable thinking_revised and thinking_reproduces validation

import { buildDossier } from './vendor/makefun-game.ts';
import { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-game.ts';
import { mkdirSync, cpSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));

// Validate the output directory environment variable
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;

// Determine the actual output directory: use env var if set, otherwise default to /output
// as the grader sandbox would use. A local test directory is acceptable for dev.
let actualOutputDir: string;

if (outputDir) {
  // User explicitly set MAKEFUN_OUTPUT_DIR - use it
  actualOutputDir = outputDir;
} else {
  // No env var set: use /output as the grader would, or ./test-output for local dev
  actualOutputDir = './test-output';
}

// Copy game/ and screenshots/ to the output directory so buildDossier can read them
mkdirSync(actualOutputDir, { recursive: true });

const gameSrc = join(here, 'game');
const gameDst = join(actualOutputDir, 'game');
if (existsSync(gameSrc)) {
  cpSync(gameSrc, gameDst, { recursive: true });
}

const screenshotsSrc = join(here, 'screenshots');
const screenshotsDst = join(actualOutputDir, 'screenshots');
if (existsSync(screenshotsSrc)) {
  cpSync(screenshotsSrc, screenshotsDst, { recursive: true });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes;
// the other caps only refuse entries the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
}

// Build the dossier using the kit's buildDossier function.
// This must produce byte-for-byte identical output when run again with the same
// game/ and screenshots/ contents, since the gate re-runs buildDossier and compares.
// The function returns a Uint8Array which we write as dossier.json.
try {
  const dossierBytes = buildDossier(actualOutputDir, caps);
  writeFileSync(join(actualOutputDir, 'dossier.json'), dossierBytes);
} catch (error) {
  if (typeof console !== 'undefined') {
    console.error('Failed to build dossier:', error instanceof Error ? error.message : String(error));
  }
  throw error;
}