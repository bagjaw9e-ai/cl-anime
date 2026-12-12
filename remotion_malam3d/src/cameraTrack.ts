// KAMERA 3D per frame: posisi, lookAt, FOV, roll per keyframe (gerak dolly/tilt/orbit/punch-in antar beat) + TONE ruangan yang berganti
// tiap zoom-in (tempat sama, warna/kontras beda) + helper transisi besar antar fase (fly-through, top-down, fly-up, whip).
import {Cam} from './three/CameraRig';
import {lerpTone, Tone} from './three/Tone';

export type V3 = [number, number, number];
export type EaseName = 'io' | 'out' | 'in' | 'lin' | 'back' | 'snap';
const cl = (x: number) => Math.max(0, Math.min(1, x));
export const EASE: Record<EaseName, (x: number) => number> = {
  lin: (x) => cl(x),
  io: (x) => { const k = cl(x); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; },
  out: (x) => 1 - Math.pow(1 - cl(x), 3),
  in: (x) => Math.pow(cl(x), 3),
  // overshoot kecil (snap dolly ala referensi)
  back: (x) => { const c = 1.6, k = cl(x) - 1; return 1 + (c + 1) * k * k * k + c * k * k; },
  // cepat di awal, mendarat halus (punch/snap)
  snap: (x) => 1 - Math.pow(1 - cl(x), 5),
};

const lv = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const lerpCam = (a: Cam, b: Cam, k: number): Cam => ({
  pos: lv(a.pos, b.pos, k), target: lv(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k,
  roll: (a.roll ?? 0) + ((b.roll ?? 0) - (a.roll ?? 0)) * k, sy: a.sy === undefined && b.sy === undefined ? undefined : (a.sy ?? 115) + ((b.sy ?? 115) - (a.sy ?? 115)) * k,
});

// kamera "membidik" subjek: yaw (derajat, 0 = kamera di +z subjek), pitch (derajat ke atas), jarak, fov, roll
export const aim = (subj: V3, yaw: number, pitch: number, dist: number, fov = 40, roll = 0, sy?: number): Cam => {
  const y = (yaw * Math.PI) / 180, p = (pitch * Math.PI) / 180;
  return {pos: [subj[0] + Math.sin(y) * Math.cos(p) * dist, subj[1] + Math.sin(p) * dist, subj[2] + Math.cos(y) * Math.cos(p) * dist], target: subj, fov, roll, sy};
};

// MOVE: kamera diam di posisi sebelumnya sampai `at`, lalu bergerak ke `cam` selama `dur` frame dengan easing.
// Move pertama = posisi awal (dur 0). `cam` boleh fungsi frame → Cam (kamera hidup: drift/orbit/track subjek bergerak).
export type CamSrc = Cam | ((f: number) => Cam);
export type Move = {at: number; dur?: number; cam: CamSrc; ease?: EaseName};
const get = (c: CamSrc, f: number) => (typeof c === 'function' ? c(f) : c);
export const camTrack = (moves: Move[], f: number): Cam => {
  let i = 0;
  while (i + 1 < moves.length && moves[i + 1].at <= f) i++;
  const m = moves[i];
  if (i === 0 || f >= m.at + (m.dur ?? 0)) return get(m.cam, f);
  const prev = get(moves[i - 1].cam, f);
  const k = EASE[m.ease ?? 'io']((f - m.at) / Math.max(1, m.dur ?? 1));
  return lerpCam(prev, get(m.cam, f), k);
};

// TONE track: ganti tone tiap zoom-in (biasanya barengan dengan move zoom-in)
export type ToneStep = {at: number; dur?: number; tone: Tone};
export const toneTrack = (steps: ToneStep[], f: number): Tone => {
  let i = 0;
  while (i + 1 < steps.length && steps[i + 1].at <= f) i++;
  const s = steps[i];
  if (i === 0 || f >= s.at + (s.dur ?? 10)) return s.tone;
  return lerpTone(steps[i - 1].tone, s.tone, EASE.io((f - s.at) / (s.dur ?? 10)));
};

// guncangan kamera deterministik (snap, benturan)
export const shake = (cam: Cam, f: number, f0: number, dur = 8, amp = 0.05, seed = 1): Cam => {
  const k = f - f0;
  if (k < 0 || k >= dur) return cam;
  const a = amp * (1 - k / dur);
  const dx = Math.sin(k * 2.9 + seed) * a, dy = Math.cos(k * 3.7 + seed * 2) * a;
  return {...cam, pos: [cam.pos[0] + dx, cam.pos[1] + dy, cam.pos[2]], target: [cam.target[0] + dx * 0.5, cam.target[1] + dy * 0.5, cam.target[2]], roll: (cam.roll ?? 0) + Math.sin(k * 4.1) * a * 20};
};

// drift pelan (kamera tidak pernah benar-benar mati, kecuali hold akhir hook)
export const drift = (cam: Cam, f: number, amp = 0.04, speed = 0.6): Cam => {
  const t = f / 30;
  return {...cam, pos: [cam.pos[0] + Math.sin(t * speed) * amp, cam.pos[1] + Math.sin(t * speed * 0.7 + 1) * amp * 0.5, cam.pos[2] + Math.cos(t * speed * 0.8) * amp * 0.6]};
};

// ---------- TRANSISI BESAR (hanya di pergantian fase) ----------
// keluar: kamera melesat dari `from` ke arah `dir` (+ naik), dipakai di frame akhir shot lama
export const exitMove = (from: Cam, dir: V3, lift: number, k: number, roll = 0, tiltUp = 0): Cam => {
  const e = EASE.in(k);
  return {
    ...from,
    pos: [from.pos[0] + dir[0] * e, from.pos[1] + dir[1] * e + lift * e, from.pos[2] + dir[2] * e],
    target: [from.target[0] + dir[0] * e, from.target[1] + dir[1] * e + lift * e + tiltUp * e, from.target[2] + dir[2] * e],
    fov: from.fov + 10 * e, roll: (from.roll ?? 0) + roll * e,
  };
};
// masuk: kamera datang dari `start` (atas/luar) ke `to` dengan ease-out (mendarat halus)
export const enterMove = (start: Cam, to: Cam, k: number): Cam => lerpCam(start, to, EASE.out(k));
