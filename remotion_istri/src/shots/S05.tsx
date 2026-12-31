// 5 · DAPUR frontal simetris, dinding depan dilepas (komposisi referensi detik 8). Pak Dedi menepuk tembok barunya, bangga.
import {React, House, Rig, sit, Brush, Phone, tvHint, kf, L_DAPUR, mix, type ShotFn} from './kit';
export const S05: ShotFn = ({t, u, s, talk, w}) => {
  const a = s - w(4) + 0.1, tap = Math.max(0, Math.sin(s * 11)) * (s < 0.75 ? 1 : a > 0 && a < 0.6 ? 0.9 : 0); // tepukan di tembok
  return {cam: {p: [0, 1.16, mix(5.75, 5.45, u)], at: [0, 1.0, -1], fov: 36}, light: L_DAPUR, look: {near: 6.6, far: 21, vig: 0.3}, node: <>
    <House t={t} tv={0.42} tvMap={tvHint()} ladder={[1.52, 0, -0.52]} stain={0.12} tableP={[-1.3, 0, -0.1]} />
    <Rig who="nisa" p={[-0.36, 0, -3.5]} yaw={180} t={t} pose={sit(0.36, {head: [2, 0, 0]})} face={{e: 'serius'}} />
    <Rig who="arga" p={[-0.59, 0, 0.0]} yaw={14} t={t} face={{e: 'nyengir'}} pose={{lean: [-3, 0, 5], head: [-2, 24, -4], R: {to: [-0.33, 0.6, 0.12], f: [-0.5, -0.12, 0.9], n: [0, -1, 0.1], pose: 'flat', pole: [-1, 0.1, -0.7]}, L: {to: [0.235, 0.79, 0.285], f: [-0.32, 0.86, 0.1], n: [-0.25, 0.1, -0.95], pose: 'grip', pole: [0.9, -0.6, 0]}, lR: {to: [-0.14, 0.075, -0.02]}, lL: {to: [0.13, 0.075, 0.1], yaw: 22}}}
      holdL={<Phone p={[0.0, 0.085, 0.036]} r={[0, 0, 0]} screen="kosong" />} />
    <Rig who="bimo" p={[0.1, 0, -0.9]} yaw={-4} t={t} face={{e: 'cemas', gaze: [kf(s, [0.9, 0.45], [1.1, -0.35], [1.9, -0.35], [2.05, 0.45]), 0.05]}} pose={{lean: [2, 0, 0], head: [2, kf(s, [0.9, 14], [1.2, -14], [1.9, -14], [2.2, 14]), 5], L: {to: [0.05, 0.63, 0.25], f: [-0.8, 0.35, 0.1], n: [0, 0.2, -1], pose: 'relax'}, R: {to: [-0.06, 0.6, 0.26], f: [0.8, 0.3, 0.1], n: [0, 0.2, -1], pose: 'relax'}}} />
    <Rig who="dedi" p={[0.75, 0, -1.0]} yaw={-6} t={t} talk={talk} face={{e: 'senang'}} pose={{lean: [-4, 0, -2], head: [-5 + Math.sin(s * 11) * 1.5, -14, 4], L: {to: [0.36, 0.98, -0.42 + tap * 0.07], f: [0.2, 0.95, -0.12], n: [0.05, 0.1, -1], pose: 'open', pole: [1, -0.4, 0.4]}, R: {to: [-0.25, 0.72 + kf(s, [w(4) - 0.1, 0], [w(4) + 0.15, 0.1], [2.3, 0.02]), 0.24], f: [0.15, 0.55, 0.8], n: [0.9, 0.2, -0.3], pose: 'pinch', pole: [-1, -0.5, -0.1]}, lL: {to: [0.13, 0.075, 0.03], yaw: 20}}}
      holdR={<Brush p={[0.012, 0.075, 0.045]} r={[24, 0, 46]} s={1.05} />} />
  </>};
};
