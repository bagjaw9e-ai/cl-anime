// KAMAR: x ±1.9, z ±1.9. Ranjang sandaran di dinding belakang; pintu di dinding kanan (z ≈ .8) menuju lorong & pintu depan. Koper di sisi kiri kasur (jauh dari pintu).
import React from 'react';
import * as THREE from 'three';
import {G, mg, rnd, V3} from '../geo';
import {glow, mat} from '../mats';
import {Gr, T} from '../T';
import {ctex, fabricTex, radial, tileTex, wallTex, woodTex} from '../tex';
import {wetFloor} from '../water';
import {NoMirror} from '../Stage';
import {absTex, Blob, Frame, Halo, Pillow, Plant, Rain, Window} from '../props/items';
import {floorGeo, H, Wall} from './House';
import {Beam, brass, Footing, Panel, Skirt} from '../build';
import {Garden, Vine} from '../garden';
import {weave, wood} from '../surface';
import {DoorFrame} from './Lorong';

// selimut dengan lipatan lembut, menggantung di sisi kasur
const blanket = (w: number, d: number, drop: number) => mg(`slm${w}|${d}|${drop}`, () => { const nx = 60, nz = 44, g = new THREE.PlaneGeometry(1, 1, nx, nz); const a = g.getAttribute('position') as THREE.BufferAttribute; const W = w + drop * 2;
  for (let i = 0; i < a.count; i++) { const u = (a.getX(i) + 0.5) * W - W / 2, v = (0.5 - a.getY(i)) * (d + drop); const ex = Math.max(0, Math.abs(u) - w / 2), ez = Math.max(0, v - d); const r = 0.05; const bend = (e: number) => [Math.min(e, r) + 0.0 , e]; let x = u, y = 0, z = v; const wr = Math.sin(v * 17 + u * 3) * 0.004 + Math.sin(u * 13 - v * 5) * 0.005;
    if (ex > 0) { x = Math.sign(u) * (w / 2 + Math.min(ex, 0.035) + Math.sin(v * 21) * 0.012 * Math.min(1, ex * 5)); y -= ex * 0.94; } if (ez > 0) { z = d + Math.min(ez, 0.035) + Math.sin(u * 19) * 0.012 * Math.min(1, ez * 5); y -= ez * 0.94; } void bend; a.setXYZ(i, x, y + wr, z); } g.computeVertexNormals(); return g; });
