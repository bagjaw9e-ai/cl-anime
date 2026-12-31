// 41 · Kamera mengikuti Bimo berjalan lalu jongkok di depan tembok.
import {React, House, Rig, crouch, kneeHand, walk, mixP, Blob, ease, L_DAPUR, mix, type ShotFn} from './kit';
export const S41: ShotFn = ({t, u, s, w}) => {
  const a = w(2) + 0.1, k = ease(s / a), c = ease((s - a + 0.08) / 0.5), x = mix(-0.35, 0.68, k), z = mix(0.5, -0.78, k);
  return {cam: {p: [mix(-0.35, 0.3, k), mix(1.18, 0.98, c), mix(3.0, 2.1, k)], at: [mix(-0.2, 0.68, k), mix(0.98, 0.72, c), mix(0.2, -1.2, k)], fov: 45}, light: L_DAPUR, look: {near: 3.8, far: 14}, node: <>
    <House t={t} stain={1} ladder={null} tableP={[-1.2, 0, -0.35]} rain={false} lamp={-1} />
    <Rig who="bimo" p={[x, 0, z]} yaw={mix(146, 164, k)} t={t} face={{e: 'sedih'}} pose={mixP(walk(s * 2.0 * (1 - c * 0.4), 0.28 * (1 - c)), crouch({head: [-10, 0, 0], lean: [12, 0, 0], L: kneeHand(1, 0.37, 0.27), R: kneeHand(-1, 0.37, 0.27)}), c)} />
    <Blob p={[x, 0, z]} s={[0.6, 0.6]} a={0.4} />
  </>};
};
