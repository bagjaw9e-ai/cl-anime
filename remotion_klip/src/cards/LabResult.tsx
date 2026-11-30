// [25] "Hormon oksitosinnya mati rasa": hasil lab, baris "OKSITOSIN: RENDAH" merah di-highlight.
import React from 'react';
import {CardProps, TealFocus, Txt} from './common';
import {lin} from '../anim';
import {K} from '../klipTheme';

export const LabResult: React.FC<CardProps> = ({T, w, h}) => {
  const rows: Array<[string, string, string, boolean]> = [['Testosteron', 'normal', '450 ng/dL', false], ['Kortisol', 'tinggi', '24 µg/dL', false], ['OKSITOSIN', 'RENDAH', '↓↓', true], ['Dopamin (respon)', 'tumpul', '—', false]];
  const hl = lin(T, 97.3, 97.6);
  return (
    <svg width={w} height={h}>
      <rect width={w} height={h} rx={10} fill={K.paper} />
      <rect width={w} height={86} rx={10} fill="#2A4A6A" /><rect y={60} width={w} height={26} fill="#2A4A6A" />
      <Txt x={36} y={56} s={32} w={800} c="#fff" ls={3}>HASIL LAB HORMON</Txt>
      <Txt x={w - 36} y={54} s={18} w={600} c="#B8CCE0" a="end" mono>LAB FIKTIF</Txt>
      {['PEMERIKSAAN', 'HASIL', 'NILAI'].map((c, i) => <Txt key={c} x={[40, 380, 560][i]} y={140} s={18} w={800} c="#7A7468" ls={2}>{c}</Txt>)}
      {rows.map(([n, r, v, bad], i) => {
        const y = 170 + i * 92;
        return (
          <g key={n}>
            {bad && <rect x={24} y={y} width={w - 48} height={78} rx={8} fill="#E5484D" opacity={0.14 * hl} />}
            <line x1={24} y1={y + 84} x2={w - 24} y2={y + 84} stroke="#DCD4C4" strokeWidth={2} />
            <Txt x={40} y={y + 50} s={bad ? 30 : 26} w={bad ? 800 : 600} c={bad ? '#B8242C' : K.ink}>{n}</Txt>
            <Txt x={380} y={y + 50} s={bad ? 30 : 26} w={800} c={bad ? '#D6303A' : '#3A3A3A'}>{r}</Txt>
            <Txt x={560} y={y + 50} s={24} w={600} c={bad ? '#D6303A' : '#5A5A5A'} mono>{v}</Txt>
          </g>
        );
      })}
      <TealFocus x={30} y={170 + 2 * 92 + 4} w={w - 60} h={72} k={hl} />
    </svg>
  );
};
