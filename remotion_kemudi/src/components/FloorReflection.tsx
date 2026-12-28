// PANTULAN LANTAI mengilap: salinan subjek dicermin di garis telapak, opacity 12-18%, blur 2-3 px, memudar habis dalam ±160 px. Digambar DI BELAKANG subjek & jauh di bawah lapis subtitle.
import React from 'react';
import {FOOT} from '../backgrounds/kit';
import {useUid} from '../illustrations/base';
export const FloorReflection: React.FC<{y?: number; o?: number; h?: number; children: React.ReactNode; only?: boolean}> = ({y = FOOT, o = 0.17, h = 160, children, only}) => {
  const id = useUid('rf');
  return (
    <g><linearGradient id={`${id}g`} x1="0" y1={y} x2="0" y2={y + h} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff" /><stop offset="0.45" stopColor="#fff" stopOpacity={0.5} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient><mask id={id} maskUnits="userSpaceOnUse" x={-3000} y={y - 4} width={7000} height={h + 8}><rect x={-3000} y={y - 4} width={7000} height={h + 8} fill={`url(#${id}g)`} /></mask>
      <g mask={`url(#${id})`} opacity={o}><g style={{filter: 'blur(2.4px)'}}><g transform={`translate(0,${2 * y}) scale(1,-1)`}>{children}</g></g></g>{only ? null : children}</g>
  );
};
