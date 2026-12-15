// Lantern Lane — Spot the Difference: entry program for the make.fun
// "best spot the difference game" competition.
// makefun anchor 34f8e1935cebf3e9c284588ca647959cd6d90bc0 round 34837061
//
// The game itself is the static site in game/ (open game/index.html in a
// desktop browser; it makes no network requests and needs no build step).
// This program hands the entry in: it copies game/ and screenshots/ next to
// this file into the output directory (MAKEFUN_OUTPUT_DIR, or /output in the
// grader) and writes dossier.json there with the vendored make.fun library.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps from the competition kit: dossier text budget, at most four
// screenshots of at most 256 KiB each, and the overall game/ tree limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(here, name);
  if (!existsSync(from)) {
    console.error(`main.ts: ${name}/ is missing beside main.ts`);
    process.exitCode = 1;
    return;
  }
  cpSync(from, join(outDir, name), { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree('game');
copyTree('screenshots');

if (!process.exitCode) {
  try {
    const dossier = buildDossier(outDir, caps);
    writeFileSync(join(outDir, 'dossier.json'), dossier);
    const shots = readdirSync(join(outDir, 'screenshots')).sort();
    console.log(`Lantern Lane: copied game/ and ${shots.length} screenshot(s) to ${outDir}`);
    for (const name of shots) {
      console.log(`  screenshots/${name} (${statSync(join(outDir, 'screenshots', name)).size} bytes)`);
    }
    console.log(`  dossier.json (${Buffer.byteLength(dossier)} bytes)`);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`main.ts: no dossier.json written: ${err.message}`);
      console.error('Check the caps: <=4 screenshots, each <=262144 bytes, game text within budget.');
      process.exitCode = 1;
    } else {
      throw err;
    }
  }
}
