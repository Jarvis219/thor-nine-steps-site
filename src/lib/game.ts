/**
 * Typed access to src/data/content.json (exported from the game by tools/export_web.py).
 * Everything shown about chapters, bosses, skills, foes, side tasks, training and controls comes from here.
 */
import raw from '../data/content.json';

export type TaskKind = 'gather' | 'rescue' | 'read' | 'hunt' | 'chests';
export interface SideTask { kind: TaskKind; name: string; count: number; silver: number }
/** `motion`: the foe walking or hovering, a looping picture drawn at that size. */
export interface Foe { id: string; name: string; image: string; motion?: { file: string; width: number; height: number } }
export interface Chapter {
  number: number; slug: string; url: string; title: string; story: string; objective: string; boss: string;
  grantsHammer: boolean; skillLearned: string | null; questGiver: string;
  sideTasks: SideTask[]; foes: Foe[]; images: { art: string; card: string; giver: string };
}
/** `motion`: the boss standing and breathing, a looping picture drawn at that size. */
export interface Boss { chapter: number; name: string; image: string; motion?: { file: string; width: number; height: number } }
export interface Skill { name: string; slug: string; what: string; learnedBy: string; images: { hammer: string; fist: string } }
export interface Training { name: string; what: string; icon: string }
export interface Control { name: string; what: string }
export interface Rune { name: string; what: string; icon: string }

export const chapters = raw.chapters as Chapter[];
export const bosses = raw.bosses as Boss[];
export const skills = raw.skills as Skill[];
export const training = raw.training as Training[];
export const controls = raw.controls as Control[];
/** The twelve rune charms Brokkr sells (the game's D178); empty in an export older than them. */
export const runes = ((raw as { runes?: Rune[] }).runes ?? []) as Rune[];

/** Boss lines from the web brief (landing copy), by chapter. */
export const bossLines: Record<number, string> = {
  1: 'The first giant down the mountain.',
  2: 'Iron and stone that will not stop.',
  3: 'He stole the hammer and wants a bride.',
  4: 'A giant with a whetstone and a grudge.',
  5: 'No one has ever thrown her.',
  6: 'The first meeting, out on the open sea.',
  7: 'It swallowed the sun.',
  8: "The hound at Hel's gate.",
  9: 'The wolf no chain can hold.',
  10: 'A mountain of fire with a burning sword.',
  11: 'The handmaid, without the veil.',
  12: 'The last meeting, at the end of the world.',
};

export const pad2 = (n: number) => String(n).padStart(2, '0');
export const chapterByNumber = (n: number) => chapters.find((c) => c.number === n)!;
export const bossOf = (c: Chapter) => bosses.find((b) => b.chapter === c.number)!;
/** "Hrim, the Frost Giant" -> "Hrim" (used on cards). */
export const shortName = (name: string) => name.split(',')[0].trim();
export const firstSentence = (text: string) => {
  const m = text.match(/^.*?[.!?](?=\s|$)/);
  return m ? m[0] : text;
};

/** Where the head is, across a wide boss picture (CSS object-position), for the small frames that crop it. */
export const bossFocus = (b: Boss): string => `${({ 2: 33, 8: 0, 9: 0, 11: 13 } as Record<number, number>)[b.chapter] ?? 50}% 12%`;

/** The distinct boss drawings. Jörmungandr guards chapters 6 and 12, drawn anew and scarred for the second. */
export const uniqueBosses: Boss[] = bosses.filter((b, i) => bosses.findIndex((o) => o.image === b.image) === i);

/** Chapter a skill is learned in, read from its own "learnedBy" sentence; null when it is not tied to one. */
export const skillChapter = (s: Skill): Chapter | null => {
  const m = s.learnedBy.match(/chapter (\d+)/i);
  return m ? chapterByNumber(Number(m[1])) ?? null : null;
};
/** The skill a chapter teaches (its skillLearned), as a list for rendering. */
export const skillsOfChapter = (c: Chapter): Skill[] => skills.filter((s) => s.name === c.skillLearned);

const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
/** 7 -> "seven" (falls back to digits). Use for counts in copy so they follow the data. */
export const numberWord = (n: number) => words[n] ?? String(n);
export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** "seven thunder skills", from the data. */
export const skillCountPhrase = `${numberWord(skills.length)} thunder skills`;

export const skillIcon = (s: Skill, form: 'hammer' | 'fist' = 'hammer') => `skills/${s.slug}_${form}_icon.png`;

export const taskMeta: Record<TaskKind, { label: string; verb: string; icon: string; accent: string; glow: string }> = {
  gather: { label: 'Gather', verb: 'to find', icon: 'item', accent: '#F2C27A', glow: 'rgba(242,194,122,0.35)' },
  rescue: { label: 'Rescue', verb: 'to free', icon: 'rescue', accent: '#7FE3FF', glow: 'rgba(127,227,255,0.3)' },
  read: { label: 'Tablets', verb: 'to read', icon: 'tablet', accent: '#B9A3FF', glow: 'rgba(185,163,255,0.3)' },
  hunt: { label: 'Hunt', verb: 'to defeat', icon: 'hunt', accent: '#FF9A62', glow: 'rgba(255,154,98,0.3)' },
  chests: { label: 'Chests', verb: 'to open', icon: 'chest', accent: '#E8B64C', glow: 'rgba(232,182,76,0.3)' },
};
export const taskIcon = (c: Chapter, t: SideTask) => `icons/ch${pad2(c.number)}_${taskMeta[t.kind].icon}.png`;
export const taskCount = (t: SideTask) => `${t.count} ${taskMeta[t.kind].verb}`;

/** The foe a chapter's hunt task names ("Defeat Ore Golem" -> Ore Golem), if it is one of the chapter's foes. */
export const huntTarget = (c: Chapter): Foe | null => {
  const hunt = c.sideTasks.find((t) => t.kind === 'hunt');
  if (!hunt) return null;
  const name = hunt.name.replace(/^Defeat\s+/i, '').trim().toLowerCase();
  return c.foes.find((f) => f.name.toLowerCase() === name) ?? null;
};

export const totalFoes = new Set(chapters.flatMap((c) => c.foes.map((f) => f.id))).size;
export const chapterHref = (c: Chapter) => c.url;
