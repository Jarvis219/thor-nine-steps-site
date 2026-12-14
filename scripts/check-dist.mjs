#!/usr/bin/env node
/**
 * Checks the built site in dist/:
 *  - every internal href / src / srcset / imagesrcset resolves to a file (and #anchors to an id on that page)
 *  - every page has exactly one <h1>, headings that do not skip a level, a <title> of at most 60 characters,
 *    a meta description, a canonical on the configured site URL, and JSON-LD that parses
 *  - every page's og:image is on the site URL and resolves to an existing 1200x630 file
 *  - no "[PLACEHOLDER]" token and no third-party script, stylesheet, font or image
 *  - no "Ground Slam", "Chain Lightning", "nine skills" or "heavy attack" anywhere (removed from the game)
 * Run after `pnpm build`:  node scripts/check-dist.mjs
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const cfg = readFileSync(join(root, 'src/config/site.ts'), 'utf8');
const siteUrl = cfg.match(/^\s*url:\s*'([^']+)'/m)[1].replace(/\/+$/, '');
const base = cfg.match(/^\s*base:\s*'([^']+)'/m)[1].replace(/\/+$/, '');
const origin = siteUrl + base;

const walk = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(dist);
const pages = files.filter((f) => f.endsWith('.html'));
const errors = [];
const err = (page, msg) => errors.push(`${relative(dist, page)}: ${msg}`);
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#38;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}=("([^"]*)"|'([^']*)')`, 'i')); return m ? decode(m[2] ?? m[3]) : null; };
const idsCache = new Map();
const idsOf = (file) => {
  if (!idsCache.has(file)) idsCache.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return idsCache.get(file);
};

/** Resolve a site-internal URL path to a file in dist, or null. */
function resolveFile(pathname) {
  if (base && !pathname.startsWith(base + '/') && pathname !== base) return null;
  const p = decodeURIComponent(pathname.slice(base.length));
  const target = join(dist, p);
  if (p.endsWith('/')) return existsSync(join(target, 'index.html')) ? join(target, 'index.html') : null;
  return existsSync(target) && statSync(target).isFile() ? target : null;
}

let links = 0;
let ogChecked = 0;
const ogSeen = new Map();
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const pagePath = '/' + relative(dist, page).replace(/index\.html$/, '');
  const is404 = page.endsWith('404.html');

  // --- links and assets
  const refs = [];
  for (const m of html.matchAll(/<(a|link|img|source|script|video|audio|iframe)\b[^>]*>/gi)) {
    const tag = m[0];
    for (const name of ['href', 'src']) { const v = attr(tag, name); if (v !== null) refs.push({ v, tag: m[1].toLowerCase(), name }); }
    for (const name of ['srcset', 'imagesrcset']) {
      const v = attr(tag, name);
      if (v) for (const part of v.split(',')) refs.push({ v: part.trim().split(/\s+/)[0], tag: m[1].toLowerCase(), name });
    }
  }
  for (const { v, tag } of refs) {
    if (!v || /^(mailto:|tel:|data:)/.test(v)) continue;
    if (/^(https?:)?\/\//.test(v) && !v.startsWith(origin)) {
      if (tag !== 'a') err(page, `third-party ${tag}: ${v}`);
      continue;
    }
    links++;
    const url = new URL(v.startsWith(origin) ? v : v, `https://x${base}${pagePath}`);
    if (v.startsWith('#')) { if (v.length > 1 && !idsOf(page).has(v.slice(1))) err(page, `anchor ${v} has no target`); continue; }
    const file = resolveFile(url.pathname);
    if (!file) { err(page, `broken ${tag} link: ${v}`); continue; }
    if (tag === 'a' && !url.pathname.endsWith('/') && file.endsWith('.html') === false && /\.[a-z0-9]+$/i.test(url.pathname) === false) err(page, `link without trailing slash: ${v}`);
    if (url.hash && file.endsWith('.html') && !idsOf(file).has(decodeURIComponent(url.hash.slice(1)))) err(page, `anchor ${v} has no target`);
  }

  // --- headings
  const hs = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  const h1 = hs.filter((n) => n === 1).length;
  if (h1 !== 1) err(page, `${h1} <h1> elements`);
  if (hs[0] !== 1) err(page, `first heading is h${hs[0]}, not h1`);
  hs.forEach((n, i) => { if (i && n > hs[i - 1] + 1) err(page, `heading jumps from h${hs[i - 1]} to h${n}`); });

  // --- head
  const title = decode(html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? '');
  if (!title) err(page, 'no <title>'); else if ([...title].length > 60) err(page, `title is ${[...title].length} characters: ${title}`);
  const meta = (key, value) => { const t = html.match(new RegExp(`<meta[^>]*\\s${key}="${value}"[^>]*>`, 'i')); return t ? attr(t[0], 'content') : null; };
  const desc = meta('name', 'description');
  if (!desc) err(page, 'no meta description');
  if (!/<html[^>]*\slang="en"/i.test(html)) err(page, 'no lang="en"');
  const canonTag = html.match(/<link[^>]*rel="canonical"[^>]*>/i);
  const canon = canonTag && attr(canonTag[0], 'href');
  if (!canon) err(page, 'no canonical');
  else if (canon !== origin + pagePath) err(page, `canonical ${canon} != ${origin + pagePath}`);
  for (const k of ['og:title', 'og:description', 'og:url', 'og:type', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt']) if (!meta('property', k)) err(page, `no ${k}`);
  for (const k of ['twitter:card', 'twitter:image']) if (!meta('name', k)) err(page, `no ${k}`);
  if (!is404 && meta('property', 'og:url') !== canon) err(page, 'og:url differs from canonical');

  // --- og:image
  const og = meta('property', 'og:image');
  if (og) {
    if (!og.startsWith(origin + '/')) err(page, `og:image not on the site URL: ${og}`);
    else {
      const file = resolveFile(new URL(og).pathname);
      if (!file) err(page, `og:image missing: ${og}`);
      else {
        if (!ogSeen.has(file)) { const m = await sharp(file).metadata(); ogSeen.set(file, { w: m.width, h: m.height, size: statSync(file).size }); }
        const m = ogSeen.get(file);
        if (m.w !== 1200 || m.h !== 630) err(page, `og:image is ${m.w}x${m.h}: ${og}`);
        if (m.size > 300 * 1024) err(page, `og:image is ${Math.round(m.size / 1024)} kB: ${og}`);
        if (meta('name', 'twitter:image') !== og) err(page, 'twitter:image differs from og:image');
        ogChecked++;
      }
    }
  }

  // --- JSON-LD
  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const types = [];
  for (const m of lds) { try { const j = JSON.parse(m[1]); types.push(j['@type']); for (const im of [j.image].flat().filter(Boolean)) if (!resolveFile(new URL(im).pathname)) err(page, `JSON-LD image missing: ${im}`); } catch (e) { err(page, `JSON-LD does not parse: ${e.message}`); } }
  if (pagePath === '/') { for (const t of ['VideoGame', 'WebSite']) if (!types.includes(t)) err(page, `no ${t} JSON-LD`); }
  else if (!types.includes('BreadcrumbList') && !is404) err(page, 'no BreadcrumbList JSON-LD');
  if (/^\/(news|guide)\/.+\/$/.test(pagePath) && !types.includes('Article')) err(page, 'no Article JSON-LD');
  if (pagePath === '/support/' && !types.includes('FAQPage')) err(page, 'no FAQPage JSON-LD');

  // --- content
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');
  const ph = text.match(/\[[A-Z][A-Z_ ]{2,}[:\]]/);
  if (ph) err(page, `placeholder token ${ph[0]}`);
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (attr(m[0], 'alt') === null && !/\salt(\s|>|\/)/.test(m[0])) err(page, `img without alt: ${attr(m[0], 'src')}`);
    if (!attr(m[0], 'width') || !attr(m[0], 'height')) err(page, `img without width/height: ${attr(m[0], 'src')}`);
  }
}

