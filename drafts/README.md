# Draft news posts (not published)

The 210 posts in `drafts/news/` are written but **not on the site**: the news collection only reads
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

Launch first, then a chapter post and a myth or tips post in turn. Posts 31 to 90 (added 2026-12-23) go a figure, a
playing guide and a lore post in turn; the order keeps apart the pairs that tell neighbouring parts of one story
(Týr and Fenrir, Heimdall and the horn, Surtr and Muspelheim, Hermóðr and Niflheim, Valhalla and its offering). Posts 91 to 120 (added 2026-12-24) carry on the same way.
Posts 121 to 210 (added 2026-12-24) mix playing guides, myths, history and devlogs. The numbers are only a suggestion:
**the side task guides and boss guides of chapters 1 to 3 are best published in the first two weeks after the release**, when
players search for them, and the others of that kind (24 in all) soon after. They were written from the game of build 200: read them again
if a map, a boss or a skill changes. The boss guides that lean most on ledges and timing: the-golem, thrym, hrungnir,
the-devourer-of-light, fenrir, loki, jormungandr, the-midgard-serpent.

The posts link to one another freely. A link to a post that is still in this folder is shown as plain text on the site
(`src/pages/news/[slug].astro`), and turns into a link by itself in the build after that post is published, so the
order may be changed without breaking anything.

Each of the 210 has one subject of its own; where two touch, one tells it and the other gives two sentences and a link.
Keep that when editing: check with `grep -l "<name or episode>" drafts/news/*.md` before adding a story to a post.

