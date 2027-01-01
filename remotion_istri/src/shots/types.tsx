import React from 'react';
import {Lorong} from '../three/places/Lorong';
import {Rig, RigProps} from '../three/character/Rig';
import {sit} from '../three/character/poses';
import {Blob, Suitcase} from '../three/props/items';
import {Gr} from '../three/T';
import {G, V3} from '../three/geo';
import {glow, mat} from '../three/mats';
import {radial, wallTex} from '../three/tex';
import {Boards, Rail, Wall} from '../three/build';
import {Cam, Light, Look} from '../three/Stage';
// c.f = frame di dalam shot, c.t = detik global (hujan, napas), c.u = 0..1 kemajuan shot, c.s = detik dalam shot, c.talk = bukaan mulut pembicara 0..1
// c.w(i) = detik mulai kata ke-i di dalam shot, c.d = panjang shot (detik), c.real = detik global yang tidak ikut beku (shot 6)
const h = React.createElement;
export type Ctx = {f: number; t: number; s: number; u: number; talk: number; d: number; w: (i: number) => number};
export type ShotScene = {cam: Cam; light?: Light; look?: Look; mirror?: number | null; node: React.ReactNode};
export type ShotFn = (c: Ctx) => ShotScene;
export const ease = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
export const out = (x: number) => { const t = Math.min(1, Math.max(0, x)); return 1 - Math.pow(1 - t, 3); };
// kurva kunci: kf(s, [t0, v0], [t1, v1], …) halus antar kunci
export const kf = (s: number, ...k: Array<[number, number]>) => { if (s <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (s < k[i][0]) return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * ease((s - k[i - 1][0]) / Math.max(1e-4, k[i][0] - k[i - 1][0])); return k[k.length - 1][1]; };
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const hand = (t: number, k = 1): [number, number, number] => [(Math.sin(t * 1.7) + Math.sin(t * 2.9 + 1)) * 0.004 * k, (Math.sin(t * 2.1 + 2) + Math.sin(t * 3.3)) * 0.004 * k, 0];
// cahaya baku tiap tempat
export const L_DAPUR: Light = {key: {p: [-2.4, 4.6, 4.4], c: '#FFEFD8', i: 1.5, at: [0, 0.6, -0.6], span: 3.6}, hemi: {sky: '#DCE6EE', ground: '#77809A', i: 0.95}, amb: 0.14, env: 0.55, pts: [{p: [0.02, 1.75, 0.1], c: '#FFB95A', i: 0.95, d: 4.2}, {p: [0, 1.6, -5.4], c: '#CFE0F2', i: 1.2, d: 4.5}]};
export const L_LORONG: Light = {key: {p: [1.2, 4.6, 4.2], c: '#EDF1F6', i: 1.15, at: [0, 0.5, -2.5], span: 4.2}, hemi: {sky: '#D3DEE8', ground: '#737C98', i: 1.0}, amb: 0.14, env: 0.55, pts: []};
export const L_KAMAR: Light = {key: {p: [-2.2, 4.8, 3.6], c: '#F6EFE6', i: 1.35, at: [0, 0.4, 0], span: 4.2}, hemi: {sky: '#D6E0EA', ground: '#79819C', i: 0.95}, amb: 0.14, env: 0.55, pts: [{p: [0.82, 0.82, -1.55], c: '#FFB64F', i: 1.9, d: 3.4}]};
export const L_TAMU: Light = {key: {p: [2.2, 4.4, -3.6], c: '#FFEFD8', i: 1.5, at: [0, 0.5, -3.6], span: 3.8}, hemi: {sky: '#DCE6EE', ground: '#77809A', i: 0.95}, amb: 0.14, env: 0.55, pts: [{p: [0.02, 1.75, 0.1], c: '#FFB95A', i: 1.2, d: 4.2}, {p: [-1.4, 1.9, -4.9], c: '#FFC163', i: 1.1, d: 3.6}]};
export const L_MACRO: Light = {key: {p: [-1.6, 3.0, 3.2], c: '#FFF1DC', i: 1.55, at: [0, 0, 0], span: 0.9}, hemi: {sky: '#DCE6EE', ground: '#7780A0', i: 0.95}, amb: 0.16, env: 0.6, pts: [{p: [0.7, 0.5, 0.5], c: '#FFC774', i: 0.35, d: 2}]};
// latar ilustrasi macro: dinding rumah yang buram
export const Latar: React.FC = () => h('group', null, h('group', {position: [0, -1.25, 0]}, h(Wall, {p: [1.6, 1.6, -1.36], s: [7.2, 4, 0.1], tex: wallTex('kamar'), cope: false})), h('mesh', {position: [0.35, 0.3, -1.29], geometry: G.plane(2.6, 2.6), material: glow('#FFE2B0', {map: radial('halo', [[0, 'rgba(255,255,255,0.9)'], [0.22, 'rgba(255,255,255,0.35)'], [0.6, 'rgba(255,255,255,0.08)'], [1, 'rgba(0,0,0,0)']]), add: true, alpha: 0.3, fog: false})}), h(Boards, {k: 'ltr', p: [0, -1.5, -1.26], L: 6, h: 1.0}), h(Rail, {p: [0, -0.47, -1.26], L: 6}));
// ---- tata letak tetap KAMAR (dipakai shot 18-38): Nisa di tepi kiri kasur membelakangi pintu, koper di dekat kakinya, lorong di balik pintu
export const NISA_BED: V3 = [-0.86, 0, -0.24], KOPER: V3 = [-1.12, 0, 0.62];
export const NisaBed: React.FC<Partial<RigProps> & {t: number}> = ({pose, face, ...o}) => h(Rig, {who: 'nisa', p: NISA_BED, yaw: -90, face: face ?? {e: 'sedih', gaze: [0, -0.35]}, pose: sit(0.42, {head: [12, 0, 0], foot: 0.27, L: {to: [0.05, 0.47, 0.24], pole: [1, -0.35, 0.15], f: [-0.7, -0.2, 0.6], n: [0, -1, 0], pose: 'relax'}, R: {to: [-0.08, 0.46, 0.24], pole: [-1, -0.35, 0.15], f: [0.6, -0.2, 0.7], n: [0, -1, 0], pose: 'relax'}, ...pose}), ...o});
export const Koper: React.FC<{handle?: number}> = ({handle = 0.2}) => h(React.Fragment, null, h(Suitcase, {p: KOPER, r: [0, 80, 0], handle, s: 1.12}), h(Blob, {p: KOPER, s: [0.75, 0.95], a: 0.55}));
export const LorongLuar: React.FC<{t: number; front?: number | null}> = ({t, front = 74}) => h(Gr, {p: [5.0, 0, 0.8], r: [0, 90, 0]}, h(Lorong, {t, len: 2.94, cupboard: false, kitchen: false, endWall: false, front, decor: false, garden: false}));
