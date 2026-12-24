// Perkakas tempat: kamera berlapis (paralaks), palet yang bisa di-mix antar tone, skyline, partikel, sorot lampu, vignette tipis.
import React from 'react';
import {clamp, lerp, rand} from '../theme';

export type Cam = {x: number; y: number; z: number; r: number};
export const CX = 540, CY = 840;                       // titik layar tempat fokus kamera mendarat
export const HOME: Cam = {x: CX, y: CY, z: 1, r: 0};
export type Pal = {s0: string; s1: string; s2: string; fa: string; fb: string; nr: string; nd: string; g0: string; g1: string; li: string; gl: string; wi: string};
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mixC = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lerp(v, q[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
export const mixPal = (a: Pal, b: Pal, k: number): Pal => k <= 0 ? a : k >= 1 ? b : Object.fromEntries((Object.keys(a) as (keyof Pal)[]).map((x) => [x, mixC(a[x], b[x], k)])) as Pal;
export type PlaceProps = {cam: Cam; f: number; p: Pal};

/** kamera untuk kedalaman d (1 = bidang karakter, 0 = diam di layar) */
export const layerCam = (c: Cam, d: number) => ({x: CX + (c.x - CX) * d, y: CY + (c.y - CY) * d, z: 1 + (c.z - 1) * Math.pow(d, 0.7), r: c.r * Math.min(1, d * 1.6 + 0.2)});
export const camT = (c: Cam, d = 1) => { const q = layerCam(c, d); return `translate(${CX},${CY}) rotate(${q.r.toFixed(3)}) scale(${q.z.toFixed(4)}) translate(${(-q.x).toFixed(2)},${(-q.y).toFixed(2)})`; };
export const range = (c: Cam, d: number, pad = 160): [number, number] => { const q = layerCam(c, d); const h = 640 / q.z + pad; return [q.x - h, q.x + h]; };
export const Lyr: React.FC<{cam: Cam; d: number; children: React.ReactNode}> = ({cam, d, children}) => <g transform={camT(cam, d)}>{children}</g>;

export const Sky: React.FC<{p: Pal; id: string}> = ({p, id}) => (
  <g><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.s0} /><stop offset="0.36" stopColor={p.s1} /><stop offset="0.62" stopColor={p.s2} /><stop offset="1" stopColor={p.s2} /></linearGradient><rect x={-20} y={-20} width={1120} height={1960} fill={`url(#${id})`} /></g>
);
export const Stars: React.FC<{cam: Cam; f: number; n?: number; y1?: number; seed?: number; c?: string}> = ({cam, f, n = 46, y1 = 820, seed = 3, c = '#fff'}) => {
  const ox = (cam.x - CX) * 0.04;
  return <g fill={c}>{Array.from({length: n}, (_, i) => { const x = (((rand(i + seed) * 1240 - ox) % 1240) + 1240) % 1240 - 80, y = 40 + Math.pow(rand(i * 2.3 + seed), 0.8) * y1; return <circle key={i} cx={x} cy={y} r={1.2 + rand(i * 5 + seed) * 2.4} opacity={0.22 + 0.5 * (0.5 + 0.5 * Math.sin(f * 0.05 + i * 2.1))} />; })}</g>;
};
/** skyline siluet tak berujung (deterministik per indeks) + jendela kecil ala referensi */
export const Skyline: React.FC<{cam: Cam; d: number; base: number; h0: number; h1: number; slot?: number; seed?: number; fill: string; win?: string; wo?: number}> = ({cam, d, base, h0, h1, slot = 128, seed = 1, fill, win, wo = 0.6}) => {
  const [a, b] = range(cam, d, 200); const bl = [], ws: string[] = [];
  for (let i = Math.floor(a / slot); i <= Math.ceil(b / slot); i++) {
    const w = slot * (0.82 + rand(i * 1.7 + seed) * 0.5), h = lerp(h0, h1, Math.pow(rand(i * 3.1 + seed * 7), 1.3)), x = i * slot, y = base - h;
    bl.push(`M${x},${base + 40} V${y} h${w * 0.3} ${rand(i * 9 + seed) > 0.62 ? `v-26 h${w * 0.36} v26` : `h${w * 0.36}`} H${x + w} V${base + 40}Z`);
    if (win) for (let k = 0; k < 9; k++) if (rand(i * 11 + k * 3 + seed) > 0.36) { const wx = x + 14 + Math.floor(rand(i * 5 + k * 7 + seed) * ((w - 28) / 20)) * 20, wy = y + 24 + Math.floor(rand(i + k * 13 + seed) * Math.max(1, (h - 60) / 30)) * 30; ws.push(`M${wx.toFixed(1)},${wy.toFixed(1)}h9v11h-9Z`); }
  }
  return <Lyr cam={cam} d={d}><path d={bl.join('')} fill={fill} />{win ? <path d={ws.join('')} fill={win} opacity={wo} /> : null}</Lyr>;
};
/** debu cahaya melayang ala referensi (ruang layar + sedikit paralaks) */
export const Dust: React.FC<{f: number; cam: Cam; c?: string; n?: number; o?: number; seed?: number}> = ({f, cam, c = '#FFFFFF', n = 26, o = 0.5, seed = 11}) => (
  <g fill={c}>{Array.from({length: n}, (_, i) => { const dep = 0.5 + rand(i * 7 + seed) * 0.9; const x = ((((rand(i + seed) * 1200 + Math.sin(f * 0.02 + i) * 24 - (cam.x - CX) * dep) % 1200) + 1200) % 1200) - 60, y = ((((rand(i * 3 + seed) * 1900 - f * (0.4 + dep * 0.7) - (cam.y - CY) * dep) % 1960) + 1960) % 1960) - 20; return <circle key={i} cx={x} cy={y} r={1.8 + rand(i * 4 + seed) * 3.6} opacity={o * (0.3 + 0.7 * rand(i * 9 + seed)) * (0.65 + 0.35 * Math.sin(f * 0.06 + i * 1.7))} />; })}</g>
);
/** pendar lembut di belakang subjek + genangan cahaya lantai (bikin hoodie navy tetap kontras) */
export const Halo: React.FC<{x: number; y: number; r?: number; c: string; o?: number; id: string}> = ({x, y, r = 620, c, o = 0.6, id}) => (
  <g><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.42} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>
);
export const Pool: React.FC<{x: number; y: number; rx?: number; ry?: number; c: string; o?: number; id: string}> = ({x, y, rx = 430, ry = 74, c, o = 0.5, id}) => (
  <g><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.7" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></g>
);
export const Cone: React.FC<{x: number; y: number; x2: number; y2: number; w0?: number; w1: number; c: string; o?: number; id: string}> = ({x, y, x2, y2, w0 = 46, w1, c, o = 0.34, id}) => (
  <g><linearGradient id={id} x1={x} y1={y} x2={x2} y2={y2} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.75" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient><path d={`M${x - w0},${y} H${x + w0} L${x2 + w1},${y2} H${x2 - w1}Z`} fill={`url(#${id})`} /></g>
);
/** vignette MINIMALIS: hanya pojok */
export const MinimalVignette: React.FC<{o?: number}> = ({o = 0.42}) => (
  <g><radialGradient id="mvg" cx="0.5" cy="0.46" r="0.78"><stop offset="0.74" stopColor="#04050B" stopOpacity={0} /><stop offset="1" stopColor="#04050B" stopOpacity={o} /></radialGradient><rect width={1080} height={1920} fill="url(#mvg)" /></g>
);
