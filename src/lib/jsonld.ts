import { site } from '../config/site';
import { abs } from './url';

export interface Crumb { label: string; path: string }

const org = () => ({ '@type': 'Organization', name: site.developer, url: abs('/') });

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

export const videoGameLd = (description: string, image: string) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name: site.name,
  description,
  url: abs('/'),
  image,
  genre: 'Action',
  gamePlatform: ['iOS', 'Android'],
  operatingSystem: 'iOS, Android',
  applicationCategory: 'Game',
  playMode: 'SinglePlayer',
  inLanguage: 'en',
  isAccessibleForFree: true,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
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

export const faqLd = (faq: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
