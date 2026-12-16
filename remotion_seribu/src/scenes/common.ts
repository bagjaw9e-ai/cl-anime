// helper scene video "seribu adegan"
import {beatF, wordInBeat, wordEndInBeat} from '../timeline';
export const B = (b: number, off = 0) => beatF(b, off);                       // frame awal beat (+offset)
export const W = (b: number, w: string, nth = 0) => wordInBeat(b, w, nth);    // frame awal kata di beat
export const WE = (b: number, w: string, nth = 0) => wordEndInBeat(b, w, nth); // frame akhir kata
export const cl = (v: number) => Math.max(0, Math.min(1, v));
export const sm = (v: number) => { const c = cl(v); return c * c * (3 - 2 * c); };
export const prog = (f: number, a: number, b: number) => cl((f - a) / Math.max(1, b - a));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
// gerak posisi halus dari a ke b di frame fa..fb
export const glide = (fa: number, fb: number, a: number, b: number) => (f: number) => lerp(a, b, sm(prog(f, fa, fb)));
// tangga: nilai bertambah 1 di tiap frame dalam daftar
export const steps = (f: number, at: number[]) => at.filter((a) => f >= a).length;
export const pad = (n: number, w: number) => String(Math.max(0, Math.round(n))).padStart(w, '0');
// crossfade isi layar (reklame/JPO): [frame mulai, node] → opacity per isi (fade 8 frame)
export const screenMix = <T,>(f: number, list: Array<[number, T]>, fade = 8): Array<[T, number]> => {
  const out: Array<[T, number]> = [];
  list.forEach(([a, n], i) => {
    const nx = list[i + 1]?.[0] ?? 1e9;
    const op = cl((f - a) / fade + (i === 0 ? 1 : 0)) * (1 - cl((f - nx) / fade));
    if (op > 0.001) out.push([n, op]);
  });
  return out;
};
