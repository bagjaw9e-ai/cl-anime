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
import {Boards, brass, Door, DoorFrame, paintWood, Panel, Rail, Skirt} from '../build';
import {Garden, Tuft, Vine} from '../garden';
import {stone, wood, worn} from '../surface';

const HH = 2.35, GY = -0.42; // GY = muka tanah halaman
export {Door, DoorFrame} from '../build';
// lemari tinggi; di atasnya bekas debu berbentuk kotak
const dustTex = () => ctex('debu', 512, 256, (c, w, h) => { c.fillStyle = '#8D9AA5'; c.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) blotch(c, (i * 97) % w, (i * 53) % h, 70, '#D9DEDD', 0.5, i * 7, 6); c.fillStyle = '#4E6077'; c.fillRect(w * 0.24, h * 0.2, w * 0.5, h * 0.58); c.strokeStyle = 'rgba(226,230,228,0.9)'; c.lineWidth = 5; c.strokeRect(w * 0.24, h * 0.2, w * 0.5, h * 0.58); });
export const Cupboard: React.FC<{p?: V3; r?: V3}> = ({p, r}) => { const h = 1.72, sf = worn('lemari', '#647B97', {rust: 0.0, ro: 0.5, scr: 0.9, seed: 61}), a = mat('#ffffff', {sf, box: 0.7, rough: 0.72, env: 0.6, wx: [0.05, 0.5, 0]}), b = mat('#E9F0F8', {sf, box: 0.7, rough: 0.72, env: 0.6, wx: [0.07, 0.5, 0]}), k = mat('#C9B38C', {sf: wood('krem', '#DDD2BC', {grain: 0.16, worn: 0.3, seed: 41}), box: 0.9, rough: 0.7}); void k;
  return <Gr p={p} r={r}>{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => <T key={i} g={G.lathe('kakilemari', [[0, 0], [0.022, 0], [0.026, 0.02], [0.034, 0.05], [0.036, 0.07], [0, 0.07]])} p={[x * 0.43, 0, z * 0.17]} m={a} />)}<T g={G.rbox(0.96, h - 0.07, 0.42, 0.012)} p={[0, h / 2 + 0.035, -0.006]} m={a} /><T g={G.rbox(0.99, 0.06, 0.455, 0.012)} p={[0, 0.10, 0]} m={a} />
    {[-0.235, 0.235].map((x) => <React.Fragment key={x}><T g={G.rbox(0.452, h - 0.24, 0.026, 0.008)} p={[x, h / 2 + 0.045, 0.214]} m={b} /><Panel p={[x, h / 2 + 0.42, 0.227]} w={0.34} h={0.60} m={b} /><Panel p={[x, h / 2 - 0.34, 0.227]} w={0.34} h={0.72} m={b} /><T g={G.rbox(0.022, 0.15, 0.006, 0.002, 1)} p={[x * 0.18, h / 2 + 0.05, 0.229]} m={brass()} cast={false} /><T g={G.cap(0.0065, 0.10)} p={[x * 0.18, h / 2 + 0.05, 0.252]} m={brass()} />{[-0.045, 0.045].map((y) => <T key={y} g={G.cyl(0.005, 0.005, 0.02, 10)} p={[x * 0.18, h / 2 + 0.05 + y, 0.24]} r={[90, 0, 0]} m={brass()} cast={false} />)}{[0.62, -0.5].map((y) => <T key={y} g={G.cyl(0.007, 0.007, 0.09, 12)} p={[Math.sign(x) * 0.468, h / 2 + 0.04 + y, 0.226]} m={brass()} cast={false} />)}</React.Fragment>)}
    <T g={G.rbox(1.0, 0.035, 0.475, 0.012)} p={[0, h - 0.028, 0.004]} m={a} /><T g={G.rbox(1.035, 0.03, 0.505, 0.012)} p={[0, h + 0.012, 0.002]} m={a} /><T g={G.plane(0.98, 0.46)} p={[0, h + 0.029, 0]} r={[-90, 0, 0]} m={mat('#ffffff', {map: dustTex(), rough: 0.95})} /></Gr>; };
export const useWater = (o: {seed?: number; c1?: string; c2?: string; dens?: number; refl?: number; alpha?: number} = {}) => useMemo(() => { const m = puddleMat(); m.uniforms.seed.value = o.seed ?? 0; if (o.c1) m.uniforms.c1.value.set(o.c1); if (o.c2) m.uniforms.c2.value.set(o.c2); m.uniforms.dens.value = o.dens ?? 2.2; m.uniforms.refl.value = o.refl ?? 0.45; m.uniforms.alpha.value = o.alpha ?? 0.94; return m; }, []);

