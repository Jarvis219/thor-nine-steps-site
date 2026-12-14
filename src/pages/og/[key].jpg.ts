import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { ogSpecs, renderOg } from '../../lib/og';

const percent = (pos: string): [number, number] => {
  const m = pos.match(/(\d+)%\s+(\d+)%/);
  return m ? [Number(m[1]), Number(m[2])] : [50, 50];
};

async function specs() {
  const guides = (await getCollection('guide')).sort((a, b) => a.data.order - b.data.order).map((g) => ({ id: g.id, title: g.data.title }));
  const posts = (await getCollection('news'))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map((p) => ({ id: p.id, title: p.data.title, image: p.data.image, pos: percent(p.data.imagePosition) }));
  return ogSpecs({ guides, posts });
}

export const getStaticPaths: GetStaticPaths = async () => (await specs()).map((spec) => ({ params: { key: spec.key } }));

export const GET: APIRoute = async ({ params }) => {
  const spec = (await specs()).find((s) => s.key === params.key);
  if (!spec) return new Response('Not found', { status: 404 });
  const jpg = await renderOg(spec);
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
