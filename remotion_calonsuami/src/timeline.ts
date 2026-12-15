// Timeline video "calon suami pecandu PMO" (VO_12): 22 beat storyboard (1 kalimat = 1 ilustrasi utama) + word-level Whisper small (data/words.json, ejaan = naskah;
// scripts/build_words.py, scripts/build_timeline.py). Durasi video = durasi BGM PERSIS: BGM_12.m4a 122,508 dtk (ffprobe) -> 3675 frame.
// VO (121,835 dtk) mulai frame 0; setelah VO selesai frame terakhir ditahan sampai BGM habis.
import WORDS_JSON from '../data/words.json';
import BEATS_JSON from '../data/beats.json';

export const FPS_T = 30;
export const BGM_DURATION = 122.508005;                            // ffprobe public/bgm.m4a
export const VO_DURATION = 121.835011;                            // ffprobe public/voiceover.m4a
export const TOTAL_FRAMES = Math.round(BGM_DURATION * FPS_T);  // 3675
export const VO_FRAMES = Math.round(VO_DURATION * FPS_T);      // 3655
export const END_DURATION = TOTAL_FRAMES / FPS_T;

export type Word = {w: string; s: number; e: number};
export const WORDS = WORDS_JSON as Word[];
export type Section = 'IN' | 'OUT' | 'F1' | 'F2' | 'F3' | 'END';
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
  IN: [0, beatF(2)], OUT: [beatF(2), beatF(3)], F1: [beatF(3), beatF(9)], F2: [beatF(9), beatF(16)],
  F3: [beatF(16), beatF(21)], END: [beatF(21), TOTAL_FRAMES],
} as const;
