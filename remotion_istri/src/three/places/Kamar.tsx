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
import {DoorFrame} from './Lorong';

// selimut dengan lipatan lembut, menggantung di sisi kasur
const blanket = (w: number, d: number, drop: number) => mg(`slm${w}|${d}|${drop}`, () => { const nx = 60, nz = 44, g = new THREE.PlaneGeometry(1, 1, nx, nz); const a = g.getAttribute('position') as THREE.BufferAttribute; const W = w + drop * 2;
  for (let i = 0; i < a.count; i++) { const u = (a.getX(i) + 0.5) * W - W / 2, v = (0.5 - a.getY(i)) * (d + drop); const ex = Math.max(0, Math.abs(u) - w / 2), ez = Math.max(0, v - d); const r = 0.05; const bend = (e: number) => [Math.min(e, r) + 0.0 , e]; let x = u, y = 0, z = v; const wr = Math.sin(v * 17 + u * 3) * 0.004 + Math.sin(u * 13 - v * 5) * 0.005;
    if (ex > 0) { x = Math.sign(u) * (w / 2 + Math.min(ex, 0.035) + Math.sin(v * 21) * 0.012 * Math.min(1, ex * 5)); y -= ex * 0.94; } if (ez > 0) { z = d + Math.min(ez, 0.035) + Math.sin(u * 19) * 0.012 * Math.min(1, ez * 5); y -= ez * 0.94; } void bend; a.setXYZ(i, x, y + wr, z); } g.computeVertexNormals(); return g; });
export const Bed: React.FC<{p?: V3; w?: number}> = ({p, w = 1.5}) => { const wd = mat('#ffffff', {map: woodTex('ranjang', '#A5764E', [1, 0.7]), rough: 0.5}); const L = 1.95;
  return <Gr p={p}><T g={G.rbox(w + 0.12, 0.82, 0.09, 0.04, 4)} p={[0, 0.41, 0.02]} m={wd} /><T g={G.rbox(w + 0.06, 0.16, L, 0.03)} p={[0, 0.15, L / 2]} m={wd} /><T g={G.rbox(w, 0.17, L - 0.06, 0.07, 5)} p={[0, 0.29, L / 2 + 0.03]} m={mat('#E9E8E2', {rough: 0.85})} />
    {[-0.37, 0.37].map((x, i) => <Pillow key={x} p={[x, 0.445, 0.27]} r={[-66 + i * 3, 0, i ? 3 : -4]} c="#F1EFE8" s={1.55} />)}
    <T g={blanket(w + 0.01, 1.36, 0.2)} p={[0, 0.39, 0.6]} m={mat('#ffffff', {map: fabricTex('selimut', '#8FA3B8', [9, 9]), rough: 0.9, side: THREE.DoubleSide})} /><T g={G.rbox(w + 0.03, 0.028, 0.24, 0.013)} p={[0, 0.397, 0.63]} m={mat('#F1EFE8', {rough: 0.9})} />
    {[[-1, 0.1], [1, 0.1], [-1, L - 0.08], [1, L - 0.08]].map(([k, z], i) => <T key={i} g={G.cyl(0.03, 0.025, 0.09, 14)} p={[k * (w / 2 - 0.04), 0.045, z]} m={wd} />)}</Gr>; };
export const Nakas: React.FC<{p?: V3; on?: number}> = ({p, on = 1}) => { const m = mat('#ffffff', {map: woodTex('nakas', '#A5764E', [0.6, 0.6]), rough: 0.5});
  return <Gr p={p}><T g={G.rbox(0.42, 0.4, 0.36, 0.02)} p={[0, 0.24, 0]} m={m} />{[0.32, 0.16].map((y) => <React.Fragment key={y}><T g={G.rbox(0.36, 0.13, 0.02, 0.008)} p={[0, y, 0.18]} m={mat('#B98A5E', {rough: 0.5})} /><T g={G.sphere(14)} s={0.014} p={[0, y, 0.197]} m={mat('#E0C16A', {metal: 0.6, rough: 0.3, env: 1})} /></React.Fragment>)}<T g={G.rbox(0.46, 0.03, 0.4, 0.012)} p={[0, 0.45, 0]} m={m} />{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => <T key={i} g={G.cyl(0.018, 0.014, 0.06, 10)} p={[x * 0.17, 0.02, z * 0.14]} m={m} />)}
    <Gr p={[-0.08, 0.465, -0.06]}><T g={G.lathe('lampu', [[0, 0], [0.065, 0], [0.068, 0.012], [0.03, 0.03], [0.045, 0.085], [0.05, 0.12], [0.02, 0.17], [0.012, 0.2], [0, 0.2]])} m={mat('#5CC3DC', {rough: 0.35, env: 0.8})} /><T g={G.latheHard('tudung', [[0.13, 0], [0.085, 0.17]], 40)} p={[0, 0.17, 0]} m={mat('#FFE9C2', {rough: 0.8, side: THREE.DoubleSide, emissive: '#FFB347', ei: 0.95 * on})} cast={false} />{on ? <Halo p={[0, 0.25, 0]} s={1.3} a={0.55 * on} /> : null}</Gr></Gr>; };
