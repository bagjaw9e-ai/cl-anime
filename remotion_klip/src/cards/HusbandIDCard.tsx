// [2] "jadi pengecut yang gak punya harga diri": KARTU SUAMI (fiktif) dicap stempel merah PENGECUT; kolom HARGA DIRI dicoret.
import React from 'react';
import {Character} from '../components/Character';
import {CardProps, Stamp, Txt} from './common';
import {eout, lin} from '../anim';
import {K} from '../klipTheme';

export const HusbandIDCard: React.FC<CardProps> = ({T, w, h}) => {
  const stampT = T - 3.03; // beat setelah "pengecut"
  const strike = eout(lin(T, 3.5, 3.8)); // "harga diri"
  const rows: Array<[string, string]> = [['NAMA', 'SUAMI CONTOH'], ['STATUS', 'MENIKAH'], ['TANGGUNG JAWAB', 'DIHINDARI'], ['HARGA DIRI', '100%']];
  return (
    <svg width={w} height={h}>
      <defs><clipPath id="idc-ph"><rect x={44} y={130} width={230} height={290} rx={14} /></clipPath>
        <linearGradient id="idc-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F7F3EA" /><stop offset="1" stopColor="#E9E2D3" /></linearGradient></defs>
      <rect width={w} height={h} rx={22} fill="url(#idc-bg)" />
      <rect width={w} height={96} rx={22} fill="#1F2747" /><rect y={70} width={w} height={26} fill="#1F2747" />
      <circle cx={60} cy={48} r={24} fill="none" stroke="#FFD27A" strokeWidth={4} /><path d="M 48 50 l 8 8 l 16 -18" stroke="#FFD27A" strokeWidth={4} fill="none" />
      <Txt x={100} y={60} s={38} w={800} c="#fff" ls={3}>KARTU SUAMI</Txt>
      <Txt x={w - 30} y={58} s={20} w={600} c="#AFC0E0" a="end" mono>NO. 0001 · FIKTIF</Txt>
      <rect x={44} y={130} width={230} height={290} rx={14} fill="#CFD8E6" />
      <g clipPath="url(#idc-ph)"><Character x={159} y={130 + 150 + 524 * 0.82} scale={0.82} pose="presenter_idle" expression={T > 3.1 ? 'guilty' : 'neutral'} id="idc-face" noShadow /></g>
      <rect x={44} y={130} width={230} height={290} rx={14} fill="none" stroke="#B8B0A0" strokeWidth={3} />
      {rows.map(([k, v], i) => (
        <g key={k} transform={`translate(310,${150 + i * 72})`}>
          <Txt x={0} y={0} s={19} w={700} c="#8A8274" ls={2}>{k}</Txt>
          <Txt x={0} y={36} s={32} w={800} c={K.ink}>{v}</Txt>
          {k === 'HARGA DIRI' && strike > 0 && <g>
            <line x1={-6} y1={24} x2={-6 + 110 * strike} y2={24} stroke="#D6303A" strokeWidth={7} strokeLinecap="round" />
            <Txt x={130} y={36} s={32} w={800} c="#D6303A" op={strike}>0%</Txt>
          </g>}
          <line x1={0} y1={52} x2={w - 360} y2={52} stroke="#D6CEBE" strokeWidth={2} />
        </g>
      ))}
      <rect x={44} y={h - 70} width={w - 88} height={30} rx={6} fill="#1F2747" opacity={0.1} />
      <Txt x={56} y={h - 48} s={18} w={600} c="#8A8274" mono>{'<<SUAMI<<CONTOH<<<<<<<<<<<<<<<<0001'}</Txt>
      <Stamp x={w * 0.6} y={h * 0.5} text="PENGECUT" t={stampT} rot={-14} />
    </svg>
  );
};
