// Badge fase ala ref_2 (kotak warna berisi angka/ikon + pill gelap), pusat y = 330, TIDAK ikut kamera. Masuk POP 8 frame, keluar naik + pudar.
import React from 'react';
import {FONT, textW} from '../fonts';
import {PH, clamp, ei, popS} from '../theme';
import {PHASES, Phase} from '../phases';
export const BADGE_Y = 330;
const Icon: React.FC<{k: string}> = ({k}) => { const st = {fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const}, D = '#2A1210';
  if (k === 'calm') return <g><circle r={29} fill={D} /><path d="M-18,-10L-6,-4M18,-10L6,-4" stroke="#FFD2C8" strokeWidth={6} {...st} /><circle cx={-10} cy={3} r={4} fill="#FFD2C8" /><circle cx={10} cy={3} r={4} fill="#FFD2C8" /><path d="M-9,17Q0,11 9,17" stroke="#FFD2C8" strokeWidth={5} {...st} /></g>;
  if (k === 'pulse') return <g><path d="M0,28C-40,2 -30,-28 -12,-27C-4,-27 0,-20 0,-16C0,-20 4,-27 12,-27C30,-28 40,2 0,28Z" fill={D} /><path d="M-22,0H-9L-3,-12L6,11L11,0H22" stroke="#FFD9B8" strokeWidth={6} {...st} /></g>;
  if (k === 'eye') return <g><path d="M-33,2Q0,-34 33,2Q0,34 -33,2Z" fill={D} /><circle cy={1} r={13} fill="#FFF3CE" /><circle cy={1} r={6} fill={D} /><path d="M-22,-22l-5,-8M0,-29v-8M22,-22l5,-8" stroke={D} strokeWidth={6} {...st} /></g>;
  if (k === 'molecule') return <g><path d="M-18,10L0,-14L19,8" stroke={D} strokeWidth={8} {...st} /><circle cx={-19} cy={12} r={13} fill={D} /><circle cx={20} cy={10} r={11} fill={D} /><path d="M0,2C-24,-14 -17,-33 -7,-32C-2,-32 0,-27 0,-25C0,-27 2,-32 7,-32C17,-33 24,-14 0,2Z" fill="#fff" stroke={D} strokeWidth={5} /></g>;
  return <g><rect x={-27} y={-8} width={54} height={36} rx={6} fill={D} /><rect x={-31} y={-19} width={62} height={16} rx={6} fill={D} /><path d="M0,-19V28" stroke="#D8FFE6" strokeWidth={8} /><path d="M0,-20C-22,-38 -26,-18 0,-20C22,-38 26,-18 0,-20Z" stroke={D} strokeWidth={7} {...st} /></g>; };
const FS = 46; // label terpanjang (KENAPA ISTRI MASIH SEGAR) harus muat, semua fase ukuran sama
const One: React.FC<{p: Phase; f: number}> = ({p, f}) => {
  const i = f - p.from, o = clamp((f - (p.to - 6)) / 6), last = p.last ? 0 : o, sc = popS(i, 8), w = textW(p.label, FS) + 64, W = 92 + 10 + w, c = PH[p.id];
  if (i < 0 || f >= p.to) return null;
  return (
    <g transform={`translate(540,${BADGE_Y - ei(last) * 150}) scale(${Math.max(0.001, sc)})`} opacity={(1 - last) * clamp(i / 3 + 0.2)} fontFamily={FONT}>
      <rect x={-W / 2 - 10} y={-56} width={W + 20} height={112} rx={40} fill={c} opacity={0.2} style={{filter: 'blur(22px)'}} />
      <g transform={`translate(${-W / 2 + 46},0)`}><rect x={-46} y={-46} width={92} height={92} rx={26} fill={c} /><path d="M-34,-39H34" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} /><Icon k={p.mark} /></g>
      <g transform={`translate(${-W / 2 + 102},0)`}><rect y={-46} width={w} height={92} rx={31} fill="#15121A" opacity={0.94} /><rect x={1.5} y={-44.5} width={w - 3} height={89} rx={30} fill="none" stroke={c} strokeWidth={3} opacity={0.45} /><text x={w / 2} y={16.5} textAnchor="middle" fontWeight={800} fontSize={FS} fill="#fff">{p.label}</text></g>
    </g>
  );
};
export const PhaseBadge: React.FC<{f: number}> = ({f}) => <>{PHASES.map((p) => <One key={p.id} p={p} f={f} />)}</>;
