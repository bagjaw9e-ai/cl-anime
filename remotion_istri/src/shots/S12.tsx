// 12 · Medium Arga nyengir lega, tangan mengibas.
import {React, House, Rig, Phone, ease, L_DAPUR, mix, type ShotFn} from './kit';
export const S12: ShotFn = ({t, u, s, talk, w}) => {
  const wv = Math.sin((s - 0.35) * 15) * (s > 0.35 ? 1 : 0), k = ease((s - w(1) + 0.25) / 0.25);
  return {cam: {p: [mix(-0.72, -0.66, u), 1.1, mix(2.3, 2.12, u)], at: [-0.42, 0.95, 0], fov: 41}, light: L_DAPUR, look: {near: 3.6, far: 14}, node: <>
    <House t={t} tv={0} ladder={null} tableP={[-1.3, 0, -0.1]} rain={false} />
    <Rig who="arga" p={[-0.46, 0, 0]} yaw={16} t={t} talk={talk} face={{e: 'lega', e2: 'nyengir', mix: ease(s / 0.3), gaze: [0.35, 0]}} pose={{lean: [-5, 0, 4], head: [-5 + 3 * Math.sin(s * 9), 16, -7], R: {to: [-0.34, 0.95 * 0.95 + 0.03, 0.26], f: [wv * 0.42 - 0.1, 0.92, 0.2], n: [0.15, -0.15, 1], pose: 'open', pole: [-1, -0.6, 0]}, L: {to: [0.25, 0.76 + 0.04 * k, 0.3], f: [-0.25, 0.9, 0.1], n: [-0.3, 0.1, -0.95], pose: 'grip', pole: [0.9, -0.6, 0]}, lL: {to: [0.15, 0.075, 0.07], yaw: 22}}}
      holdL={<Phone p={[0.0, 0.085, 0.036]} screen="mati" />} />
  </>};
};
