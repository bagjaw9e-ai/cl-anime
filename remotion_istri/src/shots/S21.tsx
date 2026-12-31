// 21 · Frontal, dinding depan dihilangkan: Nisa di kasur, Arga berdiri, Bimo & Pak Dedi mengintip dari pintu. (Sudut kiri kamar sengaja di luar bingkai.)
import {React, Kamar, Rig, Phone, ease, kf, L_KAMAR, LorongLuar, mix, NisaBed, type ShotFn} from './kit';
export const S21: ShotFn = ({t, u, s, talk}) => ({
  cam: {p: [0.52, 1.25, mix(6.55, 6.35, u)], at: [0.5, 1.05, 0], fov: 44}, light: L_KAMAR, look: {near: 7, far: 18}, node: <>
    <Kamar t={t} /><LorongLuar t={t} front={null} /><NisaBed t={t} />
    <Rig who="arga" p={[0.42, 0, 0.6]} yaw={-62} t={t} face={{e: 'paksa', e2: 'kaget', mix: ease((s - 0.3) / 0.2), gaze: [0.4, 0]}} pose={{lean: [-3, 14, 0], head: [-2, kf(s, [0.25, 0], [0.55, 34]), 3], R: {to: [-0.26, 0.6, -0.22], f: [0.55, 0.65, -0.35], n: [0.2, 0, 1], pose: 'grip', pole: [-1, 0, 0]}, L: {to: [0.3, 0.8, 0.28], f: [0.3, 0.9, 0.2], n: [-0.1, -0.1, 1], pose: 'open', pole: [1, -0.6, 0]}}} holdR={<Phone p={[0, 0.088, 0.036]} screen="mati" />} />
    <Rig who="dedi" p={[1.64, 0, 1.14]} yaw={-52} t={t} talk={talk} face={{e: 'nyengir', gaze: [-0.2, 0]}} pose={{root: [0, 0.35, -0.06], lean: [16, 0, 6], head: [0, 0, 8 + Math.sin(s * 9) * 2], R: {to: [-0.1, 0.98, 0.32], f: [0.25, 0.95, 0.1], n: [0.95, 0.1, 0], pose: 'flat', pole: [-1, -0.6, 0]}, L: {to: [0.24, 0.62, 0.22], pose: 'relax'}}} />
    <Rig who="bimo" p={[1.46, 0, 0.42]} yaw={-50} t={t} face={{e: 'kaget', gaze: [0.3, 0]}} pose={{lean: [9, 0, -4], head: [0, 10, -4]}} />
  </>,
});
