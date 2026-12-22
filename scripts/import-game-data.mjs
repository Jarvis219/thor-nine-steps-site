#!/usr/bin/env node
/**
 * Re-imports the game's web export into this site.
 *
 *   node scripts/import-game-data.mjs [path-to-game-repo]
 *
 * Default path: ../thor-nine-steps (next to this repo). In the game repo, run
 * `python3 tools/export_web.py` first: it rewrites Docs/Web/content.json and Docs/Web/assets/.
 * This script only reads from the game repo. It copies:
 *   Docs/Web/content.json  -> src/data/content.json
 *   Docs/Web/assets/**     -> src/assets/**   (mirrored: site copies of removed files are deleted)
 *   the four icon files    -> public/ (favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png), the three
 *                             large ones with a palette: every page asks for an icon, and they came at 93-570 kB
 */
import { cpSync, copyFileSync, existsSync, rmSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const site = fileURLToPath(new URL('..', import.meta.url));
const game = resolve(process.argv[2] ?? join(site, '..', 'thor-nine-steps'));
const web = join(game, 'Docs', 'Web');
if (!existsSync(join(web, 'content.json')) || !existsSync(join(web, 'assets'))) {
  console.error(`No Docs/Web/content.json and Docs/Web/assets/ under ${game}`);
  process.exit(1);
}
copyFileSync(join(web, 'content.json'), join(site, 'src/data/content.json'));
// Mirror: files that no longer exist in the game's export are removed from the site too.
rmSync(join(site, 'src/assets'), { recursive: true, force: true });
cpSync(join(web, 'assets'), join(site, 'src/assets'), { recursive: true });
for (const [from, to] of [['favicon-32.png', 'favicon-32.png'], ['apple-touch-icon.png', 'apple-touch-icon.png'], ['icon-192.png', 'icon-192.png'], ['app_icon.png', 'icon-512.png']]) {
  const source = join(web, 'assets', from);
  if (to === 'favicon-32.png') copyFileSync(source, join(site, 'public', to));
  else await sharp(source).png({ palette: true, quality: 90, effort: 10 }).toFile(join(site, 'public', to));
}
console.log(`Imported content.json and assets from ${web}\nNow run: pnpm build && pnpm check:dist`);
