// 36 · Dari balik bahu Nisa. Bahu Arga turun, chevron di lantai padam satu per satu.
import {React, Kamar, Rig, floorSit, Chevrons, ease, kf, L_KAMAR, LorongLuar, mix, NisaBed, Koper, type ShotFn} from './kit';
export const S36: ShotFn = ({t, u, s, talk, d}) => {
  const k = kf(s, [0.9, 0], [2.3, 1]), n = 13;
  return {cam: {p: [mix(-0.25, -0.22, u), 1.62, mix(-1.42, -1.32, u)], at: [-0.46, 0.3, 1.0], fov: 53}, light: {...L_KAMAR, key: {...L_KAMAR.key!, p: [-2.8, 4.4, -1.6]}, pts: [{p: [0.82, 0.95, -1.2], c: '#FFB64F', i: 1.5, d: 3.4}]}, look: {near: 3.6, far: 9}, node: <>
    <Kamar t={t} front rain={false} wet={0.75} /><LorongLuar t={t} /><NisaBed t={t} pose={{head: [6, 0, 0]}} face={{e: 'sedih', gaze: [0.3, -0.2]}} /><Koper />
    <Rig who="arga" p={[-0.5, 0, 1.38]} yaw={-168} t={t} talk={talk} face={{e: 'jujur', e2: 'sedih', mix: 0.4 * k, gaze: [0, kf(s, [0.9, 0.35], [1.5, -0.3], [2.2, 0.2])]}} pose={floorSit({root: [0, 0.045 - 0.012 * k, 0], lean: [mix(2, 12, k), 0, 0], head: [mix(-8, 3, k), 0, 0]})} />
    <Chevrons n={n} w={0.3} on={(i) => 1 - ease((s - 0.25 - (n - 1 - i) * (d - 0.6) / n) / 0.16)} pts={[[-0.72, 0.012, 0.64], [0.2, 0.012, 0.76], [2, 0.012, 0.8], [4.6, 0.012, 0.8]]} />
  </>};
};
