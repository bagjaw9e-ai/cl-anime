import React from 'react';
import {Cam, Light, Look} from '../three/Stage';
// c.f = frame di dalam shot, c.t = detik global (hujan, napas), c.u = 0..1 kemajuan shot, c.s = detik dalam shot, c.talk = bukaan mulut pembicara 0..1
export type Ctx = {f: number; t: number; s: number; u: number; talk: number};
export type ShotScene = {cam: Cam; light?: Light; look?: Look; mirror?: number | null; node: React.ReactNode};
export type ShotFn = (c: Ctx) => ShotScene;
export const ease = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const hand = (t: number, k = 1): [number, number, number] => [(Math.sin(t * 1.7) + Math.sin(t * 2.9 + 1)) * 0.004 * k, (Math.sin(t * 2.1 + 2) + Math.sin(t * 3.3)) * 0.004 * k, 0];
// cahaya baku tiap tempat
export const L_DAPUR: Light = {key: {p: [-2.4, 4.6, 4.4], c: '#FFEFD8', i: 1.5, at: [0, 0.6, -0.6], span: 3.6}, hemi: {sky: '#DCE6EE', ground: '#77809A', i: 0.95}, amb: 0.14, env: 0.55, pts: [{p: [0.02, 1.75, 0.1], c: '#FFB95A', i: 0.95, d: 4.2}, {p: [0, 1.6, -5.4], c: '#CFE0F2', i: 1.2, d: 4.5}]};
export const L_LORONG: Light = {key: {p: [1.2, 4.6, 4.2], c: '#EDF1F6', i: 1.15, at: [0, 0.5, -2.5], span: 4.2}, hemi: {sky: '#D3DEE8', ground: '#737C98', i: 1.0}, amb: 0.14, env: 0.55, pts: []};
export const L_KAMAR: Light = {key: {p: [-2.2, 4.8, 3.6], c: '#F6EFE6', i: 1.35, at: [0, 0.4, 0], span: 4.2}, hemi: {sky: '#D6E0EA', ground: '#79819C', i: 0.95}, amb: 0.14, env: 0.55, pts: [{p: [0.82, 0.82, -1.55], c: '#FFB64F', i: 1.9, d: 3.4}]};
export const L_TAMU: Light = {key: {p: [2.2, 4.4, -3.6], c: '#FFEFD8', i: 1.5, at: [0, 0.5, -3.6], span: 3.8}, hemi: {sky: '#DCE6EE', ground: '#77809A', i: 0.95}, amb: 0.14, env: 0.55, pts: [{p: [0.02, 1.75, 0.1], c: '#FFB95A', i: 1.2, d: 4.2}, {p: [-1.4, 1.9, -4.9], c: '#FFC163', i: 1.1, d: 3.6}]};
