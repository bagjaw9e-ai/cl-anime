// [17] "visual korteks dan striatum di otaknya": printout hasil scan otak (MRI, grayscale), area visual korteks & striatum dilingkari spidol merah + label.
import React from 'react';
import {BrainSide} from '../illustrations/sp/medical';
import {CardProps, MarkerCircle, Txt} from './common';
import {lin} from '../anim';
import {FONT} from '../fonts';

export const BrainScan: React.FC<CardProps & {pfcShrink?: number; noMarks?: boolean}> = ({t, T, w, h, noMarks}) => {
  const vc = lin(T, 46.6, 47.1), st = lin(T, 47.6, 48.1);
  return (
    <svg width={w} height={h}>
      <defs><filter id="bs-g"><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncR type="linear" slope="1.25" intercept="-0.12" /><feFuncG type="linear" slope="1.25" intercept="-0.12" /><feFuncB type="linear" slope="1.3" intercept="-0.08" /></feComponentTransfer></filter></defs>
      <rect width={w} height={h} rx={8} fill="#F2F0EA" />
      <rect x={24} y={24} width={w - 48} height={h - 110} rx={6} fill="#06080C" />
      <Txt x={44} y={60} s={18} w={600} c="#8A96A8" mono>MRI · SAGITAL · PASIEN: TN. S (FIKTIF)</Txt>
      <Txt x={w - 44} y={60} s={18} w={600} c="#8A96A8" a="end" mono>L ◄</Txt>
      <g transform={`translate(${w / 2 + 10},${h / 2 - 30}) scale(1.05)`} filter="url(#bs-g)" opacity={0.92}>
        <BrainSide t={t * 30} hi={{vc: vc * 0.6, st: st * 0.6}} />
      </g>
      {!noMarks && <>
        <MarkerCircle cx={w / 2 + 10 + 212 * 1.05} cy={h / 2 - 30 - 6} rx={78} ry={100} k={vc} />
        <MarkerCircle cx={w / 2 + 10} cy={h / 2 - 30 - 10 * 1.05} rx={110} ry={80} k={st} rot={6} />
        <g opacity={vc}><text x={w - 70} y={130} textAnchor="end" fontFamily={FONT} fontStyle="italic" fontWeight={700} fontSize={34} fill="#FF5A5E">visual korteks</text></g>
        <g opacity={st}><text x={w / 2 - 40} y={h - 140} textAnchor="middle" fontFamily={FONT} fontStyle="italic" fontWeight={700} fontSize={34} fill="#FF5A5E">striatum</text></g>
      </>}
      <text x={40} y={h - 40} fontFamily={FONT} fontWeight={700} fontSize={22} fill="#4A4A4A">HASIL SCAN OTAK</text>
      <text x={w - 40} y={h - 40} textAnchor="end" fontFamily={FONT} fontWeight={600} fontSize={18} fill="#8A8A8A">ilustrasi edukasi</text>
    </svg>
  );
};