export const Lorong: React.FC<{t: number; len?: number; ajar?: number; glow?: number; water?: {p: V3; s: [number, number]; grow?: number} | null; cupboard?: boolean; kitchen?: boolean; front?: number | null; endWall?: boolean; ceil?: boolean; decor?: boolean; garden?: boolean}> = ({t, len = 6.4, ajar = 9, glow: gl = 1, water = null, cupboard = true, kitchen = true, front = null, endWall = true, ceil = false, decor = true, garden = true}) => {
  const tx = wallTex('lorong'), wm = useWater({seed: 2.4, dens: 2.3, refl: 0.8}); wm.uniforms.t.value = t; wm.uniforms.grow.value = water?.grow ?? 1;
  const zk = -len * 0.34; // pintu dapur
  const R = kitchen ? [[0, zk + 0.42], [zk - 0.42, -len]] : [[0, -len]];
  return <group>
    <NoMirror><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -len / 2 + 0.5]} geometry={floorGeo(1.7, len + 1)} material={wetFloor(tileTex('lorong', PAL.tile, [1, 1]), '#ffffff', {wet: 0.95, rough: 1.05, patch: 0.35})} receiveShadow /></NoMirror>
    <Wall p={[-0.88, HH / 2, -len / 2]} s={[0.1, HH, len]} tex={tx} /><Boards k="ki" p={[-0.83, 0, -len / 2]} yaw={90} L={len} /><Rail p={[-0.83, 0.735, -len / 2]} yaw={90} L={len} /><Skirt p={[-0.803, 0, -len / 2]} yaw={90} L={len} m="navy" />
    {R.map(([a, b], i) => <React.Fragment key={i}><Wall p={[0.88, HH / 2, (a + b) / 2]} s={[0.1, HH, a - b]} tex={tx} /><Boards k={'ka' + i} p={[0.83, 0, (a + b) / 2]} yaw={-90} L={a - b} /><Rail p={[0.83, 0.735, (a + b) / 2]} yaw={-90} L={a - b} /><Skirt p={[0.803, 0, (a + b) / 2]} yaw={-90} L={a - b} m="navy" /></React.Fragment>)}
    {kitchen ? <><Wall p={[0.88, 2.13, zk]} s={[0.1, 0.44, 0.84]} tex={tx} /><DoorFrame p={[0.88, 0, zk]} r={[0, 90, 0]} w={0.78} h={1.88} /><mesh position={[1.35, 1, zk]} rotation={[0, -Math.PI / 2, 0]} geometry={G.plane(1.4, 2.2)} material={glow('#F1D9A8', {k: 0.82})} /></> : null}
    {endWall ? <><Wall p={[-0.66, HH / 2, -len - 0.05]} s={[0.42, HH, 0.1]} tex={tx} /><Wall p={[0.66, HH / 2, -len - 0.05]} s={[0.42, HH, 0.1]} tex={tx} /><Wall p={[0, 2.13, -len - 0.05]} s={[0.92, 0.44, 0.1]} tex={tx} /><DoorFrame p={[0, 0, -len - 0.02]} />
      <mesh position={[0, 0.95, -len - 0.5]} geometry={G.plane(1.3, 2.1)} material={glow('#FFD68A', {k: 0.9 + 0.35 * gl, fog: false})} /><Door p={[-0.43, 0, -len + 0.01]} r={[0, ajar, 0]} />
      {gl > 0 ? <><Halo p={[0.44, 0.7, -len + 0.12]} s={0.8} a={0.2 * gl} /><Halo p={[0.44, 1.25, -len + 0.12]} s={0.8} a={0.16 * gl} /><mesh position={[0.3, 0.007, -len + 1.0]} rotation={[-Math.PI / 2, 0, 0]} geometry={G.plane(0.9, 2.4)} material={glow('#FFC766', {map: radial('cel', [[0, 'rgba(255,255,255,0.9)'], [0.6, 'rgba(255,255,255,0.3)'], [1, 'rgba(255,255,255,0)']]), add: true, alpha: 0.5 * gl, polygonOffset: true})} /></> : null}</> : null}
    {decor ? <><Frame p={[-0.81, 1.42, -len * 0.80]} r={[0, 90, 0]} w={0.26} h={0.32} map={absTex(0)} /><Frame p={[0.81, 1.42, -len * 0.66]} r={[0, -90, 0]} w={0.3} h={0.37} /></> : null}
    {cupboard ? <><Cupboard p={[-0.60, 0, -len * 0.55]} r={[0, 90, 0]} /><Blob p={[-0.55, 0, -len * 0.55]} s={[0.8, 1.3]} a={0.4} /></> : null}
    {ceil ? <T g={G.box()} s={[1.9, 0.08, len]} p={[0, HH + 0.04, -len / 2]} m={mat('#B9C3C6', {rough: 0.9})} cast={false} /> : null}
    {water ? <NoMirror><mesh position={water.p} rotation={[-Math.PI / 2, 0, 0]} geometry={G.plane(1, 1, 8, 16)} scale={[water.s[0], water.s[1], 1]} material={wm} renderOrder={3} /></NoMirror> : null}
    {ceil ? null : <Vine k={'vlr' + len} a={[-0.825, 2.44, -0.2]} b={[-0.825, 2.44, -len + 0.2]} n={[1, 0, 0]} seed={7} dens={0.8} drop={0.42} />}<Tuft k={'lr' + len} fern at={[[-0.77, 0, -len * 0.3], [0.77, 0, -len * 0.16], [-0.77, 0, -len * 0.86]]} seed={4} />
    {garden ? <Garden k={'lor' + len} rect={[-0.95, 0.95, -len - 0.15, 0.2]} seed={23} trees={11} bushes={16} grass={3600} y={GY} /> : null}
    {front !== null ? <FrontDoor t={t} open={front} /> : null}
  </group>;
};
// pintu depan rumah (di z = 0 lokal lorong, menghadap ke luar +z): terbuka, hujan & lampu jalan berkabut di luarnya
export const FrontDoor: React.FC<{t: number; open: number}> = ({t, open}) => { const tx = wallTex('lorong'); const wp = useWater({seed: 1.2, dens: 4.5, refl: 0.7, c1: '#5E6E6E', c2: '#8A9A94'}); wp.uniforms.t.value = t;
  return <group><Wall p={[-0.68, HH / 2, 0.05]} s={[0.46, HH, 0.1]} tex={tx} /><Wall p={[0.68, HH / 2, 0.05]} s={[0.46, HH, 0.1]} tex={tx} /><Wall p={[0, 2.13, 0.05]} s={[0.92, 0.44, 0.1]} tex={tx} /><DoorFrame p={[0, 0, 0.05]} c="#7A4B34" /><Door p={[0.44, 0, 0.03]} r={[0, -open, 0]} side={-1} c="#8C5A3C" />
    {[0, 1, 2].map((i) => <T key={i} g={G.rbox(1.2 + i * 0.12, 0.15, 0.34, 0.02)} p={[0, -0.08 - i * 0.14, 0.27 + i * 0.26]} m={mat('#ffffff', {sf: stone('undak', '#9A9A96', {seed: 84, moss: 0.4, size: 0.6}), box: 0.6, rough: 0.72, wx: [0.1, 0, 0.35]})} />)}
    {[1.12, 1.56, 2.0, 2.45, 2.9, 3.4].map((z, i) => <T key={z} g={G.rbox(0.56 + (i % 2) * 0.1, 0.06, 0.36, 0.03, 4)} p={[Math.sin(i * 1.7) * 0.07, GY + 0.015, z]} r={[0, (i % 2 ? 6 : -5) + i, 0]} m={mat('#ffffff', {sf: stone('undak', '#9A9A96', {seed: 84, moss: 0.4, size: 0.6}), box: 0.6, rough: 0.72, wx: [0.25, 0, 0.4]})} />)}
    <NoMirror>{([[-0.80, 1.7, 1.0, 0.8], [0.86, 2.5, 1.2, 1.0]] as const).map(([x, z, a, b], i) => <mesh key={i} position={[x, GY + 0.012, z]} rotation={[-Math.PI / 2, 0, 0]} geometry={G.plane(1, 1, 4, 4)} scale={[a, b, 1]} material={wp} renderOrder={3} />)}</NoMirror>
    <Garden k="halaman" rect={[-1.25, 1.25, 0.1, 3.9]} seed={71} trees={9} bushes={15} grass={2600} y={GY} ground={false} clear={[[-1.0, 1.0, -7, 0.4], [-0.35, 0.35, 0, 7]]} holes={[[-1.0, 1.0, -7, 0.3]]} />
    <T g={G.cyl(0.022, 0.032, 2.8, 14)} p={[0.62, 0.8, 2.7]} m={mat('#ffffff', {sf: worn('tiang', '#49566C', {rust: 0.5, seed: 65}), box: 0.4, rough: 0.72, env: 0.7})} /><T g={G.torus(0.13, 0.012, 20, Math.PI)} p={[0.49, 2.2, 2.7]} m={mat('#3E485E', {rough: 0.5})} /><T g={G.lathe('kaplampu', [[0.02, 0.1], [0.05, 0.08], [0.1, 0.02], [0.11, 0], [0.095, 0], [0, 0.05]])} p={[0.36, 2.12, 2.7]} m={mat('#3E485E', {rough: 0.5, side: THREE.DoubleSide})} /><T g={G.sphere(14)} s={0.04} p={[0.36, 2.11, 2.7]} m={glow('#FFE3A6', {k: 2})} cast={false} /><Halo p={[0.36, 2.06, 2.66]} s={1.6} a={0.7} c="#FFE0A6" />
    <Rain box={[[-1.6, -0.05, 0.35], [1.6, 2.7, 3]]} n={210} t={t} a={0.62} len={0.22} w={0.0055} /></group>; };
void THREE;
