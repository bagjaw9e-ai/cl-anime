// [21-22] "loyo di atas ranjang pernikahan, tapi malah beringas pas ngelihat layar genggaman":
// split BAWAH "RANJANG" (suami rebahan lemas, istri membelakangi kecewa) masuk dari bawah; split ATAS "LAYAR" (suami melotot pegang HP, glow pink) masuk dari atas.
import React from 'react';
import {Character} from '../components/Character';
import {FemaleCharacter} from '../components/FemaleCharacter';
import {CardProps} from './common';
import {bout, eout, lin} from '../anim';
import {FONT} from '../fonts';

const Panel: React.FC<{y: number; w: number; h: number; label: string; id: string; warm?: boolean; children: React.ReactNode; k: number; from: 1 | -1}> = ({y, w, h, label, id, warm, children, k, from}) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(0,${y + (1 - bout(k, 1.1)) * 260 * from})`} opacity={Math.min(1, k * 2.5)}>
      <defs><clipPath id={id}><rect width={w} height={h} rx={20} /></clipPath></defs>
      <rect width={w} height={h} rx={20} fill={warm ? '#2A1A26' : '#1A2132'} />
      <g clipPath={`url(#${id})`}>{children}</g>
      <rect width={w} height={h} rx={20} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth={3} />
      <rect x={20} y={18} width={label.length * 19 + 34} height={42} rx={8} fill="rgba(10,14,22,0.85)" />
      <text x={37} y={47} fontFamily={FONT} fontWeight={800} fontSize={24} letterSpacing={4} fill="#E8ECF4">{label}</text>
    </g>
  );
};
export const SplitCard: React.FC<CardProps> = ({T, w, h}) => {
  const ph = (h - 24) / 2;
  const kBot = lin(T, 58.23, 58.6), kTop = lin(T, 61.03, 61.4);
  return (
    <svg width={w} height={h} style={{overflow: 'visible'}}>
      <Panel y={ph + 24} w={w} h={ph} label="RANJANG" id="sc-b" k={kBot} from={1}>
        <rect width={w} height={ph} fill="#1A2132" />
        <rect x={0} y={ph - 120} width={w} height={120} fill="#2C3656" /><rect x={0} y={ph - 136} width={w} height={34} rx={12} fill="#D9D2C6" />
        <Character x={w * 0.4} y={ph - 40} scale={0.74} pose="lying_limp_on_bed" expression="embarrassed" id="sc-m1" noShadow />
        <FemaleCharacter x={w * 0.8} y={ph - 22} scale={0.5} pose="back_turned_disappointed" expression="disappointed" />
      </Panel>
      <Panel y={0} w={w} h={ph} label="LAYAR" id="sc-t" warm k={kTop} from={-1}>
        <rect width={w} height={ph} fill="#24131F" />
        <ellipse cx={w / 2} cy={ph * 0.45} rx={260} ry={200} fill="#FF4FA8" opacity={0.18 + 0.06 * Math.sin(T * 9)} />
        <Character x={w / 2} y={432} scale={0.66} pose="gripping_phone_eyes_wide" expression="wide_eyed_obsessed" id="sc-m2" noShadow />
      </Panel>
      {kTop > 0 && <g opacity={eout(lin(T, 61.5, 61.8))}>
        <text x={w - 30} y={ph - 24} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#FF6A9A">beringas di layar</text></g>}
    </svg>
  );
};