Tags: launch posts are Announcement, chapter and myth posts are Myth, tips are Guide, making-of posts are Devlog. The /news/ filter shows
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
| 31 | odin-the-allfather | Myth | Figure |
| 32 | hammer-or-fists | Guide | Playing |
| 33 | asgard-home-of-the-gods | Myth | Lore |
| 34 | sif-and-her-golden-hair | Myth | Figure |
| 35 | thunder-dash-and-storm-jump | Guide | Playing |
| 36 | jotunheim-land-of-the-giants | Myth | Lore |
| 37 | heimdall-watchman-of-the-gods | Myth | Figure |
| 38 | charged-crush-and-thunder-pulse | Guide | Playing |
| 39 | niflheim-and-helheim | Myth | Lore |
| 40 | tyr-and-the-binding-of-fenrir | Myth | Figure |
| 41 | storm-anchor-guide | Guide | Playing |
| 42 | muspelheim-land-of-fire | Myth | Lore |
| 43 | baldr-the-shining-god | Myth | Figure |
| 44 | how-to-finish-every-side-task | Guide | Playing |
| 45 | midgard-the-world-of-men | Myth | Lore |
| 46 | frigg-queen-of-asgard | Myth | Figure |
| 47 | rune-stones-saving-and-returning | Guide | Playing |
| 48 | runes-and-rune-stones | Myth | Lore |
| 49 | hel-ruler-of-the-dead | Myth | Figure |
| 50 | rune-doors-and-tablets | Guide | Playing |
| 51 | poetic-edda-and-prose-edda | Myth | Lore |
| 52 | freyr-and-the-sword-he-gave-away | Myth | Figure |
| 53 | cracked-walls-and-hidden-chests | Guide | Playing |
| 54 | thor-of-the-myths-and-thor-of-the-films | Myth | Lore |
| 55 | magni-and-modi-thors-sons | Myth | Figure |
| 56 | boss-fight-tips | Guide | Playing |
| 57 | why-thursday-is-thors-day | Myth | Lore |
| 58 | thrud-thors-daughter | Myth | Figure |
| 59 | the-hunts-chapter-by-chapter | Guide | Playing |
| 60 | what-happens-after-ragnarok | Myth | Lore |
| 61 | thjalfi-and-roskva | Myth | Figure |
| 62 | what-to-train-first | Guide | Playing |
| 63 | how-to-pronounce-norse-names | Myth | Lore |
| 64 | hermod-and-the-ride-to-hel | Myth | Figure |
| 65 | valhallas-offering-explained | Guide | Playing |
| 66 | elli-old-age-who-wrestled-thor | Myth | Lore |
| 67 | hodr-the-blind-god | Myth | Figure |
| 68 | story-map-and-replaying-chapters | Guide | Playing |
| 69 | skoll-and-hati-the-wolves-that-chase-the-sun | Myth | Lore |
| 70 | brokkr-and-eitri-the-dwarf-smiths | Myth | Figure |
| 71 | touch-controls-tips | Guide | Playing |
| 72 | draugr-the-walking-dead | Myth | Lore |
| 73 | utgarda-loki-is-not-loki | Myth | Figure |
| 74 | foes-of-chapters-1-to-4 | Guide | Playing |
| 75 | dwarves-and-dark-elves-of-svartalfheim | Myth | Lore |
| 76 | hymir-and-the-cauldron | Myth | Figure |
| 77 | foes-of-chapters-5-to-8 | Guide | Playing |
| 78 | valhalla-odins-hall | Myth | Lore |
| 79 | jormungandr-the-midgard-serpent | Myth | Figure |
| 80 | foes-of-chapters-9-to-12 | Guide | Playing |
| 81 | yggdrasil-the-world-tree | Myth | Lore |
| 82 | fenrir-the-wolf | Myth | Figure |
| 83 | thors-family-tree | Myth | Myth |
| 84 | bifrost-the-rainbow-bridge | Myth | Lore |
| 85 | garmr-the-hound-of-hel | Myth | Figure |
| 86 | the-twelve-chapters-in-the-order-of-the-myths | Myth | Myth |
| 87 | gjallarhorn-heimdalls-horn | Myth | Lore |
| 88 | surtr-the-fire-giant | Myth | Figure |
| 89 | names-of-thor | Myth | Myth |
| 90 | thors-goats-belt-and-iron-gloves | Myth | Lore |
| 91 | throwing-and-recalling-the-hammer | Guide | Playing |
| 92 | freyja-goddess-of-love-and-war | Myth | Figure |
| 93 | ymir-and-the-making-of-the-world | Myth | Lore |
| 94 | thors-hammer-pendants | Myth | Lore |
| 95 | sleipnir-odins-eight-legged-horse | Myth | Figure |
| 96 | combos-and-heavy-blows | Guide | Playing |
| 97 | thor-and-geirrod | Myth | Myth |
| 98 | the-norns-urd-verdandi-skuld | Myth | Figure |
| 99 | berserkers-and-wolf-warriors | Myth | Lore |
| 100 | traps-and-hazards | Guide | Playing |
| 101 | idunn-and-the-apples-of-youth | Myth | Figure |
| 102 | the-number-nine-in-norse-myth | Myth | Lore |
| 103 | huginn-and-muninn-odins-ravens | Myth | Figure |
| 104 | posture-and-breaking-a-guard | Guide | Playing |
| 105 | aegir-and-ran-of-the-sea | Myth | Figure |
| 106 | how-people-worshipped-thor | Myth | Lore |
| 107 | njord-and-skadi | Myth | Figure |
| 108 | settings-worth-changing | Guide | Playing |
| 109 | thor-and-the-ferryman-harbard | Myth | Myth |
| 110 | naglfar-the-ship-of-nails | Myth | Lore |
| 111 | valkyries-choosers-of-the-slain | Myth | Figure |
| 112 | twelve-places-twelve-looks | Guide | Playing |
| 113 | the-mead-of-poetry | Myth | Myth |
| 114 | vidar-the-silent-god | Myth | Figure |
| 115 | the-war-of-the-aesir-and-the-vanir | Myth | Myth |
| 116 | small-details-you-may-miss | Guide | Playing |
| 117 | mimir-and-his-well | Myth | Figure |
| 118 | lokasenna-loki-insults-the-gods | Myth | Myth |
| 119 | is-it-a-metroidvania | Guide | Playing |
| 120 | the-binding-of-loki-and-sigyns-bowl | Myth | Myth |
| 121 | chapter-1-side-tasks-and-secrets | Guide | Playing |
| 122 | gungnir-odins-spear | Myth | Lore |
| 123 | sigurd-and-the-dragon-fafnir | Myth | Hero |
| 124 | devlog-why-thor-starts-without-mjolnir | Devlog | Making of |
| 125 | did-vikings-wear-horned-helmets | Myth | History |
| 126 | how-to-beat-hrim | Guide | Playing |
| 127 | bragi-god-of-poetry | Myth | Figure |
| 128 | angrboda-mother-of-monsters | Myth | Lore |
| 129 | chapter-2-side-tasks-and-secrets | Guide | Playing |
| 130 | draupnir-the-ring-that-drips-gold | Myth | Lore |
| 131 | andvaris-ring-and-the-otters-ransom | Myth | Hero |
| 132 | devlog-balancing-the-bosses | Devlog | Making of |
| 133 | thor-fishing-on-the-altuna-stone | Myth | History |
| 134 | how-to-beat-the-golem | Guide | Playing |
| 135 | ullr-god-of-the-bow-and-ski | Myth | Figure |
| 136 | chapter-3-side-tasks-and-secrets | Guide | Playing |
| 137 | sol-and-mani-sun-and-moon | Myth | Lore |
| 138 | brisingamen-freyjas-necklace | Myth | Lore |
| 139 | devlog-one-set-of-buttons-two-ways-to-fight | Devlog | Making of |
| 140 | brynhildr-the-sleeping-valkyrie | Myth | Hero |
| 141 | how-to-beat-thrym | Guide | Playing |
| 142 | viking-longships | Myth | History |
| 143 | forseti-god-of-justice | Myth | Figure |
| 144 | chapter-4-side-tasks-and-secrets | Guide | Playing |
| 145 | ask-and-embla-the-first-people | Myth | Lore |
| 146 | skidbladnir-and-hringhorni-ships-of-the-gods | Myth | Lore |
| 147 | devlog-making-every-blow-land | Devlog | Making of |
| 148 | gudrun-and-the-fall-of-the-gjukungs | Myth | Hero |
| 149 | how-to-beat-hrungnir | Guide | Playing |
| 150 | yule-the-norse-midwinter | Myth | History |
| 151 | chapter-5-side-tasks-and-secrets | Guide | Playing |
| 152 | vali-born-to-avenge-baldr | Myth | Figure |
| 153 | elves-of-norse-myth | Myth | Lore |
| 154 | devlog-how-foes-warn-you | Devlog | Making of |
| 155 | ratatoskr-the-squirrel | Myth | Lore |
| 156 | how-to-beat-elli | Guide | Playing |
| 157 | volund-the-smith | Myth | Hero |
| 158 | the-temple-at-uppsala | Myth | History |
| 159 | chapter-6-side-tasks-and-secrets | Guide | Playing |
| 160 | gefjon-who-ploughed-an-island | Myth | Figure |
| 161 | disir-and-fylgjur | Myth | Lore |
| 162 | devlog-light-and-dark-in-the-caves | Devlog | Making of |
| 163 | nidhoggr-the-dragon-under-the-tree | Myth | Lore |
| 164 | how-to-beat-jormungandr | Guide | Playing |
| 165 | starkadr-the-hero-thor-cursed | Myth | Hero |
| 166 | chapter-7-side-tasks-and-secrets | Guide | Playing |
| 167 | blot-the-norse-sacrifice | Myth | History |
| 168 | eir-the-healer | Myth | Figure |
| 169 | devlog-people-with-lives-of-their-own | Devlog | Making of |
| 170 | landvaettir-the-land-spirits | Myth | Lore |
| 171 | how-to-beat-the-devourer-of-light | Guide | Playing |
| 172 | the-roosters-of-ragnarok | Myth | Lore |
| 173 | hervor-and-the-sword-tyrfing | Myth | Hero |
| 174 | chapter-8-side-tasks-and-secrets | Guide | Playing |
| 175 | seidr-norse-magic | Myth | History |
| 176 | hoenir-the-silent-companion | Myth | Figure |
| 177 | devlog-the-storm-anchor-problem | Devlog | Making of |
| 178 | voluspa-the-seeress-speaks | Myth | Lore |
| 179 | how-to-beat-garmr | Guide | Playing |
| 180 | saehrimnir-the-boar-eaten-every-night | Myth | Lore |
| 181 | chapter-9-side-tasks-and-secrets | Guide | Playing |
| 182 | ragnar-lothbrok-in-the-sagas | Myth | Hero |
| 183 | snorri-sturluson | Myth | History |
| 184 | devlog-a-goal-that-folds-away | Devlog | Making of |
| 185 | nanna-baldrs-wife | Myth | Figure |
| 186 | how-to-beat-fenrir | Guide | Playing |
| 187 | havamal-odins-advice | Myth | Lore |
| 188 | freyjas-cats | Myth | Lore |
| 189 | chapter-10-side-tasks-and-secrets | Guide | Playing |
| 190 | bodvar-bjarki-the-bear-warrior | Myth | Hero |
| 191 | the-gosforth-cross | Myth | History |
| 192 | devlog-sound-of-thunder | Devlog | Making of |
| 193 | gullveig-burned-three-times | Myth | Figure |
| 194 | how-to-beat-surtr | Guide | Playing |
| 195 | vafthrudnismal-the-deadly-quiz | Myth | Lore |
| 196 | chapter-11-side-tasks-and-secrets | Guide | Playing |
| 197 | gullinbursti-and-hildisvini-the-golden-boars | Myth | Lore |
| 198 | helgi-and-sigrun | Myth | Hero |
| 199 | devlog-twelve-chapters-from-old-poems | Devlog | Making of |
| 200 | hnefatafl-the-viking-board-game | Myth | History |
| 201 | how-to-beat-loki | Guide | Playing |
| 202 | jord-the-earth-thors-mother | Myth | Figure |
| 203 | grimnismal-odin-between-two-fires | Myth | Lore |
| 204 | chapter-12-side-tasks-and-secrets | Guide | Playing |
| 205 | holmgang-the-viking-duel | Myth | History |
| 206 | viking-burials-ships-and-mounds | Myth | History |
| 207 | devlog-falling-and-getting-up-again | Devlog | Making of |
| 208 | viking-swords-with-names | Myth | History |
| 209 | how-to-beat-the-midgard-serpent | Guide | Playing |
| 210 | places-named-after-thor | Myth | History |

The chapter posts tell the myth and what is in the map; they do not give away boss fights or the ending
beyond what the old poems already say.
