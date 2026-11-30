// [8] "Sementara jatah biologisnya habis dibuang di kloset": kloset di-flush (air berputar + tisu hanyut), label KLOSET. Tanpa cairan tubuh.
import React from 'react';
import {Toilet} from '../illustrations/sp/house';
import {CardProps, Txt} from './common';
import {lin} from '../anim';

const TONE = {top: '#0A1418', mid: '#2A4650', floor: '#0E181C', furn: '#345660', furnHi: '#B8DCE4', glow: '#F0FCFF', accent: '#8FD8F0'};
export const ToiletCard: React.FC<CardProps> = ({t, T, w, h}) => {
  const flush = lin(T, 21.8, 23.4);
  return (
    <svg width={w} height={h}>
      <defs><pattern id="tc-tile" width={70} height={70} patternUnits="userSpaceOnUse"><rect width={70} height={70} fill="#DDE8EC" /><rect width={68} height={68} fill="#E9F1F4" /></pattern></defs>
      <rect width={w} height={h} fill="url(#tc-tile)" />
      <rect y={h - 160} width={w} height={160} fill="#C9D6DC" />
      <g transform={`translate(${w / 2},${h - 70}) scale(1.05)`}><Toilet t={t * 30} tone={TONE} flush={flush} label={lin(T, 22.3, 22.6)} /></g>
      <Txt x={24} y={h - 22} s={18} w={700} c="#6A7A84" mono>KAMAR MANDI · ILUSTRASI</Txt>
    </svg>
  );
};
