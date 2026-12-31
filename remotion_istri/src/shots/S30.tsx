// 30 · Two-shot dari pintu. Bimo dengan dua tangan di udara.
import {React, Kamar, Rig, Phone, L_KAMAR, mix, NisaBed, Koper, out, type ShotFn} from './kit';
export const S30: ShotFn = ({t, u, s, talk}) => {
  const k = out(s / 0.22), b = Math.sin(s * 13) * 0.018;
  return {cam: {p: [mix(3.2, 3.06, u), 1.2, 0.8], at: [0.5, 0.96, 0.71], fov: 54}, light: {...L_KAMAR, pts: [L_KAMAR.pts![0], {p: [2.2, 1.7, 1.0], c: '#FFD9A0', i: 0.9, d: 2.6}]}, look: {near: 3.6, far: 10}, node: <>
    <Kamar t={t} rain={false} /><NisaBed t={t} /><Koper />
    <Rig who="bimo" p={[0.78, 0, 1.08]} yaw={112} t={t} talk={talk} face={{e: 'cemas', e2: 'marah', mix: 0.25, gaze: [0.15, 0.05]}} pose={{lean: [mix(0, 6, k), 0, 0], head: [-3, 6, 0], L: {to: [mix(0.24, 0.29, k), mix(0.6, 1.16 + b, k), mix(0.15, 0.16, k)], f: [0.1, 0.98, 0.1], n: [0, 0, 1], pose: 'open', pole: [1, -0.5, -0.1]}, R: {to: [mix(-0.24, -0.34, k), mix(0.6, 1.16 - b, k), mix(0.15, 0.16, k)], f: [-0.1, 0.98, 0.1], n: [0, 0, 1], pose: 'open', pole: [-1, -0.5, -0.1]}}} />
    <Rig who="arga" p={[1.5, 0, 0.26]} yaw={-38} t={t} face={{e: 'cemas', gaze: [0, 0]}} pose={{lean: [-3, 0, 0], head: [3, 0, 0], R: {to: [-0.22, 0.6, 0.22], f: [0.15, 0.75, 0.55], n: [0.3, 0.5, -0.8], pose: 'grip', pole: [-0.9, -0.6, 0]}}} holdR={<Phone p={[0, 0.088, 0.036]} screen="mati" />} />
  </>};
};
