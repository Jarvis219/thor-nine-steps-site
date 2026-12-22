import type { APIRoute, GetStaticPaths } from 'astro';
import { resolve } from 'node:path';
import sharp from 'sharp';
import { bossFocus } from '../../lib/game';
import { thumbFrames, thumbKeys } from '../../lib/thumbs';

export const getStaticPaths: GetStaticPaths = () => thumbKeys().map(({ key }) => ({ params: { key } }));

/** The painting scaled to cover the frame and cut where CSS `object-fit: cover` with the boss's focus would cut it. */
export const GET: APIRoute = async ({ params }) => {
  const found = thumbKeys().find((t) => t.key === params.key);
  if (!found) return new Response('Not found', { status: 404 });
  const [w, h] = thumbFrames[found.use].map((n) => n * 2);
  const file = resolve(process.cwd(), 'src/assets', found.boss.image.replace(/^assets\//, ''));
  const size = await sharp(file).metadata();
  const scale = Math.max(w / size.width!, h / size.height!);
  const [fullW, fullH] = [Math.max(w, Math.round(size.width! * scale)), Math.max(h, Math.round(size.height! * scale))];
  const [fx, fy] = bossFocus(found.boss).split(' ').map((p) => parseFloat(p) / 100);
  const webp = await sharp(file)
    .resize(fullW, fullH, { fit: 'fill' })
    .extract({ left: Math.round((fullW - w) * fx), top: Math.round((fullH - h) * fy), width: w, height: h })
    .webp({ quality: 74 })
    .toBuffer();
  return new Response(new Uint8Array(webp), { headers: { 'Content-Type': 'image/webp' } });
};
