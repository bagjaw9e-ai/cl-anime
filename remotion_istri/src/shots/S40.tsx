// 40 · Wide dapur, lampu kuning terpantul di lantai basah. Tiga gelas kopi mengepul, tidak ada yang minum.
import {React, House, Rig, Brush, Mug, ease, L_DAPUR, mix, type ShotFn} from './kit';
export const S40: ShotFn = ({t, u}) => ({
  cam: {p: [mix(0.42, 0.34, u), 1.12, mix(3.75, 3.52, ease(u))], at: [0.0, 0.86, -0.6], fov: 51}, light: L_DAPUR, look: {near: 4.6, far: 17}, node: <>
    <House t={t} stain={0.8} ladder={null} tableP={[-0.14, 0, 0.42]} rain={false} />
    {[[-0.52, 0.4], [-0.14, 0.55], [0.24, 0.38]].map(([x, z], i) => <Mug key={i} p={[x, 0.56, z]} r={[0, [160, 20, -20][i], 0]} t={t + i * 1.7} c={['#E0AD1A', '#EDEFEE', '#5CC3DC'][i]} steam={1.3} />)}
    <Rig who="arga" p={[-0.7, 0, -0.5]} yaw={26} t={t} face={{e: 'sedih', gaze: [0.1, -0.5]}} pose={{lean: [9, 0, 0], head: [13, 0, 0], L: {to: [0.25, 0.48, 0.05], pose: 'relax'}, R: {to: [-0.25, 0.48, 0.05], pose: 'relax'}}} />
    <Rig who="bimo" p={[0.02, 0, -0.72]} yaw={2} t={t} face={{e: 'sedih', gaze: [0.5, -0.4]}} pose={{lean: [4, 0, 0], head: [7, 20, 0], L: {to: [0.05, 0.63, 0.25], f: [-0.8, 0.35, 0.1], n: [0, 0.2, -1], pose: 'relax'}, R: {to: [-0.06, 0.6, 0.26], f: [0.8, 0.3, 0.1], n: [0, 0.2, -1], pose: 'relax'}}} />
    <Rig who="dedi" p={[0.76, 0, -0.62]} yaw={-26} t={t} face={{e: 'cemas', gaze: [0, -0.45]}} pose={{lean: [5, 0, 0], head: [10, 0, 0], L: {to: [0.24, 0.6, 0.24], f: [-0.4, 0.2, 0.9], n: [-0.8, 0, -0.4], pose: 'hold'}, R: {to: [-0.25, 0.5, 0.06], pose: 'relax'}}} holdL={<Brush p={[0.0, 0.055, 0.035]} r={[0, 0, 82]} s={1.05} />} />
  </>,
});
