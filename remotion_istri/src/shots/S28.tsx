// 28 · Dari atas koper: chevron menyala satu per satu di lantai menuju pintu depan (komposisi referensi detik 55).
import {React, Kamar, Chevrons, Mist, L_KAMAR, LorongLuar, mix, NisaBed, Koper, type ShotFn} from './kit';
export const S28: ShotFn = ({t, u, s}) => {
  const n = 13, on = (i: number) => (s - 0.12 - i * 0.092) / 0.09;
  return {cam: {p: [mix(-3.3, -3.15, u), 2.72, 1.22], at: [0.9, 0.35, 0.02], fov: 54, roll: 1}, light: {...L_KAMAR, key: {...L_KAMAR.key!, at: [1.2, 0.4, 0.3], span: 5}, pts: [L_KAMAR.pts![0], {p: [4.6, 1.6, 0.8], c: '#DDE8F2', i: 2.0, d: 4}]}, look: {near: 4.4, far: 15}, node: <>
    <Kamar t={t} left={false} rain={false} wet={0.75} /><LorongLuar t={t} /><NisaBed t={t} /><Koper />
    <Chevrons n={n} w={0.33} on={on} pts={[[-0.72, 0.012, 0.64], [0.2, 0.012, 0.76], [2, 0.012, 0.8], [4.6, 0.012, 0.8]]} />
    <Mist p={[4.2, 0.4, 0.8]} s={2.4} a={0.3} />
  </>};
};
