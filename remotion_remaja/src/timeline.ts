// Timeline video "sejak remaja" (VO_15): 42 beat storyboard + word-level Whisper small (data/words.json, ejaan = naskah;
// scripts/transcribe.py → build_words.py → build_timeline.py).
// Durasi video = durasi BGM PERSIS: BGM_15.m4a 109,668 dtk (ffprobe) -> 3290 frame (30 fps). VO (109,11 dtk, kata terakhir selesai 108,74)
// mulai frame 0; setelah VO selesai dunia DITAHAN di frame VO_END_F sampai BGM habis (baterai bertangan tetap jalan ke 100%).
import WORDS_JSON from '../data/words.json';
import BEATS_JSON from '../data/beats.json';

export const FPS_T = 30;
export const BGM_DURATION = 109.668005;                                // ffprobe public/bgm.m4a
export const VO_DURATION = 109.11;                                // ffprobe public/voiceover.m4a
export const TOTAL_FRAMES = Math.round(BGM_DURATION * FPS_T);     // 3290
export const VO_END_F = Math.round(108.74 * FPS_T);               // 3262: kata terakhir "coli" selesai -> frame dunia ditahan
export const END_DURATION = TOTAL_FRAMES / FPS_T;

export type Word = {w: string; s: number; e: number};
export const WORDS = WORDS_JSON as Word[];
export type Section = 'ONE' | 'J1' | 'J2' | 'J3';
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
// batas bagian (frame). ONE SHOT = beat 1 (IN, zoom in) + beat 2 (OUT, zoom out) — satu section kontinu tanpa cut.
export const IN_END_F = beatF(2);
export const SECTION_F = {
  ONE: [0, beatF(3)], IN: [0, beatF(2)], OUT: [beatF(2), beatF(3)], J1: [beatF(3), beatF(14)], J2: [beatF(14), beatF(28)], J3: [beatF(28), TOTAL_FRAMES],
} as const;
