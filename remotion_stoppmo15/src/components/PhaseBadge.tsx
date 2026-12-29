// Badge fase ala ref_2 (kotak warna berisi angka/ikon + pill gelap), pusat y = 330, TIDAK ikut kamera. Masuk POP 8 frame, keluar naik + pudar.
import React from 'react';
import {FONT, textW} from '../fonts';
import {PH, clamp, ei, popS} from '../theme';
import {PHASES, Phase} from '../phases';
export const BADGE_Y = 330;
const Icon: React.FC<{k: string}> = ({k}) => k === 'cal' ? <g><rect x={-27} y={-24} width={54} height={50} rx={9} fill="#2A1606" /><rect x={-21} y={-7} width={42} height={27} rx={4} fill="#FFF3E2" /><path d="M-14,-31v13M14,-31v13" stroke="#2A1606" strokeWidth={8} strokeLinecap="round" /><path d="M-9,7l7,7l13,-13" stroke="#D86A14" strokeWidth={6.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
  : k === 'flag' ? <g><path d="M-18,-30V32" stroke="#3A2A05" strokeWidth={8} strokeLinecap="round" /><path d="M-14,-28C2,-38 14,-18 30,-27V6C14,16 2,-4 -14,6Z" fill="#3A2A05" /></g>
  : k === 'unlink' ? <g fill="none" stroke="#2A0C0A" strokeWidth={9} strokeLinecap="round"><path d="M-8,13l-7,7a14,14 0 0 1 -20,-20l9,-9M8,-13l7,-7a14,14 0 0 1 20,20l-9,9" /><path d="M-11,-31l3,9M-31,-15l-8,-4M11,31l-3,-9M31,15l8,4" stroke="#fff" strokeWidth={6} /></g>
  : k === 'flask' ? <g><path d="M-10,-32V-9L-31,24Q-35,34 -24,34H24Q35,34 31,24L10,-9V-32Z" fill="#06302C" /><path d="M-15,7H15L25,24Q27,28 22,28H-22Q-27,28 -25,24Z" fill="#E9FFFB" /><path d="M-16,-32H16" stroke="#06302C" strokeWidth={9} strokeLinecap="round" /><circle cx={-3} cy={18} r={4} fill="#2CCFC0" /><circle cx={8} cy={14} r={3} fill="#2CCFC0" /></g>
  : k === 'bolt' ? <path d="M9,-37L-25,6H-4L-10,37L26,-8H4Z" fill="#2A1606" stroke="#2A1606" strokeWidth={5} strokeLinejoin="round" />
  : k === 'link' ? <g fill="none" stroke="#08290F" strokeWidth={10} strokeLinecap="round" transform="rotate(-8)"><path d="M-7,14l-8,8a14,14 0 0 1 -20,-20l14,-14a14,14 0 0 1 20,0" /><path d="M7,-14l8,-8a14,14 0 0 1 20,20l-14,14a14,14 0 0 1 -20,0" transform="translate(-1,0)" /></g>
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
