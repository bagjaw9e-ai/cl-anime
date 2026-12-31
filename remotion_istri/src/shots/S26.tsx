// 26 · Kamera menyusuri kaki kasur yang berkabut. Koper biru besar muncul samar, lalu jelas.
import {React, Kamar, Mist, kf, L_KAMAR, mix, NisaBed, Koper, type ShotFn} from './kit';
export const S26: ShotFn = ({t, u, s, w}) => {
  const k = kf(s, [0, 0], [w(4), 0.72], [2.6, 1]), f = kf(s, [0, 0.12], [w(3) - 0.15, 0.3], [w(6) + 0.1, 1]);
  return {cam: {p: [mix(0.85, -0.52, k), mix(0.74, 0.62, k), mix(2.15, 2.35, k)], at: [mix(-0.15, -1.06, k), mix(0.46, 0.46, k), 0.45], fov: 42}, light: {...L_KAMAR, key: {...L_KAMAR.key!, i: 1.05}}, look: {near: mix(0.75, 2.2, f), far: mix(2.75, 6.5, f), bg: '#B7C3CA', fog: '#B7C3CA'}, node: <>
    <Kamar t={t} rain={false} /><NisaBed t={t} /><Koper />
    {[[-0.9, 0.25, 1.2, 1.9], [0.3, 0.2, 0.9, 2.0], [-1.7, 0.5, 0.9, 1.7], [-0.4, 0.75, 1.1, 1.6]].map(([x, y, z, q], i) => <Mist key={i} p={[x + Math.sin(t * 0.5 + i) * 0.12 + s * 0.05, y, z]} s={q} a={mix(0.6, 0.12, f)} />)}
  </>};
};
