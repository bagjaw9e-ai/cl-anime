// [1] "Bokep dan onani udah bikin ribuan suami": HP berisi grid thumbnail blur + sensor + 18+, counter "1.000+ SUAMI" naik cepat.
import React from 'react';
import {BlurThumb, CardProps, PhoneFrame, Txt} from './common';
import {eout, lin, pulse} from '../anim';
import {fmtID} from '../illustrations/sp/ui';

export const PhoneGrid: React.FC<CardProps> = ({t, w, h}) => {
  const pw = 360, ph = 650, px = 70, py = (h - ph) / 2;
  const scroll = t * 34;
  const v = 1000 * eout(lin(t, 0.25, 1.55));
  const done = t > 1.55;
  return (
    <svg width={w} height={h}>
      <g transform={`translate(${px},${py})`}>
        <PhoneFrame w={pw} h={ph} id="pg" glow="#FF4FA8">
          <rect width={pw - 28} height={110} fill="#161922" />
          <Txt x={24} y={66} s={30} w={800} c="#fff">Tontonan</Txt>
          <rect x={24} y={82} width={pw - 76} height={18} rx={9} fill="#252A36" />
          <g transform={`translate(0,${120 - (scroll % 120)})`}>
            {Array.from({length: 12}).map((_, i) => {
              const k = i + Math.floor(scroll / 120) * 2;
              return <BlurThumb key={i} id={`pg${i}`} seed={k + 1} x={14 + (i % 2) * 160} y={Math.floor(i / 2) * 120} w={150} h={108} />;
            })}
          </g>
        </PhoneFrame>
      </g>
      {/* counter ala referensi: label kecil + angka besar, naik cepat */}
      <g transform={`translate(${w - 330},${60}) scale(${1 + pulse(t - 1.55, 0.06, 0.4) * 0.06})`}>
        <rect x={0} y={0} width={300} height={170} rx={18} fill="rgba(14,20,32,0.94)" stroke="rgba(46,196,182,0.6)" strokeWidth={3} />
        <Txt x={26} y={50} s={24} w={700} c="#8FA0B4" ls={4}>SUAMI</Txt>
        <Txt x={22} y={130} s={76} w={800} c="#fff">{fmtID(v) + (done ? '+' : '')}</Txt>
      </g>
      <g transform={`translate(${w - 330},${250})`} opacity={lin(t, 1.6, 1.9)}>
        <rect x={0} y={0} width={300} height={56} rx={12} fill="rgba(229,72,77,0.16)" stroke="#E5484D" strokeWidth={2} />
        <Txt x={150} y={37} s={22} w={700} c="#FF9A9E" a="middle" ls={2}>TERJERAT LAYAR</Txt>
      </g>
    </svg>
  );
};
