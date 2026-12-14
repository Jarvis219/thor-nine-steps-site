import { site } from '../config/site';

export function formatDate(d: Date | string): string {
  const date = typeof d === 'string' ? new Date(`${d}T00:00:00Z`) : d;
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

export function isoDate(d: Date | string): string {
  return typeof d === 'string' ? d : d.toISOString().slice(0, 10);
}

/** Picks the first "title + suffix" that fits in 60 characters. */
export function fitTitle(title: string, suffixes: string[]): string {
  for (const s of suffixes) {
    const t = `${title}${s}`;
    if (t.length <= 60) return t;
  }
  return title.length <= 60 ? title : `${title.slice(0, 59).trimEnd()}…`;
}

export const releaseText = (): string => (site.releaseDate ? formatDate(site.releaseDate) : 'coming soon');
