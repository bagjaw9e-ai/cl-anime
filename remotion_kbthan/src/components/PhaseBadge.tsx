// Badge fase ala ref_2 (kotak warna berisi angka/ikon + pill gelap), pusat y = 330, TIDAK ikut kamera. Masuk POP 8 frame, keluar naik + pudar.
import React from 'react';
import {FONT, textW} from '../fonts';
import {PH, clamp, ei, popS} from '../theme';
import {PHASES, Phase} from '../phases';
export const BADGE_Y = 330;
const K = '#1C1210', ST = {fill: 'none', stroke: K, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
/** plug = colokan lepas, flask = labu, bubble = omongan dicoret, tap = jari ngetuk tombol; selain itu ditulis sebagai angka */
const Icon: React.FC<{k: string}> = ({k}) => k === 'plug' ? <g transform="rotate(-38)"><path d="M-38,0h10" {...ST} strokeWidth={9} /><path d="M-30,-13h14q10,0 10,13t-10,13h-14z" fill={K} /><path d="M-6,-7h9M-6,7h9" {...ST} strokeWidth={6} /><path d="M16,-13h14v26h-14q-7,-13 0,-26z" fill={K} /><path d="M30,0h10" {...ST} strokeWidth={9} /></g>
  : k === 'flask' ? <g><path d="M-9,-32V-10L-29,22Q-33,32 -22,32H22Q33,32 29,22L9,-10V-32" fill="#EFFFFB" stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M-19,12H19L26,24Q27,28 22,28H-22Q-27,28 -26,24Z" fill="#0E8F84" /><path d="M-15,-33H15" {...ST} strokeWidth={8} /><circle cx={-4} cy={19} r={3.5} fill="#fff" /><circle cx={8} cy={5} r={3.5} fill="#0E8F84" /></g>
  : k === 'bubble' ? <g><path d="M-32,-24H32Q38,-24 38,-17V9Q38,16 32,16H2L-14,32V16H-32Q-38,16 -38,9V-17Q-38,-24 -32,-24Z" fill={K} /><path d="M-20,-4h.1M0,-4h.1M20,-4h.1" stroke="#F6C444" strokeWidth={10} strokeLinecap="round" /><path d="M-34,30L34,-34" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>
  : k === 'tap' ? <g><path d="M-12,-34a20,20 0 0 1 24,0M-24,-22a34,34 0 0 1 4,-20M24,-22a34,34 0 0 0 -4,-20" {...ST} strokeWidth={5.5} opacity={0.75} /><path d="M-7,-18a7,7 0 0 1 14,0V4l18,5q8,3 6,12l-4,16H-12L-28,14q-3,-8 5,-9l16,8Z" fill={K} /></g>
  : <text y={23} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#17120F">{k}</text>;
const One: React.FC<{p: Phase; f: number}> = ({p, f}) => {
  const i = f - p.from, o = clamp((f - (p.to - 6)) / 6), last = p.last ? 0 : o, sc = popS(i, 8), w = textW(p.label, 56) + 76, W = 104 + 10 + w, c = PH[p.id];
  if (i < 0 || f >= p.to) return null;
  return (
    <g transform={`translate(540,${BADGE_Y - ei(last) * 150}) scale(${Math.max(0.001, sc)})`} opacity={(1 - last) * clamp(i / 3 + 0.2)} fontFamily={FONT}>
      <rect x={-W / 2 - 10} y={-62} width={W + 20} height={124} rx={44} fill={c} opacity={0.2} style={{filter: 'blur(22px)'}} />
      <g transform={`translate(${-W / 2 + 52},0)`}><rect x={-52} y={-52} width={104} height={104} rx={28} fill={c} /><path d="M-40,-44H40" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} /><Icon k={p.mark} /></g>
      <g transform={`translate(${-W / 2 + 114},0)`}><rect y={-52} width={w} height={104} rx={34} fill="#15121A" opacity={0.94} /><rect x={1.5} y={-50.5} width={w - 3} height={101} rx={33} fill="none" stroke={c} strokeWidth={3} opacity={0.45} /><text x={w / 2} y={20} textAnchor="middle" fontWeight={800} fontSize={56} fill="#fff">{p.label}</text></g>
    </g>
  );
};
export const PhaseBadge: React.FC<{f: number}> = ({f}) => <>{PHASES.map((p) => <One key={p.id} p={p} f={f} />)}</>;
