// KAMERA virtual. CamKey mulai bergerak di frame f dan SAMPAI di f + dur (min 10 frame, ease-in-out); titik dunia (x,y) dibawa ke tengah layar (540,840).
// SETIAP ZOOM IN → tone latar berganti + kontras naik (tempat tetap sama). Zoom out kembali ke tone dasar. Drift pelan supaya tidak pernah diam.
import {CX, CY, Cam, Pal, mixC, mixPal} from './places/kit';
import {PhaseId, TONES} from './places/Places';
import {io, lerp} from './theme';
import {B, W} from './timeline';

export type CamKey = {f: number; x?: number; y?: number; z?: number; r?: number; dur?: number; tone?: number; c?: number; ease?: 'io' | 'lin'};
type Full = Required<CamKey>;
export type Track = {ph: PhaseId; keys: CamKey[]; follow?: (f: number) => number; drift?: number};
const fill = (keys: CamKey[], n: number): Full[] => {
  let cur = keys[0].tone ?? 0, con = keys[0].c ?? 1, nx = cur + 1, ci = 0; const CON = [1.1, 1.18, 1.07, 1.22]; const out: Full[] = [];
  keys.forEach((k, i) => { const p = out[i - 1]; const q = {x: k.x ?? p?.x ?? CX, y: k.y ?? p?.y ?? CY, z: k.z ?? p?.z ?? 1, r: k.r ?? 0};
    if (p && q.z > p.z * 1.03) { cur = k.tone ?? (nx % n || 1); nx = cur + 1; con = k.c ?? CON[ci++ % 4]; } else if (p && q.z < p.z * 0.97) { cur = k.tone ?? 0; con = k.c ?? 1; } else { cur = k.tone ?? cur; con = k.c ?? con; }
    out.push({...q, f: k.f, dur: Math.max(k.ease === 'lin' ? 1 : 10, k.dur ?? 14), tone: cur, c: con, ease: k.ease ?? 'io'}); });
  return out;
};
/** kontras di level palet (tanpa filter CSS): warna dijauhkan dari titik tengah gelap */
const conPal = (p: Pal, c: number): Pal => c === 1 ? p : Object.fromEntries(Object.entries(p).map(([k, v]) => [k, ['li', 'wi'].includes(k) ? mixC(v, '#FFFFFF', (c - 1) * 0.8) : '#' + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round((parseInt(v.slice(i, i + 2), 16) - 52) * c + 50))).toString(16).padStart(2, '0')).join('')])) as unknown as Pal;
const memo = new WeakMap<Track, Full[]>();
export const camAt = (tr: Track, f: number): {cam: Cam; p: Pal} => {
  const T = TONES[tr.ph]; let ks = memo.get(tr); if (!ks) { ks = fill(tr.keys, T.length); memo.set(tr, ks); }
  let i = 0; ks.forEach((k, n) => { if (f >= k.f) i = n; }); const K = ks[i], P = ks[Math.max(0, i - 1)], raw = i ? Math.min(1, Math.max(0, (f - K.f) / K.dur)) : 1, e = K.ease === 'lin' ? raw : io(raw);
  const dr = tr.drift ?? 0.00055, dz = (k: Full, fr: number) => k.z * (1 + dr * Math.max(0, fr - k.f - k.dur)), z = Math.exp(lerp(Math.log(dz(P, Math.min(f, K.f))), Math.log(i ? K.z : dz(K, f)), i ? e : 1)) * (i ? 1 + dr * Math.max(0, f - K.f - K.dur) : 1);
  return {cam: {x: lerp(P.x, K.x, e) + (tr.follow?.(f) ?? 0), y: lerp(P.y, K.y, e), z, r: lerp(P.r, K.r, e) + Math.sin(f * 0.021) * 0.18}, p: conPal(mixPal(T[P.tone], T[K.tone], e), lerp(P.c, K.c, e))};
};
export const toScreen = (c: Cam, x: number, y: number): [number, number] => [CX + (x - c.x) * c.z, CY + (y - c.y) * c.z];

