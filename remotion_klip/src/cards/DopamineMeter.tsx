// [19] "tubuh istri yang nyata gak lagi sanggup memicu dopamin": foto pernikahan ditempel di samping meter DOPAMIN yang cuma naik dikit lalu jatuh (sinkron beat).
import React from 'react';
import {WeddingPhoto} from './WeddingPhoto';
import {CardProps, Txt} from './common';
import {BEATS} from '../beats';
import {eout, lin} from '../anim';

export const DopamineMeter: React.FC<CardProps> = ({T, w, h}) => {
  // tiap beat setelah "memicu" (53,94): naik sedikit lalu jatuh
  let v = 0.05;
  for (const b of BEATS) {
    if (b < 53.4 || b > 56.3 || b > T) continue;
    const dt = T - b;
    v = Math.max(v, 0.05 + 0.24 * Math.max(0, 1 - Math.abs(dt - 0.18) / 0.5) * (1 - lin(b, 53.4, 56.3) * 0.5));
  }
  const fall = lin(T, 55.5, 56.0);
  v = v * (1 - fall) + 0.02 * fall;
  const mx = w - 190, my = 90, mh = h - 200;
  return (
    <svg width={w} height={h}>
      <rect width={w} height={h} rx={20} fill="#1A202B" />
      <g transform={`translate(40,70) rotate(-4)`}><WeddingPhoto w={430} h={520} id="dm-wp" /></g>
      <rect x={220} y={58} width={150} height={40} fill="rgba(240,232,205,0.8)" transform="rotate(-8 295 78)" />
      {/* meter */}
      <rect x={mx} y={my} width={110} height={mh} rx={55} fill="#0E1218" stroke="#3A4454" strokeWidth={4} />
      {[0.25, 0.5, 0.75].map((q) => <line key={q} x1={mx + 116} y1={my + mh * (1 - q)} x2={mx + 136} y2={my + mh * (1 - q)} stroke="#5A6474" strokeWidth={3} />)}
      <rect x={mx + 12} y={my + 12 + (mh - 24) * (1 - v)} width={86} height={(mh - 24) * v} rx={43} fill="#FFC23F" />
      <rect x={mx + 12} y={my + 12 + (mh - 24) * (1 - v)} width={86} height={(mh - 24) * v} rx={43} fill="#FFC23F" opacity={0.25} transform={`translate(-6,-6) scale(1)`} />
      <Txt x={mx + 55} y={h - 60} s={24} w={800} c="#FFC23F" a="middle" ls={3}>DOPAMIN</Txt>
      <g opacity={eout(lin(T, 55.6, 55.9))}><Txt x={mx + 55} y={my - 24} s={22} w={800} c="#FF6A6E" a="middle" ls={2}>RENDAH</Txt></g>
    </svg>
  );
};
