// Timeline video "diguyur dopamin" (vo_14): 19 beat 👍 storyboard + word-level Whisper small (data/words.json, ejaan = yang diucapkan;
// celetukan pewawancara dari jejak pitch; scripts/build_words.py, scripts/build_timeline.py).
// Durasi video = durasi BGM PERSIS: BGM_14.m4a 67,570 dtk (ffprobe) -> 2027 frame (round, 30 fps). VO (67,48 dtk, ucapan terakhir 67,00) mulai
// frame 0; setelah VO selesai dunia DITAHAN di frame VO_END_F sampai BGM habis.
import WORDS_JSON from '../data/words.json';
import BEATS_JSON from '../data/beats.json';

export const FPS_T = 30;
export const BGM_DURATION = 67.57;                                // ffprobe public/bgm.m4a
export const VO_DURATION = 67.477;                                // ffprobe public/voiceover.m4a
export const TOTAL_FRAMES = Math.round(BGM_DURATION * FPS_T);     // 2027
export const VO_END_F = Math.round(67.0 * FPS_T);                 // 2010: kata terakhir "tadi" selesai -> frame dunia ditahan
export const END_DURATION = TOTAL_FRAMES / FPS_T;

export type Word = {w: string; s: number; e: number};
export const WORDS = WORDS_JSON as Word[];
export type Section = 'ONE' | 'F1' | 'F2' | 'F3' | 'F4';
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
// batas bagian (frame). ONE SHOT = beat 1: IN (zoom in) sampai kata "melakukan" ke-2, lalu OUT (zoom out) — kontinu tanpa cut.
export const IN_END_F = wordInBeat(1, 'melakukan', 1);
export const SECTION_F = {
  ONE: [0, beatF(2)], IN: [0, IN_END_F], OUT: [IN_END_F, beatF(2)], F1: [beatF(2), beatF(6)], F2: [beatF(6), beatF(11)],
  F3: [beatF(11), beatF(16)], F4: [beatF(16), TOTAL_FRAMES],
} as const;
