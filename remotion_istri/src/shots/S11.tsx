// 11 · Nisa berjalan ke lorong tanpa menoleh. Di atas lemari lorong ada bekas debu berbentuk kotak: tempat koper yang sudah kosong.
import {React, House, Rig, walk, Blob, LorongSamping, L_TAMU, mix, type ShotFn} from './kit';
export const S11: ShotFn = ({t, u, s}) => {
  const x = mix(1.35, 2.75, u);
  return {cam: {p: [mix(3.86, 3.8, u), 2.85, mix(-1.72, -1.8, u)], at: [mix(2.45, 2.55, u), 0.98, -3.6], fov: 50}, light: {...L_TAMU, key: {p: [2.4, 4.6, 0.6], c: '#F3EEE6', i: 1.25, at: [1.8, 0.4, -3.7], span: 4.2}, pts: [{p: [0.02, 1.75, 0.1], c: '#FFB95A', i: 1.1, d: 4.2}, {p: [3.1, 1.9, -4.8], c: '#FFC774', i: 1.1, d: 3.4}]}, look: {near: 3.6, far: 11}, node: <>
    <House t={t} table={false} ladder={null} rain={false} lamp={-1} /><LorongSamping cupboard={[3.2, 0, -2.62]} />
    <Rig who="nisa" p={[x, 0, -3.86]} yaw={90} t={t} pose={walk(s * 1.75, 0.3)} face={{e: 'sedih', gaze: [0, -0.2]}} />
    <Blob p={[x, 0, -3.86]} s={[0.55, 0.55]} a={0.4} />
  </>};
};
