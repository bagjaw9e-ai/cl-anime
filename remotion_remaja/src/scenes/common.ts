import {Easing} from 'remotion';
// helper scene video "sejak remaja"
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
export const pad = (n: number, w: number) => String(Math.max(0, Math.round(n))).padStart(w, '0');
// kedip penuh (on/off) mulai frame a, periode per frame
export const blinkOn = (f: number, a: number, per = 10, low = 0.12) => (f < a ? 1 : Math.floor((f - a) / (per / 2)) % 2 === 0 ? 1 : low);
// jalur posisi karakter searah kamera: [frame mulai, durasi, x tujuan]; easing sama dengan kamera (inOut cubic) → karakter tetap di tengah saat latar melesat
const EIO = Easing.inOut(Easing.cubic);
export const trk = (x0: number, keys: Array<[number, number, number, 'lin'?]>) => (f: number) => {
  let x = x0;
  for (const [a, d, to, e] of keys) { const p = cl((f - a) / d); x = x + (to - x) * (e === 'lin' ? p : EIO(p)); }
  return x;
};
// progres bertahap: [a, b, dari, ke] berurutan; sebelum a pertama = dari pertama, di antara = nilai terakhir
export const steps = (ks: Array<[number, number, number, number]>) => (f: number) => {
  let v = ks[0][2];
  for (const [a, b, p, q] of ks) if (f >= a) v = lerp(p, q, sm(prog(f, a, b)));
  return v;
};
