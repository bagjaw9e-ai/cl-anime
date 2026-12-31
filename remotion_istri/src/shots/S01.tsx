// 1 · Low wide dapur, kamera merapat: Arga bersandar di meja, HP marun di tangan, nyengir; Nisa di sofa membelakangi kamera, hujan di jendela.
import {React, House, Rig, sit, Phone, tvHint, ease, kf, L_DAPUR, mix, type ShotFn} from './kit';
export const S01: ShotFn = ({t, u, s, talk}) => ({
  cam: {p: [mix(-1.02, -0.92, ease(u)), mix(0.62, 0.7, u), mix(3.75, 3.2, ease(u))], at: [mix(-0.6, -0.52, u), 0.98, -0.6], fov: 45}, light: L_DAPUR, look: {near: 5, far: 19}, node: <>
    <House t={t} tv={0.55} tvMap={tvHint()} ladder={[1.52, 0, -0.52]} stain={0.12} tableP={[-0.95, 0, 0.0]} />
    <Rig who="nisa" p={[-0.4, 0, -3.5]} yaw={180} t={t} pose={sit(0.36, {head: [-1, 0, 0]})} face={{e: 'serius'}} />
    <Rig who="arga" p={[-0.17, 0, 0.0]} yaw={-14} t={t} talk={talk} face={{e: 'nyengir'}} pose={{lean: [-3, 0, 8], head: [-3 + kf(s, [0, 5], [0.5, 0]), -6, -6], R: {to: [-0.3, 0.59, 0.1], f: [-0.5, -0.12, 0.9], n: [0, -1, 0.1], pose: 'flat', pole: [-1, 0.1, -0.7]}, L: {to: [0.27, 0.8 + 0.05 * Math.sin(s * 7) * (s < 1.2 ? 1 : 0.3), 0.29], f: [-0.2, 0.9, 0.1], n: [-0.3, 0.1, -0.95], pose: 'grip', pole: [0.9, -0.6, 0]}, lR: {to: [-0.12, 0.075, -0.02]}, lL: {to: [0.2, 0.075, 0.1], yaw: 28}}}
      holdL={<Phone p={[0.0, 0.085, 0.036]} screen="kosong" />} />
  </>,
});
