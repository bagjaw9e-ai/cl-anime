// Kamera per shot: entrance ZOOM IN / ZOOM OUT selang-seling otomatis (S.ent dari nomor shot) lalu drift ≤ 2%, plus TILT ⚡ (6-10° + dorong kecil 9 frame).
import {atIo, clamp, eo, io, lerp} from './theme';
import {SHOTS} from './shots';
export type Cam = {s: number; a: number; x: number; y: number};
export const FX = 540, FY = 1080 /* fokus subjek y 760-1450 */;
/** derajat miring + dorongan pada frame lokal t */
export const tiltAt = (n: number, t: number): [number, number] => {
  const S = SHOTS[n - 1]; if (!S.tl) return [0, 0]; const [f, deg, mode] = S.tl, i = t - f; if (i <= 0) return [0, 0];
  const k = i < 9 ? 1.12 * eo(i / 9) : lerp(1.12, 1, io((i - 9) / 5)), b = mode === 'back' ? 1 - atIo(t, Math.min(f + 26, S.d - 12), 11) : 1;
  return [deg * k * b, k * b];
};
/** zoom in: 1,0→1,13 lalu dorong pelan; zoom out: 1,18→1,0 lalu mundur pelan. Ujung zoom in ≈ awal zoom out dan sebaliknya, jadi selang-selingnya nyambung di tiap cut */
export const ZOOM = {in: [1, 1.13], out: [1.18, 1]} as const, LEN = 11;
export const camAt = (n: number, t: number): Cam => {
  const S = SHOTS[n - 1], dr = clamp((t - LEN) / Math.max(1, S.d - LEN)), [z0, z1] = ZOOM[S.ent], len = S.snap ? 6 : S.slow ? 24 : Math.min(LEN, Math.max(7, S.d - 4));
  const s = lerp(z0, z1, eo(t / len)) + (S.ent === 'in' ? 0.022 : S.slow ? -0.07 : -0.018) * dr, [a, k] = tiltAt(n, t), i = S.tl ? t - S.tl[0] : -1, q = i >= 0 && i < 9 ? (1 - i / 9) * 9 : 0;
  return {s: s * (1 + 0.05 * k), a, x: Math.sin(i * 2.6) * q, y: Math.cos(i * 3.1) * q};
};
