// Timeline video "onani malam 3D" (VO_11): 42 beat storyboard + word-level Whisper small (data/words.json, ejaan = naskah;
// scripts/build_words.py, scripts/build_timeline.py). Durasi video = durasi BGM PERSIS: bgm_11.m4a 110,109 dtk (ffprobe) -> 3303 frame.
// VO (109,923 dtk) mulai frame 0; setelah VO selesai frame terakhir ditahan sampai BGM habis.
import WORDS_JSON from '../data/words.json';
import BEATS_JSON from '../data/beats.json';

export const FPS_T = 30;
export const BGM_DURATION = 110.109002;                         // ffprobe public/bgm.m4a
export const VO_DURATION = 109.922993;                          // ffprobe public/voiceover.m4a
export const TOTAL_FRAMES = Math.round(BGM_DURATION * FPS_T);  // 3303
export const VO_FRAMES = Math.round(VO_DURATION * FPS_T);      // 3298
export const END_DURATION = TOTAL_FRAMES / FPS_T;

export type Word = {w: string; s: number; e: number};
export const WORDS = WORDS_JSON as Word[];
export type Section = 'HOOK' | 'ONE' | 'F1' | 'F2' | 'F3' | 'F4' | 'F5' | 'F6';
type RawBeat = {id: number; sec: Section; w0: number; w1: number; start: number; text: string};

const RAW = BEATS_JSON as RawBeat[];
export const BEATS = RAW.map((b, i, a) => {
  const end = i + 1 < a.length ? a[i + 1].start : END_DURATION;
  return {...b, end, f0: Math.round(b.start * FPS_T), f1: i + 1 < a.length ? Math.round(end * FPS_T) : TOTAL_FRAMES};
});
export type Beat = (typeof BEATS)[number];
export const beatF = (id: number, off = 0) => BEATS[id - 1].f0 + off;
export const beatEnd = (id: number) => BEATS[id - 1].f1;
export const beatAt = (f: number) => BEATS.filter((b) => b.f0 <= f).pop() ?? BEATS[0];
const normW = (w: string) => w.replace(/[^\w-]/g, '').toLowerCase();
// frame kata ke-n di dalam beat (sinkron animasi ke kata kunci)
export const wordInBeat = (beat: number, w: string, nth = 0) => {
  const b = BEATS[beat - 1];
  const hits = WORDS.slice(b.w0, b.w1).filter((x) => normW(x.w) === w.toLowerCase());
  if (!hits[nth]) throw new Error(`kata "${w}" tidak ada di beat ${beat}`);
  return Math.round(hits[nth].s * FPS_T);
};
// batas bagian (frame)
export const SECTION_F = {
  HOOK: [0, beatF(4)], ONE: [beatF(4), beatF(5)], F1: [beatF(5), beatF(13)], F2: [beatF(13), beatF(21)],
  F3: [beatF(21), beatF(29)], F4: [beatF(29), beatF(34)], F5: [beatF(34), beatF(39)], F6: [beatF(39), TOTAL_FRAMES],
} as const;
