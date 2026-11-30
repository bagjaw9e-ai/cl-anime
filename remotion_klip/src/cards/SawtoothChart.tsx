// [20] "Otaknya udah tumpul karena Coolidge effect": grafik gergaji COOLIDGE EFFECT; tiap kartu blur "BARU" bikin grafik melonjak, kartu lama turun (tiap beat).
import React from 'react';
import {CoolidgeGraph} from '../illustrations/sp/medical';
import {CardProps, Txt} from './common';
import {lin} from '../anim';

export const SawtoothChart: React.FC<CardProps> = ({t, T, w, h}) => (
  <svg width={w} height={h}>
    <rect width={w} height={h} rx={20} fill="#151B26" />
    <Txt x={w / 2} y={62} s={40} w={800} c="#FFFFFF" a="middle" ls={3}>COOLIDGE EFFECT</Txt>
    <Txt x={w / 2} y={98} s={20} w={600} c="#8FA0B4" a="middle">yang baru = lonjakan · yang sama = turun</Txt>
    {/* 6 kartu = 6 setengah-beat dari 56,23 */}
    <g transform={`translate(${w / 2},${h / 2 + 60})`}><CoolidgeGraph t={t * 30} k={lin(T, 56.23, 58.63)} w={w - 60} h={h - 170} /></g>
  </svg>
);
