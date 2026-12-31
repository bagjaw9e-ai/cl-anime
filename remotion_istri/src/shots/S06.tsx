// 6 · Bullet time satu take: hujan, uap teh, cipratan cat membeku; kamera mengorbit Bimo → Arga → Pak Dedi. Tokoh hanya berkedip.
import {React, House, Rig, blinkAt, sit, Backpack, Blob, Brush, PaintCan, Phone, TeaCup, Drop, Splash, tvHint, type V3, kf, L_DAPUR, type ShotFn} from './kit';
export const S06: ShotFn = ({t, s, w, d}) => {
  const T0 = 33.3, a = w(8) - 0.25, b = w(14) - 0.35; // kapan kamera berpindah
  const X = kf(s, [0, 1.62], [a, 1.5], [a + 1.15, -0.16], [b, -0.34], [b + 1.3, -0.62], [d, -0.42]), Z = kf(s, [0, 0.62], [a, 1.02], [a + 1.15, 1.72], [b, 1.62], [b + 1.3, 0.2], [d, -0.02]), Y = kf(s, [0, 1.02], [a, 1.14], [b, 1.18], [b + 1.3, 1.14], [d, 1.1]);
  const ax = kf(s, [0, 0.24], [a, 0.24], [a + 1.0, -0.74], [b, -0.74], [b + 1.1, 0.98]), az = kf(s, [0, 0.12], [a, 0.14], [a + 1.0, -0.34], [b, -0.34], [b + 1.1, -1.08]), ay = kf(s, [0, 1.02], [a, 1.02], [b, 1.04], [b + 1.3, 0.98]);
  return {cam: {p: [X, Y, Z], at: [ax, ay, az], fov: 47}, light: L_DAPUR, look: {near: 3.2, far: 12, sat: 0.94, contrast: 0.3, tint: '#F4F9FF'}, node: <>
    <House t={T0} front tv={0.42} tvMap={tvHint()} ladder={[1.45, 0, -0.35]} stain={0.12} tableP={[-1.32, 0, 0.12]} />
    <TeaCup p={[-1.12, 0.56, 0.16]} r={[0, 60, 0]} s={1.25} steam={1.5} t={T0} /><TeaCup p={[-1.4, 0.56, 0.24]} r={[0, 160, 0]} s={1.25} steam={1.2} t={T0 + 2} />
    <Rig who="nisa" p={[-0.36, 0, -3.5]} yaw={180} t={T0} live={0} blink={false} pose={sit(0.36)} face={{e: 'serius'}} />
    <Rig who="bimo" p={[0.24, 0, 0.16]} yaw={58} t={T0} live={0} blink={false} face={{e: 'cemas', gaze: [-0.1, 0.05], blink: blinkAt(t, 29)}} pose={{lean: [3, 0, 0], head: [0, -8, 5], L: {to: [0.3, 0.74, 0.3], f: [0.3, 0.8, 0.5], n: [-0.4, 0.1, 0.9], pose: 'open'}, R: {to: [-0.2, 0.8, 0.12], f: [0.75, 0.6, 0.1], n: [0, 0, -1], pose: 'hold', pole: [-1, -0.6, 0]}, lL: {to: [0.13, 0.075, 0.08]}}} />
    <Backpack p={[0.62, 0, -0.42]} r={[0, 40, 0]} s={0.95} /><Blob p={[0.62, 0, -0.42]} s={[0.6, 0.5]} a={0.45} />
    <Rig who="arga" p={[-0.74, 0, -0.34]} yaw={16} t={T0} live={0} blink={false} face={{e: 'kaget', gaze: [0.1, 0.05], blink: blinkAt(t, 3)}} pose={{lean: [-5, 0, 3], head: [-3, 6, -4], L: {to: [0.27, 0.9, 0.3], f: [-0.1, 0.95, 0.15], n: [-0.3, 0.1, -0.95], pose: 'grip', pole: [0.9, -0.6, 0]}, R: {to: [-0.33, 0.95, 0.2], f: [-0.2, 0.95, 0.1], n: [0.2, 0, 1], pose: 'open', pole: [-1, -0.5, 0]}, lL: {to: [0.16, 0.075, 0.1], yaw: 20}}}
      holdL={<Phone p={[0.0, 0.085, 0.036]} screen="kosong" />} />
    <Rig who="dedi" p={[0.98, 0, -1.08]} yaw={-46} t={T0} live={0} blink={false} face={{e: 'senang', blink: blinkAt(t, 41)}} pose={{lean: [-4, 0, -4], head: [-4, 4, 5], R: {to: [-0.32, 1.02, 0.26], f: [-0.25, 0.85, 0.45], n: [0.9, 0.2, -0.2], pose: 'pinch', pole: [-1, -0.5, -0.1]}, L: {to: [0.27, 0.62, 0.22], f: [0.3, -0.2, 0.9], n: [-0.8, 0.1, -0.2], pose: 'hold'}, lL: {to: [0.15, 0.075, 0.06], yaw: 24}}}
      holdR={<Brush p={[0.012, 0.075, 0.045]} r={[24, 0, 20]} s={1.05} />} holdL={<PaintCan p={[0, 0.02, 0.09]} r={[70, 0, 0]} s={0.7} open={false} />} />
    <Splash p={[0.56, 1.32, -1.08]} d={[-0.62, 0.3, -0.12]} n={42} spread={0.42} />
    {[[-0.2, 1.7, 0.7], [0.5, 1.2, 0.9], [-0.9, 1.9, 0.5], [0.1, 0.6, 1.0], [-0.42, 1.5, 0.35]].map((p, i) => <Drop key={i} p={p as V3} s={0.017 + 0.004 * (i % 3)} />)}
  </>};
};
