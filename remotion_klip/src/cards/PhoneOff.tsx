// [9] "demi kepuasan ilusi": layar HP mati jadi hitam, memantulkan wajah suami yang kosong; kartu meredup.
import React from 'react';
import {Character} from '../components/Character';
import {BlurThumb, CardProps, PhoneFrame} from './common';
import {eio, lin} from '../anim';

export const PhoneOff: React.FC<CardProps> = ({T, w, h}) => {
  const off = eio(lin(T, 22.95, 23.35)); // "demi"
  const sw = w - 28, sh = h - 28;
  return (
    <svg width={w} height={h}>
      <defs><filter id="po-g"><feColorMatrix type="saturate" values="0" /><feGaussianBlur stdDeviation={1.2} /></filter>
        <linearGradient id="po-gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.14} /><stop offset="0.45" stopColor="#fff" stopOpacity={0.02} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient></defs>
      <PhoneFrame w={w} h={h} id="po" glow={off < 1 ? '#FF4FA8' : undefined}>
        <g opacity={1 - off}>
          {Array.from({length: 10}).map((_, i) => <BlurThumb key={i} id={`po${i}`} seed={i + 30} x={10 + (i % 2) * ((sw - 20) / 2)} y={70 + Math.floor(i / 2) * 120} w={(sw - 30) / 2} h={108} />)}
        </g>
        <rect width={sw} height={sh} fill="#030305" opacity={off} />
        {/* pantulan wajah kosong di kaca */}
        <g opacity={off * 0.3} filter="url(#po-g)">
          <Character x={sw / 2} y={sh * 0.5 + 524 * 1.1} scale={1.1} pose="presenter_idle" expression="numb" id="po-face" noShadow />
        </g>
        <rect width={sw} height={sh} fill="url(#po-gl)" />
      </PhoneFrame>
    </svg>
  );
};
