import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { site } from '../config/site';
import { abs } from '../lib/url';

export async function GET() {
  const posts = (await getCollection('news')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: `${site.name} — News and Updates`,
    description: `Release news, update notes and development diaries for ${site.name}, the Norse myth action game for iOS and Android.`,
    site: abs('/news/'),
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: abs(`/news/${p.id}/`),
      categories: p.data.tags,
    })),
    customData: '<language>en</language>',
  });
}
