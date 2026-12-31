// 13 · Medium Bimo, dua telapak terbuka.
import {React, House, Rig, Backpack, Blob, L_DAPUR, mix, out, type ShotFn} from './kit';
export const S13: ShotFn = ({t, u, s, talk}) => {
  const k = out(s / 0.28), nod = Math.sin(s * 10) * (s < 0.9 ? 2.5 : 0);
  return {cam: {p: [mix(0.42, 0.36, u), 1.08, mix(2.1, 1.95, u)], at: [0.2, 0.94, 0], fov: 42}, light: L_DAPUR, look: {near: 3.6, far: 14}, node: <>
    <House t={t} tv={0} ladder={null} stain={0.2} table={false} rain={false} />
    <Rig who="bimo" p={[0.2, 0, 0.05]} yaw={-14} t={t} talk={talk} face={{e: 'cemas', gaze: [-0.35, 0.02]}} pose={{lean: [mix(0, 5, k), 0, 0], head: [nod, -12, 5], L: {to: [mix(0.24, 0.34, k), mix(0.5, 0.74, k), mix(0.12, 0.34, k)], f: [0.45, 0.25, 0.85], n: [0, 1, 0.1], pose: 'open'}, R: {to: [-mix(0.24, 0.34, k), mix(0.5, 0.74, k), mix(0.12, 0.34, k)], f: [-0.45, 0.25, 0.85], n: [0, 1, 0.1], pose: 'open'}}} />
    <Backpack p={[0.95, 0, -0.55]} r={[0, -24, 0]} s={0.95} /><Blob p={[0.95, 0, -0.55]} s={[0.6, 0.5]} a={0.45} />
  </>};
};
