// [4] "daripada nyentuh istrinya sendiri": chat WhatsApp (mode gelap) dari "Istri ❤": "Mas, aku nunggu di kamar ya" -> dibaca (centang biru), tidak dibalas.
import React from 'react';
import {AvatarHijab, CardProps, Checks, HeartIcon, Txt} from './common';
import {bout, cl, lin} from '../anim';
import {MONO} from '../fonts';

export const WAHeader: React.FC<{w: number; name?: string; sub?: string}> = ({w, name = 'Istri', sub = 'online'}) => (
  <g>
    <rect width={w} height={96} fill="#1F2C34" />
    <path d="M 26 48 l 14 -14 M 26 48 l 14 14" stroke="#D1D7DB" strokeWidth={4} strokeLinecap="round" />
    <AvatarHijab x={84} y={48} r={28} />
    <Txt x={126} y={46} s={28} w={700} c="#E9EDEF">{name}</Txt>
    <HeartIcon x={136 + name.length * 15} y={40} s={1.1} />
    <Txt x={126} y={76} s={19} w={500} c="#8696A0">{sub}</Txt>
    <rect x={w - 50} y={36} width={6} height={6} rx={3} fill="#AEBAC1" /><rect x={w - 50} y={46} width={6} height={6} rx={3} fill="#AEBAC1" /><rect x={w - 50} y={56} width={6} height={6} rx={3} fill="#AEBAC1" />
  </g>
);
export const WABg: React.FC<{w: number; h: number}> = ({w, h}) => (
  <g><rect width={w} height={h} fill="#0B141A" />
    {Array.from({length: 40}).map((_, i) => <circle key={i} cx={(i * 97) % w} cy={(i * 61) % h} r={3} fill="#16222A" />)}</g>
);
export const Bubble: React.FC<{x: number; y: number; text: string; time: string; out?: boolean; k: number; read?: boolean; maxW?: number}> = ({x, y, text, time, out = false, k, read, maxW = 470}) => {
  if (k <= 0) return null;
  const bw = Math.min(maxW, text.length * 15.5 + 140);
  const s = bout(cl(k), 1.4);
  const bx = out ? x - bw : x;
  return (
    <g transform={`translate(${bx + (out ? bw : 0)},${y}) scale(${s}) translate(${out ? -bw : 0},0)`} opacity={cl(k * 3)}>
      <rect width={bw} height={64} rx={14} fill={out ? '#005C4B' : '#202C33'} />
      <path d={out ? `M ${bw - 4} 0 L ${bw + 14} 0 L ${bw - 4} 18 Z` : 'M 4 0 L -14 0 L 4 18 Z'} fill={out ? '#005C4B' : '#202C33'} />
      <text x={18} y={41} fontFamily='"Plus Jakarta Sans", sans-serif' fontWeight={500} fontSize={26} fill="#E9EDEF">{text}</text>
      <text x={bw - (out ? 50 : 14)} y={56} textAnchor="end" fontFamily={MONO} fontSize={15} fill="#8696A0">{time}</text>
      {out && <Checks x={bw - 42} y={50} blue={read} />}
    </g>
  );
};

export const ChatWhatsApp: React.FC<CardProps> = ({t, T, w, h}) => {
  const b1 = lin(T, 7.08, 7.3), b2 = lin(T, 7.7, 7.9);
  const read = lin(T, 8.2, 8.4);
  const cursor = Math.floor(t * 2.4) % 2 === 0;
  return (
    <svg width={w} height={h}>
      <WABg w={w} h={h} />
      <WAHeader w={w} sub={T > 8.9 ? 'terakhir dilihat 21.49' : 'online'} />
      <g transform="translate(0,130)">
        <rect x={w / 2 - 50} y={0} width={100} height={34} rx={8} fill="#182229" />
        <Txt x={w / 2} y={23} s={17} w={600} c="#8696A0" a="middle">HARI INI</Txt>
        <Bubble x={34} y={70} text="Mas, aku nunggu di kamar ya" time="21.48" k={b1} />
        <Bubble x={34} y={150} text="Mas?" time="21.48" k={b2} />
        {read > 0 && <g opacity={read} transform="translate(40,244)">
          <Checks x={0} y={4} blue /><Txt x={30} y={12} s={20} w={700} c="#53BDEB">Dibaca 21.49</Txt></g>}
        {T > 8.9 && <g opacity={lin(T, 8.9, 9.1)}>
          <rect x={w / 2 - 160} y={300} width={320} height={40} rx={10} fill="#182229" />
          <Txt x={w / 2} y={327} s={19} w={600} c="#8696A0" a="middle">tidak ada balasan</Txt></g>}
      </g>
      <rect x={18} y={h - 82} width={w - 110} height={60} rx={30} fill="#202C33" />
      <Txt x={50} y={h - 44} s={22} w={500} c="#8696A0">Ketik pesan</Txt>
      {cursor && <rect x={40} y={h - 66} width={3} height={30} fill="#00A884" />}
      <circle cx={w - 52} cy={h - 52} r={30} fill="#00A884" />
      <path d={`M ${w - 62} ${h - 60} l 20 8 l -20 8 Z`} fill="#fff" />
    </svg>
  );
};
