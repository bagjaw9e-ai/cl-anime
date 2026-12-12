// Helper scene: tipe frame 3D per bagian, pop-in/pop-out elemen (overshoot), sinkron beat/kata, karakter dengan frame global.
import React from 'react';
import {Cam} from '../three/CameraRig';
import {Tone} from '../three/Tone';
import {Focus} from '../three/PostFx';
import {beatEnd, beatF, wordInBeat} from '../timeline';
import {EASE, V3} from '../cameraTrack';

export type Frame3D = {
  cam: Cam; tone: Tone; subj: V3; content: React.ReactNode;
  focus?: Focus | null;        // null = DOF mati
  lightTarget?: V3; span?: number;
  subjLight?: number;          // pengali lampu subjek (0 = mati)
};
export type SectionDef = {id: string; from: number; to: number; render: (f: number) => Frame3D};

export const B = (id: number, off = 0) => beatF(id, off);
export const E = (id: number) => beatEnd(id);
export const W = (id: number, w: string, nth = 0) => wordInBeat(id, w, nth);
export const seg = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / Math.max(1, b - a)));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const lv = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const deg = (d: number) => (d * Math.PI) / 180;

// skala pop: masuk dengan overshoot (din frame), keluar mengecil (dout frame). b = frame mulai keluar (opsional).
export const popK = (f: number, a: number, b?: number, din = 9, dout = 6) => {
  if (f < a) return 0;
  const kin = EASE.back((f - a) / din);
  if (b === undefined || f < b) return kin;
  const ko = 1 - EASE.in((f - b) / dout);
  return Math.max(0, Math.min(kin, ko));
};
export const Pop: React.FC<{f: number; a: number; b?: number; p?: V3; r?: V3; s?: number; din?: number; dout?: number; children: React.ReactNode}> = ({
  f, a, b, p, r, s = 1, din, dout, children}) => {
  const k = popK(f, a, b, din, dout);
  if (k <= 0.002) return null;
  return <group position={p} rotation={r} scale={s * k}>{children}</group>;
};
// fase animasi 0..1 dengan easing (dipakai untuk parameter props)
export const ramp = (f: number, a: number, b: number, ease: keyof typeof EASE = 'io') => EASE[ease](seg(f, a, b));
// keyframe angka / vektor: [frame, nilai] terurut; di antara key diinterpolasi dengan easing, di luar rentang ditahan.
// (tahan nilai = tulis 2 key bernilai sama)
export const track = (keys: Array<[number, number]>, f: number, ease: keyof typeof EASE = 'io') => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 0; i + 1 < keys.length; i++) {
    const [fa, a] = keys[i], [fb, b] = keys[i + 1];
    if (f < fb) return lerp(a, b, EASE[ease]((f - fa) / Math.max(1, fb - fa)));
  }
  return keys[keys.length - 1][1];
};
export const trackV = (keys: Array<[number, V3]>, f: number, ease: keyof typeof EASE = 'io'): V3 => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 0; i + 1 < keys.length; i++) {
    const [fa, a] = keys[i], [fb, b] = keys[i + 1];
    if (f < fb) return lv(a, b, EASE[ease]((f - fa) / Math.max(1, fb - fa)));
  }
  return keys[keys.length - 1][1];
};
// keluar fly-through: kamera melesat MAJU searah pandang (+ sedikit roll)
export const exitFwd = (cam: Cam, k: number, amount = 4.5, roll = 8): Cam => {
  const d: V3 = [cam.target[0] - cam.pos[0], cam.target[1] - cam.pos[1], cam.target[2] - cam.pos[2]];
  const L = Math.hypot(...d) || 1;
  const e = EASE.in(k), m = (amount * e) / L;
  return {...cam, pos: [cam.pos[0] + d[0] * m, cam.pos[1] + d[1] * m, cam.pos[2] + d[2] * m],
    target: [cam.target[0] + d[0] * m, cam.target[1] + d[1] * m, cam.target[2] + d[2] * m], fov: cam.fov + 12 * e, roll: (cam.roll ?? 0) + roll * e};
};
// keluar naik (untuk top-down / fly-up berikutnya): kamera naik cepat sambil mendongak
export const exitUp = (cam: Cam, k: number, lift = 5.5, tilt = 7): Cam => {
  const e = EASE.in(k);
  return {...cam, pos: [cam.pos[0], cam.pos[1] + lift * e, cam.pos[2]], target: [cam.target[0], cam.target[1] + (lift + tilt) * e, cam.target[2]], fov: cam.fov + 10 * e};
};
// fase integral untuk ritme yang berubah (mis. BPM naik): Σ rate(g)/30 dari f0..f
export const integ = (f0: number, f: number, rate: (g: number) => number) => {
  let s = 0;
  for (let g = f0; g < f; g++) s += rate(g) / 30;
  return s;
};
