// 55 · Close Bimo jongkok, menunduk, push-in pelan. Suasana nyaris hening, jeda sebelum kalimat kedua.
import {React, House, Rig, crouch, kneeHand, ease, kf, L_DAPUR, mix, type ShotFn} from './kit';
export const S55: ShotFn = ({t, u, s, talk, w}) => {
  const e = kf(s, [w(4) + 0.2, 0], [w(5) - 0.3, 1]);
  return {cam: {p: [mix(0.16, 0.3, u), mix(0.86, 0.84, u), mix(0.96, 0.62, ease(u))], at: [0.68, 0.75, -0.78], fov: 41}, light: {...L_DAPUR, key: {...L_DAPUR.key!, i: 1.15}, hemi: {sky: '#C9D6E2', ground: '#6C7694', i: 0.8}, pts: [{p: [-0.4, 1.5, 0.3], c: '#FFB95A', i: 1.3, d: 3.4}]}, look: {near: 2.2, far: 8, vig: 0.42}, mirror: null, node: <>
    <House t={t} stain={1} ladder={null} table={false} rain={false} lamp={-1} />
    <Rig who="bimo" p={[0.68, 0, -0.78]} yaw={-18} t={t} talk={talk} fine ring face={{e: 'sedih', gaze: [mix(0.05, -0.25, e), mix(-0.55, -0.25, e)]}} pose={crouch({head: [mix(10, 5, e), mix(0, -8, e), mix(2, -3, e)], lean: [14, 0, 0], L: kneeHand(1, 0.37, 0.27), R: kneeHand(-1, 0.37, 0.27)})} />
  </>};
};
