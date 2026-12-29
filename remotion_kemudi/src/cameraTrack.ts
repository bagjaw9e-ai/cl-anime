// KAMERA virtual. CamKey mulai bergerak di frame f dan SAMPAI di f + dur (min 10 frame, ease-in-out). x,y = titik di koordinat sudut (0..1080) yang dibawa ke tengah layar.
// SETIAP ZOOM IN → tone latar berganti + kontras naik (tempat tetap, tetap gelap). Zoom out kembali ke tone dasar. Subtitle/baterai/kotak seleksi tidak ikut kamera.
import {CX, CY, Cam, Pal, mixC, mixPal} from './backgrounds/kit';
import {TONES} from './backgrounds/tones';
import {ZA, ZB, ZC} from './backgrounds/PlacesABC';
import {ZD, ZE, ZF} from './backgrounds/PlacesDEF';
import {EV} from './characterTrack';
import {io, lerp} from './theme';
import {B, E, Phase, VO_END_F, W} from './timeline';
export type CamKey = {f: number; x?: number; y?: number; z?: number; r?: number; dur?: number; tone?: number; c?: number; top?: number; ease?: 'io' | 'lin'};
type Full = Required<CamKey>;
/** top = y dunia elemen teratas (kepala/kartu): kamera otomatis turun supaya elemen itu tidak menabrak ikon baterai (layar y ≥ 345) */
export type Track = {ph: Phase; z: number; keys: CamKey[]; drift?: number; top?: number};
const SAFE = 345, CON = [1.12, 1.2, 1.08, 1.16];
const fill = (keys: CamKey[], n: number, top: number): Full[] => {
  const base = keys[0].tone ?? 0; let cur = base, con = keys[0].c ?? 1, nx = cur + 1, ci = 0; const out: Full[] = [];
  keys.forEach((k, i) => { const p = out[i - 1], q = {x: k.x ?? p?.x ?? CX, y: k.y ?? p?.y ?? CY, z: k.z ?? p?.z ?? 1, r: k.r ?? 0};
    if (p && q.z > p.z * 1.03) { let v = nx % n; if (v === cur) v = (v + 1) % n; cur = k.tone ?? v; nx = cur + 1; con = k.c ?? CON[ci++ % 4]; } else if (p && q.z < p.z * 0.97) { cur = k.tone ?? base; con = k.c ?? 1; } else { cur = k.tone ?? cur; con = k.c ?? con; }
    out.push({...q, f: k.f, dur: Math.max(k.ease === 'lin' ? 1 : 10, k.dur ?? 14), tone: cur, c: con, top: k.top ?? p?.top ?? top, ease: k.ease ?? 'io'}); });
  return out;
};
const conPal = (p: Pal, c: number): Pal => c === 1 ? p : Object.fromEntries(Object.entries(p).map(([k, v]) => [k, ['li', 'ac', 'b1', 'b2'].includes(k) ? mixC(v, '#FFFFFF', (c - 1) * 0.5) : '#' + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round((parseInt(v.slice(i, i + 2), 16) - 46) * c + 43))).toString(16).padStart(2, '0')).join('')])) as unknown as Pal;
const memo = new WeakMap<Track, Full[]>();
type St = {x: number; y: number; z: number; r: number; top: number; p: Pal};
/** keadaan kamera pada key ke-i di frame f; titik awalnya = keadaan NYATA key sebelumnya saat key ini mulai (jadi tidak pernah loncat walau gerakannya bertumpuk) */
const stateAt = (tr: Track, ks: Full[], i: number, f: number): St => {
  const K = ks[i], goal = conPal(TONES[tr.ph][K.tone], K.c), dz = 1 + (tr.drift ?? 0.0005) * Math.max(0, f - K.f - (i ? K.dur : 0)); if (!i) return {x: K.x, y: K.y, z: K.z * dz, r: K.r, top: K.top, p: goal};
  const P = stateAt(tr, ks, i - 1, K.f), raw = Math.min(1, Math.max(0, (f - K.f) / K.dur)), e = K.ease === 'lin' ? raw : io(raw);
  return {x: lerp(P.x, K.x, e), y: lerp(P.y, K.y, e), z: Math.exp(lerp(Math.log(P.z), Math.log(K.z), e)) * dz, r: lerp(P.r, K.r, e), top: lerp(P.top, K.top, e), p: mixPal(P.p, goal, e)};
};
export const camAt = (tr: Track, f: number): {cam: Cam; p: Pal} => {
  let ks = memo.get(tr); if (!ks) { ks = fill(tr.keys, TONES[tr.ph].length, tr.top ?? 440); memo.set(tr, ks); }
  let i = 0; ks.forEach((k, n) => { if (f >= k.f) i = n; }); const s = stateAt(tr, ks, i, f);
  return {cam: {x: tr.z - 540 + s.x, y: Math.min(s.y, s.top + (CY - SAFE) / s.z), z: s.z, r: s.r + Math.sin(f * 0.021) * 0.18}, p: s.p};
};
export const toScreen = (tr: Track, c: Cam, x: number, y: number): [number, number] => [CX + (x + tr.z - 540 - c.x) * c.z, CY + (y - c.y) * c.z];

