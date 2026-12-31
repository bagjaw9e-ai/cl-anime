// Pose dasar bersama. Semua koordinat lokal tokoh (lihat Rig.tsx).
import {V3} from '../geo';
import {Pose} from './Rig';
// duduk di kursi setinggi h; dz = jarak tepi dudukan ke depan
export const sit = (h: number, o: Partial<Pose> & {foot?: number; knee?: number} = {}): Pose => ({root: [0, h - 0.015, 0], lean: [-3, 0, 0], lL: {to: [0.1, 0.075, o.foot ?? 0.3], pole: [o.knee ?? 0.1, 0.8, 1], yaw: 8}, lR: {to: [-0.1, 0.075, o.foot ?? 0.3], pole: [-(o.knee ?? 0.1), 0.8, 1], yaw: -8}, ...o});
// jongkok
export const crouch = (o: Partial<Pose> = {}): Pose => ({root: [0, 0.13, -0.05], lean: [14, 0, 0], lL: {to: [0.13, 0.075, 0.08], pole: [0.75, 0.5, 1], yaw: 24}, lR: {to: [-0.13, 0.075, 0.08], pole: [-0.75, 0.5, 1], yaw: -24}, ...o});
export const kneeHand = (side: 1 | -1, y = 0.36, z = 0.24): {to: V3; f: V3; n: V3; pose: 'relax'} => ({to: [side * 0.17, y, z - 0.05], f: [side * -0.15, -0.35, 1], n: [0, -1, -0.3], pose: 'relax'});
// campur dua pose (angka & larik); nilai yang hanya ada di satu pose dipakai apa adanya
type Any = Record<string, unknown>;
const mx = (a: unknown, b: unknown, k: number): unknown => { if (a === undefined) return b; if (b === undefined) return a; if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * k; if (Array.isArray(a) && Array.isArray(b)) return a.map((v, i) => mx(v, b[i], k)); if (typeof a === 'object' && typeof b === 'object' && a && b) { const o: Any = {}; new Set([...Object.keys(a), ...Object.keys(b)]).forEach((q) => { o[q] = mx((a as Any)[q], (b as Any)[q], k); }); return o; } return k < 0.5 ? a : b; };
export const mixP = (a: Pose, b: Pose, k: number): Pose => (k <= 0 ? a : k >= 1 ? b : (mx(a, b, k) as Pose));
// berdiri biasa dengan kaki eksplisit (supaya bisa dicampur dengan jongkok/duduk)
export const stand = (o: Partial<Pose> = {}): Pose => ({root: [0, 0.435, 0], lean: [0, 0, 0], head: [0, 0, 0], lL: {to: [0.11, 0.075, 0.01], pole: [0.12, 0, 1], yaw: 9}, lR: {to: [-0.11, 0.075, 0.01], pole: [-0.12, 0, 1], yaw: -9}, ...o});
// langkah: ph = fase (1 = dua langkah), st = panjang langkah
export const walk = (ph: number, st = 0.2, o: Partial<Pose> = {}): Pose => { const a = ph * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); const leg = (q: number, v: number): V3 => [0, 0.075 + Math.max(0, v) * 0.07, q * st * 0.5]; const l = leg(c, -s), r = leg(-c, s);
  return {root: [0, 0.428 + Math.abs(s) * 0.018, 0], lean: [4, c * 5, s * 1.5], head: [0, -c * 4, 0], lL: {to: [0.085, l[1], l[2]], pole: [0.1, 0, 1], yaw: 4, pitch: Math.max(0, -s) * 26}, lR: {to: [-0.085, r[1], r[2]], pole: [-0.1, 0, 1], yaw: -4, pitch: Math.max(0, s) * 26}, L: {to: [0.25, 0.5, -c * 0.14 + 0.03], pose: 'relax'}, R: {to: [-0.25, 0.5, c * 0.14 + 0.03], pose: 'relax'}, ...o}; };
// duduk di lantai, kaki dilipat ke depan
export const floorSit = (o: Partial<Pose> = {}): Pose => ({root: [0, 0.045, 0], lean: [6, 0, 0], lL: {to: [0.13, 0.085, 0.29], pole: [1, 0.55, 0.5], yaw: -48}, lR: {to: [-0.13, 0.085, 0.29], pole: [-1, 0.55, 0.5], yaw: 48}, L: {to: [0.2, 0.25, 0.25], f: [-0.3, -0.4, 1], n: [0, -1, -0.2], pose: 'relax', pole: [1, 0.1, -0.2]}, R: {to: [-0.2, 0.25, 0.25], f: [0.3, -0.4, 1], n: [0, -1, -0.2], pose: 'relax', pole: [-1, 0.1, -0.2]}, ...o});
