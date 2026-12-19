# Draft news posts (not published)

The 30 posts in `drafts/news/` are written but **not on the site**: the news collection only reads
`src/content/news/*.md`, so nothing in this folder is built, listed, put in the RSS feed or the sitemap.

They wait for the App Store release, then go out a few at a time (two or three a week) so the site keeps
getting fresh pages.

## Publishing one post

1. Move the file: `git mv drafts/news/<slug>.md src/content/news/<slug>.md`. The file name becomes the URL
   (`/news/<slug>/`), so keep it.
2. Set `date:` to the day it goes out (every draft has the placeholder `2027-01-01`).
3. Read it once more against the game as it is that day (prices, chapters, skills, settings).
4. `pnpm build && pnpm check:dist`, then commit and push.

Before the first post: set `appStoreUrl` and `releaseDate` in `src/config/site.ts`.
The launch post (`thor-nine-steps-out-now`) has no App Store link in its text: add it by hand on launch day.
The share pictures say "Coming soon" until both store links are set; with only the App Store link, check them.
The launch posts only speak of iPhone and iPad; add Google Play when the Android version is out.

## Suggested order

Launch first, then a chapter post and a myth or tips post in turn. A post that links to another news
post comes after it; the order below keeps that (for example `chapter-2-the-forging-of-mjolnir` links to
`mjolnir-thors-hammer`). If you change the order, check with `grep -o '(/news/[a-z0-9-]*/)' drafts/news/*.md`.

Tags: launch posts are Announcement, chapter and myth posts are Myth, tips are Guide. The /news/ filter shows
the Guide and Myth buttons only once a post with that tag is published.

| # | File | Tag | Kind |
|---|---|---|---|
| 1 | thor-nine-steps-out-now | Announcement | Launch day |
| 2 | free-chapters-one-purchase-no-ads | Announcement | Price |
| 3 | a-norse-mythology-action-game | Announcement | What the game is |
| 4 | beginner-tips | Guide | Tips |
| 5 | chapter-1-thunder-over-midgard | Myth | Chapter |
| 6 | who-is-thor-norse-god-of-thunder | Myth | Myth |
| 7 | mjolnir-thors-hammer | Myth | Myth + play |
| 8 | chapter-2-the-forging-of-mjolnir | Myth | Chapter |
| 9 | chapter-3-the-thief-of-the-hammer | Myth | Chapter |
| 10 | offline-game-no-internet-needed | Announcement | Offline |
| 11 | which-rune-charms-to-wear | Guide | Tips |
| 12 | chapter-4-the-heart-of-stone | Myth | Chapter |
| 13 | giants-of-norse-mythology | Myth | Myth |
| 14 | chapter-5-the-citadel-of-illusions | Myth | Chapter |
| 15 | how-to-earn-silver-and-rune-shards | Guide | Tips |
| 16 | chapter-6-the-serpent-around-the-world | Myth | Chapter |
| 17 | the-nine-realms-of-norse-mythology | Myth | Myth |
| 18 | loki-friend-and-foe | Myth | Myth |
| 19 | chapter-7-the-death-of-the-light | Myth | Chapter |
| 20 | every-boss-in-thor-nine-steps | Myth | Myth |
| 21 | chapter-8-the-gate-of-the-dead | Myth | Chapter |
| 22 | awakened-skills-rank-three | Guide | Tips |
| 23 | playing-with-a-gamepad | Guide | Controls |
| 24 | chapter-9-three-winters-without-a-summer | Myth | Chapter |
| 25 | the-people-thor-meets | Myth | Characters |
| 26 | chapter-10-the-fire-of-muspelheim | Myth | Chapter |
| 27 | rage-and-god-of-thunder | Guide | Tips |
| 28 | chapter-11-the-fall-of-asgard | Myth | Chapter |
| 29 | what-is-ragnarok | Myth | Myth |
| 30 | chapter-12-the-last-nine-steps | Myth | Chapter |

The chapter posts tell the myth and what is in the map; they do not give away boss fights or the ending
beyond what the old poems already say.
