/**
 * Share pictures (og:image), 1200x630 JPEG, rendered at build time from the design's OG boards.
 * satori lays out the text with the site's own fonts and turns it into SVG paths; sharp puts it over
 * the game's art. No runtime function and no outside service. Emitted by src/pages/og/[key].jpg.ts.
 */
import satori from 'satori';
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { site } from '../config/site';
import { chapters, bossOf, pad2, shortName, skills, skillIcon, skillCountPhrase, capitalize } from './game';

const W = 1200;
const H = 630;
const root = process.cwd();
const assetPath = (p: string) => resolve(root, 'src/assets', p.replace(/^assets\//, ''));
const fontPath = (p: string) => resolve(root, 'node_modules/@fontsource', p);

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { style: { display: 'flex', ...style }, ...extra, ...(children === undefined ? {} : { children }) },
});

let fontsCache: Promise<{ name: string; data: Buffer; weight: 400 | 700; style: 'normal' }[]> | null = null;
const fonts = () =>
  (fontsCache ??= Promise.all([
    readFile(fontPath('cinzel/files/cinzel-latin-700-normal.woff')).then((data) => ({ name: 'Cinzel', data, weight: 700 as const, style: 'normal' as const })),
    readFile(fontPath('source-serif-4/files/source-serif-4-latin-400-normal.woff')).then((data) => ({ name: 'Source Serif 4', data, weight: 400 as const, style: 'normal' as const })),
  ]));

/** PNG data URI of an asset, resized to the given height (or width). */
async function dataUri(path: string, size: { width?: number; height?: number }): Promise<{ uri: string; width: number; height: number }> {
  const { data, info } = await sharp(assetPath(path)).resize({ ...size, withoutEnlargement: false }).png().toBuffer({ resolveWithObject: true });
  return { uri: `data:image/png;base64,${data.toString('base64')}`, width: info.width, height: info.height };
}

/** Background cropped like CSS object-fit: cover with an object-position in percent. */
async function cover(path: string, w: number, hh: number, px = 50, py = 50): Promise<Buffer> {
  const meta = await sharp(assetPath(path)).metadata();
  const scale = Math.max(w / meta.width!, hh / meta.height!);
  const rw = Math.ceil(meta.width! * scale);
  const rh = Math.ceil(meta.height! * scale);
  return sharp(assetPath(path))
    .resize(rw, rh)
    .extract({ left: Math.round(((rw - w) * px) / 100), top: Math.round(((rh - hh) * py) / 100), width: w, height: hh })
    .toBuffer();
}

const corner = `<svg xmlns="http://www.w3.org/2000/svg" width="110" height="110" viewBox="0 0 110 110" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#0B1220" stroke-width="7"><path d="M6 108V6H108"/><path d="M14 108V14H108"/><path d="M30 8 52 30 30 52 8 30Z"/><circle cx="30" cy="30" r="14"/><path d="M44 30H78M30 44V78"/></g><g stroke="#B8874A" stroke-width="3"><path d="M6 108V6H108"/><path d="M14 108V14H108"/><path d="M30 8 52 30 30 52 8 30Z"/></g><g stroke="#0B1220" stroke-width="7"><circle cx="30" cy="30" r="14"/></g><g stroke="#B8874A" stroke-width="3"><circle cx="30" cy="30" r="14"/><path d="M44 30H78M30 44V78"/></g><g stroke="#F2C27A" stroke-width="1" opacity="0.85"><path d="M6 108V6H108"/><circle cx="30" cy="30" r="14"/><path d="M30 8 52 30 30 52 8 30Z"/></g><g fill="#F2C27A" stroke="#6E4A22" stroke-width="1"><path d="M78 26 84 30 78 34 72 30Z"/><path d="M26 78 30 84 34 78 30 72Z"/><circle cx="30" cy="30" r="3.5"/></g></svg>`;

