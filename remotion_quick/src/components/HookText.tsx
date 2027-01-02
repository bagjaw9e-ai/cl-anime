// Teks hook: isi dari data/video.json `hook` = [baris 1, baris 2], kata dalam [kurung siku] jadi kuning neon. 2 baris, rata tengah, pusat blok y=240, tampil frame 0 sampai terakhir. Diam (di luar kamera, tilt, flash); hanya pop halus di 8 frame pertama.
import React from 'react';
import video from '../../data/video.json';
import {HOOKF} from '../fonts';
import {NEON, eo} from '../theme';
import {censor} from '../utils/censor';
export const HOOK: {t: string; hi?: boolean}[][] = (video.hook as string[]).map((l) => l.split(/(\[[^\]]+\])/).filter(Boolean).map((t) => t[0] === '[' ? {t: t.slice(1, -1), hi: true} : {t}));
/** huruf 92 px, mengecil otomatis kalau barisnya panjang supaya lebar ≤ 990 px */
export const HOOK_SIZE = Math.min(92, Math.floor(990 / (0.53 * Math.max(...HOOK.map((l) => l.reduce((n, w) => n + w.t.length, 0)))))), HOOK_Y = 240, LINE = Math.round(HOOK_SIZE * 1.17);
const Line: React.FC<{i: number; mode: 'shadow' | 'glow' | 'face'}> = ({i, mode}) => (
  <text x={540} y={HOOK_Y + (i - 0.5) * LINE + HOOK_SIZE * 0.35} textAnchor="middle" fontFamily={HOOKF} fontWeight={800} fontSize={HOOK_SIZE} letterSpacing={-1.5} xmlSpace="preserve" strokeLinejoin="round" paintOrder="stroke"
    stroke={mode === 'face' ? '#140B0C' : mode === 'glow' ? NEON : '#000'} strokeWidth={mode === 'face' ? 9 : mode === 'glow' ? 7 : 12} fill={mode === 'face' ? '#FFFFFF' : mode === 'glow' ? NEON : '#000'}>
    {HOOK[i].map((w, k) => <tspan key={k} fill={mode === 'face' ? (w.hi ? NEON : '#FFFFFF') : undefined} opacity={mode === 'glow' && !w.hi ? 0 : undefined} fillOpacity={mode === 'glow' && !w.hi ? 0 : undefined} strokeOpacity={mode === 'glow' && !w.hi ? 0 : undefined}>{censor(w.t)}</tspan>)}
  </text>
);
export const HookText: React.FC<{f: number}> = ({f}) => { const k = eo((f + 2) / 9), s = f >= 7 ? 1 : 0.94 + 0.06 * k; return (
  <g opacity={f >= 7 ? 1 : 0.55 + 0.45 * k} transform={`translate(540,${HOOK_Y}) scale(${s}) translate(-540,${-HOOK_Y})`}>
    <defs><filter id="hkS" x={0} y={HOOK_Y - 160} width={1080} height={340} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={9} /></filter><filter id="hkG" x={0} y={HOOK_Y - 160} width={1080} height={340} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={11} /></filter></defs>
    <g filter="url(#hkS)" opacity={0.6} transform="translate(0,7)">{[0, 1].map((i) => <Line key={i} i={i} mode="shadow" />)}</g><g filter="url(#hkG)" opacity={0.42}>{[0, 1].map((i) => <Line key={i} i={i} mode="glow" />)}</g>{[0, 1].map((i) => <Line key={i} i={i} mode="face" />)}
  </g>); };