export const CAM: Record<string, Track> = {
  A1: {ph: 'A', z: ZA.aisle, top: 420, keys: [{f: 0, y: 780, z: 0.94}, {f: 1, x: 536, y: 830, z: 1.02, dur: 30, tone: 0}, {f: W(1, 'pria') - 2, x: 740, y: 900, z: 1.3, dur: 14, r: -2, tone: 3, top: 452}]},
  A2: {ph: 'A', z: ZA.side, top: 330, keys: [{f: B(2), x: 560, y: 900, z: 1.14, tone: 1, top: 440}, {f: B(2) + 8, x: 560, y: 740, z: 0.98, dur: 20, tone: 1, top: 380}, {f: EV.urge[0] - 2, x: 610, y: 620, z: 1.08, dur: 16, tone: 2, r: 1.5, top: 320}]},
  A3: {ph: 'A', z: ZA.altar, top: 350, keys: [{f: B(3), y: 830, z: 0.96}, {f: W(3, 'masa') - 6, x: 400, y: 930, z: 1.18, dur: 18, tone: 2}, {f: W(3, 'mau') - 6, x: 566, y: 840, z: 1.02, dur: 18, tone: 3, c: 1.1}]},
  B4: {ph: 'B', z: ZB.b4, top: 352, keys: [{f: B(4), y: 900, z: 1.18}, {f: B(4) + 1, y: 820, z: 0.98, dur: 20, tone: 0}, {f: W(4, 'nafsu') - 8, x: 570, y: 760, z: 1.1, dur: 20, tone: 1}, {f: W(4, 'hubungan') - 6, x: 610, y: 830, z: 1.16, dur: 24, tone: 2}]},
  B5: {ph: 'B', z: ZB.b5, top: 332, keys: [{f: B(5), y: 830, z: 0.96, tone: 2}, {f: B(5) + 44, x: 580, y: 800, z: 1.02, dur: 22, tone: 1}, {f: W(5, 'pornografi') - 4, x: 640, y: 700, z: 1.12, dur: 22, tone: 3}]},
  B6: {ph: 'B', z: ZB.b6, top: 370, keys: [{f: B(6), x: 600, y: 830, z: 0.98, tone: 1}, {f: W(6, 'istri') - 4, x: 400, y: 860, z: 1.13, dur: 22, tone: 2}, {f: W(6, 'alat') - 8, x: 392, y: 860, z: 1.2, dur: 34, tone: 3, c: 1.2}]},
  B7: {ph: 'B', z: ZB.b7, top: 440, keys: [{f: B(7), x: 250, y: 880, z: 1.3, tone: 2}, {f: W(7, 'tersiksa') - 16, x: 600, y: 830, z: 1.02, dur: 24, tone: 0, c: 1.1}, {f: EV.flick - 4, x: 700, y: 820, z: 1.14, dur: 14, tone: 1}]},
  B8: {ph: 'B', z: ZB.b8, top: 385, keys: [{f: B(8), x: 440, y: 830, z: 1, tone: 0}, {f: EV.rage - 4, x: 570, y: 760, z: 1.13, dur: 10, r: -2, tone: 3}, {f: W(8, 'karena') - 4, x: 990, y: 800, z: 1, dur: 20, tone: 2, c: 1.1}, {f: W(8, 'pusat') - 6, x: 1226, y: 750, z: 1.3, dur: 24, tone: 3}, {f: W(8, 'terbiasa'), x: 1000, y: 760, z: 1.03, dur: 24, tone: 2, c: 1.15}, {f: W(8, 'pornografi') - 8, x: 1090, y: 780, z: 1.14, dur: 26, tone: 1}]},
  C9: {ph: 'C', z: ZC.rack, top: 410, keys: [{f: B(9), y: 820, z: 0.96}, {f: W(9, 'terbentuk') - 4, x: 580, y: 780, z: 1.02, dur: 30, tone: 2}, {f: W(9, 'dipulihkan') - 4, x: 566, y: 740, z: 1.07, dur: 26, tone: 3}, {f: W(9, 'link') - 14, x: 566, y: 860, z: 1.12, dur: 16, tone: 1}]},
  C10: {ph: 'C', z: ZC.hall, top: 380, keys: [{f: B(10), x: 480, y: 830, z: 1}, {f: W(10, 'fase') - 8, x: 600, y: 740, z: 1.12, dur: 18, r: 2, tone: 2}, {f: W(10, 'istri') - 10, x: 572, y: 820, z: 1, dur: 24, tone: 2, c: 1.24}, {f: W(10, 'suaminya') - 4, x: 592, y: 760, z: 1.07, dur: 40, tone: 3, c: 0.94}]},
  C11: {ph: 'C', z: ZC.door, top: 380, drift: 0, keys: [{f: B(11), x: 340, y: 830, z: 1}, {f: B(11) + 8, x: 560, y: 830, z: 1.04, dur: 34, tone: 0}, {f: W(11, 'emosinya') - 8, x: 800, y: 840, z: 1.22, dur: 36, tone: 1}]},
  D12: {ph: 'D', z: ZD.bar, top: 350, keys: [{f: B(12), x: 760, y: 760, z: 1.14}, {f: B(12) + 8, x: 500, y: 830, z: 1, dur: 20, tone: 0}, {f: W(12, 'kenapa') - 2, x: 440, y: 830, z: 1.1, dur: 22, tone: 3}]},
  D13: {ph: 'D', z: ZD.bar, top: 350, keys: [{f: B(13), x: 440, y: 830, z: 1.11, tone: 3, c: 1.12}, {f: B(13) + 1, x: 530, y: 830, z: 0.98, dur: 13, tone: 0, c: 1}, {f: EV.slam - 3, x: 520, y: 800, z: 1.06, dur: 10, r: -2.4, tone: 2}]},
  D14: {ph: 'D', z: ZD.bar, top: 430, keys: [{f: B(14), x: 600, y: 830, z: 0.98, tone: 2}, {f: W(14, 'mengancam') - 8, x: 744, y: 900, z: 1.18, dur: 18, tone: 1}]},
  D15: {ph: 'D', z: ZD.fridge, top: 415, keys: [{f: B(15), y: 830, z: 0.98}, {f: W(15, 'terbiasa') - 4, x: 600, y: 770, z: 1.1, dur: 30, tone: 1}, {f: W(15, 'bokep') - 4, x: 550, y: 830, z: 0.98, dur: 15, tone: 0}, {f: EV.jolt - 3, x: 550, y: 820, z: 1.07, dur: 10, r: 2, tone: 2}]},
  D16: {ph: 'D', z: ZD.brake, top: 365, keys: [{f: B(16), x: 330, y: 780, z: 1.22, tone: 2, top: 430}, {f: W(16, 'prefrontal') - 6, x: 560, y: 820, z: 1, dur: 20, tone: 3, top: 365}, {f: W(16, 'rem') - 8, x: 570, y: 900, z: 1.06, dur: 20, tone: 0}]},
  D17: {ph: 'D', z: ZD.bath, top: 420, keys: [{f: B(17), x: 440, y: 820, z: 1.08, tone: 0}, {f: EV.go - 8, x: 540, y: 830, z: 0.98, dur: 16, tone: 3}, {f: EV.inBath - 6, x: 580, y: 860, z: 1.06, dur: 26, tone: 1}]},
  E18: {ph: 'E', z: ZE.sofa, top: 380, keys: [{f: B(18), x: 800, y: 820, z: 0.82, tone: 0}, {f: B(18) + 26, x: 560, y: 830, z: 1.02, dur: 22, tone: 1}, {f: W(18, 'dengan') + 2, x: 640, y: 780, z: 1.18, dur: 22, tone: 2}, {f: W(18, 'pernikahan') - 4, x: 800, y: 830, z: 0.83, dur: 30, tone: 3, c: 1.1}]},
  E19: {ph: 'E', z: ZE.plea, top: 400, keys: [{f: B(19), x: 530, y: 840, z: 0.98}, {f: B(19) + 1, x: 540, y: 830, z: 0.94, dur: 14, tone: 0}, {f: W(19, 'masih') + 2, x: 524, y: 800, z: 0.97, dur: 30, tone: 1}, {f: EV.kneel - 14, x: 850, y: 830, z: 1.02, dur: 22, tone: 2}, {f: EV.paper - 4, x: 860, y: 780, z: 1.09, dur: 18, tone: 1}]},
  E20: {ph: 'E', z: ZE.board, top: 390, keys: [{f: B(20), x: 540, y: 830, z: 1, tone: 1}, {f: B(20) + 1, x: 580, y: 790, z: 1.12, dur: 28, tone: 2}]},
  E21: {ph: 'E', z: ZE.cal, top: 380, keys: [{f: B(21), x: 330, y: 780, z: 1.14, tone: 0}, {f: B(21) + 36, x: 560, y: 830, z: 0.98, dur: 18, tone: 3}, {f: W(21, 'hal') - 8, x: 690, y: 790, z: 1.14, dur: 18, tone: 1}]},
  E22: {ph: 'E', z: ZE.board, top: 390, keys: [{f: B(22), x: 600, y: 720, z: 1.12, tone: 2}, {f: EV.tear + 16, x: 520, y: 860, z: 1.02, dur: 18, tone: 2, c: 1.1}, {f: W(22, 'janjinya') - 4, x: 580, y: 850, z: 1.1, dur: 26, tone: 3}, {f: W(22, 'kepercayaan') - 8, x: 560, y: 930, z: 1.08, dur: 18, tone: 1, c: 1.05}, {f: EV.rebuild - 4, x: 590, y: 880, z: 1.16, dur: 18, tone: 3, c: 1.2}]},
  // pull-out pelan selama kalimat 23, lalu diam sampai BGM habis
  F23: {ph: 'F', z: ZF.mirror, top: 400, drift: 0, keys: [{f: B(23), x: 610, y: 830, z: 1.2, tone: 1, c: 1.12}, {f: B(23) + 6, x: 512, y: 830, z: 0.86, dur: VO_END_F - B(23) - 12, tone: 0}]},
};
export const lastF = E(23);
