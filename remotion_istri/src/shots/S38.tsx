// 38 · Two-shot lebar. Nisa di tepi kasur, Arga di lantai, koper di antara mereka.
import {React, Kamar, Rig, floorSit, kf, L_KAMAR, LorongLuar, mix, NisaBed, Koper, type ShotFn} from './kit';
export const S38: ShotFn = ({t, u, s, talk, w}) => ({
  cam: {p: [mix(-5.1, -4.85, u), 1.18, 0.98], at: [-0.7, 0.8, 0.57], fov: 48}, light: {...L_KAMAR, key: {...L_KAMAR.key!, p: [-3.6, 4.6, 2.4]}}, look: {near: 6, far: 21}, node: <>
    <Kamar t={t} left={false} /><LorongLuar t={t} front={null} /><Koper />
    <NisaBed t={t} talk={talk} face={{e: 'sedih', gaze: [0.45, -0.15]}} pose={{lean: [2, 12, 0], head: [kf(s, [w(4) - 0.1, 3], [w(4) + 0.3, 9]), 44, 4]}} />
    <Rig who="arga" p={[-0.5, 0, 1.38]} yaw={-160} t={t} face={{e: 'sedih', gaze: [0, kf(s, [1.2, 0.35], [1.6, -0.5])]}} pose={floorSit({lean: [9, 0, 0], head: [kf(s, [1.2, -8], [1.7, 13]), 0, 0]})} />
  </>,
});
