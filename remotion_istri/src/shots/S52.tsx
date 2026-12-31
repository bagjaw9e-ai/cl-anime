// 52 · Arga berkacak pinggang menghadap Pak Dedi; Pak Dedi terlihat dari belakang.
import {React, House, Rig, crouch, kneeHand, Brush, ease, L_DAPUR, mix, type ShotFn} from './kit';
export const S52: ShotFn = ({t, u, s, talk, w}) => {
  const b = s > w(3) - 0.1 && s < w(5) ? ease((s - w(3) + 0.1) / 0.2) * (1 - ease((s - w(5) + 0.25) / 0.25)) : 0;
  return {cam: {p: [mix(0.06, 0.0, u), 1.34, mix(2.85, 2.7, u)], at: [0.06, 0.95, -0.35], fov: 45}, light: L_DAPUR, look: {near: 3.8, far: 14}, node: <>
    <House t={t} stain={1} ladder={null} tableP={[-1.25, 0, -0.2]} rain={false} lamp={-1} />
    <Rig who="arga" p={[-0.2, 0, -0.3]} yaw={28} t={t} talk={talk} face={{e: 'marah', gaze: [0.05, 0]}} pose={{lean: [mix(3, 8, b), 0, 0], head: [Math.sin(s * 10) * 2, 0, 0], L: {to: [0.275, 0.52, 0.04], f: [-0.5, -0.35, 0.8], n: [-0.95, 0, -0.3], pose: 'flat', pole: [1, 0.05, -0.5]}, R: {to: [mix(-0.275, -0.2, b), mix(0.52, 0.86, b), mix(0.04, 0.42, b)], f: [mix(0.5, 0.05, b), mix(-0.35, 0.1, b), mix(0.8, 1, b)], n: [mix(0.95, 0, b), mix(0, -1, b), -0.3], pose: b > 0.4 ? 'point' : 'flat', pole: [-1, mix(0.05, -0.6, b), -0.5]}}} />
    <Rig who="dedi" p={[0.5, 0, 0.98]} yaw={204} t={t} face={{e: 'kaget'}} pose={{lean: [-3, 0, 0], head: [-2, 0, -3], R: {to: [-0.27, 0.62, 0.2], f: [0.1, 0.4, 0.9], n: [0.9, 0.2, -0.3], pose: 'pinch', pole: [-1, -0.4, -0.1]}}} holdR={<Brush p={[0.012, 0.075, 0.045]} r={[24, 0, 20]} s={1.05} />} />
    <Rig who="bimo" p={[0.86, 0, -0.95]} yaw={-60} t={t} face={{e: 'cemas', gaze: [0, 0.2]}} pose={crouch({head: [-10, 0, 0], lean: [10, 0, 0], L: kneeHand(1, 0.37, 0.27), R: kneeHand(-1, 0.37, 0.27)})} />
  </>};
};
