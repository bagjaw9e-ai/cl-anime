// 57 · [IL] Macro HP marun di tangan Arga. Tangan Nisa terulur meminta, segitiga putih kecil menunjuk layar.
import {React, THREE, HandProp, hp, Phone, G, glow, ease, L_MACRO, Latar, mix, out, type ShotFn} from './kit';
export const S57: ShotFn = ({t, u, s, w}) => {
  const k = ease((s - w(3) + 0.35) / 0.55), tr = out((s - w(4)) / 0.2), bob = Math.sin(s * 9) * 0.004;
  return {cam: {p: [mix(0.05, 0.03, u), 0.03, mix(0.86, 0.8, ease(u))], at: [0.02, -0.01, 0], fov: 38}, light: L_MACRO, look: {near: 2, far: 6, bg: '#A9B6BE', fog: '#A9B6BE'}, mirror: null, node: <>
    <Latar />
    <HandProp who="arga" side={-1} ring p={[-0.052, -0.17, 0]} f={[-0.03, 1, 0.02]} n={[0.16, 0.05, 1]} from={[-0.16, -0.42, 0.06]} pose="jempolnaik" hold={<Phone p={[0, 0.115, 0.03]} s={1.22} screen="kartu" ei={1.2} />} />
    <HandProp who="nisa" side={1} p={[mix(0.36, 0.165, k), mix(-0.2, -0.1, k) + bob, 0.1]} f={[-0.86, 0.32, -0.2]} n={[0.24, 0.88, 0.42]} from={[mix(0.6, 0.42, k), mix(-0.34, -0.23, k), 0.14]} sleeve={0.74} pose={hp('cup', 'open', 0.4)} />
    {tr > 0 ? <mesh geometry={G.custom('segitiga', segitiga)} position={[0.052 + 0.02 * (1 - tr) + Math.sin(s * 7) * 0.003, 0.085, 0.06]} scale={0.026 * tr} material={glow('#FFFFFF', {fog: false, k: 1.15})} renderOrder={6} /> : null}
  </>};
};
const segitiga = () => { const s = new THREE.Shape(); s.moveTo(-1, 0); s.lineTo(0.75, 0.95); s.lineTo(0.75, -0.95); s.closePath(); return new THREE.ShapeGeometry(s); };
