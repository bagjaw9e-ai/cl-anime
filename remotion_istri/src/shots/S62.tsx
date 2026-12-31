// 62 · Nisa duduk di sofa, menggeser bantal supaya ada tempat untuk Arga.
import {React, House, Rig, sit, Pillow, ease, kf, L_TAMU, mix, type ShotFn} from './kit';
export const S62: ShotFn = ({t, u, s, talk, w}) => {
  const k = kf(s, [0.1, 0], [1.05, 1]), x = mix(-0.42, 0.95, k), y = 0.52 + Math.sin(k * Math.PI) * 0.24, z = -3.44 - Math.sin(k * Math.PI) * 0.42, free = ease((s - 1.1) / 0.3), pat = kf(s, [1.15, 0], [1.4, 1]); const lx = -(x - 0.47); // x bantal di kerangka Nisa (yaw 180)
  return {cam: {p: [mix(0.0, 0.04, ease(u)), 1.16, mix(-6.25, -6.08, ease(u))], at: [0.08, 0.84, -3.6], fov: 53}, light: L_TAMU, look: {near: 3.8, far: 11}, node: <>
    <House t={t} back={false} stain={1} table={false} ladder={null} rain={false} coffeeTable={false} />
    <Rig who="nisa" p={[0.47, 0, -3.56]} yaw={180} t={t} talk={talk} fine face={{e: 'serius', e2: 'sedih', mix: ease((s - w(2)) / 0.4) * 0.6, gaze: [mix(mix(0.4, -0.4, k), 0.3, free), mix(-0.35, 0.02, free)]}} pose={sit(0.36, {lean: [6 * (1 - free), 0, 0], head: [mix(8, 1, free), mix(mix(22, -22, k), 20, free), 2], foot: 0.32, L: {to: [mix(Math.max(0.0, Math.min(0.42, lx - 0.16)), mix(0.3, 0.06, 1 - pat), free), mix(y + 0.02, 0.44, free), mix(-(z + 3.56) + 0.12, 0.2, free)], f: [-0.5 * (1 - free) + 0.1, 0.1 - 0.3 * free, 0.9], n: [mix(-0.8, 0, free), -0.4, -0.4], pose: 'relax', pole: [1, -0.4, 0]}, R: {to: [mix(Math.min(0.0, Math.max(-0.42, lx + 0.16)), -0.1, free), mix(y + 0.02, 0.43, free), mix(-(z + 3.56) + 0.12, 0.27, free)], f: [mix(0.5, 0.6, free), -0.1, 0.8], n: [mix(0.8, 0, free), -0.5, -0.4], pose: 'relax', pole: [-1, -0.4, 0]}})} />
    <Rig who="arga" p={[-0.66, 0, -3.98]} yaw={64} t={t} face={{e: 'sedih', gaze: [0.2, -0.3]}} pose={{lean: [5, 0, 0], head: [9, 0, 0], L: {to: [0.25, 0.48, 0.06], pose: 'relax'}, R: {to: [-0.25, 0.48, 0.06], pose: 'relax'}}} />
    <Pillow p={[x, y, z]} r={[-14 - 20 * Math.sin(k * Math.PI), 200 - 40 * k * (1 - k), 14 + 40 * Math.sin(k * Math.PI)]} c="#E0AD1A" s={0.85} />
  </>};
};
