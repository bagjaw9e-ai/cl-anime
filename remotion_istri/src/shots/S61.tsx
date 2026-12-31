// 61 · Reverse. Alis Arga turun, matanya melirik koper.
import {React, House, Rig, ease, kf, L_TAMU, mix, type ShotFn} from './kit';
export const S61: ShotFn = ({t, u, s, talk, w}) => {
  const g = kf(s, [0.0, 0], [0.18, 1], [w(1) + 0.1, 1], [w(1) + 0.35, 0]);
  return {cam: {p: [mix(0.92, 0.84, ease(u)), 1.18, mix(-4.55, -4.52, u)], at: [-0.85, 1.05, -4.62], fov: 37}, light: {...L_TAMU, key: {...L_TAMU.key!, p: [2.4, 4.2, 1.2]}}, look: {near: 3, far: 9}, mirror: null, node: <>
    <House t={t} table={false} ladder={null} rain={false} coffeeTable={false} />
    <Rig who="arga" p={[-0.85, 0, -4.6]} yaw={84} t={t} talk={talk} fine face={{e: 'cemas', e2: 'sedih', mix: 0.5, gaze: [mix(0, 0.62, g), mix(0, -0.18, g)]}} pose={{lean: [2, 0, 0], head: [mix(0, 5, ease((s - w(2)) / 0.3)), mix(0, 9, g), -3], L: {to: [0.25, 0.48, 0.06], pose: 'relax'}, R: {to: [-0.25, 0.48, 0.06], pose: 'relax'}}} />
  </>};
};
