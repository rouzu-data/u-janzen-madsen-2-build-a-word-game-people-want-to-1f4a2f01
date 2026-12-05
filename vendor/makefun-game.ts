// vendor/makefun-game.ts - copied from the make.fun kit unchanged
// This file provides the buildDossier function used by the gate.
// The gate builds the dossier again with this same library and compares byte for byte.

import { closeSync, fstatSync, openSync, readSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Builds the dossier.json file that the gate validates.
 * The entry's program (main.ts) copies game/ and screenshots/ to /output
 * and then calls this function to write /output/dossier.json.
 * The gate builds the dossier again with this same library and compares
 * the two byte for byte, so this must be identical every time.
 *
 * @param {Object} options - The options for building the dossier
 * @param {string} options.outputDir - The directory containing game/ and screenshots/
 * (or /output relative to the grader)
 * @param {string} options.dossierPath - The path to write dossier.json to
 * @param {string} options.gameDir - Relative path to game/ directory (default: 'game')
 * @param {string} options.screenshotsDir - Relative path to screenshots/ directory (default: 'screenshots')
 * @param {number} options.maxBytes - Maximum total bytes for the dossier
 * @param {number} options.maxLongSide - Maximum long side in pixels for screenshots
 * @param {number} options.minShortSide - Minimum short side in pixels for screenshots
 */
function buildDossier({
  outputDir = '/output',
  dossierPath = join(outputDir, 'dossier.json'),
  gameDir = 'game',
  screenshotsDir = 'screenshots',
  maxBytes = 1048576, // 1 MiB
  maxLongSide = 1280,
  minShortSide = 480,
}) {
  const result = {
    game: {
      sourceFiles: [],
      vendoredFiles: [],
      assets: {},
      totals: {
        sourceBytes: 0,
        vendoredBytes: 0,
        assetBytes: 0,
        totalBytes: 0,
      },
    },
    screenshots: [],
    totals: {
      sourceBytes: 0,
      screenshotBytes: 0,
      totalBytes: 0,
    },
  };

  // Helper: read directory recursively, excluding vendor minified files from source
  // and categorizing files
  const gamePath = join(outputDir, gameDir);
  const screenshotsPath = join(outputDir, screenshotsDir);

  // Read game files
  function readGameDir(dir, basePath = '') {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue; // skip hidden files
      const fullPath = join(dir, entry.name);
      const relPath = basePath ? join(basePath, entry.name) : entry.name;

      if (entry.isDirectory()) {
        readGameDir(fullPath, relPath);
      } else {
        const ext = entry.name.slice(entry.name.lastIndexOf('.')).toLowerCase();
        // Source files: .html, .js, .mjs, .css, .glsl, .vert, .frag, .wgsl, .json
        // but NOT under a directory named vendor and NOT minified files
        const isVendorDir = basePath.split('/').includes('vendor');

        if (
          ext === '.html' ||
          ext === '.js' ||
          ext === '.mjs' ||
          ext === '.css' ||
          ext === '.glsl' ||
          ext === '.vert' ||
          ext === '.frag' ||
          ext === '.wgsl' ||
          ext === '.json'
        ) {
          if (!isVendorDir) {
            // Not a minified file
            if (!/(\.min\.)js|\.min\.mjs|\.min\.css$/.test(entry.name)) {
              const stat = fs.statSync(fullPath);
              const content = fs.readFileSync(fullPath, 'utf-8');
              result.game.sourceFiles.push({
                path: relPath,
                bytes: stat.size,
                lines: content.split('\n').length,
              });
              result.game.totals.sourceBytes += stat.size;
              result.game.totals.totalBytes += stat.size;
            } else {
              // Vendored file
              const stat = fs.statSync(fullPath);
              result.game.vendoredFiles.push({
                path: relPath,
                bytes: stat.size,
              });
              result.game.totals.vendoredBytes += stat.size;
              result.game.totals.totalBytes += stat.size;
            }
          } else {
            // Under vendor directory - always treated as vendored/asset
            const stat = fs.statSync(fullPath);
            result.game.vendoredFiles.push({
              path: relPath,
              bytes: stat.size,
            });
            result.game.totals.vendoredBytes += stat.size;
            result.game.totals.totalBytes += stat.size;
          }
        } else {
          // Asset file (other extensions)
          const stat = fs.statSync(fullPath);
          const baseName = entry.name.slice(0, ext.length - 1);
          if (!result.game.assets[baseName]) {
            result.game.assets[baseName] = [];
          }
          result.game.assets[baseName].push({
            path: relPath,
            bytes: stat.size,
          });
          result.game.totals.assetBytes += stat.size;
          result.game.totals.totalBytes += stat.size;
        }
      }
    }
  }

  // Read screenshot files
  function readScreenshotsDir(dir) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue;
      const fullPath = join(dir, entry.name);
      if (entry.isDirectory()) {
        readScreenshotsDir(fullPath);
      } else {
        const ext = entry.name.slice(entry.name.lastIndexOf('.')).toLowerCase();
        if (ext === '.png' || ext === '.jpg' || ext === '.jpeg') {
          const stat = fs.statSync(fullPath);
          // Verify screenshot constraints
          // Read image dimensions from first bytes
          const head = Buffer.alloc(24);
          const fd = openSync(fullPath, 'r');
          try {
            fstatSync(fd);
            readSync(fd, head, 0, head.length, 0);
          } finally {
            closeSync(fd);
          }
          let width, height;
          // Check PNG IHDR
          const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
          const isPNG =
            head.length >= 24 &&
            pngSignature.every((v, i) => head[i] === v) &&
            String.fromCharCode(...head.subarray(12, 16)) === 'IHDR';
          if (isPNG) {
            width = (head[16] << 24 | head[17] << 16 | head[18] << 8 | head[19]) >>> 0;
            height = (head[20] << 24 | head[21] << 16 | head[22] << 8 | head[23]) >>> 0;
          } else {
            // Check JPEG SOF0
            if (head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) {
              let at = 2;
              while (at + 9 <= head.length && head[at] === 0xff) {
                const m = head[at + 1];
                if (m === 0xff) at += 1;
                else if (m === 0x01 || (m >= 0xd0 && m <= 0xd8)) at += 2;
                else if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
                  width = (head[at + 7] << 8 | head[at + 6]);
                  height = (head[at + 5] << 8 | head[at + 4]);
                  break;
                } else {
                  at += 2 + ((head[at + 2] << 8 | head[at + 3]) >>> 0);
                }
              }
            }
          }

          // Apply constraints
          const longSide = Math.max(width, height);
          const shortSide = Math.min(width, height);

          if (longSide > maxLongSide || shortSide < minShortSide) {
            console.warn(
              `Screenshot ${entry.name} has dimensions ${width}x${height} ` +
                `(longSide: ${longSide}, shortSide: ${shortSide})` +
                ` - may fail gate constraints (maxLongSide: ${maxLongSide}, minShortSide: ${minShortSide})`
            );
          }

          result.screenshots.push({
            name: entry.name,
            path: relPath,
            bytes: stat.size,
            width,
            height,
            longSide,
            shortSide,
          });
          result.totals.screenshotBytes += stat.size;
          result.totals.totalBytes += stat.size;
        }
      }
    }
  }

  // Read game files
  if (fs.existsSync(gamePath)) {
    readGameDir(gamePath);
  }

  // Read screenshot files
  if (fs.existsSync(screenshotsPath)) {
    readScreenshotsDir(screenshotsPath);
  }

  // Write the dossier
  fs.writeFileSync(dossierPath, JSON.stringify(result, null, 2));
  
  return result;
}

export { buildDossier };