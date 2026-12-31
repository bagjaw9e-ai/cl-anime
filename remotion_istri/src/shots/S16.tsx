// 16 · Two-shot: Arga menunjuk Bimo, Bimo menelan ludah.
import {React, House, Rig, Phone, kf, L_DAPUR, mix, out, type ShotFn} from './kit';
export const S16: ShotFn = ({t, u, s, talk}) => {
  const k = out((s - 0.55) / 0.22), g = kf(s, [1.15, 0], [1.3, 1], [1.5, 0]);
  return {cam: {p: [0.02, 1.06, mix(3.4, 3.22, u)], at: [0.03, 0.92, 0], fov: 47}, light: L_DAPUR, look: {near: 4.4, far: 16}, node: <>
    <House t={t} ladder={[1.52, 0, -0.7]} tableP={[-1.3, 0, -0.35]} rain={false} />
    <Rig who="arga" p={[-0.46, 0, 0]} yaw={62} t={t} talk={talk} face={{e: 'marah', e2: 'cemas', mix: 0.3, gaze: [0.05, 0]}} pose={{lean: [mix(0, 7, k), 0, 0], head: [2, 0, 0], L: {to: [0.2, 0.7, 0.32], f: [-0.2, 0.9, 0.3], n: [-0.3, 0.1, -0.95], pose: 'grip'}, R: {to: [mix(-0.24, -0.12, k), mix(0.55, 0.9, k), mix(0.12, 0.46, k)], f: [0.12, 0.08, 1], n: [0, -1, 0], pose: 'point', pole: [-0.8, -0.8, 0]}}} holdL={<Phone p={[0.0, 0.085, 0.036]} screen="mati" />} />
    <Rig who="bimo" p={[0.5, 0, 0]} yaw={-58} t={t} face={{e: 'cemas', e2: 'kaget', mix: kf(s, [0.55, 0], [0.75, 0.6], [1.1, 0.3]), gaze: [0, kf(s, [0.7, 0], [0.85, -0.25])], talk: g * 0.1}} pose={{root: [0, 0.435 + g * 0.012, -0.05 * k], lean: [-6 * k, 0, 0], head: [-5 * k + g * 7, 0, 3], L: {to: [0.08, 0.62, 0.24], f: [-0.7, 0.3, 0.4], n: [0, 0, -1], pose: 'relax'}, R: {to: [-0.08, 0.6, 0.25], f: [0.7, 0.3, 0.4], n: [0, 0, -1], pose: 'relax'}}} />
  </>};
};
