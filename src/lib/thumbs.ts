/**
 * The small round-topped pictures of the bosses (home page, boss guide, story page). Each is cut at build time to the
 * very frame it is shown in, at twice its size for sharp screens (src/pages/thumbs/[key].webp.ts): the whole painting,
 * several times wider than the frame for the hounds and the wolf, was being sent and cut by the browser.
 */
import type { Boss } from './game';
import { bosses } from './game';

/** Where a thumbnail is shown, and the frame's size there in CSS px. */
export const thumbFrames = { home: [76, 108], guide: [64, 84], story: [96, 120] } as const;
export type ThumbUse = keyof typeof thumbFrames;

const stem = (b: Boss) => b.image.replace(/^.*\//, '').replace(/\.\w+$/, '');

export const thumbKey = (b: Boss, use: ThumbUse) => `${stem(b)}-${use}`;
export const thumbPath = (b: Boss, use: ThumbUse) => `/thumbs/${thumbKey(b, use)}.webp`;

export const thumbKeys = () =>
  bosses.flatMap((b) => (Object.keys(thumbFrames) as ThumbUse[]).map((use) => ({ key: thumbKey(b, use), boss: b, use })));
