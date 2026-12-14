import type { ImageMetadata } from 'astro';

// Finished share pictures and screenshots the site does not show are left out, so they are not published.
const mods = import.meta.glob<{ default: ImageMetadata }>(
  ['../assets/**/*.{png,jpg}', '!../assets/og*.jpg', '!../assets/screens/{skills,credits,quest_log}.jpg'],
  { eager: true },
);

/** Image from src/assets by its path, e.g. asset('chapters/ch01.jpg'). Fails the build if it is missing. */
export function asset(path: string): ImageMetadata {
  const key = `../assets/${path.replace(/^\/?(assets\/)?/, '')}`;
  const m = mods[key];
  if (!m) throw new Error(`Missing image in src/assets: ${path}`);
  return m.default;
}

export function hasAsset(path: string): boolean {
  return `../assets/${path.replace(/^\/?(assets\/)?/, '')}` in mods;
}
