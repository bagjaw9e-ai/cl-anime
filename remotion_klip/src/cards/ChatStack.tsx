// [5] "Kalau di kasur selalu ngeles capek kerja pas malam hari": balasan suami ditumpuk per hari Senin-Minggu jam 22.xx, tiap 1/8 beat.
import React from 'react';
import {Bubble, WABg, WAHeader} from './ChatWhatsApp';
import {CardProps, Txt} from './common';
import {lin} from '../anim';

const DAYS: Array<[string, string]> = [['SENIN', '22.14'], ['SELASA', '22.31'], ['RABU', '22.08'], ['KAMIS', '22.47'], ['JUMAT', '22.19'], ['SABTU', '22.52'], ['MINGGU', '22.07']];
export const ChatStack: React.FC<CardProps> = ({T, w, h}) => (
  <svg width={w} height={h}>
    <WABg w={w} h={h} />
    <WAHeader w={w} />
    {DAYS.map(([d, tm], i) => {
      const t0 = 9.43 + i * 0.4; // tiap 1/8 beat (0,4 dtk)
      const k = lin(T, t0, t0 + 0.16);
      if (k <= 0) return null;
      const y = 112 + i * 80;
      return (
        <g key={d}>
          <Txt x={30} y={y + 40} s={17} w={700} c="#8696A0" ls={2} op={Math.min(1, k * 2)} mono>{d}</Txt>
          <Bubble x={w - 34} y={y} text="capek kerja, besok aja" time={tm} out read k={k} />
        </g>
      );
    })}
  </svg>
);
