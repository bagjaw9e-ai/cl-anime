// 60 · Nisa berdiri di samping sofa marun, memegang HP Arga. Koper masih tertutup di lorong belakangnya.
import {React, House, Rig, Blob, Phone, Suitcase, LorongSamping, ease, kf, L_TAMU, mix, type ShotFn} from './kit';
export const S60: ShotFn = ({t, u, s, talk, w}) => ({
  cam: {p: [mix(-0.98, -0.86, ease(u)), 1.2, mix(-4.95, -4.88, u)], at: [1.5, 0.94, -3.78], fov: 43}, light: L_TAMU, look: {near: 4, far: 11}, node: <>
    <House t={t} table={false} ladder={null} rain={false} stain={1} counter={false} /><LorongSamping cupboard={null} />
    <Suitcase p={[3.1, 0, -3.82]} r={[0, 62, 0]} handle={0.2} s={1.12} /><Blob p={[3.1, 0, -3.82]} s={[0.8, 0.8]} a={0.5} />
    <Rig who="nisa" p={[1.3, 0, -3.95]} yaw={-112} t={t} talk={talk} fine face={{e: 'serius', gaze: [0, kf(s, [0, 0], [0.5, 0], [0.7, -0.5], [1.0, -0.5], [1.15, 0])]}} pose={{lean: [1, 0, 0], head: [kf(s, [0.5, 0], [0.75, 8], [1.0, 8], [1.2, 0]), 0, kf(s, [w(4) - 0.1, 0], [w(4) + 0.3, 4])], R: {to: [-0.1, 0.72, 0.3], f: [0.25, 0.85, 0.2], n: [0.2, 0.3, -0.95], pose: 'grip', pole: [-1, -0.6, 0]}, L: {to: [0.13, 0.66, 0.29], f: [-0.75, 0.55, 0.1], n: [0, 0.2, -1], pose: 'relax', pole: [1, -0.6, 0]}}} holdR={<Phone p={[0, 0.088, 0.036]} screen="mati" />} />
  </>,
});