// selimut rajut tebal: kotak-kotak wajik timbul
const quilt = (w: number, d: number, drop: number) => mg(`qlt${w}|${d}`, () => { const g = blanket(w, d, drop).clone(), a = g.getAttribute('position') as THREE.BufferAttribute, n = g.getAttribute('normal'), u = g.getAttribute('uv') as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) { const q = Math.abs(Math.sin(u.getX(i) * 31) * Math.sin(u.getY(i) * 26)); const k = 0.012 * Math.pow(q, 0.6); a.setXYZ(i, a.getX(i) + n.getX(i) * k, a.getY(i) + n.getY(i) * k, a.getZ(i) + n.getZ(i) * k); u.setXY(i, u.getX(i) * 5, u.getY(i) * 4); } g.computeVertexNormals(); return g; });
export const Bed: React.FC<{p?: V3; w?: number}> = ({p, w = 1.5}) => { const sf = wood('ranjang', '#A5764E', {seed: 111}), wd = mat('#ffffff', {sf, box: 0.8, rough: 0.55, env: 0.55, wx: [0.12, 0.25, 0]}), wv = mat('#ffffff', {sf, box: 0.8, rot: true, rough: 0.55, env: 0.55, wx: [0.16, 0.25, 0]}), lin = mat('#ffffff', {sf: weave('seprai', '#E9E8E2', {n: 60, seed: 25}), box: 0.3, rough: 0.8}); const L = 1.95, n = 9;
  return <Gr p={p}>{/* sandaran: tiang bubut, palang, bilah */}{[-1, 1].map((k) => <React.Fragment key={k}><T g={G.rbox(0.075, 0.84, 0.075, 0.012)} p={[k * (w / 2 + 0.03), 0.42, 0.02]} m={wv} /><T g={G.lathe('bolatiang', [[0, 0], [0.026, 0.002], [0.020, 0.014], [0.036, 0.040], [0.030, 0.064], [0, 0.074]])} p={[k * (w / 2 + 0.03), 0.84, 0.02]} m={wv} /></React.Fragment>)}<T g={G.rbox(w, 0.10, 0.05, 0.014)} p={[0, 0.775, 0.02]} m={wd} /><T g={G.rbox(w, 0.07, 0.05, 0.010)} p={[0, 0.42, 0.02]} m={wd} /><T g={G.rbox(w + 0.03, 0.022, 0.07, 0.008)} p={[0, 0.834, 0.02]} m={wd} />{Array.from({length: n}, (_, i) => <T key={i} g={G.rbox(0.085, 0.30, 0.022, 0.007)} p={[-w / 2 + 0.11 + (i * (w - 0.22)) / (n - 1), 0.595, 0.018]} m={wv} />)}
    {[-1, 1].map((k) => <T key={k} g={G.rbox(0.045, 0.17, L, 0.010)} p={[k * (w / 2 + 0.012), 0.155, L / 2]} m={wd} />)}<T g={G.rbox(w + 0.06, 0.17, 0.05, 0.010)} p={[0, 0.155, L - 0.02]} m={wd} /><Panel p={[0, 0.155, L + 0.006]} w={w - 0.2} h={0.12} m={wd} /><T g={G.rbox(w, 0.17, L - 0.06, 0.07, 5)} p={[0, 0.29, L / 2 + 0.03]} m={lin} />{[0.232, 0.345].map((y) => <T key={y} g={G.rbox(w + 0.006, 0.010, L - 0.056, 0.005, 2)} p={[0, y, L / 2 + 0.03]} m={mat('#C9CCD2', {rough: 0.8})} cast={false} />)}
    {[-0.37, 0.37].map((x, i) => <Pillow key={x} p={[x, 0.445, 0.27]} r={[-66 + i * 3, 0, i ? 3 : -4]} c="#F1EFE8" s={1.55} />)}
    <T g={quilt(w + 0.01, 1.36, 0.2)} p={[0, 0.386, 0.6]} m={mat('#ffffff', {sf: weave('selimut', '#8FA3B8', {n: 40, seed: 27}), rough: 0.82, side: THREE.DoubleSide, wx: [0.06, 0.2, 0]})} /><T g={G.rbox(w + 0.03, 0.030, 0.24, 0.014, 4)} p={[0, 0.400, 0.63]} m={lin} /><T g={G.rbox(w + 0.034, 0.005, 0.012, 0.002, 1)} p={[0, 0.4155, 0.735]} m={mat('#8FA3B8', {rough: 0.9})} cast={false} />
    {[[-1, 0.1], [1, 0.1], [-1, L - 0.08], [1, L - 0.08]].map(([k, z], i) => <T key={i} g={G.lathe('kakiranjang', [[0, 0], [0.020, 0], [0.024, 0.012], [0.032, 0.04], [0.028, 0.09], [0, 0.09]])} p={[k * (w / 2 - 0.01), 0, z]} m={wv} />)}</Gr>; };
