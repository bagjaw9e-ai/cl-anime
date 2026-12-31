// 10 · Close remote di tangan Nisa. Layar TV padam, wajahnya terpantul di layar gelap.
import {React, House, HandProp, hp, CamSpace, Remote, tvReflect, type V3, ease, hand, kf, L_TAMU, mix, type ShotFn} from './kit';
export const S10: ShotFn = ({t, u, s, w}) => {
  const off = w(3) - 0.02, on = s < off, pr = kf(s, [off - 0.14, 0], [off, 1], [off + 0.16, 1], [off + 0.32, 0]), h = hand(t, 0.8), fl = on ? 1 : 0; const foc = kf(s, [off + 0.1, 0.62], [off + 0.55, 2.4]);
  const cam = {p: [0.02 + h[0], 1.16 + h[1], mix(-3.86, -4.02, ease(u))] as V3, at: [0, 1.12, -6.3] as V3, fov: 42};
  return {cam, light: {...L_TAMU, key: {...L_TAMU.key!, i: on ? 0.75 : 0.6}, hemi: {sky: on ? '#BFD0E6' : '#A9B6C6', ground: '#66718E', i: on ? 0.85 : 0.7}, pts: [{p: [0, 1.2, -5.2], c: '#5DA5FF', i: 2.6 * fl, d: 4}, {p: [-1.4, 1.9, -4.6], c: '#FFC163', i: 0.9, d: 3.6}]}, look: {near: 3, far: 11, dof: {d: foc, r: foc < 1.2 ? 1.6 : 2.2, k: 0.9}}, mirror: null, node: <>
    <House t={t} tv={on ? 1 : 0.92} tvMap={on ? undefined : tvReflect(-0.1)} table={false} ladder={null} rain={false} sofa={false} counter={false} coffeeTable={false} />
    <CamSpace cam={cam}><HandProp who="nisa" side={-1} ring p={[0.075, -0.255, -0.56]} f={[-0.12, 0.62, -0.78]} n={[-0.35, 0.78, 0.5]} from={[0.3, -0.5, -0.26]} sleeve={0.72} pose={hp('grip', 'press', pr)} hold={<Remote p={[0.0, 0.1, 0.036]} press={pr} />} /></CamSpace>
  </>};
};
