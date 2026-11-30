// [18] "cuma bereaksi sama tontonan yang berlebihan": grafik reaksi otak; input "18+" bikin garis melonjak, input lain datar. Digambar progresif.
import React from 'react';
import {Badge18, CardProps, Txt} from './common';
import {lin} from '../anim';

export const ReactionChart: React.FC<CardProps> = ({T, w, h}) => {
  const gx = 90, gy = 150, gw = w - 140, gh = h - 260;
  const k = lin(T, 48.9, 50.9);
  const N = 60;
  const y18 = (u: number) => { const s = Math.sin(u * Math.PI * 5); return u > 0.15 ? 0.15 + 0.8 * Math.max(0, s) * (0.6 + 0.4 * u) : 0.12; };
  const yo = (u: number) => 0.1 + 0.03 * Math.sin(u * 30);
  const path = (f: (u: number) => number) => Array.from({length: Math.max(2, Math.round(N * k))}).map((_, i) => {
    const u = i / N; return `${i ? 'L' : 'M'} ${gx + u * gw} ${gy + gh - f(u) * gh}`;
  }).join(' ');
  return (
    <svg width={w} height={h}>
      <rect width={w} height={h} rx={20} fill="#151B26" stroke="rgba(255,255,255,0.12)" strokeWidth={2} />
      <Txt x={36} y={60} s={24} w={800} c="#8FA0B4" ls={4}>REAKSI OTAK</Txt>
      <Txt x={36} y={96} s={20} w={600} c="#5E6E84">simulasi · tingkat rangsangan</Txt>
      {[0, 1, 2, 3].map((i) => <line key={i} x1={gx} y1={gy + (gh / 3) * i} x2={gx + gw} y2={gy + (gh / 3) * i} stroke="#222B3A" strokeWidth={2} />)}
      <line x1={gx} y1={gy + gh} x2={gx + gw} y2={gy + gh} stroke="#5A6474" strokeWidth={3} />
      <path d={path(yo)} stroke="#8A96A8" strokeWidth={6} fill="none" strokeLinejoin="round" />
      <path d={path(y18)} stroke="#FF4F8A" strokeWidth={18} fill="none" opacity={0.15} strokeLinejoin="round" />
      <path d={path(y18)} stroke="#FF4F8A" strokeWidth={7} fill="none" strokeLinejoin="round" />
      <g transform={`translate(40,${h - 70})`}>
        <Badge18 x={30} y={0} /><Txt x={70} y={8} s={22} w={700} c="#FF8AB0">input berlebihan</Txt>
        <rect x={330} y={-4} width={40} height={8} rx={4} fill="#8A96A8" /><Txt x={384} y={8} s={22} w={700} c="#C9D1DC">istri / dunia nyata</Txt>
      </g>
    </svg>
  );
};
