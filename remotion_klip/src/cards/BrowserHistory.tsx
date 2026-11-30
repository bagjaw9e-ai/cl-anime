// [6] "Itu karena otaknya masih jadi budak imajinasi": riwayat browser larut malam, entri di-blur + sensor bar + 18+, zoom ke daftar.
import React from 'react';
import {Badge18, BlurLine, BrowserFrame, CardProps, SensorBar, TealFocus, Txt} from './common';
import {eio, lin} from '../anim';

const ROWS = ['00.47', '01.32', '02.15', '02.58', '03.21'];
export const BrowserHistory: React.FC<CardProps> = ({T, w, h}) => {
  const focus = Math.min(2, Math.floor(Math.max(0, T - 13.83) / 0.8)); // pindah baris tiap beat
  return (
    <svg width={w} height={h}>
      <BrowserFrame w={w} h={h} url="riwayat">
        <Txt x={36} y={66} s={36} w={800} c="#1E2430">Riwayat</Txt>
        <rect x={w - 300} y={36} width={260} height={42} rx={21} fill="#EEF1F5" />
        <Txt x={w - 270} y={64} s={18} w={500} c="#8A94A4">Cari riwayat</Txt>
        <Txt x={36} y={124} s={22} w={700} c="#5A6474">Hari ini · Selasa</Txt>
        {ROWS.map((tm, i) => {
          const y = 150 + i * 84, k = lin(T, 13.1 + i * 0.12, 13.3 + i * 0.12);
          return (
            <g key={tm} opacity={k} transform={`translate(${(1 - eio(k)) * 40},0)`}>
              <line x1={30} y1={y + 78} x2={w - 30} y2={y + 78} stroke="#EDF0F4" strokeWidth={2} />
              <Txt x={36} y={y + 46} s={24} w={700} c="#1E2430" mono>{tm}</Txt>
              <rect x={150} y={y + 20} width={38} height={38} rx={8} fill={['#E86A8A', '#B05AA8', '#E88A6A'][i % 3]} opacity={0.7} />
              <BlurLine x={206} y={y + 20} w={300 + (i * 53) % 120} h={18} c="#5A6474" op={0.45} />
              <BlurLine x={206} y={y + 48} w={200 + (i * 37) % 90} h={12} c="#9AA4B4" op={0.5} />
              <SensorBar x={196} y={y + 16} w={260} h={26} />
              <Badge18 x={w - 90} y={y + 40} s={0.9} />
            </g>
          );
        })}
        <TealFocus x={22} y={150 + focus * 84 + 8} w={w - 44} h={72} k={lin(T, 13.8, 14.0)} />
      </BrowserFrame>
    </svg>
  );
};
