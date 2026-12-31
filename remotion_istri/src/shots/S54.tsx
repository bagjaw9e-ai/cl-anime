// 54 · Arga menoleh ke Bimo, nadanya turun.
import {React, House, Rig, kf, L_DAPUR, mix, type ShotFn} from './kit';
export const S54: ShotFn = ({t, u, s, talk}) => {
  const k = kf(s, [0, 0], [0.42, 1]);
  return {cam: {p: [mix(0.98, 0.92, u), 1.06, mix(0.86, 0.76, u)], at: [-0.17, 0.98, -0.3], fov: 51}, light: L_DAPUR, look: {near: 2.8, far: 10}, node: <>
    <House t={t} stain={1} ladder={null} tableP={[-1.25, 0, -0.2]} rain={false} lamp={-1} />
    <Rig who="arga" p={[-0.2, 0, -0.3]} yaw={mix(28, 58, k)} t={t} talk={talk} fine face={{e: 'marah', e2: 'cemas', mix: k, gaze: [mix(-0.2, 0.3, k), mix(0, -0.22, k)]}} pose={{lean: [mix(4, 6, k), 0, 0], head: [mix(0, 6, k), mix(-20, 22, k), 3 * k], L: {to: [mix(0.275, 0.26, k), mix(0.52, 0.47, k), 0.06], f: [-0.2, -0.9, 0.3], n: [-0.95, 0, -0.3], pose: 'relax', pole: [1, 0.05, -0.5]}, R: {to: [-0.26, mix(0.52, 0.47, k), 0.06], f: [0.2, -0.9, 0.3], n: [0.95, 0, -0.3], pose: 'relax', pole: [-1, 0.05, -0.5]}}} />
  </>};
};