const cinzel = { fontFamily: 'Cinzel', fontWeight: 700, textTransform: 'uppercase' };
const kicker = (text: string) => h('div', { ...cinzel, fontSize: 22, letterSpacing: '0.22em', color: '#7FE3FF' }, text);
const headline = (text: string | Node[], fontSize: number, more: Record<string, unknown> = {}) =>
  h('div', { ...cinzel, flexDirection: 'column', fontSize, lineHeight: 1.05, letterSpacing: '0.04em', color: '#F7E6C4', textShadow: '0 3px 24px rgba(0,0,0,0.75)', ...more }, text);
const platforms = (comingSoon: boolean) =>
  h('div', { ...cinzel, fontSize: 18, letterSpacing: '0.18em', color: '#CFC2A4' }, comingSoon ? 'iOS · Android · Coming soon' : 'iOS · Android');
const img = (src: string, width: number, height: number, style: Record<string, unknown> = {}) => ({ type: 'img', props: { src, width, height, style } });
const shade = (background: string) => h('div', { position: 'absolute', left: 0, top: 0, width: W, height: H, backgroundImage: background });
const ornament = () =>
  h('div', { alignItems: 'center', gap: 10 }, [
    h('div', { width: 56, height: 1, background: '#B8874A' }),
    h('div', { width: 9, height: 9, transform: 'rotate(45deg)', background: '#F2C27A' }),
    h('div', { width: 56, height: 1, background: '#B8874A' }),
  ]);
/** Size a headline so long titles still fit their column. */
const fit = (text: string, base: number, comfortable: number) => (text.length <= comfortable ? base : Math.max(40, Math.round((base * comfortable) / text.length / 2) * 2 + 8));

export interface OgSpec { key: string; build: () => Promise<{ bg: Buffer; tree: Node }> }

const comingSoon = () => !(site.appStoreUrl && site.googlePlayUrl);
const logo = (width: number) => dataUri('logo.png', { width: width * 2 }).then((l) => img(l.uri, width, Math.round((width * l.height) / l.width)));

async function grid(paths: string[]): Promise<Buffer> {
  const cw = Math.floor((W - 8) / 3);
  const ch = Math.floor((H - 8) / 3);
  const tiles = await Promise.all(paths.map((p) => cover(p, cw, ch)));
  return sharp({ create: { width: W, height: H, channels: 3, background: '#0B1220' } })
    .composite(tiles.map((input, i) => ({ input, left: (i % 3) * (cw + 4), top: Math.floor(i / 3) * (ch + 4) })))
    .png()
    .toBuffer();
}

function guideSpec(key: string, title: string, topics: string | null): OgSpec {
  return {
    key,
    build: async () => {
      const icons = await Promise.all(
        skills.slice(-5).map((s) => dataUri(skillIcon(s), { width: 128 })),
      );
      return {
        bg: await cover('title_screen.jpg', W, H, 50, 40),
        tree: h('div', { width: W, height: H }, [
          shade('linear-gradient(90deg, rgba(11,18,32,0.96) 0%, rgba(11,18,32,0.8) 45%, rgba(11,18,32,0.1) 80%)'),
          h('div', { position: 'absolute', left: 72, top: 64, width: 620, height: H - 128, flexDirection: 'column', justifyContent: 'center', gap: 22 }, [
            kicker('Game Guide'),
            headline(title, fit(title, 72, 16)),
            h('div', { gap: 14 }, icons.map((i) => img(i.uri, 64, 64))),
            ...(topics ? [h('div', { fontFamily: 'Source Serif 4', fontSize: 24, color: '#E3D5B5' }, topics)] : []),
            h('div', { marginTop: 8 }, [await logo(230)]),
          ]),
        ]),
      };
    },
  };
}

