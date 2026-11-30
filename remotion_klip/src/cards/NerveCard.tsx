// [16] "yang merusak saraf kejantanan": diagram siluet tubuh BERPAKAIAN, jalur saraf otak -> panggul (hanya lingkaran glow), sinyal putus-putus.
import React from 'react';
import {NerveDiagram} from '../illustrations/sp/medical';
import {CardProps, Txt} from './common';
import {lin} from '../anim';

export const NerveCard: React.FC<CardProps> = ({t, T, w, h}) => (
  <svg width={w} height={h}>
    <rect width={w} height={h} fill="#141B26" />
    {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={i * 80} x2={w} y2={i * 80} stroke="#1C2534" strokeWidth={2} />)}
    <Txt x={30} y={50} s={22} w={800} c="#8FA0B4" ls={4}>JALUR SARAF · ILUSTRASI MEDIS</Txt>
    <g transform={`translate(${w / 2},${h * 0.62}) scale(0.95)`}><NerveDiagram t={t * 30} dmg={lin(T, 43.4, 44.6)} /></g>
    <g opacity={lin(T, 44.3, 44.6)}>
      <rect x={w - 250} y={h - 110} width={220} height={52} rx={10} fill="rgba(229,72,77,0.18)" stroke="#E5484D" strokeWidth={2} />
      <Txt x={w - 140} y={h - 76} s={22} w={800} c="#FF8A8E" a="middle" ls={2}>SINYAL PUTUS</Txt>
    </g>
  </svg>
);
