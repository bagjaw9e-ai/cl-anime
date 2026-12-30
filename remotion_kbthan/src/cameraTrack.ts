// Kamera per shot: entrance IN (1.0→1.12) / OUT (1.15→1.0) / FLAT (pop + geser kecil) 6-10 frame lalu drift ≤ 2%, plus TILT ⚡ (6-10° + dorong kecil 9 frame).
import {atIo, clamp, eo, io, lerp, popS} from './theme';
import {SHOTS} from './shots';
export type Cam = {s: number; a: number; x: number; y: number};
export const FX = 540, FY = 970;
/** derajat miring + dorongan pada frame lokal t */
export const tiltAt = (n: number, t: number): [number, number] => {
  const S = SHOTS[n - 1]; if (!S.tl) return [0, 0]; const [f, deg, mode] = S.tl, i = t - f; if (i <= 0) return [0, 0];
  const k = i < 9 ? 1.12 * eo(i / 9) : lerp(1.12, 1, io((i - 9) / 5)), b = mode === 'back' ? 1 - atIo(t, Math.min(f + 26, S.d - 12), 11) : 1;
  return [deg * k * b, k * b];
};
export const camAt = (n: number, t: number): Cam => {
  const S = SHOTS[n - 1], dr = clamp((t - 8) / Math.max(1, S.d - 8)); let s = 1, x = 0, y = 0;
  if (S.ent === 'in') { const len = S.slow ? 30 : S.snap ? 6 : 9; s = lerp(1, 1.12, eo(t / len)) + 0.018 * dr; }
  else if (S.ent === 'out') s = lerp(1.15, 1, eo(t / 9)) - 0.014 * dr;
  else { s = lerp(0.955, 1.02, popS(t + 1, 8)) + 0.016 * dr; x = (n % 2 ? 46 : -46) * (1 - eo((t + 1) / 7)); }
  const [a, k] = tiltAt(n, t), i = S.tl ? t - S.tl[0] : -1, q = i >= 0 && i < 9 ? (1 - i / 9) * 9 : 0;
  return {s: s * (1 + 0.05 * k), a, x: x + Math.sin(i * 2.6) * q, y: y + Math.cos(i * 3.1) * q};
};
export type TransK = 'flash' | 'whip' | 'through';
/** transisi khusus saat ganti fase (sisanya HARD CUT): key = shot yang masuk */
export const PHASE_TR: Record<number, TransK> = {4: 'flash', 6: 'flash', 8: 'flash'}; // whip & zoom-through TIDAK dipakai: brief melarang kamera yang nyambungin shot
