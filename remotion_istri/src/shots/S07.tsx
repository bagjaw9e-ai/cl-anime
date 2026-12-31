// 7 · Medium Bimo. Waktu jalan lagi: cipratan cat jatuh ke lantai.
import {React, House, Rig, sit, Brush, Splash, tvHint, ease, kf, L_DAPUR, mix, type ShotFn} from './kit';
export const S07: ShotFn = ({t, u, s, talk}) => ({
  cam: {p: [mix(-0.12, -0.06, u), 1.12, mix(2.2, 2.0, ease(u))], at: [0.22, 0.93, 0], fov: 43}, light: L_DAPUR, look: {near: 3.6, far: 14}, node: <>
    <House t={t} tv={0.42} tvMap={tvHint()} ladder={null} stain={0.14} table={false} rain={false} />
    <Rig who="nisa" p={[-0.36, 0, -3.5]} yaw={180} t={t} pose={sit(0.36)} face={{e: 'serius'}} />
    <Rig who="bimo" p={[0.14, 0, 0.05]} yaw={-22} t={t} talk={talk} face={{e: 'cemas', e2: 'kaget', mix: 0.35, gaze: [-0.25, 0.02]}} pose={{lean: [5, 0, 0], head: [0, -10 + Math.sin(s * 13) * 5 * (s > 0.25 && s < 0.9 ? 1 : 0), 4], L: {to: [0.33, 0.86, 0.32], f: [0.2, 0.75, 0.6], n: [-0.1, 0.4, 0.9], pose: 'open'}, R: {to: [-0.33, 0.8, 0.32], f: [-0.2, 0.7, 0.65], n: [0.1, 0.4, 0.9], pose: 'open'}}} />
    <Rig who="dedi" p={[0.95, 0, -1.02]} yaw={-34} t={t} face={{e: 'nyengir', e2: 'kaget', mix: ease((s - 0.2) / 0.25)}} pose={{head: [kf(s, [0.15, -4], [0.45, 20]), 4, 5], R: {to: [-0.3, 0.98, 0.26], f: [-0.25, 0.85, 0.45], n: [0.9, 0.2, -0.2], pose: 'pinch', pole: [-1, -0.5, -0.1]}, L: {to: [0.27, 0.62, 0.22], f: [0.3, -0.2, 0.9], n: [-0.8, 0.1, -0.2], pose: 'hold'}}} holdR={<Brush p={[0.012, 0.075, 0.045]} r={[24, 0, 20]} s={1.05} />} />
    <Splash p={[0.62, 1.2, -0.75]} d={[-0.35, 0.3, 0.9]} n={46} spread={0.6} k={Math.max(0.001, s * 0.95)} />
  </>,
});
