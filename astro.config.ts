import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { site } from './src/config/site';

/** lastmod per URL: news posts and guides use their own front-matter date, everything else site.lastUpdated. */
function contentDates(): Map<string, string> {
  const map = new Map<string, string>();
  for (const dir of ['news', 'guide']) {
    const folder = new URL(`./src/content/${dir}/`, import.meta.url);
    for (const file of readdirSync(folder).filter((f) => f.endsWith('.md'))) {
      const text = readFileSync(new URL(file, folder), 'utf8');
      const date = text.match(/^updated:\s*(\S+)/m)?.[1] ?? text.match(/^date:\s*(\S+)/m)?.[1];
      if (date) map.set(`/${dir}/${file.replace(/\.md$/, '')}/`, date);
    }
  }
  return map;
}
const dates = contentDates();
const basePath = site.base.replace(/\/+$/, '');

export default defineConfig({
  site: site.url,
  base: site.base,
  output: 'static',
  trailingSlash: 'always',
  // All CSS is inlined: no render-blocking stylesheet request (the largest page carries about 45 kB of CSS).
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const path = new URL(item.url).pathname.slice(basePath.length);
        const legal = ['/privacy/', '/terms/', '/policy/'].includes(path);
        item.lastmod = new Date(`${dates.get(path) ?? (legal ? site.legalUpdated : site.lastUpdated)}T00:00:00Z`).toISOString();
        return item;
      },
    }),
  ],
});
