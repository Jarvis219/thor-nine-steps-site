import type { ImageMetadata } from 'astro';

/**
 * The videos on YouTube. `id` is the part after "watch?v="; a video with id null is not shown anywhere, and while
 * the trailer has none the Media page is not linked either. Pictures: src/videos/<slug>.jpg (1280x720; not under
 * src/assets, which the game import replaces). Shorten or lengthen a video: change `seconds` with it.
 */
export interface Video {
  slug: string;
  id: string | null;
  title: string;
  text: string;
  alt: string;
  seconds: number;
  /** Guide article (src/content/guide/<id>.md) the video is shown in. */
  guide?: string;
}

export const uploaded = '2026-12-24';

export const videos: Video[] = [
  { slug: 'trailer', id: 'qEvd6P61sN0', title: 'Official trailer', seconds: 50, text: 'A cold storm falls on Midgard, and Thor comes with empty hands.', alt: 'Thor raises Mjölnir into the lightning in the dwarf forge' },
  { slug: 'twelve-chapters', id: 'HRx7WqClByw', title: 'Twelve chapters', seconds: 28, text: 'Every land of the game, from Raven Bay to the last nine steps.', alt: 'Thor in his red cloak fights in the Citadel of Illusions' },
  { slug: 'the-hammer', id: 'CgPQhnJulug', title: 'The hammer', seconds: 24, text: 'Forged under the mountain, stolen in the night, won back from Thrym.', alt: 'Thor strikes Thrym, King of the Frost Giants, with Mjölnir' },
  { slug: 'two-forms', id: 'eci8vLE4Hog', title: 'Two forms, two looks', seconds: 17, text: 'With the hammer or bare-handed, and in the cloak of the full game.', alt: 'Thor swings the hammer at two ore golems and a golden boar' },
  { slug: 'boss-hrim', id: '5FmzyLeYuPE', title: 'Boss: Hrim, the Frost Giant', seconds: 15, text: 'Chapter 1. Thor fights him bare-handed.', alt: 'Thor punches Hrim, the Frost Giant, in a snowstorm' },
  { slug: 'boss-thrym', id: 'yrbGgY1Hz7c', title: 'Boss: Thrym, King of the Frost Giants', seconds: 15, text: 'Chapter 3. The fight for the stolen hammer.', alt: 'Thor strikes Thrym in his hall of ice' },
  { slug: 'boss-fenrir', id: 'n6IE8XXowp8', title: 'Boss: Fenrir Unbound', seconds: 15, text: 'Chapter 9. The wolf has slipped his chain.', alt: 'Thor in his cloak stands under the jaws of Fenrir' },
  { slug: 'guide-controls', id: '9mBjqfo3aHs', guide: 'controls', title: 'The controls', seconds: 19, text: 'Stick, jump, dash, attack and Storm Strike on the touch screen.', alt: 'The on-screen stick and buttons, the stick ringed in gold' },
  { slug: 'guide-skills', id: 'Dj4OZ2rLj9Q', guide: 'skills', title: 'The hammer and the skills', seconds: 21, text: 'Which button does what, from the throw to God of Thunder.', alt: 'Thunder Pulse strikes a ring of foes, its button ringed in gold' },
  { slug: 'guide-bosses', id: 'h-gnYyhy_WE', guide: 'bosses', title: 'Boss tips', seconds: 28, text: 'Health, posture, the dash and the danger of each arena.', alt: 'Thor strikes the staggered Hrungnir' },
  { slug: 'guide-side-tasks', id: 'b7sHyrSmFRE', guide: 'side-tasks', title: 'The five side tasks', seconds: 26, text: 'Gather, free, read, hunt and open: what every map asks for.', alt: 'Thor breaks the rubble over a trapped villager' },
  { slug: 'guide-training', id: 'I4o0j2j9loI', guide: 'training', title: 'Training and rune charms', seconds: 24, text: 'Strengths, skill ranks and the three charms Thor can wear.', alt: 'The Training page, with the ranks of Thunder Pulse' },
];

const posters = import.meta.glob<{ default: ImageMetadata }>('../videos/*.jpg', { eager: true });
export const poster = (v: Video): ImageMetadata => {
  const m = posters[`../videos/${v.slug}.jpg`];
  if (!m) throw new Error(`Missing picture: src/videos/${v.slug}.jpg`);
  return m.default;
};

/** `astro dev` shows the videos that are not uploaded yet, so that the pages can be looked at before. */
export const shown = videos.filter((v) => v.id || import.meta.env.DEV);
export const trailer = shown.find((v) => v.slug === 'trailer') ?? null;
export const length = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
