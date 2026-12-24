import { site } from '../config/site';
import { abs } from './url';
import { uploaded, type Video } from '../data/videos';

export interface Crumb { label: string; path: string }

const org = () => ({
  '@type': 'Organization',
  name: site.developer,
  url: abs('/'),
  logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 },
});

export const breadcrumbLd = (crumbs: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: abs(c.path) })),
});

export const webSiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  url: abs('/'),
  inLanguage: 'en',
  publisher: org(),
});

/**
 * The game. Until a store link is set it is announced, not on sale: the offer says so (PreOrder) and names no
 * install link; no claim that it is free of charge, since the full game is a purchase.
 */
export const videoGameLd = (description: string, image: string, screenshots: string[] = []) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name: site.name,
  description,
  url: abs('/'),
  image,
  genre: 'Action',
  gamePlatform: ['iOS', 'Android'],
  operatingSystem: 'iOS, Android',
  applicationCategory: 'GameApplication',
  playMode: 'SinglePlayer',
  numberOfPlayers: 1,
  inLanguage: 'en',
  ...(screenshots.length ? { screenshot: screenshots } : {}),
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: site.appStoreUrl || site.googlePlayUrl ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder',
    url: abs('/'),
    description: `Free to download; the first ${site.freeChapters} chapters are free, one in-app purchase opens the rest.`,
  },
  author: org(),
  publisher: org(),
  ...(site.releaseDate ? { datePublished: site.releaseDate } : {}),
  ...(site.appStoreUrl || site.googlePlayUrl
    ? { installUrl: [site.appStoreUrl, site.googlePlayUrl].filter(Boolean) }
    : {}),
});

export const articleLd = (a: { headline: string; description: string; path: string; image: string; published: string; modified: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: a.headline,
  description: a.description,
  image: [a.image],
  datePublished: a.published,
  dateModified: a.modified,
  inLanguage: 'en',
  mainEntityOfPage: abs(a.path),
  author: org(),
  publisher: org(),
});

export const videoLd = (v: Video, thumbnail: string) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: `${site.name}: ${v.title}`,
  description: v.text,
  thumbnailUrl: [thumbnail],
  uploadDate: `${uploaded}T00:00:00Z`,
  duration: `PT${v.seconds}S`,
  embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
  inLanguage: 'en',
  publisher: org(),
});

export const faqLd = (faq: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
