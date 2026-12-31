// 18 · POV: tangan Arga mendorong pintu kamar. Nisa duduk di tepi kasur, membelakangi.
import {React, Kamar, Door, HandProp, ease, hand, kf, L_KAMAR, mix, NisaBed, type ShotFn} from './kit';
export const S18: ShotFn = ({t, u, s}) => {
  const a = kf(s, [0, 14], [0.95, 47], [1.6, 50]) * Math.PI / 180, d = [-Math.sin(a), 0, -Math.cos(a)], n = [Math.cos(a), 0, -Math.sin(a)], q = 0.68, h = hand(t, 1.6);
  return {cam: {p: [mix(3.0, 2.72, ease(u)) + h[0], 1.24 + h[1], mix(0.7, 0.74, u)], at: [-0.86, mix(0.96, 0.92, u), -0.2], fov: 44}, light: {...L_KAMAR, pts: [L_KAMAR.pts![0], {p: [2.6, 1.6, 0.9], c: '#C9D6E6', i: 0.7, d: 2.4}]}, look: {near: 3.6, far: 12}, node: <>
    <Kamar t={t} rain={false} /><NisaBed t={t} />
    <Door p={[2.0, 0, 1.23]} r={[0, 90 + a * 180 / Math.PI, 0]} />
    <HandProp who="arga" side={1} p={[2.0 + d[0] * q + n[0] * 0.05, 1.0, 1.23 + d[2] * q + n[2] * 0.05]} f={[d[0] * 0.35 - 0.05, 0.93, d[2] * 0.35]} n={[-n[0], 0.05, -n[2]]} from={[2.72, 0.72, 0.98]} pose="flat" />
  </>};
};
