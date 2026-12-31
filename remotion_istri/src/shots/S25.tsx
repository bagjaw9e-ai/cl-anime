// 25 · Two-shot. Arga melotot ke pintu, Bimo mundur setengah langkah.
import {React, Kamar, Rig, Phone, ease, L_KAMAR, LorongLuar, mix, type ShotFn} from './kit';
export const S25: ShotFn = ({t, u, s, talk, w}) => {
  const k = ease((s - w(2)) / 0.4);
  return {cam: {p: [mix(0.72, 0.78, u), 1.1, mix(3.35, 3.15, u)], at: [mix(1.13, 1.22, k), 0.94, 0.7], fov: 60}, light: L_KAMAR, look: {near: 4.2, far: 11}, node: <>
    <Kamar t={t} rain={false} /><LorongLuar t={t} front={null} />
    <Rig who="arga" p={[0.62, 0, 0.72]} yaw={74} t={t} talk={talk} face={{e: 'marah', gaze: [0, 0]}} pose={{lean: [mix(4, 11, k), 0, 0], head: [2, 0, 0], R: {to: [-0.24, 0.66, 0.26], f: [0.15, 0.95, 0.15], n: [0.3, 0.2, -0.95], pose: 'grip', pole: [-0.9, -0.6, 0]}, L: {to: [0.26, 0.74, 0.22], f: [0.35, 0.25, 0.9], n: [0, 1, 0.1], pose: 'open', pole: [1, -0.6, 0]}, lL: {to: [0.13, 0.075, 0.12]}, lR: {to: [-0.12, 0.075, -0.08]}}} holdR={<Phone p={[0, 0.088, 0.036]} screen="mati" />} />
    <Rig who="bimo" p={[mix(1.6, 1.8, k), 0, 0.78]} yaw={-76} t={t} face={{e: 'kaget', gaze: [0, 0]}} pose={{lean: [-9 * k, 0, 0], head: [-3, 0, 3], L: {to: [0.24, 0.86, 0.26], f: [0.1, 0.95, 0.2], n: [0, 0, 1], pose: 'open', pole: [1, -0.6, 0]}, R: {to: [-0.24, 0.86, 0.26], f: [-0.1, 0.95, 0.2], n: [0, 0, 1], pose: 'open', pole: [-1, -0.6, 0]}, lL: {to: [0.12, 0.075 + Math.sin(k * Math.PI) * 0.05, mix(0.08, -0.06, k)]}, lR: {to: [-0.12, 0.075, 0.02]}}} />
  </>};
};
