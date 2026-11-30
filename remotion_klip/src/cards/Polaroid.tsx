// [7] "hingga biarin istri sahnya nangis memeluk bantal sampai pagi": polaroid istri (berpakaian lengkap) meluk bantal nangis di kasur, jam 05.00, cahaya subuh.
import React from 'react';
import {FemaleCharacter} from '../components/FemaleCharacter';
import {CardProps, Txt} from './common';
import {FONT} from '../fonts';

export const PolaroidWife: React.FC<CardProps & {dawn?: number}> = ({t, w, h, dawn = 1}) => {
  const pw = w - 60, ph = pw; // area foto persegi
  return (
    <svg width={w} height={h}>
      <defs>
        <clipPath id="pol-c"><rect x={30} y={30} width={pw} height={ph} /></clipPath>
        <linearGradient id="pol-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A5A8A" /><stop offset="0.6" stopColor="#E8A27A" /><stop offset="1" stopColor="#F6C98E" /></linearGradient>
        <linearGradient id="pol-ray" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFD9A8" stopOpacity={0.35} /><stop offset="1" stopColor="#FFD9A8" stopOpacity={0} /></linearGradient>
      </defs>
      <rect width={w} height={h} rx={6} fill="#FBF9F4" />
      <g clipPath="url(#pol-c)">
        <rect x={30} y={30} width={pw} height={ph} fill="#1E2840" />
        {/* jendela subuh */}
        <rect x={70} y={80} width={150} height={190} fill="url(#pol-sky)" opacity={dawn} />
        <rect x={70} y={80} width={150} height={190} fill="none" stroke="#3A3040" strokeWidth={10} />
        <line x1={145} y1={80} x2={145} y2={270} stroke="#3A3040" strokeWidth={8} />
        <path d={`M 220 90 L ${pw + 30} 330 L ${pw + 30} 520 L 220 270 Z`} fill="url(#pol-ray)" opacity={dawn} />
        {/* kasur */}
        <rect x={30} y={ph - 120} width={pw} height={160} fill="#2C3656" />
        <rect x={30} y={ph - 140} width={pw} height={40} rx={14} fill="#D9D2C6" />
        <rect x={pw - 40} y={ph - 290} width={44} height={330} rx={8} fill="#4A3A30" />
        {/* meja kecil + jam digital 05.00 */}
        <rect x={pw - 150} y={ph - 120} width={130} height={20} fill="#5A4636" />
        <rect x={pw - 140} y={ph - 172} width={110} height={52} rx={8} fill="#111" />
        <text x={pw - 85} y={ph - 134} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#FF8A4A">05.00</text>
        <FemaleCharacter x={250} y={ph - 46} scale={0.62} pose="hugging_pillow_crying" expression="crying" />
        <rect x={30} y={30} width={pw} height={ph} fill="#F6C98E" opacity={0.06 + 0.04 * Math.sin(t * 2)} />
      </g>
      <text x={w / 2} y={ph + 30 + (h - ph - 30) / 2 + 14} textAnchor="middle" fontFamily={FONT} fontStyle="italic" fontSize={36} fill="#3A3A48">05.00 · masih nangis</text>
      <Txt x={w - 34} y={h - 18} s={14} w={600} c="#A8A294" a="end" mono>FOTO ILUSTRASI</Txt>
    </svg>
  );
};
