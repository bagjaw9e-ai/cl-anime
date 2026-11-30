// [3] "Dia lebih milih ngunci pintu kamar mandi": foto pintu kamar mandi, anak kunci muter sendiri, glow pink dari celah bawah.
import React from 'react';
import {BathDoor} from '../illustrations/sp/house';
import {CardProps, Txt} from './common';
import {eout, lin} from '../anim';

const TONE = {top: '#0A0E16', mid: '#1C2638', floor: '#0D1119', furn: '#2A3448', furnHi: '#8A96B4', glow: '#FFD9A0', accent: '#FFC56A'};
export const BathroomDoor: React.FC<CardProps> = ({t, T, w, h}) => {
  const lock = eout(lin(T, 5.14, 5.5));
  const glow = eout(lin(T, 5.3, 6.2));
  const f = t * 30;
  return (
    <svg width={w} height={h}>
      <defs><linearGradient id="bd-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A2234" /><stop offset="0.8" stopColor="#222C40" /><stop offset="1" stopColor="#0E121A" /></linearGradient>
        <radialGradient id="bd-lamp" cx="0.3" cy="0.1" r="0.7"><stop offset="0" stopColor="#FFE2B0" stopOpacity={0.22} /><stop offset="1" stopColor="#FFE2B0" stopOpacity={0} /></radialGradient></defs>
      <rect width={w} height={h} fill="#F4F1EA" />
      <g transform="translate(26,26)">
        <rect width={w - 52} height={h - 120} fill="url(#bd-wall)" />
        <rect width={w - 52} height={h - 120} fill="url(#bd-lamp)" />
        <rect y={h - 250} width={w - 52} height={104} fill="#10141C" />
        <line x1={0} y1={h - 250} x2={w - 52} y2={h - 250} stroke="#2E3A50" strokeWidth={3} />
        <g transform={`translate(${(w - 52) / 2},${h - 160}) scale(1.18)`}><BathDoor t={f} tone={TONE} lock={lock} glow={glow} labelK={eout(lin(T, 5.6, 5.9))} /></g>
      </g>
      <Txt x={36} y={h - 40} s={22} w={700} c="#5A5448" mono>KAMAR MANDI · 23.12</Txt>
    </svg>
  );
};
