// 34 · PENAMPANG. Cat baru menggembung dua kali seperti menarik napas, lalu retak sedikit; air keluar pelan dan tekanannya turun.
import {React, Penampang, ease, kf, mix, type ShotFn} from './kit';
export const S34: ShotFn = ({t, u, s}) => {
  const b = kf(s, [0, 0.3], [1.15, 0.8], [1.85, 0.62], [2.95, 1.12], [3.15, 1.08], [4.0, 0.62]), c = ease((s - 3.05) / 0.3);
  return {cam: {p: [mix(-1.4, -1.22, ease(u)), 1.28, mix(3.0, 2.62, ease(u))], at: [mix(0.02, -0.06, u), 1.18, 0], fov: 38}, light: {key: {p: [-2.4, 3.4, 3.4], c: '#FFF1DC', i: 1.5, at: [0, 1.1, -0.4], span: 3}, hemi: {sky: '#DCE6EE', ground: '#77809A', i: 0.95}, amb: 0.14, env: 0.55, pts: []}, look: {near: 5, far: 14}, node: <Penampang t={t * 0.8} bulge={b} crack={c} leak={c * 0.6} />};
};
