// Timeline video "sebelum tidur" (VO_7): 49 beat storyboard + word-level Whisper small (data/words.json, ejaan = naskah;
// scripts/build_words.py, scripts/build_timeline.py). Durasi video = durasi BGM_7.m4a PERSIS (ffprobe 133,329 dtk -> 4000 frame
// = 133,333 dtk, selisih < 1 frame). VO mulai frame 0 (kata terakhir "primer." selesai ±132,56 dtk, file VO 133,05 dtk);
// setelah VO selesai frame terakhir ditahan sampai BGM habis.
import WORDS_JSON from '../data/words.json';
import BEATS_JSON from '../data/beats.json';

export const FPS_T = 30;
export const BGM_DURATION = 133.329;                          // ffprobe public/bgm.m4a
export const TOTAL_FRAMES = Math.round(BGM_DURATION * FPS_T); // 4000
export const VO_DURATION = 133.05;                            // ffprobe public/voiceover.m4a
export const VO_FRAMES = Math.round(VO_DURATION * FPS_T);     // 3992
export const END_DURATION = TOTAL_FRAMES / FPS_T;

export type Word = {w: string; s: number; e: number};
export const WORDS = WORDS_JSON as Word[];
export type Section = 'HOOK' | 'ONESHOT' | 'F1' | 'F2' | 'F3';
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
  HOOK: [0, beatF(4)], ONESHOT: [beatF(4), beatF(6)], F1: [beatF(6), beatF(20)], F2: [beatF(20), beatF(38)], F3: [beatF(38), TOTAL_FRAMES],
} as const;
