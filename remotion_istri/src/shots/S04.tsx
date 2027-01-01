// 4 · Close samping Nisa: cahaya biru TV di wajahnya, mata terkunci ke depan.
import {React, House, Rig, sit, Pillow, ease, L_TAMU, mix, type ShotFn} from './kit';
export const S04: ShotFn = ({t, u}) => {
  const fl = 1 + 0.18 * Math.sin(t * 9) * Math.sin(t * 3.7);
  return {cam: {p: [mix(1.22, 1.08, ease(u)), 1.2, -4.18], at: [-0.36, 1.05, -3.6], fov: 38}, light: {...L_TAMU, key: {...L_TAMU.key!, i: 0.62, c: '#DDE8F6'}, hemi: {sky: '#B9CCE2', ground: '#66718E', i: 0.75}, pts: [{p: [-0.25, 1.25, -4.55], c: '#4C9BFF', i: 1.35 * fl, d: 3.4}, {p: [0.1, 0.9, -5.0], c: '#8FB6FF', i: 0.8 * fl, d: 3.6}, {p: [0.02, 1.75, 0.1], c: '#FFB95A', i: 0.8, d: 4.2}]}, look: {near: 2.6, far: 8, dof: {d: 1.55, r: 2.4, k: 0.8}}, mirror: null, node: <>
    <House t={t} tv={0} back={false} table={false} ladder={null} rain={false} counter={false} coffeeTable={false} />
    <Rig who="nisa" p={[-0.36, 0, -3.56]} yaw={180} t={t} fine pose={sit(0.36, {head: [-2, 6, 0], L: {to: [0.06, 0.43, 0.27], f: [-0.7, -0.2, 0.6], n: [0, -1, 0], pose: 'relax'}, R: {to: [-0.08, 0.42, 0.27], f: [0.6, -0.2, 0.7], n: [0, -1, 0], pose: 'relax'}})} face={{e: 'serius', e2: 'sedih', mix: 0.35, gaze: [0, 0.02]}} />
    <Pillow p={[-0.9, 0.55, -3.45]} r={[-14, 200, 14]} s={0.85} />
  </>};
};
