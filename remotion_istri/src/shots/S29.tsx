// 29 · Lanjut: kamera maju mengikuti chevron yang makin rapat, pintu depan membesar cepat, hujan di luarnya.
import {React, Kamar, Chevrons, ease, hand, L_KAMAR, LorongLuar, mix, type ShotFn} from './kit';
export const S29: ShotFn = ({t, s, d}) => {
  const k = Math.pow(Math.min(1, s / d), 2.1), x = mix(-0.35, 3.55, k), h = hand(t * 1.6, 2);
  return {cam: {p: [x, mix(0.98, 0.86, k) + h[1], 0.78 + h[0]], at: [x + 3, mix(0.42, 0.86, k), 0.8], fov: mix(50, 62, k), roll: 1.5 * Math.sin(s * 3)}, light: {...L_KAMAR, key: {...L_KAMAR.key!, at: [2.2, 0.4, 0.5], span: 5}, pts: [L_KAMAR.pts![0], {p: [4.6, 1.6, 0.8], c: '#DDE8F2', i: 2.2, d: 4.5}, {p: [3.2, 1.8, 0.8], c: '#FFD9A0', i: 0.6, d: 2.4}]}, look: {near: 5, far: 24}, node: <>
    <Kamar t={t} rain={false} wet={0.8} /><LorongLuar t={t} front={82} />
    <Chevrons n={26} w={0.32} on={(i) => (s + 0.35 - i * 0.045) / 0.08} pts={[[-0.72, 0.012, 0.64], [0.2, 0.012, 0.76], [2, 0.012, 0.8], [5.3, 0.012, 0.8]]} ease={(u) => 1 - Math.pow(1 - u, 1.7)} />
  </>};
};