export const Nakas: React.FC<{p?: V3; on?: number}> = ({p, on = 1}) => { const sf = wood('nakas', '#A5764E', {seed: 113}), m = mat('#ffffff', {sf, box: 0.6, rough: 0.5, env: 0.55, wx: [0.10, 0.2, 0]}), mv = mat('#ffffff', {sf, box: 0.6, rot: true, rough: 0.55, env: 0.5, wx: [0.14, 0.2, 0]}), m2 = mat('#FFF0DE', {sf, box: 0.6, rough: 0.5, env: 0.55, wx: [0.14, 0.1, 0]});
  return <Gr p={p}><T g={G.rbox(0.40, 0.38, 0.33, 0.008)} p={[0, 0.245, -0.01]} m={m} />{[-1, 1].map((k) => <T key={k} g={G.rbox(0.032, 0.42, 0.36, 0.007)} p={[k * 0.2, 0.24, 0]} m={mv} />)}{[0.335, 0.165].map((y) => <React.Fragment key={y}><T g={G.rbox(0.356, 0.142, 0.018, 0.005)} p={[0, y, 0.168]} m={m2} /><Panel p={[0, y, 0.177]} w={0.29} h={0.092} m={m2} /><T g={G.cyl(0.010, 0.013, 0.006, 18)} p={[0, y, 0.191]} r={[90, 0, 0]} m={brass()} cast={false} /><T g={G.torus(0.016, 0.0032, 22)} p={[0, y - 0.013, 0.199]} m={brass()} /></React.Fragment>)}<T g={G.rbox(0.37, 0.026, 0.02, 0.005)} p={[0, 0.25, 0.166]} m={m} /><T g={G.rbox(0.47, 0.022, 0.41, 0.008)} p={[0, 0.454, 0]} m={m} /><T g={G.rbox(0.44, 0.014, 0.38, 0.006)} p={[0, 0.437, 0]} m={m} cast={false} />{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => <T key={i} g={G.lathe('kakinakas', [[0, 0], [0.011, 0], [0.014, 0.008], [0.020, 0.035], [0.018, 0.05], [0, 0.05]])} p={[x * 0.18, 0, z * 0.14]} m={mv} />)}
    <Gr p={[-0.08, 0.465, -0.06]}><T g={G.lathe('lampu', [[0, 0], [0.065, 0], [0.068, 0.012], [0.03, 0.03], [0.045, 0.085], [0.05, 0.12], [0.02, 0.17], [0.012, 0.2], [0, 0.2]])} m={mat('#5CC3DC', {rough: 0.30, env: 0.9, coat: 0.5})} />{[0.088, 0.122].map((y) => <T key={y} g={G.torus(y < 0.1 ? 0.0462 : 0.0492, 0.0022, 32)} p={[0, y, 0]} r={[90, 0, 0]} m={brass()} cast={false} />)}{[[0.13, 0.172], [0.0855, 0.338]].map(([q, y]) => <T key={y} g={G.torus(q, 0.0035, 44)} p={[0, y, 0]} r={[90, 0, 0]} m={mat('#D9A85A', {rough: 0.6, emissive: '#FFB347', ei: 0.35 * on})} cast={false} />)}<T g={G.latheHard('tudung', [[0.13, 0], [0.085, 0.17]], 40)} p={[0, 0.17, 0]} m={mat('#FFE9C2', {rough: 0.8, side: THREE.DoubleSide, emissive: '#FFB347', ei: 0.95 * on})} cast={false} />{on ? <Halo p={[0, 0.25, 0]} s={1.3} a={0.55 * on} /> : null}</Gr></Gr>; };
