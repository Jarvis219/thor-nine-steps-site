/**
 * The one place for site-wide settings.
 * A custom domain is a one-line change: edit `url` (and keep `base` at "/").
 * Canonicals, the sitemap, the RSS feed, Open Graph URLs and robots.txt all derive from `url` + `base`.
 */
export const site = {
  /** Origin the site is served from, no trailing slash. Provisional until the Vercel project exists. */
  url: 'https://thor-nine-steps.vercel.app',
  /** Path the site lives under. "/" for a domain root. */
  base: '/',

  name: 'THOR: NINE STEPS',
  shortName: 'Thor',
  /** Shown in the copyright line, the legal pages and JSON-LD (as an Organization). */
  developer: 'Jarvis Studio',
  copyrightYear: 2026,

  /** Support e-mail, e.g. "support@example.com". null = "a contact address will be published at launch". */
  supportEmail: 'jarvis.219.studio@gmail.com' as string | null,
  /** Store links. null = "Coming soon" badge instead of a link. */
  appStoreUrl: null as string | null,
  googlePlayUrl: null as string | null,
  /** Release date as "YYYY-MM-DD". null = "Coming soon". */
  releaseDate: null as string | null,
  /**
   * The release model (game D127): the first chapters are free, one in-app purchase opens the rest.
   * The price is set in the stores and shown there in the player's currency; it is not printed on the site.
   */
  freeChapters: 3,
  /** Country whose law governs the Terms of Service, e.g. "Vietnam". null = neutral wording. */
  country: null as string | null,

  themeColor: '#0B1220',
  /** Date of the last general content update: used for sitemap lastmod of pages without their own date. */
  lastUpdated: '2026-12-16',
  /** "Last updated" date printed on the Privacy Policy, Terms of Service and Policies pages. */
  legalUpdated: '2026-12-14',
};

export type Site = typeof site;
