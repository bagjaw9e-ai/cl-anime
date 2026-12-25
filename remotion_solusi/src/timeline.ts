// Timeline "menikah bukan solusi" (VO_17): 26 kalimat storyboard, word-level Whisper small (data/words.json, ejaan = naskah).
// Durasi video = durasi BGM_17.m4a PERSIS: 120,72 dtk (ffprobe) → 3622 frame @30. VO 120,511 dtk mulai frame 0, kata terakhir selesai 120,28 dtk;
// setelah itu frame ditahan sampai BGM habis.
import WORDS_JSON from '../data/words.json';
import BEATS_JSON from '../data/beats.json';
export const FPS_T = 30;
export const BGM_DURATION = 120.72;
export const VO_DURATION = 120.510998;
export const TOTAL_FRAMES = Math.round(BGM_DURATION * FPS_T); // 3622
export const VO_END_F = Math.round(120.28 * FPS_T);           // 3608
export type Word = {w: string; s: number; e: number};
export type Phase = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
export const WORDS = WORDS_JSON as Word[];
type Raw = {id: number; ph: Phase; w0: number; w1: number; start: number; text: string};
export const BEATS = (BEATS_JSON as Raw[]).map((b, i, a) => ({...b, f0: Math.round(b.start * FPS_T), f1: i + 1 < a.length ? Math.round(a[i + 1].start * FPS_T) : TOTAL_FRAMES}));
export type Beat = (typeof BEATS)[number];
/** kostum: baju pengantin HANYA di kalimat 1-3, setelah itu hoodie navy & dress kuning */
export const WEDDING_END_F = BEATS[3].f0;
export const B = (id: number, off = 0) => BEATS[id - 1].f0 + off;
export const E = (id: number, off = 0) => BEATS[id - 1].f1 + off;
export const beatAt = (f: number) => BEATS.filter((b) => b.f0 <= f).pop() ?? BEATS[0];
const nrm = (w: string) => w.replace(/[^\w-]/g, '').toLowerCase();
/** frame mulai kata ke-n di kalimat (sinkron animasi ke kata kunci) */
export const W = (beat: number, w: string, nth = 0) => {
  const b = BEATS[beat - 1], hit = WORDS.slice(b.w0, b.w1).filter((x) => nrm(x.w) === w.toLowerCase())[nth];
  if (!hit) throw new Error(`kata "${w}" #${nth} tidak ada di kalimat ${beat}`);
  return Math.round(hit.s * FPS_T);
};
