// 56 · Insert jari manis Bimo dengan bekas garis cincin, lalu fokus pindah ke ransel besarnya di pojok.
import {React, House, HandProp, Backpack, Blob, Pillow, CamSpace, G, type V3, mat, T, hand, kf, L_DAPUR, mix, type ShotFn} from './kit';
export const S56: ShotFn = ({t, u, s, w}) => {
  const k = kf(s, [w(3) - 0.15, 0], [w(3) + 0.4, 1]), h = hand(t, 0.7), cam = {p: [mix(0.34, 0.52, u) + h[0], mix(0.78, 0.68, u) + h[1], mix(-0.62, -0.26, u)] as V3, at: [mix(1.08, 1.14, u), 0.42, 1.2] as V3, fov: 40}, g = Math.sin(s * 3.1); const jean = mat('#6C8FD0', {rough: 0.85});
  return {cam, light: {...L_DAPUR, key: {...L_DAPUR.key!, p: [-2.4, 4.4, -2.2], at: [0.9, 0.4, 0.4]}, pts: [{p: [0.2, 1.7, 0.4], c: '#FFB95A', i: 1.0, d: 3}]}, look: {near: 3, far: 9, dof: {d: mix(0.38, 1.85, k), r: mix(0.7, 1.25, k), k: 0.92}}, node: <>
    <House t={t} front stain={1} ladder={null} table={false} rain={false} lamp={-1} />
    <Backpack p={[1.2, 0, 1.22]} r={[0, 208, 0]} s={1.05} /><Blob p={[1.2, 0, 1.22]} s={[0.7, 0.6]} a={0.5} /><Pillow p={[0.72, 0.09, 1.36]} r={[-80, 20, 0]} c="#8FA3B8" s={1.1} />
    <CamSpace cam={cam}><HandProp who="bimo" side={-1} ring mark p={[mix(0.045, 0.08, k) + g * 0.004, mix(-0.105, -0.17, k) + Math.sin(s * 2.3) * 0.003, -0.36]} f={[-0.3 + g * 0.07, 0.86, -0.36]} n={[-0.05, -0.4, -0.9]} from={[mix(0.2, 0.24, k), mix(-0.3, -0.36, k), -0.2]} pose="relax" /><T g={G.sphere(40)} s={[0.2, 0.11, 0.2]} p={[-0.02, mix(-0.225, -0.29, k), -0.47]} m={jean} /></CamSpace>
  </>};
};