function newsSpec(key: string, title: string, image: string, pos: [number, number]): OgSpec {
  return {
    key,
    build: async () => ({
      bg: await sharp({ create: { width: W, height: H, channels: 3, background: '#0B1220' } })
        .composite([{ input: await sharp(await cover(image, W, H, pos[0], pos[1])).ensureAlpha(0.9).png().toBuffer() }])
        .png()
        .toBuffer(),
      tree: h('div', { width: W, height: H }, [
        shade('linear-gradient(0deg, rgba(11,18,32,0.97) 0%, rgba(11,18,32,0.75) 45%, rgba(11,18,32,0.25) 100%)'),
        h('div', { position: 'absolute', left: 72, bottom: 64, width: W - 144, flexDirection: 'column', gap: 18 }, [
          h('div', { ...cinzel, alignSelf: 'flex-start', padding: '6px 18px', borderRadius: 999, background: 'rgba(6,10,20,0.85)', border: '1px solid #7FE3FF', fontSize: 18, letterSpacing: '0.14em', color: '#7FE3FF' }, 'News and Updates'),
          headline(title, fit(title, 64, 30)),
          h('div', { alignItems: 'center', justifyContent: 'space-between', gap: 24 }, [platforms(comingSoon()), await logo(230)]),
        ]),
      ]),
    }),
  };
}

export interface OgContent {
  guides: { id: string; title: string }[];
  /** Newest first. `pos` is the picture's focus in percent. */
  posts: { id: string; title: string; image: string; pos: [number, number] }[];
}

export function ogSpecs(content: OgContent): OgSpec[] {
  const specs: OgSpec[] = [
    {
      key: 'home',
      build: async () => ({
        bg: await cover('hero.jpg', W, H, 70, 30),
        tree: h('div', { width: W, height: H }, [
          shade('linear-gradient(90deg, rgba(11,18,32,0.97) 0%, rgba(11,18,32,0.85) 38%, rgba(11,18,32,0.15) 70%, rgba(11,18,32,0.35) 100%)'),
          h('div', { position: 'absolute', left: 72, top: 64, width: 620, height: H - 128, flexDirection: 'column', justifyContent: 'center', gap: 24 }, [
            await logo(500),
            ornament(),
            headline([h('div', {}, 'Nine steps. One god.'), h('div', {}, 'The end of the world.')], 40, { lineHeight: 1.2, color: '#F2C27A' }),
            platforms(comingSoon()),
          ]),
        ]),
      }),
    },
    {
      key: 'chapters',
      build: async () => ({
        bg: await grid([1, 2, 3, 5, 6, 7, 9, 10, 12].map((n) => `chapters/ch${pad2(n)}.jpg`)),
        tree: h('div', { width: W, height: H }, [
          shade('radial-gradient(ellipse at 50% 50%, rgba(11,18,32,0.55) 0%, rgba(11,18,32,0.9) 70%)'),
          h('div', { position: 'absolute', left: 0, top: 0, width: W, height: H, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22 }, [
            await logo(230),
            headline('Twelve Chapters', 84),
            kicker('From Raven Bay to Ragnarök'),
          ]),
        ]),
      }),
    },
    {
      key: 'story',
      build: async () => ({
        bg: await cover('splash.jpg', W, H, 50, 45),
        tree: h('div', { width: W, height: H }, [
          shade('radial-gradient(ellipse at 50% 50%, rgba(11,18,32,0.35) 0%, rgba(11,18,32,0.9) 75%)'),
          h('div', { position: 'absolute', left: 0, top: 0, width: W, height: H, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22 }, [
            kicker('The Story'),
            headline([h('div', {}, 'Thor, the Nine Realms'), h('div', {}, 'and Ragnarök')], 76, { alignItems: 'center' }),
            await logo(230),
          ]),
        ]),
      }),
    },
    {
      key: 'media',
      build: async () => ({
        bg: await cover('screens/boss_fenrir.jpg', W, H, 50, 40),
        tree: h('div', { width: W, height: H }, [
          shade('radial-gradient(ellipse at 50% 50%, rgba(11,18,32,0.5) 0%, rgba(11,18,32,0.92) 75%)'),
          h('div', { position: 'absolute', left: 0, top: 0, width: W, height: H, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22 }, [
            kicker('Watch the game'),
            headline('Trailer and videos', 76),
            await logo(230),
          ]),
        ]),
      }),
    },
    guideSpec('guide', 'Learn the storm', `Controls · ${capitalize(skillCountPhrase)} · Training · Bosses`),
    ...content.guides.map((g) => guideSpec(`guide-${g.id}`, g.title, null)),
    ...chapters.map((c): OgSpec => ({
      key: `chapter-${pad2(c.number)}`,
      build: async () => {
        const boss = bossOf(c);
        // 500 tall, but no wider than the free side of the picture: the wolf and the hound ran under the title.
        const shape = await sharp(assetPath(boss.image)).metadata();
        const cut = await dataUri(boss.image, (500 * shape.width!) / shape.height! > 500 ? { width: 500 } : { height: 500 });
        return {
          bg: await cover(c.images.art, W, H, 45, 50),
          tree: h('div', { width: W, height: H }, [
            shade('linear-gradient(90deg, rgba(11,18,32,0.97) 0%, rgba(11,18,32,0.88) 45%, rgba(11,18,32,0.3) 75%, rgba(11,18,32,0.5) 100%)'),
            h('div', { position: 'absolute', right: 90, bottom: 30, width: 420, height: 420, borderRadius: 210, backgroundImage: 'radial-gradient(circle, rgba(255,140,50,0.45) 0%, rgba(255,110,30,0) 65%)' }),
            img(cut.uri, cut.width, cut.height, { position: 'absolute', right: Math.max(20, 110 - Math.max(0, (cut.width - 300) / 2)), bottom: 40 }),
            h('div', { position: 'absolute', left: 72, top: 64, width: 600, height: H - 128, flexDirection: 'column', justifyContent: 'center', gap: 20 }, [
              kicker(`Chapter ${c.number}`),
              headline(c.title, fit(c.title, 68, 22)),
              h('div', { fontFamily: 'Source Serif 4', fontSize: 26, color: '#E3D5B5', alignItems: 'baseline', flexWrap: 'wrap' }, [
                h('span', { marginRight: 10 }, 'Boss:'),
                h('span', { fontFamily: 'Cinzel', fontWeight: 700, color: '#F2C27A' }, shortName(boss.name) === boss.name ? boss.name : boss.name),
              ]),
              h('div', { marginTop: 12 }, [await logo(230)]),
            ]),
          ]),
        };
      },
    })),
  ];
  if (content.posts[0]) specs.push(newsSpec('news', content.posts[0].title, 'screens/boss_thrym.jpg', [50, 50]));
  for (const p of content.posts) specs.push(newsSpec(`news-${p.id}`, p.title, p.image, p.pos));
  return specs;
}

