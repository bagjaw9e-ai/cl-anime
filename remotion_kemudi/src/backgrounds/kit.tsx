// Perkakas tempat: kamera berlapis (paralaks), palet yang bisa di-mix antar tone, dinding, lantai mengilap, bokeh melayang ala ref-2, debu cahaya.
import React from 'react';
import {clamp, lerp, rand} from '../theme';
export type Cam = {x: number; y: number; z: number; r: number};
export const CX = 540, CY = 820;          // titik layar tempat fokus kamera mendarat (tengah zona karakter 380-1260)
export const HZ = 1132, FOOT = 1250;      // pertemuan dinding-lantai, garis telapak karakter
export const HOME: Cam = {x: CX, y: CY, z: 1, r: 0};
/** w0-w2 dinding atas→bawah, fx/fd benda terang/gelap, g0/g1 lantai, li lampu, b1/b2 bokeh, ac aksen */
export type Pal = {w0: string; w1: string; w2: string; fx: string; fd: string; g0: string; g1: string; li: string; b1: string; b2: string; ac: string};
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mixC = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lerp(v, q[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
export const mixPal = (a: Pal, b: Pal, k: number): Pal => k <= 0 ? a : k >= 1 ? b : Object.fromEntries((Object.keys(a) as (keyof Pal)[]).map((x) => [x, mixC(a[x], b[x], k)])) as Pal;
export type PlaceProps = {cam: Cam; f: number; p: Pal; /** guncangan 0..1 (kalimat 13: panci berayun) */ shock?: number; dim?: number};
/** kamera untuk kedalaman d (1 = bidang karakter, 0 = diam di layar) */
export const layerCam = (c: Cam, d: number) => ({x: CX + (c.x - CX) * d, y: CY + (c.y - CY) * d, z: 1 + (c.z - 1) * Math.pow(d, 0.7), r: c.r * Math.min(1, d * 1.6 + 0.2)});
export const camT = (c: Cam, d = 1) => { const q = layerCam(c, d); return `translate(${CX},${CY}) rotate(${q.r.toFixed(3)}) scale(${q.z.toFixed(4)}) translate(${(-q.x).toFixed(2)},${(-q.y).toFixed(2)})`; };
export const Lyr: React.FC<{cam: Cam; d: number; children: React.ReactNode}> = ({cam, d, children}) => <g transform={camT(cam, d)}>{children}</g>;
/** titik X dunia sudut z di lapisan d supaya jatuh di tengah saat kamera di sudut itu */
export const at = (z: number, d: number) => z * d + CX * (1 - d);
export const near = (cam: Cam, z: number, r = 1500) => Math.abs(cam.x - z) < r;
export const outl = (p: Pal, w = 6) => ({stroke: mixC(p.fd, '#04040A', 0.55), strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});

const RG: React.FC<{id: string; c: string; o: number; mid?: number}> = ({id, c, o, mid = 0.4}) => <radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.5" stopColor={c} stopOpacity={o * mid} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient>;
/** cahaya bokeh besar lembut melayang pelan (ref-2), 2 warna */
export const BokehGlow: React.FC<{f: number; cam: Cam; p: Pal; id: string; seed?: number; n?: number; o?: number; front?: boolean}> = ({f, cam, p, id, seed = 1, n = 9, o = 0.34, front}) => {
  const dp = front ? 1.25 : 0.35;
  return (
    <g><RG id={`${id}a`} c={p.b1} o={o} /><RG id={`${id}b`} c={p.b2} o={o} />
      {Array.from({length: n}, (_, i) => { const r = (front ? 70 : 150) + rand(i * 3 + seed) * (front ? 110 : 210), W = 1500; const x = ((((rand(i * 7 + seed) * W + Math.sin(f * 0.011 + i * 1.7) * 70 - (cam.x - CX) * dp) % W) + W) % W) - 210, y = 120 + rand(i * 11 + seed) * 1500 + Math.cos(f * 0.009 + i * 2.3) * 60 - (cam.y - CY) * dp * 0.6; return <circle key={i} cx={x} cy={y} r={r} fill={`url(#${id}${i % 2 ? 'b' : 'a'})`} opacity={0.7 + 0.3 * Math.sin(f * 0.03 + i)} />; })}
      {/* bokeh kecil bertepi tegas: titik lampu jauh */}
      {Array.from({length: front ? 5 : 12}, (_, i) => { const W = 1300, r = (front ? 24 : 9) + rand(i * 5 + seed) * (front ? 26 : 18), x = ((((rand(i * 13 + seed) * W + Math.sin(f * 0.014 + i) * 34 - (cam.x - CX) * dp) % W) + W) % W) - 110, y = 100 + rand(i * 17 + seed) * 1000 + Math.sin(f * 0.012 + i * 3) * 24 - (cam.y - CY) * dp * 0.5; return <circle key={`s${i}`} cx={x} cy={y} r={r} fill={i % 3 ? p.b1 : p.li} opacity={(front ? 0.1 : 0.17) * (0.65 + 0.35 * Math.sin(f * 0.05 + i * 2))} />; })}</g>
  );
};
export const MoteDust: React.FC<{f: number; cam: Cam; c: string; n?: number; o?: number; seed?: number}> = ({f, cam, c, n = 22, o = 0.45, seed = 11}) => (
  <g fill={c}>{Array.from({length: n}, (_, i) => { const dep = 0.5 + rand(i * 7 + seed) * 0.9, x = ((((rand(i + seed) * 1200 + Math.sin(f * 0.02 + i) * 24 - (cam.x - CX) * dep) % 1200) + 1200) % 1200) - 60, y = ((((rand(i * 3 + seed) * 1900 - f * (0.35 + dep * 0.6) - (cam.y - CY) * dep) % 1960) + 1960) % 1960) - 20; return <circle key={i} cx={x} cy={y} r={1.6 + rand(i * 4 + seed) * 3.2} opacity={o * (0.3 + 0.7 * rand(i * 9 + seed)) * (0.65 + 0.35 * Math.sin(f * 0.06 + i * 1.7))} />; })}</g>
);
/** pendar lembut di belakang subjek (hoodie navy tetap kontras) */
export const BackGlow: React.FC<{x: number; y: number; r?: number; c: string; o?: number; id: string}> = ({x, y, r = 560, c, o = 0.5, id}) => <g><RG id={id} c={c} o={o} mid={0.46} /><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>;
export const LampCone: React.FC<{x: number; y: number; x2: number; y2: number; w0?: number; w1: number; c: string; o?: number; id: string}> = ({x, y, x2, y2, w0 = 40, w1, c, o = 0.3, id}) => (
  <g><linearGradient id={id} x1={x} y1={y} x2={x2} y2={y2} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.7" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient><path d={`M${x - w0},${y} H${x + w0} L${x2 + w1},${y2} H${x2 - w1}Z`} fill={`url(#${id})`} /></g>
);

export type WallKind = 'damask' | 'panel' | 'stripe' | 'tile' | 'plain';
/** dinding + motif + lis; digambar di kedalaman d. Motif mengikuti paralaks */
export const WallPlane: React.FC<{cam: Cam; p: Pal; id: string; kind?: WallKind; d?: number; skirt?: string}> = ({cam, p, id, kind = 'plain', d = 0.86, skirt}) => {
  const q = layerCam(cam, d), h = 640 / q.z + 60, x0 = q.x - h, x1 = q.x + h, out: React.ReactNode[] = [], S = kind === 'tile' ? 118 : kind === 'stripe' ? 96 : kind === 'panel' ? 340 : 180;
  for (let i = Math.floor(x0 / S); i <= Math.ceil(x1 / S); i++) { const x = i * S;
    if (kind === 'stripe') out.push(<rect key={i} x={x} y={-300} width={S / 2} height={HZ + 300} fill={p.w0} opacity={0.2} />);
    if (kind === 'panel') out.push(<g key={i} fill="none" stroke={mixC(p.w2, p.li, 0.14)} strokeWidth={5} opacity={0.5}><rect x={x + 34} y={150} width={S - 68} height={640} rx={8} /><rect x={x + 34} y={842} width={S - 68} height={210} rx={8} /></g>);
    if (kind === 'tile') for (let y = 330, r = 0; y < HZ; y += 76, r++) out.push(<rect key={`${i}${y}`} x={x + (r % 2 ? S / 2 : 0) + 4} y={y + 4} width={S - 8} height={68} rx={5} fill={mixC(p.w1, p.li, 0.03 + 0.07 * rand(i * 7 + r * 3))} opacity={0.55} />);
    if (kind === 'damask') for (let y = 60, r = 0; y < 900; y += 170, r++) out.push(<path key={`${i}${y}`} transform={`translate(${x + (r % 2 ? S / 2 : 0)},${y})`} d="M0,-52 C22,-30 34,-10 0,22 C-34,-10 -22,-30 0,-52Z M0,22 C10,40 26,40 34,24 M0,22 C-10,40 -26,40 -34,24 M0,22 V56" fill={mixC(p.w1, p.ac, 0.16)} stroke={mixC(p.w1, p.ac, 0.2)} strokeWidth={4} opacity={0.5} />);
  }
  return (
    <Lyr cam={cam} d={d}><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.w0} /><stop offset="0.5" stopColor={p.w1} /><stop offset="1" stopColor={p.w2} /></linearGradient><rect x={x0 - 100} y={-500} width={x1 - x0 + 200} height={HZ + 504} fill={`url(#${id})`} />{out}
      <rect x={x0 - 100} y={HZ - 54} width={x1 - x0 + 200} height={58} fill={skirt ?? mixC(p.fx, p.fd, 0.35)} {...outl(p, 5)} /><path d={`M${x0 - 100},${HZ - 42} H${x1 + 100}`} stroke={mixC(p.fx, p.li, 0.25)} strokeWidth={5} opacity={0.6} /></Lyr>
  );
};
/** lantai mengilap: gradasi, garis perspektif tipis, pantulan lampu memanjang ke bawah (bergoyang halus) */
export const PolishedFloor: React.FC<{cam: Cam; f: number; p: Pal; id: string; kind?: 'marble' | 'wood' | 'tile'; lights?: [number, string, number?][]; children?: React.ReactNode}> = ({cam, f, p, id, kind = 'wood', lights = [], children}) => {
  const q = layerCam(cam, 1), h = 640 / q.z + 60, x0 = q.x - h, x1 = q.x + h, L: string[] = [], van = q.x, S = kind === 'tile' ? 190 : 230;
  for (let i = -9; i <= 9; i++) L.push(`M${van + i * S - ((van % S) + S) % S * 0.55},${HZ} L${van + i * S * 2.5 - ((van % S) + S) % S * 1.35},1960`);
  return (
    <Lyr cam={cam} d={1}>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixC(p.g0, p.li, 0.1)} /><stop offset="0.24" stopColor={p.g0} /><stop offset="1" stopColor={p.g1} /></linearGradient><rect x={x0 - 100} y={HZ} width={x1 - x0 + 200} height={1200} fill={`url(#${id})`} />
      <g stroke={mixC(p.g0, p.li, 0.2)} strokeWidth={3} opacity={0.3} fill="none"><path d={L.join('')} />{kind === 'wood' ? null : <path d={[1176, 1240, 1332, 1462, 1650].map((y) => `M${x0 - 100},${y} H${x1 + 100}`).join('')} />}</g>
      <path d={`M${x0 - 100},${HZ + 5} H${x1 + 100}`} stroke={p.li} strokeWidth={5} opacity={0.22} />
      {children}
      {lights.map(([x, c, w = 60], i) => <g key={i}><linearGradient id={`${id}l${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity={0.42} /><stop offset="0.35" stopColor={c} stopOpacity={0.16} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient><path d={`M${x - w * 0.42},${HZ + 4} H${x + w * 0.42} Q${x + w * 0.7 + Math.sin(f * 0.07 + i) * 6},${HZ + 190} ${x + w * 0.5},${HZ + 430} H${x - w * 0.5} Q${x - w * 0.7 + Math.sin(f * 0.07 + i + 1) * 6},${HZ + 190} ${x - w * 0.42},${HZ + 4}Z`} fill={`url(#${id}l${i})`} /></g>)}
    </Lyr>
  );
};
