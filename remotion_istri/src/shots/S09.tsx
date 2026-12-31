// 9 · Close Arga: mata membulat, lalu alisnya turun.
import {React, House, Rig, sit, Phone, tvHint, ease, kf, L_DAPUR, mix, type ShotFn} from './kit';
export const S09: ShotFn = ({t, u, s, talk, w}) => {
  const m = ease((s - w(3) + 0.1) / 0.25);
  return {cam: {p: [mix(-0.32, -0.38, u), 1.22, mix(1.78, 1.6, ease(u))], at: [-0.54, 1.1, 0], fov: 37}, light: L_DAPUR, look: {near: 3.2, far: 11, dof: {d: 1.6, r: 3.2, k: 0.7}}, mirror: null, node: <>
    <House t={t} tv={0.6} tvMap={tvHint()} ladder={null} tableP={[-1.3, 0, -0.1]} rain={false} />
    <Rig who="nisa" p={[-0.36, 0, -3.5]} yaw={180} t={t} pose={sit(0.36)} face={{e: 'serius'}} />
    <Rig who="arga" p={[-0.55, 0, 0]} yaw={6} t={t} talk={talk} fine blink={s > 0.6} face={{e: 'kaget', e2: 'marah', mix: m, gaze: [kf(s, [0.1, 0], [0.3, 0.4], [w(3), 0.4], [w(3) + 0.2, 0.25]), 0.03]}} pose={{lean: [kf(s, [0, -7], [0.25, -2], [w(3), -2], [w(3) + 0.25, 7]), 0, 0], head: [kf(s, [0, -6], [0.3, 0], [w(3), 0], [w(3) + 0.25, 5]), 8, -3], L: {to: [0.2, 0.86, 0.34], f: [-0.2, 0.95, 0.12], n: [-0.3, 0.1, -0.95], pose: 'grip', pole: [0.9, -0.6, 0]}, R: {to: [-0.3, mix(0.72, 0.84, m), 0.32], f: [-0.1, 0.7, 0.7], n: [0.2, 0.5, 0.9], pose: 'open', pole: [-1, -0.5, 0]}}}
      holdL={<Phone p={[0.0, 0.085, 0.036]} screen="kartu" />} />
  </>};
};
