// PERABOT BARU yang disentuh karakter (dipakai di sheet pose dan di semua adegan). Origin = pinggul karakter saat berdiri (lantai y=+206), kecuali disebut lain.
import React from 'react';
import {INK, OUT} from '../theme';
import {S} from './base';

/** sofa baru: sandaran + dudukan (belakang karakter) dan bibir dudukan empuk (depan). dip = seberapa ambles */
export const SofaBack: React.FC<{w?: number}> = ({w = 760}) => (
  <g>
    <path d={`M${-w / 2 + 30},150 V-120 q0,-60 60,-60 H${w / 2 - 90} q60,0 60,60 V150Z`} fill="#3E7F7A" {...S} strokeWidth={OUT + 1} /><path d={`M${-w / 2 + 58},-120 q2,-34 36,-34 H${w / 2 - 94}`} stroke="#6DB3AC" strokeWidth={11} strokeLinecap="round" fill="none" />
    <path d={`M0,-172 V100`} stroke="#2B5D59" strokeWidth={9} strokeLinecap="round" />{[-w / 4, w / 4].map((x) => <g key={x}><circle cx={x} cy={-60} r={9} fill="#2B5D59" stroke={INK} strokeWidth={5} /><path d={`M${x - 46},-60 q23,12 36,2 M${x + 46},-60 q-23,12 -36,2`} stroke="#2B5D59" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
  </g>
);
export const SofaFront: React.FC<{w?: number; dip?: number}> = ({w = 760, dip = 1}) => (
  <g>
    <path d={`M${-w / 2 + 60},100 C${-w / 5},${98 + dip * 4} ${-150},${96 + dip * 30} 0,${98 + dip * 36} C150,${96 + dip * 30} ${w / 5},${98 + dip * 4} ${w / 2 - 60},100 V190 H${-w / 2 + 60}Z`} fill="#4C968F" {...S} strokeWidth={OUT + 1} /><path d={`M${-w / 2 + 84},118 H${-w / 2 + 230}`} stroke="#7CC4BC" strokeWidth={9} strokeLinecap="round" />
    <path d={`M${-w / 2 + 60},164 H${w / 2 - 60}`} stroke="#2B5D59" strokeWidth={8} />
    {[-1, 1].map((s) => <g key={s}><path d={`M${s * (w / 2 - 88)},194 V34 q0,-44 ${s * 44},-44 q${s * 48},0 ${s * 48},44 V194Z`} fill="#3E7F7A" {...S} strokeWidth={OUT + 1} /><path d={`M${s * (w / 2 - 66)},34 q2,-22 ${s * 22},-22`} stroke="#6DB3AC" strokeWidth={9} strokeLinecap="round" fill="none" /><path d={`M${s * (w / 2 - 50)},196 V212`} stroke={INK} strokeWidth={26} strokeLinecap="round" /></g>)}
  </g>
);
/** meja kerja (depan karakter): permukaan y≈0, menutupi kaki */
export const DeskFront: React.FC<{w?: number; dx?: number}> = ({w = 820, dx = 60}) => (
  <g transform={`translate(${dx},0)`}>
    <path d={`M${-w / 2 + 36},26 V204 H${-w / 2 + 210} V26Z`} fill="#6B4A33" {...S} /><path d={`M${-w / 2 + 36},112 H${-w / 2 + 210}`} stroke={INK} strokeWidth={6} />{[70, 156].map((y) => <path key={y} d={`M${-w / 2 + 104},${y} h38`} stroke="#E8B84B" strokeWidth={11} strokeLinecap="round" />)}
    <path d={`M${w / 2 - 74},26 V204 H${w / 2 - 36} V26Z`} fill="#6B4A33" {...S} /><path d={`M${-w / 2 + 210},30 H${w / 2 - 74} V78 H${-w / 2 + 210}Z`} fill="#4E3525" stroke={INK} strokeWidth={6} />
    <rect x={-w / 2} y={-10} width={w} height={40} rx={13} fill="#9A6D49" {...S} strokeWidth={OUT + 1} /><path d={`M${-w / 2 + 26},2 H${w / 2 - 120}`} stroke="#C4946A" strokeWidth={9} strokeLinecap="round" />
  </g>
);
/** meja taplak pengantin (depan), permukaan y≈-40 */
export const CakeTable: React.FC<{w?: number}> = ({w = 700}) => (
  <g>
    <path d={`M${-w / 2},-40 H${w / 2} L${w / 2 + 26},204 H${-w / 2 - 26}Z`} fill="#EDE3F4" {...S} strokeWidth={OUT + 1} />{Array.from({length: 8}, (_, i) => { const u = (i + 0.5) / 8, x = -w / 2 + w * u; return <path key={i} d={`M${x},30 Q${x + (u - 0.5) * 30},120 ${x + (u - 0.5) * 52},196`} stroke="#C9B9DA" strokeWidth={8} fill="none" strokeLinecap="round" />; })}
    <path d={`M${-w / 2 - 6},-40 H${w / 2 + 6} ${Array.from({length: 7}, () => `q${-(w + 12) / 14},62 ${-(w + 12) / 7},0`).join(' ')}Z`} fill="#FFFDF6" {...S} />{Array.from({length: 8}, (_, i) => <circle key={i} cx={-w / 2 - 6 + ((w + 12) / 7) * i} cy={-30} r={13} fill="#FF9DB8" stroke={INK} strokeWidth={5} />)}
  </g>
);
/** kasur tampak depan: papan kepala + bantal (di belakang), selimut (di depan badan, di bawah tangan) */
export const BedHead: React.FC<{w?: number; pillows?: number[]}> = ({w = 900, pillows = [-190, 190]}) => (
  <g>
    <path d={`M${-w / 2},150 V-430 q0,-70 70,-70 H${w / 2 - 70} q70,0 70,70 V150Z`} fill="#7A3B4E" {...S} strokeWidth={OUT + 1} /><path d={`M${-w / 2 + 40},120 V-412 q0,-46 46,-46 H${w / 2 - 86} q46,0 46,46 V120`} fill="#94505F" stroke="#5A2738" strokeWidth={7} /><path d={`M${-w / 2 + 70},-430 H${w / 2 - 200}`} stroke="#C07A86" strokeWidth={9} strokeLinecap="round" />
    <rect x={-w / 2 + 14} y={-262} width={w - 28} height={430} rx={34} fill="#D9D3E6" {...S} />
    {pillows.map((x) => <g key={x} transform={`translate(${x},-372) rotate(${x < 0 ? -3 : 3})`}><path d="M-190,-112 C-120,-140 120,-140 190,-112 C214,-60 214,62 190,118 C120,146 -120,146 -190,118 C-214,62 -214,-60 -190,-112Z" fill="#F4F0FA" {...S} strokeWidth={OUT + 1} /><path d="M-160,-92 C-110,-110 40,-112 96,-106" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" /><path d="M-176,96 C-110,120 110,120 176,96" stroke="#C9C1DC" strokeWidth={9} strokeLinecap="round" fill="none" /></g>)}
  </g>
);
export const BedBlanket: React.FC<{w?: number; f?: number; y?: number; humps?: number[]}> = ({w = 940, f = 0, y = -112, humps = [-190, 190]}) => {
  const b = Math.sin(f * 0.06) * 4, L = -w / 2, R = w / 2, m = humps.length > 1 ? 0 : humps[0];
  const top = humps.length > 1 ? `M${L},${y + 46} C${L + 60},${y + 6} ${humps[0] - 130},${y - 6 - b} ${humps[0]},${y - 6 - b} C${humps[0] + 130},${y - 6 - b} -50,${y + 26} 0,${y + 26} C50,${y + 26} ${humps[1] - 130},${y - 6 + b} ${humps[1]},${y - 6 + b} C${humps[1] + 130},${y - 6 + b} ${R - 60},${y + 6} ${R},${y + 46}` : `M${L},${y + 46} C${L + 60},${y + 6} ${m - 130},${y - 6 - b} ${m},${y - 6 - b} C${m + 130},${y - 6 - b} ${R - 60},${y + 6} ${R},${y + 46}`;
  return (
    <g>
      <path d={`${top} L${R + 34},300 H${L - 34}Z`} fill="#5B63B0" {...S} strokeWidth={OUT + 1} />
      <path d={`${top} L${R + 4},${y + 92} C${R - 70},${y + 62} ${m + 160},${y + 52} ${m + 10},${y + 66} C${m - 160},${y + 52} ${L + 70},${y + 62} ${L - 4},${y + 92}Z`} fill="#EAE6F6" {...S} />
      <g stroke="#444B94" strokeWidth={9} fill="none" strokeLinecap="round">{humps.map((h) => <path key={h} d={`M${h - 90},${y + 120} q30,60 10,150 M${h + 80},${y + 124} q-16,70 14,140 M${h - 10},${y + 160} q12,50 -4,100`} />)}</g><path d={`M${L + 60},${y + 118} q-22,60 -34,130`} stroke="#8189D6" strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
  );
};
/** tepi kasur tampak samping depan untuk duduk (dudukan y≈+92) */
export const BedEdge: React.FC<{w?: number}> = ({w = 820}) => (
  <g><rect x={-w / 2} y={96} width={w} height={76} rx={26} fill="#EAE6F6" {...S} strokeWidth={OUT + 1} /><path d={`M${-w / 2 + 6},128 C${-w / 4},150 ${w / 4},112 ${w / 2 - 6},134 V146 q0,22 -22,22 H${-w / 2 + 28} q-22,0 -22,-22Z`} fill="#5B63B0" stroke={INK} strokeWidth={6} /><path d={`M${-w / 2 + 34},112 H${w / 2 - 240}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" /><rect x={-w / 2 + 10} y={168} width={w - 20} height={34} rx={8} fill="#7A3B4E" {...S} /></g>
);
/** kusen pintu polos (lubang gelap/terang), pusat x=0, lantai y=206 */
export const DoorFrameP: React.FC<{w?: number; h?: number; hole?: string; children?: React.ReactNode; wood?: string}> = ({w = 400, h = 860, hole = '#0B1220', children, wood = '#8A5B3C'}) => (
  <g><rect x={-w / 2} y={206 - h} width={w} height={h} fill={hole} />{children}<path d={`M${-w / 2 - 22},206 V${184 - h} H${w / 2 + 22} V206`} fill="none" stroke={INK} strokeWidth={60} strokeLinejoin="round" /><path d={`M${-w / 2 - 22},206 V${184 - h} H${w / 2 + 22} V206`} fill="none" stroke={wood} strokeWidth={42} strokeLinejoin="round" /><path d={`M${-w / 2 - 32},196 V${174 - h} H${w / 2 - 40}`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.25} strokeLinecap="round" /></g>
);
/** panel kaca geser basah hujan */
export const GlassPanel: React.FC<{w?: number; h?: number; f: number; children?: React.ReactNode; id: string}> = ({w = 420, h = 900, f, children, id}) => (
  <g>
    <clipPath id={id}><rect x={-w / 2} y={206 - h} width={w} height={h} /></clipPath><rect x={-w / 2} y={206 - h} width={w} height={h} fill="#17305C" /><g clipPath={`url(#${id})`}>{children}<rect x={-w / 2} y={206 - h} width={w} height={h} fill="#8FC0FF" opacity={0.16} />
      <path d={`M${-w * 0.5},${206 - h * 0.35} L${w * 0.1},${206 - h} H${w * 0.28} L${-w * 0.5},${206 - h * 0.14}Z`} fill="#fff" opacity={0.1} />
      {Array.from({length: 16}, (_, i) => { const u = ((f * (0.5 + (i % 5) * 0.16) + i * 61) % 240) / 240, x = -w / 2 + ((i * 73) % 100) / 100 * w; return <g key={i} opacity={0.75}><path d={`M${x},${206 - h + u * h - 70} V${206 - h + u * h}`} stroke="#CFE6FF" strokeWidth={3.5} opacity={0.4} strokeLinecap="round" /><circle cx={x} cy={206 - h + u * h} r={6 + (i % 3)} fill="#DCEEFF" /></g>; })}</g>
    <rect x={-w / 2} y={206 - h} width={w} height={h} fill="none" stroke={INK} strokeWidth={36} /><rect x={-w / 2} y={206 - h} width={w} height={h} fill="none" stroke="#C9D3E6" strokeWidth={18} />
  </g>
);
