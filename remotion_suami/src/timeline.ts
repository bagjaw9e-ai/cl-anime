// Timeline video "suami pengecut" (Main_VO_6): 29 beat storyboard + word-level Whisper small (data/words.json, ejaan = naskah;
// scripts/build_words.py, scripts/build_timeline.py). Durasi video = durasi BGM_6.m4a PERSIS (ffprobe 68,034 dtk -> 2041 frame).
// VO mulai frame 0 (kata terakhir "parah." selesai ±67,1 dtk, file VO 67,64 dtk); setelah VO selesai frame terakhir ditahan
// sampai BGM habis.
import WORDS_JSON from '../data/words.json';
import BEATS_JSON from '../data/beats.json';

export const FPS_T = 30;
export const BGM_DURATION = 68.034;                           // ffprobe public/bgm.m4a
export const TOTAL_FRAMES = Math.floor(BGM_DURATION * FPS_T); // 2041 (68,033 dtk)
export const VO_DURATION = 67.64;                            // ffprobe public/voiceover.m4a (suara terakhir 67,19 dtk)
export const VO_FRAMES = Math.round(VO_DURATION * FPS_T);     // 2029
export const END_DURATION = TOTAL_FRAMES / FPS_T;

export type Word = {w: string; s: number; e: number};
export const WORDS = WORDS_JSON as Word[];
export type Section = 'HOOK' | 'ONESHOT' | 'B1' | 'B2' | 'B3' | 'CTA';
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
// Jeda napas sebelum "Di dunia medis" = 0,25 dtk (silencedetect 21,94-22,18 dtk) < 0,5 dtk -> KARTU JUDUL "Kata dokter.."
// DIGANTI transisi fade lewat gelap biasa (sesuai brief).
export const TITLE_CARD = false;