export const WALK9 = (f: number) => (f - B(9)) * 8.2;
export const WALK18 = (f: number) => (f - B(18)) * 3.1;
/** satu track per potongan adegan (lihat SEGS di scenes/index.ts) */
export const CAM: Record<string, Track> = {
  A: {ph: 'A', keys: [{f: 0, y: 800, z: 0.86}, {f: 1, x: 610, y: 975, z: 1.5, dur: 17, r: -1.5}, {f: W(1, 'merasa'), x: 545, y: 850, z: 1.06, dur: 16},
    {f: B(2), x: 540, y: 850, z: 1, dur: 14}, {f: W(2, 'nafsu') - 8, y: 792, z: 1.05, dur: 16}, {f: W(2, 'nafsu', 1) - 4, y: 830, z: 1.0, dur: 12, tone: 0}, {f: W(2, 'cara') - 10, x: 655, y: 800, z: 1.3, dur: 18, r: 2}]},
  B3: {ph: 'B', keys: [{f: B(3), y: 700, z: 1.16, tone: 0}, {f: B(3) + 1, y: 925, z: 0.98, dur: 18}, {f: W(3, 'fase') - 10, y: 990, z: 1.12, dur: 16}, {f: W(3, 'masa') - 4, y: 935, z: 1.0, dur: 16}, {f: W(3, 'gairah') - 6, y: 985, z: 1.13, dur: 18}]},
  B4: {ph: 'B', keys: [{f: B(4), z: 1.12, y: 820, tone: 3}, {f: B(4) + 1, y: 840, z: 1, dur: 14, tone: 3}, {f: W(4, 'badannya') - 8, x: 486, y: 838, z: 1.12, dur: 14, r: -1.5}, {f: W(4, 'otaknya') - 8, x: 594, y: 838, z: 1.14, dur: 15, r: 1.5, tone: 4}, {f: W(4, 'belum') + 4, x: 540, y: 845, z: 1.03, dur: 14, tone: 2, c: 1.1},
    {f: W(5, 'dopamin') - 6, y: 890, z: 1.26, dur: 11, tone: 4}, {f: B(6), y: 850, z: 1.04, dur: 14}, {f: W(6, 'dopamin') + 6, y: 900, z: 1.08, dur: 16, tone: 2}, {f: W(6, 'rasa') - 6, x: 500, y: 985, z: 1.2, dur: 14, tone: 4, r: -1.5}, {f: W(6, 'daripada'), x: 580, y: 985, z: 1.24, dur: 14, tone: 3, r: 1.5},
    {f: B(7), x: 540, y: 845, z: 1.02, dur: 16}, {f: W(7, 'baru') - 4, x: 548, y: 865, z: 1.1, dur: 16, tone: 2}]},
  B8: {ph: 'B', keys: [{f: B(8), x: 560, y: 850, z: 1.0, tone: 1}, {f: B(8) + 6, x: 560, y: 878, z: 1.05, dur: 24, tone: 3}, {f: W(8, 'otaknya') - 8, x: 606, y: 818, z: 1.14, dur: 18, tone: 1, c: 1.25}]},
  B9: {ph: 'B', follow: WALK9, keys: [{f: B(9), x: 575, y: 905, z: 1.0, tone: 0}, {f: B(9) + 8, x: 640, y: 950, z: 1.18, dur: 20, tone: 2}, {f: W(9, 'pencariannya') - 8, x: 590, y: 860, z: 1.04, dur: 14}]},
  C10: {ph: 'C', keys: [{f: B(10), y: 806, z: 1.04}, {f: W(10, 'rasa') - 8, y: 885, z: 1.16, dur: 16, tone: 3}]},
  C11: {ph: 'C', keys: [{f: B(11), x: 540, y: 830, z: 0.98}, {f: W(11, 'bikin') - 6, x: 572, y: 800, z: 1.09, dur: 16, r: 1.2}, {f: W(11, 'justru') - 12, x: 610, y: 850, z: 1.05, dur: 16, tone: 3, c: 1.15},
    {f: B(12), x: 540, y: 850, z: 1.0, dur: 14}, {f: W(12, 'memicu'), y: 862, z: 1.06, dur: 16, tone: 2}, {f: W(12, 'pelarian') - 5, y: 850, z: 1.02, dur: 12, tone: 2, c: 1.2}, {f: W(12, 'pmo') - 8, y: 862, z: 1.16, dur: 14, tone: 2, c: 1.28},
    {f: B(13), y: 842, z: 0.98, dur: 12}, {f: W(13, 'dua') - 5, y: 852, z: 1.05, dur: 10, tone: 1}, {f: W(13, 'tiga') - 5, y: 862, z: 1.14, dur: 10, tone: 2},
    {f: B(14), y: 850, z: 1.0, dur: 14}, {f: B(14) + 26, y: 795, z: 1.0, dur: 44, tone: 3, c: 1.16}, {f: W(14, 'stres', 1) - 5, y: 812, z: 1.05, dur: 12, tone: 2}]},
  D: {ph: 'D', keys: [{f: B(15), y: 760, z: 1.2}, {f: B(15) + 1, y: 800, z: 1.0, dur: 24}, {f: W(15, 'pola') - 4, x: 470, y: 880, z: 1.16, dur: 16, tone: 0, c: 1.12}, {f: W(15, 'bisa') - 4, x: 590, y: 880, z: 1.1, dur: 20, tone: 1}, {f: W(15, 'neuroplasticity') - 6, x: 600, y: 884, z: 1.15, dur: 18, tone: 1, c: 1.14}, {f: W(15, 'berubah') - 6, x: 580, y: 900, z: 1.08, dur: 20}, {f: W(15, 'baru') + 8, x: 806, y: 820, z: 1.03, dur: 26, tone: 1}, {f: W(15, 'link') - 8, x: 844, y: 830, z: 1.1, dur: 14, tone: 1, c: 1.16}]},
  E16: {ph: 'E', keys: [{f: B(16), y: 960, z: 0.9, r: -2}, {f: B(16) + 1, y: 850, z: 1.0, dur: 50}, {f: W(16, 'waktu') - 10, x: 610, y: 872, z: 1.12, dur: 18}, {f: W(16, 'waktu') + 10, x: 742, dur: 50, y: 872, z: 1.13}]},
  E17: {ph: 'E', keys: [{f: B(17), y: 900, z: 1.02, tone: 3}, {f: B(17) + 6, y: 880, z: 1.17, dur: 16, tone: 1}]},
  E18: {ph: 'E', follow: WALK18, keys: [{f: B(18), x: 440, y: 800, z: 1.04}, {f: W(18, 'maka') - 2, x: 560, y: 850, z: 1.0, dur: 24, tone: 1}, {f: W(18, 'pmo') - 10, x: 640, y: 828, z: 1.05, dur: 20, tone: 2}]},
  E19: {ph: 'E', keys: [{f: B(19), y: 850, z: 1.0}, {f: W(19, 'memegang') - 8, x: 470, y: 850, z: 1.12, dur: 16, tone: 2}, {f: W(19, 'dorongannya') - 6, x: 584, y: 862, z: 1.18, dur: 12, tone: 1, c: 1.24}, {f: W(19, 'sebelum') - 6, x: 555, y: 840, z: 1.08, dur: 14, tone: 3, c: 1.1},
    {f: B(20), x: 540, y: 850, z: 1.0, dur: 16, tone: 0}, {f: W(20, 'pmo') - 10, y: 842, z: 1.05, dur: 60, tone: 3}, {f: W(20, 'menghindari') - 6, y: 842, z: 1.13, dur: 16, tone: 1, c: 1.18}]},
  E21: {ph: 'E', drift: 0, keys: [{f: B(21), x: 622, y: 900, z: 1.16, tone: 3}, {f: B(21) + 10, x: 610, y: 860, z: 1.07, dur: 110, tone: 3}, {f: W(21, 'atau'), x: 600, y: 800, z: 0.9, dur: 105, tone: 3}]},
};
