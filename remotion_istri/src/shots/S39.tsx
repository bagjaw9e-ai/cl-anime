// 39 · Wide dari LORONG. Pintu kamar menutup pelan, Arga berdiri sendirian di luar.
import {React, Lorong, Rig, Blob, glow, ease, kf, L_LORONG, mix, type ShotFn} from './kit';
export const S39: ShotFn = ({t, u, s, d}) => {
  const k = kf(s, [0.1, 0], [d - 0.35, 1]), g = 1 - 0.8 * k;
  return {cam: {p: [0.0, 1.02, mix(-1.35, -1.55, u)], at: [0.0, 0.78, -6.4], fov: 46}, light: {...L_LORONG, key: {...L_LORONG.key!, at: [0, 0.5, -4.2]}, pts: [{p: [0.36, 0.95, -5.9], c: '#FFB64F', i: 2.4 * g, d: 4}, {p: [0.7, 1.2, -2.2], c: '#FFC774', i: 0.6, d: 2.6}]}, look: {near: 3.4, far: 12, vig: 0.4}, node: <>
    <Lorong t={t} ajar={mix(48, 0.5, k)} glow={g} water={{p: [0.05, 0.012, -3.1], s: [1.7, 4.2], grow: 1}} />
    <Rig who="arga" p={[-0.06, 0, -5.1]} yaw={mix(150, 118, ease(s / 1.5))} t={t} face={{e: 'sedih', gaze: [0, -0.4]}} pose={{lean: [7, 0, 0], head: [kf(s, [0.7, 3], [1.5, 15]), 0, 0], L: {to: [0.25, 0.47, 0.06], pose: 'relax'}, R: {to: [-0.25, 0.47, 0.06], pose: 'relax'}}} />
    <Blob p={[-0.06, 0.004, -5.1]} s={[0.6, 0.5]} a={0.5} />
  </>};
};
