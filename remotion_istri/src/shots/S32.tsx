// 32 · POV tangan: HP diletakkan di nakas, layar menghadap ke atas.
import {React, Kamar, HandProp, hp, Blob, Phone, ease, hand, L_KAMAR, mix, type ShotFn} from './kit';
export const S32: ShotFn = ({t, u, s, w}) => {
  const a = w(1) + 0.18, k = ease(s / a), b = ease((s - a) / 0.16), r = ease((s - a - 0.12) / 0.5); // turun → rebah → tangan lepas
  const X = 0.99, Z = -1.6, y = mix(0.66, 0.5, k), pit = 9 * (1 - b);
  const pz = mix(-1.36, Z, k), py = mix(y + 0.045, 0.4735 + 0.0135, k) - 0.0065 * b + Math.sin(pit * Math.PI / 180) * 0.085; const hz = pz + 0.132 + r * 0.32, hy = mix(y + 0.0403, 0.482, k) + r * 0.13; const h = hand(t, 0.8); // tangan selalu mengikuti HP
  return {cam: {p: [1.02 + h[0], mix(1.18, 1.12, u) + h[1], mix(-0.78, -0.86, u)], at: [0.94, 0.5, -1.62], fov: 44}, light: {...L_KAMAR, pts: [{...L_KAMAR.pts![0], i: 0.8}]}, look: {near: 2.4, far: 7}, node: <>
    <Kamar t={t} rain={false} lamp={0.45} />
    <Phone p={[X, py, pz]} r={[-90 - pit, 0, 0]} screen="kosong" ei={1.05} /><Blob p={[X, 0.4665, pz]} s={[0.15, 0.24]} a={0.45 * k} />
    <HandProp who="arga" side={-1} ring p={[X + 0.012, hy - 0.004, hz]} f={[-0.06, -Math.sin(pit * Math.PI / 180) * 0.8 + r * 0.1, -1]} n={[0, 1, 0]} from={[X + 0.14, hy + 0.1, hz + 0.34]} pose={hp('jempol', 'jempolnaik', b)} />
  </>};
};