export const Kamar: React.FC<{t: number; front?: boolean; left?: boolean; lamp?: number; rain?: boolean; doorHole?: boolean; wet?: number}> = ({t, front = false, left = true, lamp = 1, rain = true, wet = 0.6}) => {
  const tx = wallTex('kamar', '#B7C0C4', {brush: 0.05, seed: 31}); const dz = 0.8, dw = 0.92;
  return <group>
    <NoMirror><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} geometry={floorGeo(3.92, 3.92)} material={wetFloor(tileTex('kamar', '#8089A0', [1, 1]), '#ffffff', {wet, rough: 0.9, patch: 0.2})} receiveShadow /></NoMirror>
    <T g={G.box()} s={[3.9, 0.4, 3.86]} p={[0, -0.22, -0.02]} c="#5B5852" cast={false} /><Footing k="kmr" w={4.1} z={2.06} h={0.4} /><Footing k="kmrl" w={4.1} z={2.06} yaw={-90} h={0.4} />
    <Garden k="kamar" rect={[-2.1, 2.1, -2.1, 2.1]} seed={37} trees={17} bushes={26} y={-0.42} clear={[[-2.6, 3.4, 2.0, 9], [-8, -2.0, -0.8, 2.8], [5.0, 9.2, 0.1, 1.5]]} holes={[[2.0, 5.05, -0.15, 1.75], [5.0, 8.6, 0.35, 1.25]]} />
    <Wall p={[0, H / 2, -2.0]} s={[4.1, H, 0.12]} tex={tx} /><Skirt p={[0, 0, -1.94]} L={3.86} /><Skirt p={[1.94, 0, -0.81]} yaw={-90} L={2.2} /><Skirt p={[1.94, 0, 1.64]} yaw={-90} L={0.6} /><Vine k="vk1" a={[-1.9, 2.42, -1.93]} b={[1.9, 2.42, -1.93]} n={[0, 0, 1]} seed={31} drop={0.3} dens={0.7} /><Vine k="vk2" a={[1.93, 2.42, -1.8]} b={[1.93, 2.42, 1.9]} n={[-1, 0, 0]} seed={33} drop={0.26} dens={0.6} />
    {left ? <><Wall p={[-2.0, H / 2, 0]} s={[0.12, H, 3.94]} tex={tx} off={0.3} /><Skirt p={[-1.94, 0, 0]} yaw={90} L={3.86} /></> : null}{front ? <><Wall p={[0, H / 2, 2.0]} s={[4.1, H, 0.12]} tex={tx} off={0.55} /><Skirt p={[0, 0, 1.94]} yaw={180} L={3.86} /></> : null}
    <Wall p={[2.0, H / 2, (dz - dw / 2 - 1.95) / 2]} s={[0.12, H, dz - dw / 2 + 1.95]} tex={tx} /><Wall p={[2.0, H / 2, (dz + dw / 2 + 1.97) / 2]} s={[0.12, H, 1.97 - dz - dw / 2]} tex={tx} /><Wall p={[2.0, 2.13, dz]} s={[0.119, 0.44, dw]} tex={tx} cope />
    <DoorFrame p={[2.0, 0, dz]} r={[0, 90, 0]} w={0.86} />
    <Bed p={[-0.2, 0, -1.9]} /><Blob p={[-0.2, 0, -0.95]} s={[2.0, 2.4]} a={0.36} />
    <Nakas p={[0.9, 0, -1.68]} on={lamp} /><Blob p={[0.9, 0, -1.66]} s={[0.7, 0.65]} a={0.32} />
    <Window p={[-0.2, 1.5, -1.925]} w={0.95} h={0.72} t={t} /><Frame p={[1.35, 1.42, -1.93]} w={0.3} h={0.37} />
    <Plant p={[1.6, 0, -1.6]} s={1.25} t={t} kind="lidah" pot="#E9DDC4" />{left ? <Frame p={[-1.93, 1.4, 0.6]} r={[0, 90, 0]} w={0.3} h={0.36} map={absTex(2)} /> : null}
    {lamp > 0 ? <mesh position={[0.85, 1.05, -1.93]} geometry={G.plane(2.2, 2.0)} material={glow('#FFC774', {map: radial('lamptembok', [[0, 'rgba(255,255,255,0.6)'], [0.5, 'rgba(255,255,255,0.18)'], [1, 'rgba(255,255,255,0)']]), add: true, alpha: Math.round(30 * lamp) / 100})} /> : null}
    {rain ? <Rain box={[[-3.2, H + 0.05, -2.4], [3.2, H + 2.8, 1.2]]} n={140} t={t} a={0.55} len={0.26} w={0.005} /> : null}
  </group>;
};
void ctex; void rnd; void fabricTex; void woodTex; void Beam;
