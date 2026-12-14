import { abs } from './url';
/** Absolute URL of a generated share picture: /og/<key>.jpg (built by src/pages/og/[key].jpg.ts). */
export const ogUrl = (key: string) => abs(`/og/${key}.jpg`);
