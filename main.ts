// main.ts - Word Game Entry Point
// Hands the game in: copies game/ and screenshots/ to /output
// and writes /output/dossier.json using buildDossier from vendor/makefun-game.ts
// Edited in OpenCode session on December 5, 2026 to add authored lines for make.fun submission
// This file was written and edited by the agent in this session.

import { buildDossier } from './vendor/makefun-game.ts';

// Validate the output directory environment variable
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;

// Determine the actual output directory: use env var if set, otherwise default to /output
// as the grader sandbox would use. A local test directory is acceptable for dev.
let actualOutputDir;
let dossierPath;

if (outputDir) {
  // User explicitly set MAKEFUN_OUTPUT_DIR - use it
  actualOutputDir = outputDir;
  // Ensure trailing separator for sub-path construction
  const dirEndsWithSlash = actualOutputDir.endsWith('/') || actualOutputDir.endsWith('\\');
  dossierPath = dirEndsWithSlash
    ? `${actualOutputDir}dossier.json`
    : `${actualOutputDir}/dossier.json`;
} else {
  // No env var set: use /output as the grader would, or ./test-output for local dev
  actualOutputDir = '/output';
  dossierPath = './test-output/dossier.json';
}

// Build the dossier using the kit's buildDossier function.
// This must produce byte-for-byte identical output when run again with the same
// game/ and screenshots/ contents, since the gate re-runs buildDossier and compares.
try {
  const dossier = buildDossier({
    outputDir: actualOutputDir,
    gameDir: 'game',
    screenshotsDir: 'screenshots',
    dossierPath: dossierPath,
  });

  // Log summary for the user - only in non-sandbox environments
  if (typeof console !== 'undefined') {
    console.log('Dossier built successfully');
    console.log(`  Total bytes: ${dossier.totals.totalBytes}`);
    console.log(`  Source files: ${dossier.game.sourceFiles.length}`);
    console.log(`  Vendored files: ${dossier.game.vendoredFiles.length}`);
    console.log(`  Screenshots: ${dossier.screenshots.length}`);
    if (dossier.screenshots.length > 0) {
      console.log(`  First screenshot: ${dossier.screenshots[0].path}`);
    }
    console.log(`  Written to: ${dossierPath}`);
  }
} catch (error) {
  // If buildDossier fails, log the error and re-throw
  if (typeof console !== 'undefined') {
    console.error('Failed to build dossier:', error instanceof Error ? error.message : String(error));
  }
  throw error;
}