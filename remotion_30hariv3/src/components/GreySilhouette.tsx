// SILUET ABU POLOS (figur pendukung tanpa identitas ala ref-1): kepala bulat + badan kapsul + tungkai garis tebal, tanpa wajah/rambut/pakaian.
// Hanya dipakai bila perlu (mis. orang lewat di latar). Selalu bergerak: napas + langkah (walk) atau goyang idle.
import React from 'react';

export const GreySilhouette: React.FC<{t: number; x?: number; y?: number; s?: number; walk?: number; color?: string; op?: number}> = ({t, x = 0, y = 0, s = 1, walk = 0, color = '#6E727B', op = 1}) => {
  const w = Math.sin(t * 0.22) * walk, br = Math.sin(t * 0.06) * 2;
  const leg = (sd: number) => `M ${sd * 24} -230 L ${sd * 28 + Math.sin(w) * 40 * sd} -110 L ${sd * 30 + Math.sin(w) * 50 * sd} 0`;
  const arm = (sd: number) => `M ${sd * 60} -404 L ${sd * 74 - w * sd * 26} -306 L ${sd * 76 - w * sd * 40} -214`;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={op}>
      <ellipse cx={0} cy={4} rx={70} ry={10} fill="#000" opacity={0.25} />
      {[-1, 1].map((sd) => <path key={sd} d={leg(sd)} stroke={color} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}
      <rect x={-52} y={-430 + br} width={104} height={220} rx={46} fill={color} />
      {[-1, 1].map((sd) => <path key={sd} d={arm(sd)} stroke={color} strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}
      <circle cx={0} cy={-492 + br} r={58} fill={color} />
    </g>
  );
};
