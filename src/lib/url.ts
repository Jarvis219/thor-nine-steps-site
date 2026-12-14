import { site } from '../config/site';

const base = site.base.replace(/\/+$/, '');
const origin = site.url.replace(/\/+$/, '');

/** Internal link or public-asset URL that honours the configured base. Use for EVERY internal href/src. */
export function href(path = '/'): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${base}${p}`;
}

/** Absolute URL (canonical, Open Graph, JSON-LD, RSS). */
export function abs(path = '/'): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${origin}${path.startsWith(base + '/') && base ? path : href(path)}`;
}
