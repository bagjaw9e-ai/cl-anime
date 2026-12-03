// Timeline video promo "Stop PMO" (kbthan_story.m4a): 10 beat storyboard + word-level Whisper small (data/words.json, ejaan = naskah;
// scripts/build_words.py, scripts/build_timeline.py). TANPA BGM: durasi video = durasi VO + 1 dtk (frame CTA terakhir ditahan supaya
// "link di bio" kebaca). VO 14,681 dtk (ffprobe) -> 440 frame + 30 = 470 frame (15,667 dtk). VO mulai frame 0.
import WORDS_JSON from '../data/words.json';
import BEATS_JSON from '../data/beats.json';

export const FPS_T = 30;
export const VO_DURATION = 14.681;                            // ffprobe public/voiceover.m4a
export const VO_FRAMES = Math.round(VO_DURATION * FPS_T);     // 440
export const TOTAL_FRAMES = VO_FRAMES + FPS_T;                // 470 = VO + 1 dtk (tahan frame CTA)
export const END_DURATION = TOTAL_FRAMES / FPS_T;

export type Word = {w: string; s: number; e: number};
export const WORDS = WORDS_JSON as Word[];
export type Section = 'HOOK' | 'ONESHOT' | 'S1' | 'S2';
type RawBeat = {id: number; sec: Section; w0: number; w1: number; start: number; text: string};

const RAW = BEATS_JSON as RawBeat[];
export const BEATS = RAW.map((b, i, a) => {
  const end = i + 1 < a.length ? a[i + 1].start : END_DURATION;
  return {...b, end, f0: Math.round(b.start * FPS_T), f1: i + 1 < a.length ? Math.round(end * FPS_T) : TOTAL_FRAMES};
});
export type Beat = (typeof BEATS)[number];
export const beatF = (id: number, off = 0) => BEATS[id - 1].f0 + off;
export const beatAt = (f: number) => BEATS.filter((b) => b.f0 <= f).pop() ?? BEATS[0];
// frame kata ke-n di dalam beat (sinkron animasi ke kata kunci)
export const wordInBeat = (beat: number, w: string, nth = 0) => {
  const b = BEATS[beat - 1];
  const hits = WORDS.slice(b.w0, b.w1).filter((x) => x.w.replace(/[^\w-]/g, '').toLowerCase() === w.toLowerCase());
  if (!hits[nth]) throw new Error(`kata "${w}" tidak ada di beat ${beat}`);
  return Math.round(hits[nth].s * FPS_T);
};
// batas bagian (frame)
export const SECTION_F = {
  HOOK: [0, beatF(5)], ONESHOT: [beatF(5), beatF(6)], S1: [beatF(6), beatF(8)], S2: [beatF(8), TOTAL_FRAMES],
} as const;
