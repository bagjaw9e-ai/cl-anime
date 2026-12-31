// 22 · Close Bimo di kusen pintu, telapak ke depan, kamera sedikit goyang.
import {React, Kamar, Rig, hand, L_KAMAR, LorongLuar, mix, out, type ShotFn} from './kit';
export const S22: ShotFn = ({t, u, s, talk}) => {
  const h = hand(t * 2.4, 3.2), k = out(s / 0.18);
  return {cam: {p: [mix(0.72, 0.8, u) + h[0], 1.14 + h[1], 1.12 + h[0]], at: [2.2, 1.02 + h[1], 0.8], fov: 53}, light: {...L_KAMAR, pts: [L_KAMAR.pts![0], {p: [1.2, 1.5, 1.0], c: '#FFD9A0', i: 0.8, d: 2.4}, {p: [3.6, 1.7, 0.8], c: '#C9D6E6', i: 1.0, d: 3}]}, look: {near: 2.8, far: 9}, node: <>
    <Kamar t={t} rain={false} /><LorongLuar t={t} front={null} />
    <Rig who="bimo" p={[2.12, 0, 0.8]} yaw={-78} t={t} talk={talk} fine face={{e: 'marah', e2: 'cemas', mix: 0.45, gaze: [0, 0]}} pose={{lean: [mix(2, 11, k), 0, 0], head: [2, Math.sin(s * 16) * 5 * (s < 0.7 ? 1 : 0), 0], R: {to: [mix(-0.26, -0.27, k), mix(0.6, 0.92, k), mix(0.15, 0.42, k)], f: [-0.05, 0.97, 0.15], n: [0.05, 0, 1], pose: 'open', pole: [-1, -0.6, 0]}, L: {to: [0.31, 0.86, 0.12], f: [0.2, 0.9, 0.35], n: [0.9, 0, -0.1], pose: 'flat', pole: [1, -0.5, 0]}}} />
  </>};
};
