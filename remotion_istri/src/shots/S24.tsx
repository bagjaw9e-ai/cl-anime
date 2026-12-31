// 24 · Close tangan Arga mencengkeram HP, cincin kawinnya terlihat.
import {React, Kamar, HandProp, hp, Phone, L_KAMAR, mix, type ShotFn} from './kit';
export const S24: ShotFn = ({t, u, s}) => {
  const j = Math.sin(s * 74) * 0.0012, k = Math.min(1, s / 0.3);
  return {cam: {p: [0.3, 0.86, mix(1.12, 1.06, u)], at: [0.42 + j, 0.79, 0.62], fov: 33}, light: L_KAMAR, look: {near: 2.4, far: 7, dof: {d: 0.5, r: 1.0, k: 0.9}}, mirror: null, node: <>
    <Kamar t={t} rain={false} />
    <HandProp who="arga" side={-1} ring p={[0.43 + j, 0.69, 0.62]} f={[-0.2, 0.96, 0.1]} n={[0.12, 0.05, -1]} from={[0.62, 0.42, 0.58]} pose={hp('grip', 'hold', 0.25 + 0.35 * k)} hold={<Phone p={[0.004, 0.082, 0.032]} r={[0, 0, 0]} screen="mati" />} />
  </>};
};
