import { site } from '../config/site';
import { href } from '../lib/url';

export function GET() {
  const manifest = {
    name: site.name,
    short_name: site.shortName,
    description: 'A 2D side-scrolling action game for iOS and Android: Thor, twelve chapters of Norse myth, and nine final steps.',
    start_url: href('/'),
    scope: href('/'),
    display: 'standalone',
    background_color: site.themeColor,
    theme_color: site.themeColor,
    lang: 'en',
    icons: [
      { src: href('/icon-192.png'), sizes: '192x192', type: 'image/png' },
      { src: href('/icon-512.png'), sizes: '512x512', type: 'image/png' },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } });
}
