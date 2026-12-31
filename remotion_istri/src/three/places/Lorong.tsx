// LORONG: memanjang sumbu z lokal. Ujung kamar di z = -len, sisi depan di z = 0. x ±.82. Pintu dapur di kanan (air rembes keluar dari sana), lemari tinggi di kiri.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {G, V3} from '../geo';
import {glow, mat, PAL} from '../mats';
import {Gr, T} from '../T';
import {blotch, ctex, linear, radial, tileTex, wallTex, woodTex} from '../tex';
import {puddleMat, wetFloor} from '../water';
import {NoMirror} from '../Stage';
import {absTex, Blob, Frame, Halo, Rain} from '../props/items';
import {floorGeo, Wall} from './House';

const HH = 2.35;
// daun pintu panel; engsel di x=0, melebar ke +x
export const Door: React.FC<{p?: V3; r?: V3; w?: number; h?: number; c?: string; side?: 1 | -1}> = ({p, r, w = 0.86, h = 1.88, c = '#D9CBB2', side = 1}) => {
  const m = mat('#ffffff', {map: woodTex('pintu' + c, c, [0.6, 1.4]), rough: 0.55}), d = mat(c, {rough: 0.6});
  return <Gr p={p} r={r}><Gr p={[side * (w / 2), h / 2, 0]}><T g={G.rbox(w, h, 0.045, 0.01)} m={m} />{[[0, 0.44, 0.62], [0, -0.42, 0.72]].map(([x, y, hh], i) => [1, -1].map((z) => <T key={i + '|' + z} g={G.rbox(w * 0.7, hh * 0.92, 0.016, 0.0078)} p={[x, y, z * 0.024]} m={d} />))}
    {[1, -1].map((z) => <T key={z} g={G.sphere(20)} s={0.032} p={[side * (w / 2 - 0.08), -0.04, z * 0.055]} m={mat('#E0C16A', {metal: 0.6, rough: 0.25, env: 1.2})} />)}</Gr></Gr>;
};
export const DoorFrame: React.FC<{p?: V3; r?: V3; w?: number; h?: number; c?: string}> = ({p, r, w = 0.88, h = 1.9, c = '#E6DFD0'}) => { const m = mat(c, {rough: 0.6}); return <Gr p={p} r={r}>{[-1, 1].map((k) => <T key={k} g={G.rbox(0.075, h + 0.04, 0.17, 0.012)} p={[k * (w / 2 + 0.036), h / 2, 0]} m={m} />)}<T g={G.rbox(w + 0.15, 0.075, 0.17, 0.012)} p={[0, h + 0.036, 0]} m={m} /></Gr>; };
// lemari tinggi; di atasnya bekas debu berbentuk kotak
const dustTex = () => ctex('debu', 512, 256, (c, w, h) => { c.fillStyle = '#8D9AA5'; c.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) blotch(c, (i * 97) % w, (i * 53) % h, 70, '#D9DEDD', 0.5, i * 7, 6); c.fillStyle = '#4E6077'; c.fillRect(w * 0.24, h * 0.2, w * 0.5, h * 0.58); c.strokeStyle = 'rgba(226,230,228,0.9)'; c.lineWidth = 5; c.strokeRect(w * 0.24, h * 0.2, w * 0.5, h * 0.58); });
export const Cupboard: React.FC<{p?: V3; r?: V3}> = ({p, r}) => { const a = mat('#5F7590', {rough: 0.55, env: 0.6}), b = mat('#6D85A2', {rough: 0.5, env: 0.6}); const h = 1.72;
  return <Gr p={p} r={r}><T g={G.rbox(0.96, h, 0.44, 0.015)} p={[0, h / 2, 0]} m={a} />{[-0.235, 0.235].map((x) => <React.Fragment key={x}><T g={G.rbox(0.44, h - 0.2, 0.022, 0.01)} p={[x, h / 2 + 0.03, 0.226]} m={b} /><T g={G.rbox(0.018, 0.16, 0.026, 0.008)} p={[x * 0.24, h / 2, 0.25]} m={mat('#E0C16A', {metal: 0.6, rough: 0.3, env: 1})} /></React.Fragment>)}<T g={G.rbox(1.02, 0.04, 0.5, 0.012)} p={[0, h + 0.01, 0]} m={a} /><T g={G.plane(0.98, 0.46)} p={[0, h + 0.032, 0]} r={[-90, 0, 0]} m={mat('#ffffff', {map: dustTex(), rough: 0.95})} /></Gr>; };
