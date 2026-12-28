// BUBBLE ref-1 (gambar BARU): bubble sopan berwarna lembut dengan ekor melengkung + bubble bentakan persegi berduri dua lapis + gelombang kejut + sinar radial.
import React from 'react';
import {INK, OUT, clamp, eo, popS, rand} from '../theme';
import {textW} from '../fonts';
import {censor} from '../utils/censor';
import {S, Txt, useUid} from '../illustrations/base';
export const ChatBubble: React.FC<{text: string[]; x?: number; y?: number; size?: number; t?: number; side?: 1 | -1; f?: number; c?: string; lo?: string; o?: number; ex?: number}> = ({text, x = 0, y = 0, size = 48, t = 99, side = 1, f = 0, c = '#FFF6F8', lo = '#F7D3DD', o = 1, ex = 0.2}) => {
  const w = Math.max(...text.map((s) => textW(censor(s), size, 800))) + size * 1.45, h = text.length * size * 1.2 + size * 0.95, k = popS(t), r = Math.min(46, h / 2.1), tx = side * w * ex;
  const d = `M${-w / 2 + r},${-h / 2} H${w / 2 - r} Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + r} V${h / 2 - r} Q${w / 2},${h / 2} ${w / 2 - r},${h / 2} H${tx + 30} C${tx + 26},${h / 2 + 26} ${tx + side * 34},${h / 2 + 46} ${tx + side * 58},${h / 2 + 58} C${tx + side * 6 - 10},${h / 2 + 60} ${tx - 28},${h / 2 + 34} ${tx - 32},${h / 2} H${-w / 2 + r} Q${-w / 2},${h / 2} ${-w / 2},${h / 2 - r} V${-h / 2 + r} Q${-w / 2},${-h / 2} ${-w / 2 + r},${-h / 2}Z`;
  return k <= 0 ? null : <g transform={`translate(${x},${y + Math.sin(f * 0.065) * 5}) scale(${k}) rotate(${side * -2})`} opacity={o}><path d={d} fill={INK} opacity={0.55} transform="translate(6,11)" /><path d={d} fill={c} {...S} strokeWidth={OUT + 1} /><path d={`M${-w / 2 + r},${h / 2 - 12} H${w / 2 - r} Q${w / 2 - 12},${h / 2 - 12} ${w / 2 - 12},${h / 2 - r}`} stroke={lo} strokeWidth={11} fill="none" strokeLinecap="round" />{text.map((s, i) => <Txt key={i} y={(i - (text.length - 1) / 2) * size * 1.2 - 2} size={size}>{s}</Txt>)}</g>;
};
/** bentakan: papan berduri runcing, dua lapis merah-oranye, bergetar */
export const ShoutBubble: React.FC<{text: string[]; x?: number; y?: number; size?: number; t?: number; f?: number; side?: 1 | -1; rot?: number}> = ({text, x = 0, y = 0, size = 70, t = 99, f = 0, side = 1, rot = -4}) => {
  const w = Math.max(...text.map((s) => textW(censor(s), size, 900))) / 2 + size * 0.52, h = text.length * size * 0.56 + size * 0.36, k = popS(t), nx = 8, ny = 3, pts: [number, number][] = []; const q = Math.floor(f / 4);
  const j = (i: number) => 0.7 + rand(i * 3.3 + q * 0.7) * 0.7;
  for (let i = 0; i < nx; i++) pts.push([-w + (2 * w * i) / nx, -h], [-w + (2 * w * (i + 0.5)) / nx, -h - 44 * j(i)]);
  for (let i = 0; i < ny; i++) pts.push([w, -h + (2 * h * i) / ny], [w + 52 * j(i + 20), -h + (2 * h * (i + 0.5)) / ny]);
  for (let i = 0; i < nx; i++) pts.push([w - (2 * w * i) / nx, h], [w - (2 * w * (i + 0.5)) / nx + (i === (side > 0 ? 1 : 6) ? side * 60 : 0), h + (i === (side > 0 ? 1 : 6) ? 130 : 44 * j(i + 40))]);
  for (let i = 0; i < ny; i++) pts.push([-w, h - (2 * h * i) / ny], [-w - 52 * j(i + 60), h - (2 * h * (i + 0.5)) / ny]);
  const d = `M${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join('L')}Z`;
  return k <= 0 ? null : <g transform={`translate(${x + Math.sin(f * 2.2) * 3.4},${y}) scale(${k}) rotate(${rot})`}><path d={d} fill={INK} opacity={0.6} transform="translate(8,13)" /><path d={d} fill="#E8203A" {...S} strokeWidth={OUT + 2} /><path d={d} fill="#FF6A3A" transform="scale(.93,.86)" /><path d={d} fill="#FF3F4C" transform="scale(.88,.76)" />{text.map((s, i) => <Txt key={i} y={(i - (text.length - 1) / 2) * size * 1.1} size={size} w={900} fill="#fff" ink={16}>{s}</Txt>)}</g>;
};
/** gelombang kejut: busur meluas dari mulut/meja */
export const ShockWave: React.FC<{t: number; r?: number; c?: string; n?: number}> = ({t, r = 620, c = '#FF7A6A', n = 3}) => t < 0 ? null : <g fill="none" stroke={c} strokeLinecap="round">{Array.from({length: n}, (_, i) => { const u = clamp((t - i * 5) / 24); return u <= 0 || u >= 1 ? null : <g key={i} opacity={(1 - u) * 0.9}><circle r={60 + eo(u) * r} strokeWidth={22 * (1 - u) + 4} strokeDasharray={`${80 + 120 * u} ${30 + 40 * u}`} transform={`rotate(${i * 40 + t * 2})`} /></g>; })}</g>;
/** sinar radial ref-1: bilah tebal-tipis berselang + garis halus, berputar pelan. t<0 = belum */
export const RadialBurst: React.FC<{t: number; f: number; c?: string; c2?: string; r?: number; hold?: number; n?: number}> = ({t, f, c = '#FFE1A0', c2 = '#FFFFFF', r = 900, hold = 0.4, n = 16}) => {
  const id = useUid('rx'); if (t < 0) return null; const g = eo((t + 1) / 9), o = t < 9 ? 0.85 : Math.max(hold, 0.85 - (t - 9) * 0.024), blade = (i: number, w: number, R: number, sp: number) => { const a = (i / n) * Math.PI * 2 + f * sp; return `M0,0 L${(Math.cos(a - w) * R).toFixed(1)},${(Math.sin(a - w) * R).toFixed(1)} L${(Math.cos(a + w) * R).toFixed(1)},${(Math.sin(a + w) * R).toFixed(1)}Z`; };
  return <g opacity={o}><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={r}><stop offset="0" stopColor={c} stopOpacity={0.95} /><stop offset="0.5" stopColor={c} stopOpacity={0.45} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><radialGradient id={`${id}b`} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={r}><stop offset="0" stopColor={c2} stopOpacity={0.8} /><stop offset="0.8" stopColor={c2} stopOpacity={0} /></radialGradient>
    <path d={Array.from({length: n}, (_, i) => blade(i, (i % 2 ? 0.052 : 0.105), r * g * (0.82 + 0.18 * rand(i)), 0.004)).join('')} fill={`url(#${id})`} /><path d={Array.from({length: n}, (_, i) => blade(i + 0.5, 0.008, r * g, -0.003)).join('')} fill={`url(#${id}b)`} /></g>;
};
