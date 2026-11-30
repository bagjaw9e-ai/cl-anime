// [23] "prefrontal korteks yang menyusut": scan otak SEBELUM / SESUDAH dengan slider digeser; bagian depan otak (PFC) mengecil.
import React from 'react';
import {BrainSide} from '../illustrations/sp/medical';
import {CardProps, Txt} from './common';
import {eio, lin} from '../anim';

export const BrainBeforeAfter: React.FC<CardProps> = ({t, T, w, h}) => {
  const sx = 70 + (w - 140) * (1 - eio(lin(T, 90.2, 91.9))); // slider dari kanan ke kiri -> SESUDAH menutupi
  const bx = w / 2 + 20, by = h / 2 + 10, s = 1.12;
  const brain = (shrink: number, pfc: number) => (
    <g transform={`translate(${bx},${by}) scale(${s})`}><BrainSide t={t * 30} hi={{pfc}} shrink={shrink} /></g>
  );
  return (
    <svg width={w} height={h}>
      <defs><clipPath id="bba-l"><rect x={0} y={0} width={sx} height={h} /></clipPath><clipPath id="bba-r"><rect x={sx} y={0} width={w - sx} height={h} /></clipPath></defs>
      <rect width={w} height={h} rx={20} fill="#0D1219" />
      <g clipPath="url(#bba-l)"><rect width={w} height={h} fill="#111A24" />{brain(0, 0.9)}</g>
      <g clipPath="url(#bba-r)"><rect width={w} height={h} fill="#16121C" />{brain(eio(lin(T, 90.8, 91.9)), 0)}</g>
      <line x1={sx} y1={0} x2={sx} y2={h} stroke="#fff" strokeWidth={4} />
      <circle cx={sx} cy={h / 2} r={30} fill="#fff" />
      <path d={`M ${sx - 12} ${h / 2} l 8 -9 v 18 Z M ${sx + 12} ${h / 2} l -8 -9 v 18 Z`} fill="#1E2430" />
      <rect x={24} y={24} width={160} height={46} rx={10} fill="rgba(46,196,182,0.18)" stroke="#2EC4B6" strokeWidth={2} />
      <Txt x={104} y={56} s={24} w={800} c="#7FE0D4" a="middle" ls={3}>SEBELUM</Txt>
      <rect x={w - 184} y={24} width={160} height={46} rx={10} fill="rgba(229,72,77,0.18)" stroke="#E5484D" strokeWidth={2} />
      <Txt x={w - 104} y={56} s={24} w={800} c="#FF9A9E" a="middle" ls={3}>SESUDAH</Txt>
      <Txt x={40} y={h - 34} s={22} w={800} c="#C9D1DC" ls={2}>PREFRONTAL KORTEKS</Txt>
      <Txt x={w - 40} y={h - 34} s={18} w={600} c="#6A7A90" a="end">ilustrasi edukasi</Txt>
    </svg>
  );
};
