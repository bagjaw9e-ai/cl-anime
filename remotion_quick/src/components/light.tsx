// Cahaya ala ref-1: rim otomatis dari siluet (RimLight), sorot lembut di belakang subjek (Spotlight), pantulan lantai tipis (FloorReflection), vignette tipis, partikel cahaya.
import React from 'react';
import {Pal, clamp, rand} from '../theme';
export const RimLight: React.FC<{id: string; color: string; dir?: 1 | -1; w?: number}> = ({id, color, dir = 1, w = 1.15}) => (
  <filter id={id} x={-300} y={0} width={1700} height={2200} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
    <feOffset in="SourceAlpha" dx={-5 * dir * w} dy={5 * w} result="o" /><feComposite in="SourceAlpha" in2="o" operator="out" result="e" /><feGaussianBlur in="e" stdDeviation={1.2} result="eb" />
    <feFlood floodColor={color} floodOpacity={0.95} result="c" /><feComposite in="c" in2="eb" operator="in" result="r1" /><feComposite in="r1" in2="SourceAlpha" operator="in" result="r" />
    <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="r" /></feMerge>
  </filter>
);
/** kolam cahaya di belakang subjek + kerucut tipis dari atas; warna mengikuti nada tempat */
export const Spotlight: React.FC<{p: Pal; x: number; y: number; r?: number; k?: number; id: string; color?: string}> = ({p, x, y, r = 560, k = 1, id, color}) => (
  <g>
    <defs>
      <radialGradient id={`${id}s`}><stop offset="0" stopColor={color ?? p.li} stopOpacity={0.36 * k} /><stop offset="0.45" stopColor={color ?? p.li} stopOpacity={0.14 * k} /><stop offset="1" stopColor={color ?? p.li} stopOpacity={0} /></radialGradient>
      <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.li} stopOpacity={0.12 * k} /><stop offset="1" stopColor={p.li} stopOpacity={0} /></linearGradient>
    </defs>
    <path d={`M${x - 110},-200H${x + 110}L${x + 500},1420H${x - 500}Z`} fill={`url(#${id}c)`} />
    <ellipse cx={x} cy={y} rx={r} ry={r * 1.12} fill={`url(#${id}s)`} />
  </g>
);
export const LightPool: React.FC<{p: Pal; x: number; y: number; id: string}> = ({p, x, y, id}) => <g><radialGradient id={`${id}p`}><stop offset="0" stopColor={p.li} stopOpacity={0.3} /><stop offset="1" stopColor={p.li} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={470} ry={92} fill={`url(#${id}p)`} /></g>;
/** pantulan tipis ala ref-1: <use> subjek dicermin di garis lantai, 13% lalu pudar */
export const FloorReflection: React.FC<{href: string; y: number; id: string}> = ({href, y, id}) => (
  <g opacity={0.13}><defs><linearGradient id={`${id}g`} gradientUnits="userSpaceOnUse" x1="0" y1={y} x2="0" y2={y + 330}><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><mask id={`${id}m`} maskUnits="userSpaceOnUse" x={-300} y={y} width={1700} height={340}><rect x={-300} y={y} width={1700} height={340} fill={`url(#${id}g)`} /></mask></defs>
    <g mask={`url(#${id}m)`}><use href={href} transform={`translate(0,${y * 2}) scale(1,-1)`} /></g></g>
);
export const MinimalVignette: React.FC = () => <g><defs><radialGradient id="vg" cx="0.5" cy="0.5" r="0.75"><stop offset="0.58" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.4" /></radialGradient></defs><rect width={1080} height={1920} fill="url(#vg)" /></g>;
/** gradasi gelap dari tepi atas (±75%) menyusut halus ke 0% di tengah layar; di atas vignette biasa, di bawah teks hook */
export const TopVignette: React.FC = () => <g><defs><linearGradient id="tv" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="960">{[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].map((u) => <stop key={u} offset={u} stopColor="#060404" stopOpacity={+(0.76 * (0.5 + 0.5 * Math.cos(Math.PI * Math.pow(u, 1.25)))).toFixed(3)} />)}</linearGradient></defs><rect width={1080} height={962} fill="url(#tv)" /></g>;
/** debu cahaya kecil yang naik pelan */
export const Motes: React.FC<{t: number; seed: number; n?: number; color: string}> = ({t, seed, n = 9, color}) => <g fill={color}>{Array.from({length: n}, (_, i) => { const a = rand(seed * 17 + i * 3.3), b = rand(seed * 29 + i * 7.1), u = (b + t * (0.0018 + a * 0.0022)) % 1; return <circle key={i} cx={130 + a * 820 + Math.sin(t * 0.04 + i) * 14} cy={1420 - u * 960} r={2.2 + b * 3} opacity={0.55 * clamp(Math.sin(u * Math.PI) * 1.6)} />; })}</g>;
/** glow bundar murah (gradien, bukan filter) */
export const Glow: React.FC<{x?: number; y?: number; r: number; c: string; o?: number; id: string; ry?: number}> = ({x = 0, y = 0, r, c, o = 0.5, id, ry}) => <g><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.5" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} /></g>;
