// 19 · Close samping mulut Arga: terbuka, menutup lagi, matanya lari ke HP.
import {React, Kamar, Rig, Phone, ease, kf, L_KAMAR, LorongLuar, mix, type ShotFn} from './kit';
export const S19: ShotFn = ({t, u, s, w}) => {
  const m = kf(s, [0.05, 0], [0.22, 0.6], [0.36, 0.45], [0.5, 0.02], [0.62, 0.3], [0.74, 0]), g = ease((s - w(2)) / 0.22);
  return {cam: {p: [mix(-0.3, -0.24, u), 1.17, mix(1.34, 1.26, u)], at: [0.54, 1.12, 0.42], fov: 41}, light: L_KAMAR, look: {near: 2.6, far: 8, dof: {d: 1.2, r: 2.4, k: 0.8}}, mirror: null, node: <>
    <Kamar t={t} rain={false} /><LorongLuar t={t} front={null} />
    <Rig who="arga" p={[0.75, 0, 0.5]} yaw={-104} t={t} talk={m} fine face={{e: 'cemas', gaze: [mix(0.25, -0.2, g), mix(0.1, -0.75, g)]}} pose={{lean: [4, 0, 0], head: [mix(-1, 7, g), mix(4, -10, g), 0], R: {to: [-0.18, 0.72, 0.33], f: [0.15, 0.95, 0.15], n: [0.3, 0.2, -0.95], pose: 'grip', pole: [-0.9, -0.6, 0]}, L: {to: [0.24, 0.6, 0.2], f: [-0.2, 0.3, 0.9], n: [-0.6, 0.4, 0], pose: 'relax'}}} holdR={<Phone p={[0, 0.088, 0.036]} screen="mati" />} />
  </>};
};
