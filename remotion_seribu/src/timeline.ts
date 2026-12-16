// Timeline video "seribu adegan" (vo_13): 27 potongan storyboard + word-level Whisper small (data/words.json, ejaan = yang diucapkan;
// scripts/build_words.py, scripts/build_timeline.py). Durasi video = durasi VO PERSIS: vo_13.m4a 93,950 dtk (ffprobe) -> 2819 frame (ceil, 30 fps).
// TANPA BGM. VO mulai frame 0.
import WORDS_JSON from '../data/words.json';
import BEATS_JSON from '../data/beats.json';

export const FPS_T = 30;
export const VO_DURATION = 93.95;                                 // ffprobe public/voiceover.m4a
export const TOTAL_FRAMES = Math.ceil(VO_DURATION * FPS_T);      // 2819
export const END_DURATION = TOTAL_FRAMES / FPS_T;

export type Word = {w: string; s: number; e: number};
export const WORDS = WORDS_JSON as Word[];
export type Section = 'IN' | 'OUT' | 'F1' | 'F2' | 'F3' | 'F4';
type RawBeat = {id: number; sec: Section; w0: number; w1: number; start: number; text: string};

const RAW = BEATS_JSON as RawBeat[];
export const BEATS = RAW.map((b, i, a) => {
  const end = i + 1 < a.length ? a[i + 1].start : END_DURATION;
  return {...b, end, f0: Math.round(b.start * FPS_T), f1: i + 1 < a.length ? Math.round(end * FPS_T) : TOTAL_FRAMES};
});
export type Beat = (typeof BEATS)[number];
export const beatF = (id: number, off = 0) => BEATS[id - 1].f0 + off;
export const beatAt = (f: number) => BEATS.filter((b) => b.f0 <= f).pop() ?? BEATS[0];
const nrm = (w: string) => w.replace(/[^\w-]/g, '').toLowerCase();
// frame kata ke-n di dalam beat (sinkron animasi ke kata kunci)
export const wordInBeat = (beat: number, w: string, nth = 0) => {
  const b = BEATS[beat - 1];
  const hits = WORDS.slice(b.w0, b.w1).filter((x) => nrm(x.w) === w.toLowerCase());
  if (!hits[nth]) throw new Error(`kata "${w}" tidak ada di beat ${beat}`);
  return Math.round(hits[nth].s * FPS_T);
};
export const wordEndInBeat = (beat: number, w: string, nth = 0) => {
  const b = BEATS[beat - 1];
  const hits = WORDS.slice(b.w0, b.w1).filter((x) => nrm(x.w) === w.toLowerCase());
  if (!hits[nth]) throw new Error(`kata "${w}" tidak ada di beat ${beat}`);
  return Math.round(hits[nth].e * FPS_T);
};
// batas bagian (frame)
export const SECTION_F = {
  IN: [0, beatF(2)], OUT: [beatF(2), beatF(3)], F1: [beatF(3), beatF(10)], F2: [beatF(10), beatF(15)],
  F3: [beatF(15), beatF(25)], F4: [beatF(25), TOTAL_FRAMES],
} as const;
