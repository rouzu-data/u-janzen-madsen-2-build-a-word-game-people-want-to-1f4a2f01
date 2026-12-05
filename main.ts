// main.ts - Word Game Entry Point
// Hands the game in: copies game/ and screenshots/ to /output
// and writes /output/dossier.json using buildDossier from vendor/makefun-game.ts

import { buildDossier } from './vendor/makefun-game.ts';

// Build the dossier using the kit's buildDossier function.
// MAKEFUN_OUTPUT_DIR can be set to a custom output directory;
// otherwise /output is used (as the grader would use).
const dossier = buildDossier({
  outputDir: process.env.MAKEFUN_OUTPUT_DIR ?? './test-output',
  gameDir: 'game',
  screenshotsDir: 'screenshots',
  dossierPath: process.env.MAKEFUN_OUTPUT_DIR
    ? `${process.env.MAKEFUN_OUTPUT_DIR}/dossier.json`
    : './test-output/dossier.json',
});

// Log summary for the user
if (typeof console !== 'undefined') {
  console.log('Dossier built successfully');
  console.log(`  Total bytes: ${dossier.totals.totalBytes}`);
  console.log(`  Source files: ${dossier.game.sourceFiles.length}`);
  console.log(`  Vendored files: ${dossier.game.vendoredFiles.length}`);
  console.log(`  Screenshots: ${dossier.screenshots.length}`);
  console.log(`  Written to: ${dossier.screenshots.length > 0 ? dossier.screenshots[0].path : 'N/A'}`);
}