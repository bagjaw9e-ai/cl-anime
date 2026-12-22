// KAMERA virtual video "seribu adegan": keyframe {f, x, y, z} → titik dunia (x,y) dibawa ke TENGAH zona ilustrasi (540, CY).
// CamKey MULAI bergerak di frame f dan SAMPAI di f + dur (interpolasi dari key sebelumnya), ease-in-out (min 12 frame) atau 'lin' (one shot konstan).
// SETIAP ZOOM-IN pindah ke tone background berikutnya (warna) + kontras naik (CSS contrast di lapis background); tempat TETAP. Zoom-out kembali ke
// tone dasar & kontras 1. Tone/kontras dicampur halus selama gerak kamera. Subtitle tidak ikut kamera (dirender di luar).
import {Easing} from 'remotion';
import {Tone, mixTone} from './places/Places';

export const CY = 790; // pusat zona ilustrasi (x 140-940, y 380-1200)
export type CamKey = {f: number; x: number; y: number; z: number; r?: number; dur?: number; tone?: number; c?: number; ease?: 'io' | 'lin' | 'out'};
export type Shake = [number, number, number]; // [frame, durasi, amplitudo px layar]
export type CamState = {x: number; y: number; z: number; r: number; tone: Tone; con: number; sx: number; sy: number};
type FullKey = CamKey & {tone: number; c: number; dur: number};

const EIO = Easing.inOut(Easing.cubic), EOUT = Easing.out(Easing.cubic);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const CON_SEQ = [1.14, 1.08, 1.22, 1.12];

// isi tone + kontras otomatis: zoom naik (>4%) → tone berikutnya (siklus 1..n-1) + kontras naik, zoom turun → tone 0 & kontras 1, lainnya tetap
export const withTones = (keys: CamKey[], nTones: number): FullKey[] => {
  let cur = keys[0]?.tone ?? 0, con = keys[0]?.c ?? 1, next = 1, ci = 0;
  return keys.map((k, i) => {
    const p = keys[i - 1];
    let tone = cur, c = con;
    if (p && k.z > p.z * 1.04 && nTones > 1) { tone = next; next = next % (nTones - 1) + 1; c = CON_SEQ[ci++ % CON_SEQ.length]; }
    else if (p && k.z < p.z * 0.96) { tone = 0; c = 1; }
    if (k.tone !== undefined) tone = k.tone;
    if (k.c !== undefined) c = k.c;
    cur = tone; con = c;
    return {...k, tone, c, dur: Math.max(k.ease === 'lin' ? 1 : 12, k.dur ?? 16)};
  });
};

const cache = new WeakMap<CamKey[], FullKey[]>();
const full = (keys: CamKey[], n: number) => {
  let v = cache.get(keys);
  if (!v) { v = withTones(keys, n); cache.set(keys, v); }
  return v;
};

export const camAt = (f: number, keysIn: CamKey[], tones: Tone[], shakes: Shake[] = []): CamState => {
  const keys = full(keysIn, tones.length);
  let i = 0;
  for (let k = 0; k < keys.length; k++) if (f >= keys[k].f) i = k;
  const K = keys[i], P = keys[Math.max(0, i - 1)];
  const raw = i === 0 ? 1 : cl((f - K.f) / K.dur);
  const e = K.ease === 'lin' ? raw : K.ease === 'out' ? EOUT(raw) : EIO(raw);
  const lerp = (a: number, b: number) => a + (b - a) * e;
  const z = Math.exp(lerp(Math.log(P.z), Math.log(K.z))); // zoom logaritmik (terasa konstan)
  const tone = mixTone(tones[P.tone] ?? tones[0], tones[K.tone] ?? tones[0], e);
  let sx = 0, sy = 0;
  for (const [sf, d, a] of shakes) if (f >= sf && f < sf + d) {
    const k = 1 - (f - sf) / d;
    sx += Math.sin(f * 2.7) * a * k; sy += Math.cos(f * 3.3) * a * k * 0.7;
  }
  return {x: lerp(P.x, K.x), y: lerp(P.y, K.y), z, r: lerp(P.r ?? 0, K.r ?? 0), tone, con: lerp(P.c, K.c), sx, sy};
};

export const camTransform = (c: CamState) => `translate(${540 + c.sx},${CY + c.sy}) rotate(${c.r}) scale(${c.z}) translate(${-c.x},${-c.y})`;
// posisi layar dari titik dunia
export const toScreen = (c: CamState, x: number, y: number) => ({x: 540 + (x - c.x) * c.z, y: CY + (y - c.y) * c.z});

// motion blur dari kecepatan kamera (px layar/frame)
export const camBlur = (f: number, keys: CamKey[], tones: Tone[]) => {
  const a = camAt(f - 1, keys, tones), b = camAt(f, keys, tones);
  const vx = (b.x - a.x) * b.z, vy = (b.y - a.y) * b.z, vz = Math.abs(Math.log(b.z / a.z)) * 900;
  return {bx: Math.min(14, Math.abs(vx) * 0.1 + vz * 0.03), by: Math.min(14, Math.abs(vy) * 0.1 + vz * 0.03)};
};

// jalur kamera KONSTAN (one shot): titik [p 0..1, x, y, z, tone, c] di antara frame f0..f1 → key linear berurutan (zoom log-linear)
export const linPath = (f0: number, f1: number, pts: Array<[number, number, number, number, number, number]>): CamKey[] =>
  pts.map(([p, x, y, z, tone, c], i) => {
    const fi = Math.round(f0 + p * (f1 - f0));
    const fp = i === 0 ? fi : Math.round(f0 + pts[i - 1][0] * (f1 - f0));
    return {f: fp, x, y, z, tone, c, ease: 'lin' as const, dur: Math.max(1, fi - fp)};
  });
