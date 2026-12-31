// 48 · Medium Bimo menatap Arga.
import {React, House, Rig, crouch, kneeHand, ease, kf, L_DAPUR, mix, type ShotFn} from './kit';
export const S48: ShotFn = ({t, u, s, talk, w}) => {
  const n = kf(s, [w(4) - 0.1, 0], [w(4) + 0.15, 1], [w(4) + 0.45, 0]);
  return {cam: {p: [mix(0.02, 0.1, u), 0.96, mix(1.1, 0.96, ease(u))], at: [0.6, 0.78, -0.74], fov: 41}, light: L_DAPUR, look: {near: 2.8, far: 10}, node: <>
    <House t={t} stain={1} ladder={null} table={false} rain={false} lamp={-1} />
    <Rig who="bimo" p={[0.68, 0, -0.78]} yaw={-34} t={t} talk={talk} fine ring face={{e: 'serius', e2: 'sedih', mix: 0.35, gaze: [-0.25, 0.32]}} pose={crouch({head: [-14 + n * 9, -6 + Math.sin(s * 9) * 4 * n, 3], lean: [9, 0, 0], L: kneeHand(1, 0.37, 0.27), R: {to: [-0.26, 0.6, 0.34], f: [-0.2, 0.4, 0.9], n: [0, 1, 0.1], pose: 'open', pole: [-1, -0.6, 0]}})} />
  </>};
};
