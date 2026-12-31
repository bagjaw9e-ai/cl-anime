// 53 · Arah sebaliknya. Pak Dedi mengangkat dua tangan, kuasnya masih menetes.
import {React, House, Rig, Brush, Frame, Plant, absTex, Drop, ease, kf, L_DAPUR, mix, out, type ShotFn} from './kit';
export const S53: ShotFn = ({t, u, s, talk, w}) => {
  const k = out(s / 0.28), b = Math.sin(s * 11) * 0.02, c = kf(s, [w(4) - 0.1, 0], [w(4) + 0.3, 1], [w(6) + 0.1, 1], [w(6) + 0.45, 0]);
  return {cam: {p: [mix(0.26, 0.3, u), 1.2, mix(-1.5, -1.36, u)], at: [0.42, 0.98, 1.0], fov: 45}, light: {...L_DAPUR, key: {...L_DAPUR.key!, p: [-2.2, 4.4, -3.4], i: 1.3, at: [0.3, 0.8, 0.8]}}, look: {near: 3.4, far: 9}, node: <>
    <House t={t} front stain={1} ladder={null} tableP={[-1.15, 0, 1.2]} rain={false} lamp={-1} />
    <Plant p={[1.45, 0, 1.4]} s={1.3} t={t} /><Frame p={[0.95, 1.5, 1.62]} r={[0, 180, 0]} w={0.3} h={0.37} map={absTex(1)} />
    <Rig who="dedi" p={[0.5, 0, 0.98]} yaw={202} t={t} talk={talk} face={{e: 'kaget', e2: 'cemas', mix: ease((s - 1) / 0.3), gaze: [0.1, 0]}} pose={{lean: [-5, 0, 0], head: [-3, Math.sin(s * 9) * 4, 0], R: {to: [mix(-0.3, -0.36, k), mix(0.7, 1.12 + b, k), mix(0.24, 0.2, k)], f: [-0.2, 0.85, 0.35], n: [0.9, 0.2, -0.2], pose: 'pinch', pole: [-1, -0.5, -0.1]}, L: {to: [mix(mix(0.3, 0.36, k), 0.12, c), mix(mix(0.7, 1.12 - b, k), 0.86, c), mix(mix(0.24, 0.2, k), 0.46, c)], f: [mix(0.1, -0.1, c), mix(0.98, 0.15, c), mix(0.1, 1, c)], n: [0, mix(0, 0.9, c), 1], pose: 'open', pole: [1, -0.5, -0.1]}}} holdR={<Brush p={[0.012, 0.075, 0.045]} r={[24, 0, 20]} s={1.05} />} />
    {[0.35, 1.0, 1.65, 2.3, 2.95].map((a, i) => { const q = s - a; return q > 0 && q < 0.7 ? <Drop key={i} p={[0.86, 1.02 - 3.1 * q * q, 0.76]} s={0.015} c="#F6F5F0" /> : null; })}
    <Rig who="arga" p={[-0.2, 0, -0.3]} yaw={28} t={t} pose={{lean: [4, 0, 0], L: {to: [0.275, 0.52, 0.04], f: [-0.5, -0.35, 0.8], n: [-0.95, 0, -0.3], pose: 'flat', pole: [1, 0.05, -0.5]}, R: {to: [-0.275, 0.52, 0.04], f: [0.5, -0.35, 0.8], n: [0.95, 0, -0.3], pose: 'flat', pole: [-1, 0.05, -0.5]}}} />
  </>};
};
