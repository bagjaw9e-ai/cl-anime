// KAMERA virtual. CamKey mulai bergerak di frame f dan SAMPAI di f + dur (min 10 frame, ease-in-out). x,y = titik di koordinat sudut (0..1080 seperti layar saat z=1) yang dibawa ke tengah layar.
// SETIAP ZOOM IN → tone latar berganti + kontras naik (tempat tetap). Zoom out kembali ke tone dasar potongan itu. Subtitle/baterai/poin penting tidak ikut kamera.
import {CX, CY, Cam, Pal, mixC, mixPal} from './backgrounds/kit';
import {TONES} from './backgrounds/tones';
import {ZA, ZB, ZC} from './backgrounds/PlacesABC';
import {ZD, ZE, ZF} from './backgrounds/PlacesDEF';
import {io, lerp} from './theme';
import {B, Phase, W} from './timeline';
export type CamKey = {f: number; x?: number; y?: number; z?: number; r?: number; dur?: number; tone?: number; c?: number; top?: number; ease?: 'io' | 'lin'};
type Full = Required<CamKey>;
/** top = y dunia elemen teratas (kepala/widget): kamera otomatis turun supaya elemen itu tidak pernah menabrak ikon baterai (layar y ≥ 340) */
export type Track = {ph: Phase; z: number; keys: CamKey[]; drift?: number; top?: number};
const SAFE = 340;
const fill = (keys: CamKey[], n: number, top: number): Full[] => {
  const base = keys[0].tone ?? 0; let cur = base, con = keys[0].c ?? 1, nx = cur + 1, ci = 0; const CON = [1.12, 1.2, 1.08, 1.24]; const out: Full[] = [];
  keys.forEach((k, i) => { const p = out[i - 1]; const q = {x: k.x ?? p?.x ?? CX, y: k.y ?? p?.y ?? CY, z: k.z ?? p?.z ?? 1, r: k.r ?? 0};
    if (p && q.z > p.z * 1.03) { let v = nx % n; if (v === cur) v = (v + 1) % n; cur = k.tone ?? v; nx = cur + 1; con = k.c ?? CON[ci++ % 4]; } else if (p && q.z < p.z * 0.97) { cur = k.tone ?? base; con = k.c ?? 1; } else { cur = k.tone ?? cur; con = k.c ?? con; }
    out.push({...q, f: k.f, dur: Math.max(k.ease === 'lin' ? 1 : 10, k.dur ?? 14), tone: cur, c: con, top: k.top ?? p?.top ?? top, ease: k.ease ?? 'io'}); });
  return out;
};
const conPal = (p: Pal, c: number): Pal => c === 1 ? p : Object.fromEntries(Object.entries(p).map(([k, v]) => [k, ['li', 'wi'].includes(k) ? mixC(v, '#FFFFFF', (c - 1) * 0.7) : '#' + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round((parseInt(v.slice(i, i + 2), 16) - 56) * c + 52))).toString(16).padStart(2, '0')).join('')])) as unknown as Pal;
const memo = new WeakMap<Track, Full[]>();
export const camAt = (tr: Track, f: number): {cam: Cam; p: Pal} => {
  const T = TONES[tr.ph]; let ks = memo.get(tr); if (!ks) { ks = fill(tr.keys, T.length, tr.top ?? 500); memo.set(tr, ks); }
  let i = 0; ks.forEach((k, n) => { if (f >= k.f) i = n; }); const K = ks[i], P = ks[Math.max(0, i - 1)], raw = i ? Math.min(1, Math.max(0, (f - K.f) / K.dur)) : 1, e = K.ease === 'lin' ? raw : io(raw);
  const dr = tr.drift ?? 0.0006, dz = (k: Full, fr: number) => k.z * (1 + dr * Math.max(0, fr - k.f - k.dur)), z = Math.exp(lerp(Math.log(dz(P, Math.min(f, K.f))), Math.log(i ? K.z : dz(K, f)), i ? e : 1)) * (i ? 1 + dr * Math.max(0, f - K.f - K.dur) : 1);
  return {cam: {x: tr.z - 540 + lerp(P.x, K.x, e), y: Math.min(lerp(P.y, K.y, e), lerp(P.top, K.top, e) + (CY - SAFE) / z), z, r: lerp(P.r, K.r, e) + Math.sin(f * 0.021) * 0.18}, p: conPal(mixPal(T[P.tone], T[K.tone], e), lerp(P.c, K.c, e))};
};
/** titik di koordinat sudut → layar */
export const toScreen = (tr: Track, c: Cam, x: number, y: number): [number, number] => [CX + (x + tr.z - 540 - c.x) * c.z, CY + (y - c.y) * c.z];

