// helper scene video "diguyur dopamin"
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
