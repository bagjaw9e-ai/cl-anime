// 23 · Low wide. Bimo menunjuk ke arah Nisa.
import {React, Kamar, Rig, Phone, kf, L_KAMAR, LorongLuar, mix, out, type ShotFn} from './kit';
export const S23: ShotFn = ({t, u, s, talk, w}) => {
  const k = out((s - w(2) + 0.12) / 0.2), b = Math.sin(s * 14) * 0.02;
  return {cam: {p: [mix(-0.42, -0.34, u), 0.42, mix(2.5, 2.38, u)], at: [1.1, 0.93, 0.5], fov: 63}, light: L_KAMAR, look: {near: 4, far: 12}, node: <>
    <Kamar t={t} rain={false} /><LorongLuar t={t} front={null} />
    <Rig who="bimo" p={[1.42, 0, 1.0]} yaw={-72} t={t} talk={talk} face={{e: 'serius', gaze: [0.2, 0.05]}} pose={{lean: [5, 0, 0], head: [0, 6, 0], R: {to: [mix(-0.2, -0.1, k), mix(0.86, 0.88 + b, k), mix(0.24, 0.44, k)], f: [mix(-0.1, 0.05, k), mix(0.9, 0.02, k), mix(0.4, 1, k)], n: [0, -1, 0.2], pose: k > 0.3 ? 'point' : 'open', pole: [-0.9, -0.7, 0]}, L: {to: [0.3, 0.72, 0.3], f: [0.3, 0.2, 0.9], n: [0, 1, 0], pose: 'open'}, lL: {to: [0.14, 0.075, 0.12]}, lR: {to: [-0.12, 0.075, -0.06]}}} />
    <Rig who="arga" p={[0.62, 0, 0.36]} yaw={48} t={t} face={{e: 'cemas', gaze: [0.2, 0]}} pose={{lean: [-5, 0, 0], head: [-2, kf(s, [w(3), 0], [w(3) + 0.25, -26]), 0], R: {to: [-0.22, 0.74, 0.28], f: [0.15, 0.95, 0.15], n: [0.3, 0.2, -0.95], pose: 'grip', pole: [-0.9, -0.6, 0]}, L: {to: [0.3, 0.84, 0.28], f: [0.25, 0.9, 0.2], n: [-0.1, 0, 1], pose: 'open', pole: [1, -0.6, 0]}}} holdR={<Phone p={[0, 0.088, 0.036]} screen="mati" />} />
    <Rig who="dedi" p={[2.75, 0, 0.3]} yaw={-84} t={t} face={{e: 'cemas'}} pose={{lean: [6, 0, -4]}} />
  </>};
};