export async function renderOg(spec: OgSpec): Promise<Buffer> {
  const { bg, tree } = await spec.build();
  const frame = h('div', { position: 'absolute', left: 0, top: 0, width: W, height: H }, [
    h('div', { position: 'absolute', left: 14, top: 14, width: W - 28, height: H - 28, border: '1px solid rgba(184,135,74,0.6)' }),
    h('div', { position: 'absolute', left: 22, top: 22, width: W - 44, height: H - 44, border: '1px solid rgba(184,135,74,0.35)' }),
  ]);
  const svg = await satori(h('div', { position: 'relative', width: W, height: H }, [tree, frame]) as never, { width: W, height: H, fonts: await fonts() });
  const c = Buffer.from(corner);
  const corners = await Promise.all([
    sharp(c).png().toBuffer(),
    sharp(c).flop().png().toBuffer(),
    sharp(c).flip().png().toBuffer(),
    sharp(c).flip().flop().png().toBuffer(),
  ]);
  return sharp(bg)
    .composite([
      { input: Buffer.from(svg), left: 0, top: 0 },
      { input: corners[0], left: 8, top: 8 },
      { input: corners[1], left: W - 118, top: 8 },
      { input: corners[2], left: 8, top: H - 118 },
      { input: corners[3], left: W - 118, top: H - 118 },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer();
}