// --- removed game content must not come back (in any text file or file name)
const banned = [/ground[\s_-]*slam/i, /chain[\s_-]*lightning/i, /\bnine (thunder )?skills\b/i, /\bheavy attack\b/i];
for (const f of files) {
  const rel = relative(dist, f);
  const hay = /\.(html|xml|txt|json|webmanifest|css|js|mjs|svg)$/.test(f) ? rel + '\n' + readFileSync(f, 'utf8') : rel;
  for (const re of banned) { const m = hay.match(re); if (m) errors.push(`${rel}: contains "${m[0]}" (removed from the game)`); }
}

// --- sitemap, robots, feed, manifest
const need = ['sitemap-index.xml', 'sitemap-0.xml', 'robots.txt', 'feed.xml', 'manifest.webmanifest', 'favicon-32.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', '404.html'];
for (const f of need) if (!existsSync(join(dist, f))) errors.push(`missing ${f}`);
if (existsSync(join(dist, 'sitemap-0.xml'))) {
  const sm = readFileSync(join(dist, 'sitemap-0.xml'), 'utf8');
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const expected = pages.filter((p) => !p.endsWith('404.html')).map((p) => origin + '/' + relative(dist, p).replace(/index\.html$/, ''));
  for (const e of expected) if (!locs.includes(e)) errors.push(`sitemap lacks ${e}`);
  for (const l of locs) if (!expected.includes(l)) errors.push(`sitemap has unknown ${l}`);
  if ((sm.match(/<lastmod>/g) ?? []).length !== locs.length) errors.push('sitemap: not every URL has lastmod');
}
if (existsSync(join(dist, 'robots.txt')) && !readFileSync(join(dist, 'robots.txt'), 'utf8').includes(`Sitemap: ${origin}/sitemap-index.xml`)) errors.push('robots.txt does not point at the sitemap');
try { JSON.parse(readFileSync(join(dist, 'manifest.webmanifest'), 'utf8')); } catch { errors.push('manifest does not parse'); }
const cssSize = (page) => {
  const html = readFileSync(page, 'utf8');
  const linked = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*>/g)].map((m) => resolveFile(new URL(attr(m[0], 'href'), 'https://x').pathname)).filter(Boolean);
  const inline = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].reduce((n, m) => n + Buffer.byteLength(m[1]), 0);
  return linked.reduce((n, f) => n + statSync(f).size, 0) + inline;
};
const cssMax = pages.map((p) => [cssSize(p), relative(dist, p)]).sort((a, b) => b[0] - a[0])[0];
if (cssMax[0] > 50 * 1024) errors.push(`CSS over 50 kB on ${cssMax[1]}: ${Math.round(cssMax[0] / 1024)} kB`);

console.log(`Checked ${pages.length} pages, ${links} internal references, ${ogChecked} og:image tags (${ogSeen.size} files), site URL ${origin}`);
console.log(`Most CSS on one page: ${(cssMax[0] / 1024).toFixed(1)} kB uncompressed (${cssMax[1]})`);
if (errors.length) { console.error(`\n${errors.length} problem(s):\n` + errors.slice(0, 60).map((e) => ' - ' + e).join('\n')); process.exit(1); }
console.log('All checks passed.');
