// 51 · [IL] Nisa transparan di depan cermin, bayangannya makin kabur. Chevron oranye berputar mengelilingi kepalanya.
import {React, THREE, floorGeo, Rig, Chevrons, G, type V3, glow, mat, Gr, T, Ghost, NoMirror, tileTex, woodTex, wetFloor, kf, L_KAMAR, mix, type ShotFn} from './kit';
const dinding = () => { const s = new THREE.Shape(); s.moveTo(-4, -1.12); s.lineTo(4, -1.12); s.lineTo(4, 2); s.lineTo(-4, 2); s.closePath(); const h = new THREE.Path(); h.absellipse(0, 0, 0.5, 0.78, 0, Math.PI * 2, true, 0); s.holes.push(h); return new THREE.ShapeGeometry(s, 64); };
export const S51: ShotFn = ({t, u, s, d}) => {
  const b = kf(s, [0.1, 0.1], [d - 0.2, 0.9]), n = 9, wz = -0.9, hx = 0.04, wd = mat('#ffffff', {map: woodTex('cermin', '#A87843', [0.6, 1]), rough: 0.45}), sw = 3 * Math.sin(s * 3);
  return {cam: {p: [mix(1.0, 0.92, u), 1.3, mix(1.95, 1.8, u)], at: [-0.36, 1.02, -0.6], fov: 56}, light: {...L_KAMAR, key: {...L_KAMAR.key!, p: [2.2, 4.4, 3.4], at: [0, 0.8, -0.3], span: 2.8}, pts: [{p: [-1.2, 1.7, 0.6], c: '#FFC774', i: 1.0, d: 3.4}, {p: [0.4, 1.7, -1.4], c: '#E6EEF6', i: 1.5, d: 3}]}, look: {near: 3.4, far: 10, ghost: 0.6}, mirror: null, node: <>
    <NoMirror><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} geometry={floorGeo(8, 8)} material={wetFloor(tileTex('kamar', '#8089A0', [1, 1]), '#ffffff', {wet: 0.4, rough: 0.9})} receiveShadow /></NoMirror>
    <mesh geometry={G.custom('dindingcermin', dinding)} position={[hx, 1.12, wz]} material={mat('#B3BDC2', {rough: 0.9})} receiveShadow /><T g={G.torus(1, 0.045, 80)} s={[0.52, 0.8, 0.8]} p={[hx, 1.12, wz + 0.01]} m={wd} />
    <mesh geometry={G.plane(6, 4, 4, 4)} position={[0, 1.6, -4.2]} material={mat('#C3CED3', {rough: 0.9})} />
    <Rig who="nisa" p={[-0.34, 0, wz * 2 - 0.12]} yaw={8} t={t} face={{e: 'cemas', gaze: [0.1, 0]}} pose={{head: [2, 0, 6 - sw], L: {to: [0.16, 0.92, 0.2], f: [-0.5, 0.8, 0.2], n: [-0.4, 0.1, -1], pose: 'relax', pole: [1, -0.8, 0]}}} />
    <mesh geometry={G.circle(1, 64)} scale={[0.5, 0.78, 1]} position={[hx, 1.12, wz - 0.01]} material={glow('#C9D5DA', {alpha: Math.round(b * 20) / 20, fog: false})} renderOrder={4} />
    <Ghost><Rig who="nisa" p={[-0.34, 0, 0.12]} yaw={172} t={t} face={{e: 'cemas'}} pose={{head: [2, 0, -6 + sw], R: {to: [-0.16, 0.92, 0.2], f: [0.5, 0.8, 0.2], n: [0.4, 0.1, -1], pose: 'relax', pole: [-1, -0.8, 0]}}} /></Ghost>
    <Ghost both><Gr p={[-0.34, 1.36, 0.12]} r={[12, 0, -10]}><Chevrons n={n} w={0.16} on={(i) => (s - i * 0.05) / 0.12} pts={Array.from({length: 25}, (_, i) => { const q = -(i / 24) * Math.PI * 2 * 0.96 - s * 2.6; return [Math.cos(q) * 0.5, 0, Math.sin(q) * 0.5] as V3; })} up={(v) => { const q = -v * Math.PI * 2 * 0.96 - s * 2.6; return [Math.cos(q), 0.25, Math.sin(q)]; }} /></Gr></Ghost>
  </>};
};
