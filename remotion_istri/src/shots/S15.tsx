// 15 · Insert jam digital 20:47, jari Arga mengetuk-ngetuk di sebelahnya.
import {React, House, HandProp, hp, Mug, Clock, L_DAPUR, mix, type ShotFn} from './kit';
export const S15: ShotFn = ({t, u, s}) => {
  const tap = Math.max(0, Math.sin(s * 17)) * 0.028;
  return {cam: {p: [mix(-1.12, -1.08, u), 0.86, mix(1.06, 0.98, u)], at: [-1.09, 0.63, -0.05], fov: 51}, light: L_DAPUR, look: {near: 2.4, far: 9, dof: {d: 1.06, r: 1.9, k: 0.85}}, node: <>
    <House t={t} ladder={null} tableP={[-1.18, 0, 0.02]} rain={false} lamp={-1} />
    <Clock p={[-1.2, 0.56, -0.06]} r={[0, 10, 0]} dot={Math.floor(s * 2) % 2 === 0} /><Mug p={[-1.44, 0.56, -0.12]} t={t} c="#5CC3DC" steam={0.6} />
    <HandProp who="arga" side={1} p={[-0.9, 0.625, 0.085]} f={[-0.42, -0.22 + tap * 6, -0.88]} n={[-0.1, -1, 0.1]} from={[-0.7, 0.68, 0.36]} pose={hp('relax', 'point', 0.75)} />
  </>};
};
