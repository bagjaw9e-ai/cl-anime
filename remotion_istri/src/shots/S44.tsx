// 44 · [IL] PENAMPANG. Sisi luar putih bersih, di balik lapisan cat air tetap mengalir lewat retakan.
import {React, Penampang, kf, mix, type ShotFn} from './kit';
export const S44: ShotFn = ({t, u, s, w}) => {
  const k = kf(s, [0, 0], [w(2) - 0.05, 0.22], [w(2) + 0.45, 1]);
  return {cam: {p: [mix(-2.35, -0.5, k), mix(1.3, 1.22, k), mix(2.1, 2.7, k)], at: [mix(-0.2, 0.16, k), 1.22, mix(-0.5, 0, k)], fov: mix(42, 38, k)}, light: {key: {p: [-2.4, 3.4, 3.4], c: '#FFF1DC', i: 1.5, at: [0, 1.1, -0.4], span: 3}, hemi: {sky: '#DCE6EE', ground: '#77809A', i: 0.95}, amb: 0.14, env: 0.55, pts: []}, look: {near: 5, far: 14}, node: <Penampang t={t * 1.5} bulge={0.05} crack={0} />};
};
