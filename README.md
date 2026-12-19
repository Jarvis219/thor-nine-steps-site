# THOR: NINE STEPS — website

The public website of the mobile game THOR: NINE STEPS. A static [Astro](https://astro.build) site: no client
framework, content in Markdown and JSON. Small vanilla scripts enhance the mobile menu, the chapters carousel and
the gallery lightbox on the landing page; every page reads and links without JavaScript.

## Run and build

Needs Node 22.12 or newer (Node 24 recommended) and pnpm.

```sh
pnpm install
pnpm dev          # http://localhost:4321/
pnpm build        # writes dist/
pnpm check:dist   # checks dist/: links, one <h1>, titles, descriptions, canonicals, JSON-LD, og:image files
pnpm preview      # serves dist/ locally
pnpm check        # TypeScript / Astro diagnostics
```

Run `pnpm build && pnpm check:dist` before every deploy.

## Configuration: `src/config/site.ts`

Everything site-wide lives in this one file.

| Key | Meaning |
|---|---|
| `url`, `base` | Where the site is served. Canonicals, sitemap, RSS, Open Graph URLs and robots.txt derive from them. A custom domain is a one-line change of `url`. |
| `developer` | Name in the copyright line, legal pages and JSON-LD. |
| `supportEmail` | `null` shows "A contact address will be published here when the game launches." on Support, Policies, Privacy and Terms. |
| `appStoreUrl`, `googlePlayUrl` | `null` shows "Coming soon" badges. When both are set, the badges become links and the share pictures drop "Coming soon". |
| `releaseDate` | `"YYYY-MM-DD"` or `null` ("coming soon"). |
| `country` | Governing law in the Terms; `null` uses neutral wording. |
| `lastUpdated`, `legalUpdated` | Sitemap `lastmod` for general pages; "Last updated" on the legal pages and their sitemap `lastmod`. |

Internal links and asset URLs go through `href()` in `src/lib/url.ts`. Links inside Markdown are written
root-relative (`/guide/skills/`), which is correct while `base` is `/`.

## Add a news post

Create `src/content/news/<slug>.md`:

```md
---
title: 'Update 1.1: New Hunts'
description: One or two sentences, 140–160 characters, used as the meta description and on cards.
date: 2027-01-20
image: screens/boss_fenrir.jpg      # path under src/assets
imageAlt: Thor battles the wolf Fenrir in the snow
imagePosition: 50% 50%              # optional focus of the picture
tags: [Update]                      # Announcement, Update, Devlog, Guide or Myth
---

Text in Markdown. Link to other pages like [the chapters](/chapters/).
```

The post then appears on `/news/`, in the landing page's "Latest news", in `feed.xml` and the sitemap, and gets
its own share picture. The two starter posts are drafts: check their text and dates.

## Add a guide article

Create `src/content/guide/<slug>.md` with `title`, `description`, `order`, `date`, `updated`, `image`
(see `src/content.config.ts` for all fields). `## Headings` become the table of contents. The optional
`data:` field appends a block built from the game data (`controls`, `skills`, `training`, `side-tasks`, `bosses`).

## Game data and art

`src/data/content.json` and `src/assets/` are exported from the game. Chapters, bosses, skills, foes, side tasks,
training and controls are all read from them (`src/lib/game.ts`): do not edit names or numbers by hand.

To re-import after the game changes:

```sh
# in the game repo
python3 tools/export_web.py
# in this repo (default path: ../thor-nine-steps)
pnpm import:game            # or: node scripts/import-game-data.mjs /path/to/thor-nine-steps
pnpm build && pnpm check:dist
```

Copy that is not in the data (boss one-liners, FAQ, legal text) is in `src/lib/game.ts` (`bossLines`),
`src/data/faq.ts` and the pages under `src/pages/`.

## Share pictures (og:image)

`src/lib/og.ts` renders one 1200×630 JPEG per page type at build time (`dist/og/*.jpg`) with satori and sharp,
using the site's own fonts and the game art: home, chapters, one per chapter, story, guide (one per article),
news (one per post).

## Deploy on Vercel

1. Import the repository in Vercel. Framework preset: **Astro**. Package manager: pnpm (detected from
   `pnpm-lock.yaml`). Build command `pnpm build`, output directory `dist`.
2. Enable **Web Analytics** in the project's dashboard (Analytics tab). The site already includes the
   `@vercel/analytics` component in `src/layouts/Base.astro`; it only sends data on Vercel.
3. After the project exists, set `url` in `src/config/site.ts` to the real address (or custom domain) and redeploy.

`vercel.json` turns on trailing slashes so served URLs match the canonicals. The output is fully static: no
adapter and no functions.

## Privacy

The site sets no cookies and has no forms, ads or third-party scripts other than Vercel Web Analytics
(cookieless, aggregated page views). Fonts are self-hosted. If that changes, update `src/pages/privacy.astro`.

## Before launch

- Fill `supportEmail`, store URLs, `releaseDate` and `country` in `src/config/site.ts`.
- Add the FAQ answer about ads and purchases in `src/data/faq.ts` (left out until the release model is decided).
- Have the Privacy Policy, Terms and fan-content rules read by someone with legal training. They are public and
  indexed on purpose (the owner, 2026-12-16): the App Store and the game's Credits link to them, so keeping them out
  of search would hide nothing. Their text matches the game as of that day; no lawyer has read it.
- The game's Credits screen opens `/support/`, `/privacy/` and `/terms/`: point it at the final domain.
