// Tangan cokelat berjari lengkap: SDF kapsul menyatu → mesh halus. Kerangka tangan KANAN: pergelangan di (0,0,0), jari +Y, telapak +Z, jempol +X. Tangan kiri = cermin X.
import * as THREE from 'three';
import {sdBox, sdCap, SDF, sdfMesh, smin, V3} from '../geo';

export type HandPose = 'relax' | 'fist' | 'point' | 'open' | 'flat' | 'grip' | 'hold' | 'cup' | 'press' | 'pinch' | 'cover' | 'jempol' | 'jempolnaik' | 'celah';
type F = {c: [number, number, number]; s?: number}; // tekukan tiap ruas (derajat), s = rentang samping
type HP = {f: [F, F, F, F]; t: {d: V3; b: number}}; // telunjuk, tengah, manis, kelingking; jempol: arah + tekuk
const same = (c: [number, number, number]): [F, F, F, F] => [{c, s: 3}, {c, s: 0}, {c, s: -3}, {c, s: -7}];
const BASEP: Record<string, HP> = {
  relax: {f: [{c: [16, 24, 14], s: 3}, {c: [22, 28, 16], s: 0}, {c: [27, 30, 18], s: -3}, {c: [32, 32, 18], s: -7}], t: {d: [0.55, 0.78, 0.35], b: 12}},
  fist: {f: same([82, 96, 62]), t: {d: [0.1, 0.62, 0.8], b: 46}},
  point: {f: [{c: [2, 4, 2], s: 0}, {c: [84, 98, 60]}, {c: [84, 98, 60], s: -3}, {c: [84, 96, 60], s: -7}], t: {d: [0.12, 0.6, 0.8], b: 46}},
  open: {f: [{c: [-6, 6, 4], s: 13}, {c: [-6, 6, 4], s: 3}, {c: [-6, 6, 4], s: -8}, {c: [-6, 7, 5], s: -20}], t: {d: [0.92, 0.42, 0.05], b: 4}},
  flat: {f: [{c: [0, 3, 2], s: 2}, {c: [0, 3, 2], s: 0}, {c: [0, 3, 2], s: -2}, {c: [0, 4, 3], s: -5}], t: {d: [0.62, 0.78, 0.12], b: 6}},
  grip: {f: [{c: [38, 48, 34], s: 3}, {c: [42, 50, 34]}, {c: [44, 52, 34], s: -3}, {c: [46, 52, 34], s: -6}], t: {d: [0.55, 0.72, 0.62], b: 22}}, // memegang HP
  hold: {f: [{c: [62, 70, 44], s: 3}, {c: [64, 72, 44]}, {c: [66, 72, 44], s: -3}, {c: [68, 72, 44], s: -6}], t: {d: [0.3, 0.6, 0.85], b: 34}}, // gagang/tali
  cup: {f: [{c: [26, 30, 20], s: 5}, {c: [28, 32, 20], s: 1}, {c: [30, 32, 20], s: -4}, {c: [32, 32, 20], s: -9}], t: {d: [0.7, 0.55, 0.55], b: 16}},
  press: {f: [{c: [30, 40, 26], s: 3}, {c: [34, 44, 28]}, {c: [38, 46, 28], s: -3}, {c: [42, 48, 28], s: -6}], t: {d: [0.05, 0.85, 0.55], b: 10}}, // jempol menekan layar
  pinch: {f: [{c: [44, 48, 30], s: 0}, {c: [48, 52, 32]}, {c: [58, 62, 38], s: -3}, {c: [66, 66, 40], s: -6}], t: {d: [0.3, 0.72, 0.72], b: 24}}, // memegang kuas
  jempol: {f: [{c: [5, 12, 10], s: 2}, {c: [6, 12, 10], s: 0}, {c: [7, 13, 10], s: -3}, {c: [9, 14, 11], s: -7}], t: {d: [0.02, 0.86, 0.52], b: 12}}, // HP bersandar di jari, jempol menekan layar
  jempolnaik: {f: [{c: [5, 12, 10], s: 2}, {c: [6, 12, 10], s: 0}, {c: [7, 13, 10], s: -3}, {c: [9, 14, 11], s: -7}], t: {d: [0.42, 0.74, 0.6], b: 6}},
  celah: {f: [{c: [4, 8, 6], s: 27}, {c: [3, 8, 6], s: -6}, {c: [4, 9, 6], s: -8}, {c: [6, 10, 8], s: -14}], t: {d: [0.8, 0.6, 0.12], b: 6}},
  cover: {f: [{c: [4, 8, 6], s: 9}, {c: [3, 8, 6], s: 2}, {c: [4, 9, 6], s: -5}, {c: [6, 10, 8], s: -13}], t: {d: [0.8, 0.6, 0.12], b: 6}},
};
const lerpN = (a: number, b: number, k: number) => a + (b - a) * k;
// pose campuran 'a>b:k' (k dibulatkan 1/8 supaya geometri tersimpan di cache)
const mixCache = new Map<string, HP>();
export const handOf = (pose: string): HP => {
  if (!pose.includes('>')) return BASEP[pose]; const hit = mixCache.get(pose); if (hit) return hit; const [ab, ks] = pose.split(':'), [a, b] = ab.split('>'), A = BASEP[a], B = BASEP[b], k = +ks;
  const m = {f: A.f.map((q, i) => ({c: q.c.map((v, j) => lerpN(v, B.f[i].c[j], k)) as [number, number, number], s: lerpN(q.s ?? 0, B.f[i].s ?? 0, k)})), t: {d: A.t.d.map((v, j) => lerpN(v, B.t.d[j], k)) as V3, b: lerpN(A.t.b, B.t.b, k)}} as unknown as HP; mixCache.set(pose, m); return m; };
