// Subtitle SATU KATA (permintaan user): kata berganti tepat di timestamp Whisper, hilang waktu cut. Kata yang terlalu rapat digeser sedikit supaya tiap kata tampil ≥ MIN frame.
import data from '../data/shots.json';
import video from '../data/video.json';
import {censor} from './utils/censor';
export type SubWord = {n: number; w: string; from: number; to: number; raw: number};
export const SUB_Y = 1574, SUB_SIZE = 108, SUB_MAXW = 820;
const MIN = 5, FIX = video.ejaan as Record<string, string>;
const HIDE = ((video as {sembunyikan?: string[]}).sembunyikan ?? []).map((w) => w.toLowerCase()); // kata yang tidak boleh tampil di layar: kata sebelumnya bertahan sampai cut
const clean = (w: string) => { const s = w.replace(/[.,!]/g, ''); return censor(FIX[s.toLowerCase()] ?? s); };
export const SUBS: SubWord[] = data.flatMap((q) => {
  const Q = q.words.filter((w) => !HIDE.includes(w.w.toLowerCase().replace(/[.,!?]/g, ''))), d = q.end - q.start, f = Q.map((w) => w.f), k = f.length, min = Math.min(MIN, Math.floor(d / k));
  for (let i = k - 1, lim = d - min; i >= 0; i--) { f[i] = Math.min(f[i], lim); lim = f[i] - min; } // mundurkan yang mepet kata berikutnya
  for (let i = 0; i < k; i++) f[i] = Math.max(f[i], i ? f[i - 1] + min : 0);
  return Q.map((w, i) => ({n: q.n, w: clean(w.w), from: q.start + f[i], to: i < k - 1 ? q.start + f[i + 1] : q.end, raw: q.start + w.f}));
});
export const subAt = (f: number) => SUBS.find((s) => f >= s.from && f < s.to);
/** ukuran huruf: kata panjang mengecil sampai muat SUB_MAXW */
export const subSize = (w: string) => Math.min(SUB_SIZE, SUB_MAXW / (0.625 * w.length));
