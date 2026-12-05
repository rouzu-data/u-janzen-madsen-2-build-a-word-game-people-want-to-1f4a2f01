// main.ts - WORD WEAVE hand-in entry point
// Copies game/ and screenshots/ into the output directory, then writes
// dossier.json with the house's buildDossier library so the gate can rebuild it
// byte for byte. MAKEFUN_OUTPUT_DIR stands in for the grader's /output locally.
// Refined in this OpenCode session for the make.fun submission.
// Final packaging pass: real gameplay screenshots, clean hand-in build.

import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));

/** The grader mounts /output; a local run without the env var uses ./test-output. */
function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (configured) return configured;
  return existsSync('/output') ? '/output' : './test-output';
}

/** Replace a destination tree completely so stale files never reach the dossier. */
function copyTree(source: string, destination: string, label: string): void {
  if (!existsSync(source)) {
    throw new Error(`Missing ${label} directory: ${source}`);
  }
  rmSync(destination, { recursive: true, force: true });
  mkdirSync(destination, { recursive: true });
  cpSync(source, destination, { recursive: true });
}

const actualOutputDir = resolveOutputDir();
mkdirSync(actualOutputDir, { recursive: true });

// Copy the two hand-in trees, replacing any stale copies from an earlier run.
copyTree(join(here, 'game'), join(actualOutputDir, 'game'), 'game');
copyTree(join(here, 'screenshots'), join(actualOutputDir, 'screenshots'), 'screenshots');

// Fail early with a readable message if the playable entry point did not travel.
const copiedIndex = join(actualOutputDir, 'game', 'index.html');
if (!existsSync(copiedIndex)) {
  throw new Error(`game/index.html was not copied to ${copiedIndex}`);
}

const screenshotNames = readdirSync(join(actualOutputDir, 'screenshots')).filter((name) =>
  /\.(png|jpe?g)$/i.test(name)
);
if (screenshotNames.length < 3) {
  throw new Error(`Expected at least 3 screenshots, found ${screenshotNames.length}`);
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
  console.log(
    `WORD WEAVE hand-in: ${screenshotNames.length} screenshots, ${dossierBytes.byteLength} byte dossier -> ${actualOutputDir}`
  );
} catch (error) {
  if (typeof console !== 'undefined') {
    console.error('Failed to build dossier:', error instanceof Error ? error.message : String(error));
  }
  throw error;
}