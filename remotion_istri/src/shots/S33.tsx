// 33 · Close lutut & telapak kaki Arga turun ke lantai (komposisi referensi detik 64).
import {React, Kamar, Rig, stand, floorSit, mixP, Blob, ease, kf, L_KAMAR, LorongLuar, mix, type ShotFn} from './kit';
export const S33: ShotFn = ({t, u, s, w}) => {
  const k = kf(s, [0.1, 0], [w(3) + 0.32, 1]);
  return {cam: {p: [-1.86, 0.2, mix(1.72, 1.66, u)], at: [-0.5, mix(0.25, 0.2, ease(u)), 1.2], fov: 42}, light: L_KAMAR, look: {near: 3, far: 8}, node: <>
    <Kamar t={t} front rain={false} /><LorongLuar t={t} front={null} />
    <Rig who="arga" p={[-0.5, 0, 1.38]} yaw={-150} t={t} face={{e: 'sedih', gaze: [0, -0.4]}} pose={mixP(stand({lean: [8, 0, 0], head: [10, 0, 0], L: {to: [0.22, 0.47, 0.2], f: [-0.1, -0.7, 0.6], n: [0, -0.6, -0.8], pose: 'relax'}, R: {to: [-0.22, 0.47, 0.2], f: [0.1, -0.7, 0.6], n: [0, -0.6, -0.8], pose: 'relax'}}), floorSit({head: [10, 0, 0]}), k)} />
    <Blob p={[-0.55, 0, 1.15]} s={[0.9, 0.9]} a={0.35} />
  </>};
};
