// [26] "dingin, gampang ngamuk, dan miskin gairah": tiga stempel dicap berurutan, sinkron kata: DINGIN (biru), NGAMUK (merah), MISKIN GAIRAH (abu).
import React from 'react';
import {Character} from '../components/Character';
import {CardProps, Stamp, Txt} from './common';
import {K} from '../klipTheme';

export const STAMP_TIMES = {dingin: 99.86, ngamuk: 100.62, miskin: 101.14};
export const StampsBoard: React.FC<CardProps> = ({T, w, h}) => (
  <svg width={w} height={h}>
    <defs><clipPath id="sb-ph"><rect x={40} y={110} width={210} height={250} rx={10} /></clipPath></defs>
    <rect width={w} height={h} rx={10} fill={K.paper} />
    <Txt x={40} y={72} s={30} w={800} c={K.ink} ls={3}>PROFIL SUAMI</Txt>
    <Txt x={w - 40} y={70} s={18} w={600} c="#8A8274" a="end" mono>CATATAN · FIKTIF</Txt>
    <rect x={40} y={110} width={210} height={250} rx={10} fill="#CFD8E6" />
    <g clipPath="url(#sb-ph)"><Character x={145} y={110 + 140 + 524 * 0.74} scale={0.74} pose="presenter_idle" expression={T > STAMP_TIMES.ngamuk ? 'angry' : 'cold'} id="sb-face" noShadow /></g>
    {['SIFAT', 'EMOSI', 'GAIRAH'].map((k, i) => (
      <g key={k} transform={`translate(290,${150 + i * 80})`}><Txt x={0} y={0} s={18} w={700} c="#8A8274" ls={2}>{k}</Txt>
        <rect x={0} y={14} width={w - 340} height={14} rx={7} fill="#D6CEBE" /></g>
    ))}
    <Stamp x={w * 0.3} y={h - 170} text="DINGIN" t={T - STAMP_TIMES.dingin} color="#2F7FD8" rot={-10} s={0.92} />
    <Stamp x={w * 0.72} y={h - 250} text="NGAMUK" t={T - STAMP_TIMES.ngamuk} color="#D6303A" rot={8} s={0.92} />
    <Stamp x={w * 0.52} y={h - 80} text="MISKIN GAIRAH" t={T - STAMP_TIMES.miskin} color="#6E7480" rot={-4} s={0.78} />
  </svg>
);
