// 49 · [IL] PENAMPANG. Foto pernikahan tergantung di sisi luar tembok, air merembes tepat di baliknya.
import {React, Penampang, ease, mix, type ShotFn} from './kit';
export const S49: ShotFn = ({t, u, s}) => {
  const k = ease(s / 1.5);
  return {cam: {p: [mix(-1.75, -1.6, u), 1.5, mix(2.3, 2.1, u)], at: [mix(-0.16, -0.1, u), 1.32, -0.18], fov: 40}, light: {key: {p: [-3.0, 3.2, 2.6], c: '#FFF1DC', i: 1.5, at: [0, 1.2, -0.4], span: 3}, hemi: {sky: '#DCE6EE', ground: '#77809A', i: 0.95}, amb: 0.14, env: 0.55, pts: []}, look: {near: 4.6, far: 13}, node: <Penampang t={t * 1.6} bulge={0.12 + 0.14 * k} crack={0} photo leak={0.35 + 0.4 * k} />};
};
