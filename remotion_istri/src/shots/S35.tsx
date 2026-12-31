// 35 · Close Arga dari depan, sejajar mata, tidak lagi senyum.
import {React, Kamar, Rig, floorSit, ease, kf, L_KAMAR, LorongLuar, mix, type ShotFn} from './kit';
export const S35: ShotFn = ({t, u, s, talk, w}) => ({
  cam: {p: [mix(-0.7, -0.67, u), 0.93, mix(-0.28, -0.12, ease(u))], at: [-0.52, 0.76, 1.36], fov: 45}, light: {...L_KAMAR, key: {...L_KAMAR.key!, p: [-2.6, 4.2, -2.2]}, pts: [{p: [0.5, 1.1, 0.1], c: '#FFB64F', i: 1.0, d: 3}]}, look: {near: 2.8, far: 8}, mirror: null, node: <>
    <Kamar t={t} front rain={false} /><LorongLuar t={t} front={null} />
    <Rig who="arga" p={[-0.5, 0, 1.38]} yaw={-170} t={t} talk={talk} fine face={{e: 'jujur', gaze: [kf(s, [0.9, 0.1], [1.2, 0], [w(3) - 0.35, -0.25], [w(3) + 0.05, 0.05]), kf(s, [1.0, 0.25], [1.7, -0.45], [w(3), 0.3])]}} pose={floorSit({lean: [5, 0, 0], head: [kf(s, [0.9, -5], [1.6, 7], [w(3), -4]), 0, 0]})} />
  </>,
});
