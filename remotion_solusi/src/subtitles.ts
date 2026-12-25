// SUBTITLE: maks 3 kata di layar (data/subs.json), tanpa tanda baca & emoji, sensor cr*t / on*ni / bok*p / p*rnogr*fi. 2 baris otomatis bila lebar > 820 px (components/Subtitle.tsx).
// TEKS POIN PENTING (💬 storyboard): data/keys.json, muncul tepat di kata kuncinya; selama tampil subtitle DISEMBUNYIKAN.
import SUBS_JSON from '../data/subs.json';
import KEYS_JSON from '../data/keys.json';
import {STK} from './theme';
import {FPS_T} from './timeline';
import {censor} from './utils/censor';
export type Chunk = {words: number[]; s: number; e: number};
export const CHUNKS = SUBS_JSON as Chunk[];
export type Key = {beat: number; text: string; s: number; e: number; color: keyof typeof STK; count: boolean};
export const KEYS = (KEYS_JSON as Key[]).map((k) => ({...k, f0: Math.round(k.s * FPS_T), f1: Math.round(k.e * FPS_T)}));
/** buang semua tanda baca dulu, baru sensor (bintang sensor satu-satunya simbol yang boleh) */
export const cleanWord = (w: string) => censor(w.replace(/-/g, ' ').replace(/[^\p{L}\p{N} ]/gu, '').trim());
export const keyAt = (f: number) => KEYS.find((k) => f >= k.f0 && f < k.f1);
export const chunkAt = (f: number) => {
  if (keyAt(f)) return undefined;
  const t = f / FPS_T; let cur: Chunk | undefined;
  for (const c of CHUNKS) if (c.s <= t + 0.03) cur = c;
  if (!cur || t > cur.e + 0.6) return undefined;
  // chunk yang kata-katanya sudah lewat di bawah poin penting tidak dimunculkan lagi
  return KEYS.some((k) => k.s <= cur!.s + 0.02 && k.e >= cur!.e - 0.05) ? undefined : cur;
};