export const useWater = (o: {seed?: number; c1?: string; c2?: string; dens?: number; refl?: number; alpha?: number} = {}) => useMemo(() => { const m = puddleMat(); m.uniforms.seed.value = o.seed ?? 0; if (o.c1) m.uniforms.c1.value.set(o.c1); if (o.c2) m.uniforms.c2.value.set(o.c2); m.uniforms.dens.value = o.dens ?? 2.2; m.uniforms.refl.value = o.refl ?? 0.45; m.uniforms.alpha.value = o.alpha ?? 0.94; return m; }, []);

export const Lorong: React.FC<{t: number; len?: number; ajar?: number; glow?: number; water?: {p: V3; s: [number, number]; grow?: number} | null; cupboard?: boolean; kitchen?: boolean; front?: number | null; endWall?: boolean; ceil?: boolean; decor?: boolean}> = ({t, len = 6.4, ajar = 9, glow: gl = 1, water = null, cupboard = true, kitchen = true, front = null, endWall = true, ceil = false, decor = true}) => {
  const tx = wallTex('lorong', '#AAB6BC', {brush: 0.06, grime: 0.12, seed: 22}), wm = useWater({seed: 2.4, dens: 2.3, refl: 0.6}); wm.uniforms.t.value = t; wm.uniforms.grow.value = water?.grow ?? 1;
  const zk = -len * 0.34; // pintu dapur
  const wains = mat('#66738C', {rough: 0.6}), rail = mat('#E6DFD0', {rough: 0.6});
  const R = kitchen ? [[0, zk + 0.42], [zk - 0.42, -len]] : [[0, -len]];
  return <group>
    <NoMirror><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -len / 2 + 0.5]} geometry={floorGeo(1.7, len + 1)} material={wetFloor(tileTex('lorong', PAL.tile, [1, 1]), '#ffffff', {wet: 0.95, rough: 1.05, patch: 0.35})} receiveShadow /></NoMirror>
    <Wall p={[-0.88, HH / 2, -len / 2]} s={[0.1, HH, len]} tex={tx} /><T g={G.box()} s={[0.02, 0.72, len]} p={[-0.825, 0.36, -len / 2]} m={wains} /><T g={G.box()} s={[0.035, 0.035, len]} p={[-0.818, 0.735, -len / 2]} m={rail} />
    {R.map(([a, b], i) => <React.Fragment key={i}><Wall p={[0.88, HH / 2, (a + b) / 2]} s={[0.1, HH, a - b]} tex={tx} /><T g={G.box()} s={[0.02, 0.72, a - b]} p={[0.825, 0.36, (a + b) / 2]} m={wains} /><T g={G.box()} s={[0.035, 0.035, a - b]} p={[0.818, 0.735, (a + b) / 2]} m={rail} /></React.Fragment>)}
    {kitchen ? <><Wall p={[0.88, 2.13, zk]} s={[0.1, 0.44, 0.84]} tex={tx} /><DoorFrame p={[0.88, 0, zk]} r={[0, 90, 0]} w={0.78} h={1.88} /><mesh position={[1.35, 1, zk]} rotation={[0, -Math.PI / 2, 0]} geometry={G.plane(1.4, 2.2)} material={glow('#F1D9A8', {k: 0.82})} /></> : null}
    {endWall ? <><Wall p={[-0.66, HH / 2, -len - 0.05]} s={[0.42, HH, 0.1]} tex={tx} /><Wall p={[0.66, HH / 2, -len - 0.05]} s={[0.42, HH, 0.1]} tex={tx} /><Wall p={[0, 2.13, -len - 0.05]} s={[0.92, 0.44, 0.1]} tex={tx} /><DoorFrame p={[0, 0, -len - 0.02]} />
      <mesh position={[0, 0.95, -len - 0.5]} geometry={G.plane(1.3, 2.1)} material={glow('#FFD68A', {k: 0.9 + 0.35 * gl, fog: false})} /><Door p={[-0.43, 0, -len + 0.01]} r={[0, ajar, 0]} />
      {gl > 0 ? <><Halo p={[0.44, 0.7, -len + 0.12]} s={0.8} a={0.2 * gl} /><Halo p={[0.44, 1.25, -len + 0.12]} s={0.8} a={0.16 * gl} /><mesh position={[0.3, 0.007, -len + 1.0]} rotation={[-Math.PI / 2, 0, 0]} geometry={G.plane(0.9, 2.4)} material={glow('#FFC766', {map: radial('cel', [[0, 'rgba(255,255,255,0.9)'], [0.6, 'rgba(255,255,255,0.3)'], [1, 'rgba(255,255,255,0)']]), add: true, alpha: 0.5 * gl, polygonOffset: true})} /></> : null}</> : null}
    {decor ? <><Frame p={[-0.81, 1.42, -len * 0.80]} r={[0, 90, 0]} w={0.26} h={0.32} map={absTex(0)} /><Frame p={[0.81, 1.42, -len * 0.66]} r={[0, -90, 0]} w={0.3} h={0.37} /></> : null}
    {cupboard ? <><Cupboard p={[-0.60, 0, -len * 0.55]} r={[0, 90, 0]} /><Blob p={[-0.55, 0, -len * 0.55]} s={[0.8, 1.3]} a={0.4} /></> : null}
    {ceil ? <T g={G.box()} s={[1.9, 0.08, len]} p={[0, HH + 0.04, -len / 2]} m={mat('#B9C3C6', {rough: 0.9})} cast={false} /> : null}
    {water ? <NoMirror><mesh position={water.p} rotation={[-Math.PI / 2, 0, 0]} geometry={G.plane(1, 1, 8, 16)} scale={[water.s[0], water.s[1], 1]} material={wm} renderOrder={3} /></NoMirror> : null}
    {front !== null ? <FrontDoor t={t} open={front} /> : null}
  </group>;
};
// pintu depan rumah (di z = 0 lokal lorong, menghadap ke luar +z): terbuka, hujan & lampu jalan berkabut di luarnya
export const FrontDoor: React.FC<{t: number; open: number}> = ({t, open}) => { const tx = wallTex('lorong', '#AAB6BC', {brush: 0.06, grime: 0.12, seed: 22}); const sky = linear('luar', [[0, '#5F7189'], [0.5, '#8FA1AE'], [0.8, '#A9B7BC'], [1, '#8A9AA3']]);
  return <group><Wall p={[-0.68, HH / 2, 0.05]} s={[0.46, HH, 0.1]} tex={tx} /><Wall p={[0.68, HH / 2, 0.05]} s={[0.46, HH, 0.1]} tex={tx} /><Wall p={[0, 2.13, 0.05]} s={[0.92, 0.44, 0.1]} tex={tx} /><DoorFrame p={[0, 0, 0.05]} c="#7A4B34" /><Door p={[0.44, 0, 0.03]} r={[0, -open, 0]} side={-1} c="#8C5A3C" />
    <mesh position={[0, 1.4, 5]} rotation={[0, Math.PI, 0]} geometry={G.plane(9, 6)} material={glow('#ffffff', {map: sky, fog: false})} /><T g={G.box()} s={[5, 0.05, 5]} p={[0, -0.09, 2.6]} m={mat('#66738C', {rough: 0.3, env: 1})} cast={false} />
    {[-1.5, -0.7, 0.9, 1.7].map((x, i) => <T key={x} g={G.sphere(20)} s={[0.62, 0.5 + (i % 2) * 0.16, 0.5]} p={[x, 0.25, 3.2 + (i % 2) * 0.5]} m={mat('#5E8A5F', {rough: 0.9})} cast={false} />)}
    <T g={G.cyl(0.025, 0.03, 2.4, 10)} p={[0.55, 1.1, 2.7]} c="#3E485E" cast={false} /><Halo p={[0.42, 2.0, 2.65]} s={1.6} a={0.75} c="#FFE0A6" />
    <Rain box={[[-1.6, -0.05, 0.35], [1.6, 2.7, 3]]} n={210} t={t} a={0.62} len={0.22} w={0.0055} /></group>; };
void THREE;
