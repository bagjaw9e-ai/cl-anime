// 64 · Kamera turun ke layar HP di meja, layarnya terang dan logo PMO SAVIOR mengisi layar.
import {React, House, Rig, sit, Blob, Phone, TeaCup, logoTex, G, type V3, glow, Gr, ease, kf, L_TAMU, mix, type ShotFn} from './kit';
export const S64: ShotFn = ({t, s, w}) => {
  const P: V3 = [0, 0.341, -4.5], k = kf(s, [0, 0], [2.35, 1]), q = Math.pow(k, 0.85), H = mix(1.15, 0.36, q), on = ease((s - w(5) - 0.1) / 0.45), zz = 0.006 * Math.max(0, s - 2.35);
  return {cam: {p: [mix(0.12, P[0], q), P[1] + H - zz, mix(-5.75, P[2] - 0.012, q)], at: [P[0], mix(0.42, P[1], q), mix(-4.35, P[2], q)], fov: mix(44, 36, q), roll: mix(0, -8, q), near: 0.06}, light: {...L_TAMU, key: {...L_TAMU.key!, i: mix(1.5, 1.0, k)}}, look: {near: 3.4, far: 11, bloom: mix(0.45, 0.3, k)}, node: <>
    <House t={t} front back={false} stain={1} ladder={null} table={false} rain={false} counter={false} />
    <Rig who="nisa" p={[0.47, 0, -3.56]} yaw={186} t={t} face={{e: 'serius', gaze: [0.35, -0.3]}} pose={sit(0.36, {head: [9, 20, 2], foot: 0.32, L: {to: [0.05, 0.43, 0.27], f: [-0.75, -0.2, 0.6], n: [0, -1, 0], pose: 'relax'}, R: {to: [-0.1, 0.42, 0.27], f: [0.6, -0.2, 0.7], n: [0, -1, 0], pose: 'relax'}})} />
    <Rig who="arga" p={[-0.49, 0, -3.56]} yaw={172} t={t} face={{e: 'jujur', gaze: [-0.3, -0.45]}} pose={sit(0.36, {lean: [7, 0, 0], head: [12, -14, -2], foot: 0.33, knee: 0.35, L: {to: [0.17, 0.455, 0.34], f: [-0.35, -0.35, 0.85], n: [0, -1, -0.3], pose: 'relax', pole: [1, 0, -0.2]}, R: {to: [-0.17, 0.455, 0.34], f: [0.35, -0.35, 0.85], n: [0, -1, -0.3], pose: 'relax', pole: [-1, 0, -0.2]}})} />
    <Phone p={P} r={[-90, 0, 188]} s={1.35} screen="kosong" ei={1.2 * (1 - on) + 0.02} /><Gr p={P} r={[-90, 0, 188]} s={1.35}><mesh geometry={G.plane(0.074, 0.154)} position={[0, 0, 0.0084]} material={glow('#ffffff', {map: logoTex(), k: 1.05, alpha: Math.round(on * 20) / 20, fog: false, add: false})} renderOrder={5} /></Gr><Blob p={[0, 0.331, -4.5]} s={[0.2, 0.32]} a={0.4} />
    <TeaCup p={[0.27, 0.331, -4.44]} r={[0, 150, 0]} s={1.25} steam={0.8} t={t} /><TeaCup p={[-0.27, 0.331, -4.46]} r={[0, 40, 0]} s={1.25} steam={0.8} t={t + 1.3} />
  </>};
};
