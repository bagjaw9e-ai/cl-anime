// 31 · POV Arga menatap punggung Nisa. Koper ada di dekat kakinya, HP masih di tangan.
import {React, Kamar, HandProp, Phone, CamSpace, type V3, hand, L_KAMAR, mix, NisaBed, Koper, type ShotFn} from './kit';
export const S31: ShotFn = ({t, u}) => {
  const h = hand(t, 1.8), cam = {p: [mix(0.98, 0.86, u) + h[0], 1.3 + h[1], 1.02] as V3, at: [-0.98, 0.72, 0.14] as V3, fov: 51};
  return {cam, light: L_KAMAR, look: {near: 3, far: 9}, node: <>
    <Kamar t={t} rain={false} /><NisaBed t={t} /><Koper />
    <CamSpace cam={cam}><HandProp who="arga" side={-1} ring p={[0.095, -0.235, -0.52]} f={[-0.28, 0.72, -0.6]} n={[-0.15, 0.6, 0.78]} from={[0.26, -0.46, -0.24]} pose="jempolnaik" hold={<Phone p={[0, 0.098, 0.03]} screen="mati" />} /></CamSpace>
  </>};
};
