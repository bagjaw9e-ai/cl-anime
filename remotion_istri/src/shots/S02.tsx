// 2 · POV Arga: jempol menekan ikon tempat sampah; di balik HP terlihat punggung Nisa yang diam.
import {React, House, Rig, HandProp, hp, sit, Phone, CamSpace, Pulse, tvHint, type V3, hand, kf, L_DAPUR, mix, type ShotFn} from './kit';
export const S02: ShotFn = ({t, u, s}) => {
  const k = kf(s, [0.35, 0], [0.55, 1], [0.8, 1], [0.95, 0.25]), h = hand(t, 1.4), cam = {p: [-0.2 + h[0], 1.24 + h[1], mix(-0.75, -0.85, u)] as V3, at: [-0.36, 1.0, -3.5] as V3, fov: 40};
  return {cam, light: {...L_DAPUR, pts: [L_DAPUR.pts![0], {p: [0, 1.25, -5.5], c: '#8FC0F0', i: 1.6, d: 4.5}]}, look: {near: 3.2, far: 10, dof: {d: 0.44, r: 3.4, k: 0.8}}, mirror: null, node: <>
    <House t={t} tv={0.5} tvMap={tvHint()} ladder={null} table={false} lamp={-1} rain={false} />
    <Rig who="nisa" p={[-0.36, 0, -3.5]} yaw={180} t={t} pose={sit(0.36, {head: [-2, 0, 0]})} face={{e: 'serius'}} />
    <CamSpace cam={cam}><HandProp who="arga" side={-1} ring p={[0.012, -0.2 - 0.003 * k, -0.42]} f={[-0.06, 1, -0.2]} n={[0, 0.2, 1]} from={[0.16, -0.5, -0.22]} pose={hp('jempolnaik', 'jempol', k)} hold={<><Phone p={[0.0, 0.098, 0.03]} screen="sampah" ei={1.12} /><Pulse p={[0, 0.094, 0.042]} k={(s - 0.55) / 0.5} s={0.034} /></>} /></CamSpace>
  </>};
};