export const CAM: Record<string, Track> = {
  A1: {ph: 'A', z: ZA.altar, top: 470, keys: [{f: 0, y: 800, z: 0.9}, {f: 1, y: 838, z: 1.02, dur: 24, tone: 0}, {f: 48, x: 346, y: 950, z: 1.62, dur: 14, r: -2, tone: 1, top: 540}, {f: 94, x: 430, y: 900, z: 1.24, dur: 16, tone: 1, top: 470}]},
  A2: {ph: 'A', z: ZA.cake, top: 560, keys: [{f: B(2), x: 640, y: 800, z: 1.12, tone: 0}, {f: B(2) + 1, x: 540, y: 838, z: 1, dur: 18}, {f: W(2, 'masih'), x: 420, y: 950, z: 1.3, dur: 16, r: 1.5, tone: 2}, {f: W(2, 'itu') - 12, x: 540, y: 838, z: 1, dur: 14, tone: 2, c: 1, top: 346}, {f: W(2, 'malapetaka') - 5, x: 540, y: 850, z: 1.09, dur: 10, tone: 2, c: 1.25}]},
  A3: {ph: 'A', z: ZA.gate, top: 350, keys: [{f: B(3), y: 848, z: 0.96}, {f: W(3, 'dorongan') - 4, x: 500, y: 838, z: 1.1, dur: 22, tone: 3}, {f: W(3, 'hilang') - 8, x: 590, y: 838, z: 1.16, dur: 16, r: 1, tone: 1}]},
  B4: {ph: 'B', z: ZB.sofa, top: 470, keys: [{f: B(4), y: 960, z: 1.28}, {f: B(4) + 1, y: 850, z: 1, dur: 20, tone: 0}, {f: W(4, 'cara') - 4, y: 925, z: 1.2, dur: 16, tone: 1}, {f: W(4, 'stres') - 10, y: 820, z: 1.02, dur: 18, tone: 3}, {f: W(4, 'kesepian') - 4, y: 800, z: 1.09, dur: 14, tone: 2}]},
  B5: {ph: 'B', z: ZB.photo, top: 524, keys: [{f: B(5), x: 470, y: 860, z: 1.02}, {f: B(5) + 6, x: 356, y: 960, z: 1.4, dur: 14, tone: 1}, {f: W(5, 'tapi') - 4, x: 540, y: 838, z: 1, dur: 18, tone: 3, c: 1.15, top: 360}, {f: W(5, 'tetap') - 6, x: 540, y: 830, z: 1.07, dur: 14, tone: 2, c: 1.2}]},
  B6: {ph: 'B', z: ZB.door, top: 330, keys: [{f: B(6), x: 420, y: 850, z: 1.1}, {f: B(6) + 4, x: 640, y: 830, z: 1.02, dur: 74, tone: 2}]},
  C7: {ph: 'C', z: ZC.desk, top: 344, keys: [{f: B(7), y: 850, z: 1}, {f: W(7, 'masih') - 8, x: 540, y: 800, z: 1.1, dur: 16, tone: 3}, {f: W(7, 'karena') - 2, x: 610, y: 850, z: 1.17, dur: 18, tone: 1}]},
  C8: {ph: 'C', z: ZC.shelf, top: 430, keys: [{f: B(8), y: 660, z: 1.08}, {f: B(8) + 4, y: 850, z: 1.04, dur: 18, tone: 0}, {f: W(8, 'beban') - 6, x: 520, y: 900, z: 1.12, dur: 14, r: -2, tone: 2}]},
  C9: {ph: 'C', z: ZC.desk, top: 470, keys: [{f: B(9), x: 470, y: 850, z: 1.04}, {f: W(9, 'takut') - 4, x: 420, y: 850, z: 1.2, dur: 20, tone: 2}, {f: W(9, 'tersinggung') - 12, x: 500, y: 830, z: 1.03, dur: 16, tone: 0}, {f: W(9, 'secara') - 8, x: 460, y: 830, z: 1.12, dur: 20, tone: 3}]},
  C10: {ph: 'C', z: ZC.hall, top: 330, keys: [{f: B(10), x: 380, y: 900, z: 1.28}, {f: B(10) + 5, x: 560, y: 838, z: 1, dur: 22, tone: 0}, {f: W(10, 'malah') - 4, x: 540, y: 760, z: 1.1, dur: 10, r: -2, tone: 2, c: 1.25}]},
  C11: {ph: 'C', z: ZC.corner, top: 300, keys: [{f: B(11), x: 400, y: 830, z: 1.06}, {f: W(11, 'cuma') - 4, x: 390, y: 780, z: 1.18, dur: 16, tone: 1}, {f: W(11, 'padahal') - 6, x: 740, y: 870, z: 1.14, dur: 20, tone: 3}, {f: W(11, 'disembunyikan') - 6, x: 810, y: 920, z: 1.3, dur: 14, tone: 2}]},
  D12: {ph: 'D', z: ZD.bed, top: 350, keys: [{f: B(12), y: 660, z: 1.06}, {f: B(12) + 2, y: 845, z: 1, dur: 26, tone: 0}, {f: W(12, 'urusan') - 8, x: 560, y: 850, z: 1.12, dur: 18, tone: 1}]},
  D13: {ph: 'D', z: ZD.gauge, top: 440, keys: [{f: B(13), x: 500, y: 850, z: 1}, {f: W(13, 'terangsang') - 4, x: 580, y: 800, z: 1.1, dur: 18, tone: 2}, {f: B(14) - 2, x: 540, y: 838, z: 1, dur: 14, tone: 1}, {f: W(14, 'justru') - 6, x: 580, y: 820, z: 1.14, dur: 12, r: 2, tone: 3, c: 1.26}]},
  D15: {ph: 'D', z: ZD.edge, top: 470, keys: [{f: B(15), x: 480, y: 850, z: 1.04}, {f: W(15, 'video') - 8, x: 330, y: 850, z: 1.32, dur: 16, tone: 1}, {f: W(15, 'bisa') - 4, x: 520, y: 838, z: 1, dur: 18, tone: 2, c: 1.1}, {f: W(15, 'respons') - 6, x: 620, y: 850, z: 1.1, dur: 18, tone: 3, c: 1.15}]},
  D16: {ph: 'D', z: ZD.bed, top: 330, keys: [{f: B(16), x: 520, y: 845, z: 0.98}, {f: W(16, 'sulit') - 8, x: 600, y: 760, z: 1.14, dur: 22, tone: 2}, {f: W(16, 'membayangkan') - 10, x: 540, y: 780, z: 1.04, dur: 18, tone: 1, c: 1.2}, {f: B(17) + 2, x: 520, y: 850, z: 1.05, dur: 18, tone: 0}, {f: W(17, 'tetapi') - 2, x: 800, y: 900, z: 1.24, dur: 26, tone: 3, c: 1.12}]},
  E18: {ph: 'E', z: ZE.door, top: 470, keys: [{f: B(18), y: 790, z: 0.94, tone: 2}, {f: B(18) + 6, y: 850, z: 1.06, dur: 50, tone: 0}, {f: B(19) + 4, y: 850, z: 1.2, dur: 16, tone: 3}]},
  E20: {ph: 'E', z: ZE.glass, top: 360, keys: [{f: B(20), x: 470, y: 820, z: 1.02, tone: 0}, {f: W(20, 'tapi') - 4, x: 620, y: 850, z: 1.1, dur: 22, tone: 2, c: 1.1}, {f: W(20, 'merasakannya') - 4, x: 730, y: 900, z: 1.22, dur: 18, tone: 1, top: 470}]},
  E21: {ph: 'E', z: ZE.glass, top: 350, keys: [{f: B(21), x: 480, y: 845, z: 1, tone: 3}, {f: W(21, 'tubuhnya') - 2, x: 560, y: 800, z: 1.16, dur: 20, tone: 1}, {f: W(21, 'lalu') - 4, x: 500, y: 838, z: 1.02, dur: 16, tone: 2, c: 1.2}]},
  E22: {ph: 'E', z: ZE.garden, top: 430, keys: [{f: B(22), y: 838, z: 1}, {f: W(22, 'luka') - 2, y: 900, z: 1.22, dur: 26, tone: 2}, {f: W(22, 'dikenal') - 4, y: 880, z: 1.08, dur: 16, tone: 3}, {f: W(22, 'karena') - 6, y: 930, z: 1.2, dur: 22, tone: 1}]},
  E23: {ph: 'E', z: ZE.garden, top: 360, keys: [{f: B(23), y: 850, z: 1, tone: 0}, {f: W(23, 'menyalahkan') - 6, y: 820, z: 1.12, dur: 18, tone: 3}, {f: W(23, 'padahal') - 6, x: 510, y: 838, z: 1.02, dur: 18, tone: 0}, {f: W(23, 'sudah') - 4, x: 550, y: 838, z: 1.06, dur: 26, tone: 1}]},
  F24: {ph: 'F', z: ZF.gate, top: 350, keys: [{f: B(24), y: 800, z: 1.16}, {f: B(24) + 1, y: 838, z: 1, dur: 22, tone: 0}, {f: W(24, 'percaya') - 6, y: 700, z: 1.34, dur: 20, tone: 1}, {f: W(24, 'dia') - 4, y: 800, z: 1.08, dur: 18, tone: 0, c: 1.1}]},
  F25: {ph: 'F', z: ZF.tree, top: 350, keys: [{f: B(25), x: 420, y: 850, z: 1.04, tone: 1}, {f: W(25, 'jangan') - 8, x: 380, y: 850, z: 1.16, dur: 14, tone: 0, c: 1.15}, {f: W(25, 'kalau') - 5, x: 540, y: 838, z: 1, dur: 16, tone: 1}, {f: W(25, 'rusak') - 8, x: 590, y: 830, z: 1.07, dur: 18, tone: 2}]},
  F26: {ph: 'F', z: ZF.open, top: 510, drift: 0.0002, keys: [{f: B(26), x: 700, y: 830, z: 0.84, tone: 1}, {f: B(26) + 12, x: 480, y: 850, z: 1.06, dur: 34, tone: 2}, {f: W(26, 'link') - 12, x: 270, y: 930, z: 1.62, dur: 14, tone: 3}, {f: W(26, 'pulihkan') - 14, x: 900, y: 850, z: 1.02, dur: 20, tone: 2, c: 1.1}, {f: W(26, 'dan') + 2, x: 716, y: 800, z: 0.8, dur: 84, tone: 3}]},
};
