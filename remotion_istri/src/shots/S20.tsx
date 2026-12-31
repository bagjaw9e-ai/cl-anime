// 20 · Close Arga dari depan: senyum dipaksakan, HP disembunyikan di belakang punggung.
import {React, Kamar, Rig, Phone, ease, kf, L_KAMAR, LorongLuar, mix, out, type ShotFn} from './kit';
export const S20: ShotFn = ({t, u, s, talk, w}) => {
  const k = out(s / 0.35), sh = Math.sin(s * 14) * (s > w(3) ? 1 : 0.2);
  return {cam: {p: [mix(-0.95, -0.82, ease(u)), 1.12, mix(0.98, 0.94, u)], at: [0.72, 0.99, 0.5], fov: 40}, light: L_KAMAR, look: {near: 3.2, far: 10}, node: <>
    <Kamar t={t} rain={false} /><LorongLuar t={t} front={null} />
    <Rig who="arga" p={[0.72, 0, 0.5]} yaw={-96} t={t} talk={talk} fine face={{e: 'paksa', gaze: [kf(s, [0.5, 0], [0.62, -0.5], [1.0, -0.5], [1.15, 0], [1.7, 0], [1.8, 0.4]), 0]}} pose={{lean: [-4, kf(s, [0, 0], [0.4, 16]), 2], head: [-2 + sh * 1.5, -12, mix(0, 9, ease((s - w(3)) / 0.3))], R: {to: [mix(-0.3, -0.46, k), mix(0.62, 0.56, k), mix(0.2, -0.17, k)], f: [-0.12, 0.95, -0.2], n: [0.2, 0, 1], pose: 'grip', pole: [-1, 0, 0]}, L: {to: [0.3, 0.86 + sh * 0.02, 0.28], f: [0.25 + sh * 0.14, 0.9, 0.2], n: [-0.1, -0.1, 1], pose: 'open', pole: [1, -0.6, 0]}}} holdR={<Phone p={[0, 0.088, 0.036]} screen="mati" />} />
  </>};
};
