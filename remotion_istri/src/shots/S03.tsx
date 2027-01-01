// 3 · Dari luar jendela dapur, tetes air di kaca. Bimo menurunkan ransel besarnya, menoleh cemas.
import {React, Wall, floorGeo, Rig, Backpack, Pendant, Rain, Window, PAL, NoMirror, tileTex, wallTex, wetFloor, ease, kf, mix, Garden, Tuft, Vine, type ShotFn} from './kit';
export const S03: ShotFn = ({t, u, s, talk}) => {
  const y = kf(s, [0, 0.36], [0.55, 0.0], [0.62, 0.02], [0.7, 0]), k = ease(s / 0.6), wl = wallTex('luarumah'), yy = 1.18;
  return {cam: {p: [mix(0.32, 0.22, u), 1.22, mix(1.62, 1.45, u)], at: [0.0, 1.12, -0.7], fov: 45}, light: {key: {p: [-1.6, 4, 4], c: '#E3EBF3', i: 1.0, at: [0, 0.8, -0.6], span: 3.4}, hemi: {sky: '#D3DEE8', ground: '#737C98', i: 0.95}, amb: 0.14, env: 0.55, pts: [{p: [0.4, 1.9, -0.7], c: '#FFC067', i: 2.4, d: 4.5}]}, look: {near: 3.4, far: 12}, mirror: 0, node: <>
    <Wall p={[-1.42, 1.3, 0]} s={[1.6, 3.6, 0.12]} tex={wl} /><Wall p={[1.42, 1.3, 0]} s={[1.6, 3.6, 0.12]} tex={wl} /><Wall p={[0, 2.62, 0]} s={[1.24, 1.0, 0.12]} tex={wl} /><Wall p={[0, 0.17, 0]} s={[1.24, 0.6, 0.12]} tex={wl} />
    <Window p={[0, yy, 0.02]} w={1.18} h={1.38} t={t} view={false} />
    <Vine k="s3a" a={[-0.95, 2.16, 0.065]} b={[0.9, 2.16, 0.065]} n={[0, 0, 1]} seed={8} drop={0.22} dens={1.3} /><Vine k="s3b" a={[-1.15, 2.3, 0.065]} b={[-0.74, 2.3, 0.065]} n={[0, 0, 1]} seed={15} drop={1.5} dens={2.2} /><Vine k="s3c" a={[0.76, 2.3, 0.065]} b={[1.1, 2.3, 0.065]} n={[0, 0, 1]} seed={21} drop={1.1} dens={2} />
    <Tuft k="s3" fern s={1.5} at={[[-0.62, 0.30, 0.16], [0.66, 0.28, 0.17]]} seed={5} />
    <NoMirror><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -1.8]} geometry={floorGeo(4, 3.4)} material={wetFloor(tileTex('dapur', PAL.tile, [1, 1]), '#ffffff', {wet: 0.8})} receiveShadow /></NoMirror>
    <Garden k="s3" rect={[-2.1, 2.1, -3.1, 0.2]} seed={91} trees={11} bushes={12} grass={800} y={-0.1} ground={false} clear={[[-3, 3, 0.1, 9]]} /><Wall p={[0, 1.175, -3.0]} s={[4, 2.35, 0.12]} tex={wallTex('dapur')} /><Pendant p={[0.42, 1.78, -1.7]} drop={0.8} />
    <Rig who="bimo" p={[0.1, 0, -0.98]} yaw={kf(s, [0.3, 62], [0.75, 24])} t={t} talk={talk} face={{e: 'cemas', gaze: [kf(s, [0.4, 0.1], [0.8, -0.45]), 0.05]}} pose={{lean: [mix(18, 4, ease((s - 0.4) / 0.4)), 0, mix(-8, 0, k)], head: [0, kf(s, [0.35, 0], [0.8, -34]), 3], R: {to: [-0.24, 0.56 + y, 0.3], f: [0, -1, 0.15], n: [0.4, 0, -1], pose: 'hold'}, L: {to: [0.1, 0.6 + y * 0.9, 0.36], f: [-0.5, -0.8, 0.2], n: [-0.4, 0, -1], pose: 'relax'}}} />
    <group rotation={[0, 0.7, 0]} position={[-0.12, y * 0.95, -0.72]}><Backpack s={0.95} r={[0, 0, (y > 0.05 ? 6 : 0)]} /></group>
    <Rain box={[[-1.2, 0.0, 0.25], [1.2, 2.9, 1.1]]} n={90} t={t} a={0.42} len={0.2} w={0.0017} />
  </>};
};
