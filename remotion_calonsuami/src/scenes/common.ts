// helper scene video "calon suami pecandu PMO"
import {beatF, wordInBeat} from '../timeline';
export const B = (b: number, off = 0) => beatF(b, off);   // frame awal beat (+offset)
export const W = (b: number, w: string, nth = 0) => wordInBeat(b, w, nth); // frame kata di beat
export const cl = (v: number) => Math.max(0, Math.min(1, v));
export const sm = (v: number) => { const c = cl(v); return c * c * (3 - 2 * c); };
export const prog = (f: number, a: number, b: number) => cl((f - a) / Math.max(1, b - a));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
// gerak posisi (dx) halus dari a ke b di frame fa..fb
export const glide = (fa: number, fb: number, a: number, b: number) => (f: number) => lerp(a, b, sm(prog(f, fa, fb)));