export const Kamar: React.FC<{t: number; front?: boolean; left?: boolean; lamp?: number; rain?: boolean; doorHole?: boolean; wet?: number}> = ({t, front = false, left = true, lamp = 1, rain = true, wet = 0.6}) => {
  const tx = wallTex('kamar', '#B7C0C4', {brush: 0.05, seed: 31}); const dz = 0.8, dw = 0.92;
  return <group>
    <NoMirror><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} geometry={floorGeo(3.92, 3.92)} material={wetFloor(tileTex('kamar', '#8089A0', [1, 1]), '#ffffff', {wet, rough: 0.9, patch: 0.2})} receiveShadow /></NoMirror>
    <T g={G.box()} s={[3.94, 0.16, 3.94]} p={[0, -0.085, 0]} c="#4A546E" cast={false} />
    <Wall p={[0, H / 2, -2.0]} s={[4.1, H, 0.12]} tex={tx} />
    {left ? <Wall p={[-2.0, H / 2, 0]} s={[0.12, H, 3.94]} tex={tx} /> : null}{front ? <Wall p={[0, H / 2, 2.0]} s={[4.1, H, 0.12]} tex={tx} /> : null}
    <Wall p={[2.0, H / 2, (dz - dw / 2 - 1.95) / 2]} s={[0.12, H, dz - dw / 2 + 1.95]} tex={tx} /><Wall p={[2.0, H / 2, (dz + dw / 2 + 1.97) / 2]} s={[0.12, H, 1.97 - dz - dw / 2]} tex={tx} /><Wall p={[2.0, 2.13, dz]} s={[0.119, 0.44, dw]} tex={tx} />
    <DoorFrame p={[2.0, 0, dz]} r={[0, 90, 0]} w={0.86} />
    <Bed p={[-0.2, 0, -1.9]} /><Blob p={[-0.2, 0, -0.95]} s={[2.0, 2.4]} a={0.5} />
    <Nakas p={[0.9, 0, -1.68]} on={lamp} /><Blob p={[0.9, 0, -1.66]} s={[0.7, 0.65]} a={0.45} />
    <Window p={[-0.2, 1.5, -1.925]} w={0.95} h={0.72} t={t} /><Frame p={[1.35, 1.42, -1.93]} w={0.3} h={0.37} />
    <Plant p={[1.6, 0, -1.6]} s={1.25} t={t} kind="lidah" pot="#E9DDC4" />{left ? <Frame p={[-1.93, 1.4, 0.6]} r={[0, 90, 0]} w={0.3} h={0.36} map={absTex(2)} /> : null}
    {lamp > 0 ? <mesh position={[0.85, 1.05, -1.93]} geometry={G.plane(2.2, 2.0)} material={glow('#FFC774', {map: radial('lamptembok', [[0, 'rgba(255,255,255,0.6)'], [0.5, 'rgba(255,255,255,0.18)'], [1, 'rgba(255,255,255,0)']]), add: true, alpha: Math.round(30 * lamp) / 100})} /> : null}
    {rain ? <Rain box={[[-3.2, H + 0.05, -2.4], [3.2, H + 2.8, 1.2]]} n={140} t={t} a={0.55} len={0.26} w={0.005} /> : null}
  </group>;
};
void ctex; void rnd;
