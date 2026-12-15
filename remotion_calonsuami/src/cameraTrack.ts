// KAMERA virtual per tempat: keyframe [frame, x, y, zoom, rot] → subjek (x,y dunia) dibawa ke TENGAH layar (540, CY).
// Gerak ease-in-out, minimal 8 frame (video promo: ritme cepat 8-12 frame). SETIAP ZOOM-IN pindah ke tone background berikutnya (warna/kontras/tekstur; tempat tetap),
// zoom-out kembali ke tone dasar — dicampur halus selama gerak kamera. Shake & motion blur (whip) dihitung dari kecepatan kamera.
import {Easing} from 'remotion';
import {PTone, mixPT} from './places/Places';

export const CY = 845; // pusat zona ilustrasi (x 140-940, y 440-1250)
export type CamKey = {f: number; x: number; y: number; z: number; r?: number; dur?: number; tone?: number; ease?: 'io' | 'snap' | 'lin'};
export type Shake = [number, number, number]; // [frame, durasi, amplitudo px layar]
export type CamState = {x: number; y: number; z: number; r: number; tone: PTone; sx: number; sy: number};

const EIO = Easing.inOut(Easing.cubic), SNAP = Easing.out(Easing.exp);
const clamp = (v: number) => Math.max(0, Math.min(1, v));

// isi tone otomatis: zoom naik (>4%) → tone berikutnya (siklus 1..n-1), zoom turun → tone 0, lainnya tetap
export const withTones = (keys: CamKey[], nTones: number): Array<CamKey & {tone: number; dur: number}> => {
  let cur = keys[0]?.tone ?? 0, next = 1;
  return keys.map((k, i) => {
    const p = keys[i - 1];
    let tone = cur;
    if (k.tone !== undefined) tone = k.tone;
    else if (p && k.z > p.z * 1.04 && nTones > 1) { tone = next; next = next % (nTones - 1) + 1; }
    else if (p && k.z < p.z * 0.96) tone = 0;
    cur = tone;
    return {...k, tone, dur: Math.max(8, k.dur ?? 12)};
  });
};

export const camAt = (f: number, keysIn: CamKey[], tones: PTone[], shakes: Shake[] = []): CamState => {
  const keys = withTones(keysIn, tones.length);
  let i = 0;
  for (let k = 0; k < keys.length; k++) if (f >= keys[k].f) i = k;
  const K = keys[i], P = keys[Math.max(0, i - 1)];
  const raw = i === 0 ? 1 : clamp((f - K.f) / K.dur);
  const e = K.ease === 'snap' ? SNAP(raw) : K.ease === 'lin' ? raw : EIO(raw);
  const lerp = (a: number, b: number) => a + (b - a) * e;
  // zoom diinterpolasi secara logaritmik (terasa konstan)
  const z = Math.exp(lerp(Math.log(P.z), Math.log(K.z)));
  const tone = mixPT(tones[P.tone] ?? tones[0], tones[K.tone] ?? tones[0], raw);
  let sx = 0, sy = 0;
  for (const [sf, d, a] of shakes) if (f >= sf && f < sf + d) {
    const k = 1 - (f - sf) / d;
    sx += Math.sin(f * 2.7) * a * k; sy += Math.cos(f * 3.3) * a * k * 0.7;
  }
  return {x: lerp(P.x, K.x), y: lerp(P.y, K.y), z, r: lerp(P.r ?? 0, K.r ?? 0), tone, sx, sy};
};

export const camTransform = (c: CamState) => `translate(${540 + c.sx},${CY + c.sy}) rotate(${c.r}) scale(${c.z}) translate(${-c.x},${-c.y})`;

// kecepatan kamera di layar (px/frame) → motion blur
export const camBlur = (f: number, keys: CamKey[], tones: PTone[]) => {
  const a = camAt(f - 1, keys, tones), b = camAt(f, keys, tones);
  const vx = (b.x - a.x) * b.z, vy = (b.y - a.y) * b.z, vz = Math.abs(Math.log(b.z / a.z)) * 900;
  return {bx: Math.min(18, Math.abs(vx) * 0.12 + vz * 0.04), by: Math.min(18, Math.abs(vy) * 0.12 + vz * 0.04)};
};
