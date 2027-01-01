// 37 · Close Nisa menoleh pelan, mata sedih, diam sebentar sebelum bicara.
import {React, Kamar, ease, kf, L_KAMAR, LorongLuar, mix, NisaBed, type ShotFn} from './kit';
export const S37: ShotFn = ({t, u, s, talk}) => {
  const k = kf(s, [0.05, 0], [0.85, 1]);
  return {cam: {p: [mix(-1.92, -1.84, ease(u)), 1.2, mix(0.78, 0.7, u)], at: [-0.86, 1.07, -0.2], fov: 39}, light: {...L_KAMAR, pts: [{p: [0.4, 1.3, -1.3], c: '#FFB64F', i: 1.7, d: 3.6}]}, look: {near: 2.6, far: 8}, mirror: null, node: <>
    <Kamar t={t} rain={false} /><LorongLuar t={t} front={null} />
    <NisaBed t={t} talk={talk} fine face={{e: 'sedih', gaze: [mix(0, 0.35, k), mix(-0.45, -0.18, k)]}} pose={{L: {to: [0.14, 0.5, 0.25], pole: [1, -0.2, 0.3], f: [-0.3, -0.3, 0.9], n: [0, -1, 0], pose: 'relax'}, R: {to: [-0.14, 0.5, 0.25], pole: [-1, -0.2, 0.3], f: [0.3, -0.3, 0.9], n: [0, -1, 0], pose: 'relax'}, lean: [2, 10 * k, 0], head: [mix(12, 3, k), 46 * k, 4 * k]}} />
  </>};
};