export const hp = (a: HandPose, b: HandPose, k: number): HandPose => { const q = Math.round(Math.min(1, Math.max(0, k)) * 8) / 8; return (q <= 0 ? a : q >= 1 ? b : `${a}>${b}:${q}`) as HandPose; };
export const HANDS = BASEP;
const BASE: Array<{p: V3; L: number; r: number}> = [
  {p: [0.026, 0.082, 0], L: 0.062, r: 0.0118}, {p: [0.0085, 0.087, 0], L: 0.069, r: 0.0122}, {p: [-0.0095, 0.083, 0], L: 0.063, r: 0.0117}, {p: [-0.0262, 0.074, 0], L: 0.05, r: 0.0103},
];
const SEG = [0.42, 0.32, 0.26];
const D = Math.PI / 180;
// titik sendi tiap jari (untuk cincin & penempatan benda)
export const fingerPts = (pose: HandPose, i: number): V3[] => {
  const b = BASE[i], F0 = handOf(pose).f[i]; const out: V3[] = [b.p]; let a = 0; let p: V3 = b.p; const s = -(F0.s ?? 0) * D;
  SEG.forEach((k, j) => { a += F0.c[j] * D; const L = b.L * k; const y = Math.cos(a) * L, z = Math.sin(a) * L; p = [p[0] - Math.sin(s) * y, p[1] + Math.cos(s) * y, p[2] + z]; out.push(p); });
  return out;
};
export const thumbPts = (pose: HandPose): V3[] => {
  const t = handOf(pose).t, d = new THREE.Vector3(...t.d).normalize(); const p0 = new THREE.Vector3(0.022, 0.018, 0.004);
  const ax = new THREE.Vector3(-0.35, 0.25, 0.9).cross(d).normalize(); // sumbu tekuk → melengkung ke telapak
  const L = [0.036, 0.03, 0.022]; const out: V3[] = [[p0.x, p0.y, p0.z]]; const cur = d.clone();
  L.forEach((l) => { p0.addScaledVector(cur, l); out.push([p0.x, p0.y, p0.z]); cur.applyAxisAngle(ax, -t.b * D); });
  return out;
};
export const handGeo = (pose: HandPose, fine = false) => {
  const fs = [0, 1, 2, 3].map((i) => fingerPts(pose, i)), th = thumbPts(pose);
  const f: SDF = (x, y, z) => {
    let d = sdBox(x, y, z, [0, 0.047, 0.001], [0.037, 0.042, 0.0155], 0.0145);
    d = smin(d, sdCap(x, y, z, [0, -0.012, 0], [0, 0.03, 0], 0.0205, 0.024), 0.022);
    let q = 1e9;
    for (let i = 0; i < 4; i++) { const r = BASE[i].r, P = fs[i]; let e = sdCap(x, y, z, P[0], P[1], r * 1.04, r); e = smin(e, sdCap(x, y, z, P[1], P[2], r, r * 0.96), 0.004); e = smin(e, sdCap(x, y, z, P[2], P[3], r * 0.96, r * 0.86), 0.004); q = Math.min(q, e); }
    d = smin(d, q, 0.011);
    let t = sdCap(x, y, z, th[0], th[1], 0.0175, 0.0145); t = smin(t, sdCap(x, y, z, th[1], th[2], 0.0142, 0.0132), 0.006); t = smin(t, sdCap(x, y, z, th[2], th[3], 0.0132, 0.0115), 0.005);
    return smin(d, t, 0.014);
  };
  return sdfMesh('hand' + pose, f, [-0.075, -0.045, -0.045], [0.115, 0.18, 0.115], fine ? 0.0019 : 0.0038);
};
