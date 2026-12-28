// MASKOT BATERAI BERTANGAN (komponen teknis, dilanjutkan): baterai horizontal ber-outline tinta tebal, dua tangan bersarung putih. Mentok 50%: persen = round(50 × frame / frame terakhir),
// lebar isi = persen × lebar casing (terisi setengah di akhir). Gradasi merah (0%) → oranye → kuning (50%). Lebar casing 226 px, pusat y 262. Tidak ikut kamera.
import React from 'react';
import {INK, clamp, io, lerp, rand} from '../theme';
import {FONT} from '../fonts';

export type BatGesture = 'idle' | 'wave' | 'cover' | 'stop';
type HandT = {x: number; y: number; a: number; s: 'tap' | 'open' | 'palm' | 'stop'; sq: number; el: [number, number]};
const W = 226, H = 108;
const tapU = (t: number, p: number, o: number) => { const u = (((t + o) % p) + p) % p; return u < 7 ? Math.sin((u / 7) * Math.PI) : 0; };

const target = (g: BatGesture, side: -1 | 1, t: number): HandT => {
  const idle: HandT = {x: side * (W / 2 + 7), y: 22 - (side < 0 ? tapU(t, 26, 0) + tapU(t, 26, 18) : tapU(t, 40, 9) + tapU(t, 40, 0)) * 13, a: side * (-20 + tapU(t, 26, side < 0 ? 0 : 9) * 9), s: 'tap', sq: 1, el: [side * (W / 2 + 52), -8]};
  if (g === 'wave' && side > 0) return {x: W / 2 + 62, y: -66, a: 14 + Math.sin(t * 0.55) * 24, s: 'open', sq: 1, el: [W / 2 + 58, 12]};
  if (g === 'cover') { const slap = t < 8 ? 0 : Math.max(0, 1 - (t - 8) / 6), peek = t > 40 ? Math.max(0, Math.sin((t - 40) * 0.09)) * 10 : 0; return {x: side * (33 + (side > 0 ? peek : 0)) - 4, y: -56 + slap * 7 + Math.sin(t * 0.12 + side) * 1.5, a: side * -10, s: 'palm', sq: 1 - slap * 0.1, el: [side * (W / 2 + 46), -96]}; }
  if (g === 'stop' && side > 0) { const p = t < 10 ? 0 : Math.max(0, 1 - (t - 10) / 8); return {x: W / 2 + 74 + p * 7, y: -20 + Math.sin(t * 0.14) * 1.5, a: 4 + Math.sin(t * 0.14) * 1.5, s: 'stop', sq: 1 - p * 0.12, el: [W / 2 + 50, 44]}; }
  return idle;
};

const Glove: React.FC<{h: HandT; side: number}> = ({h, side}) => {
  const fs: [number, number, number, number][] = h.s === 'open' ? [[-13, -10, -22, -36], [-1, -14, -1, -43], [11, -11, 20, -37], [-16 * side * -1 * -1, 4, -34 * side, -9]]
    : h.s === 'palm' ? [[-12, -10, -15, -36], [0, -12, 0, -40], [12, -10, 15, -36], [-15 * side, 4, -31 * side, -4]]
      : [[-12, 8, -14, 22], [0, 10, 0, 26], [12, 8, 14, 22]];
  if (h.s === 'stop') { // telapak penuh menghadap penonton: empat jari rapat + jempol
    const st: [number, number, number, number][] = [[-20, -14, -23, -46], [-7, -18, -8, -56], [7, -18, 8, -55], [20, -14, 22, -43], [-24, 8, -46, -8]];
    return <g transform={`translate(${h.x},${h.y}) rotate(${h.a}) scale(${2 - h.sq},${h.sq})`} strokeLinecap="round" fill="none">{st.map(([a, b, c, d], i) => <path key={i} d={`M${a},${b} L${c},${d}`} stroke={INK} strokeWidth={26} />)}<circle r={31} fill="#fff" stroke={INK} strokeWidth={7} />{st.map(([a, b, c, d], i) => <path key={i} d={`M${a},${b} L${c},${d}`} stroke="#fff" strokeWidth={13} />)}<circle r={25} fill="#fff" /><path d="M-14,2 q14,10 28,-4 M-12,14 q10,6 20,0" stroke="#CFD6E8" strokeWidth={4.5} /></g>;
  }
  return (
    <g transform={`translate(${h.x},${h.y}) rotate(${h.a}) scale(${2 - h.sq},${h.sq})`} strokeLinecap="round" fill="none">
      {fs.map(([a, b, c, d], i) => <path key={i} d={`M${a},${b} L${c},${d}`} stroke={INK} strokeWidth={24} />)}
      <circle r={20.5} fill="#fff" stroke={INK} strokeWidth={6.5} />
      {fs.map(([a, b, c, d], i) => <path key={i} d={`M${a},${b} L${c},${d}`} stroke="#fff" strokeWidth={12.5} />)}
      <path d="M-13,9 A17,17 0 0 0 13,9 Q0,17 -13,9Z" fill="#CFD6E8" stroke="none" />
      <path d="M-6,-6 v8 M1,-7 v9 M8,-6 v8" stroke="#B4BCD4" strokeWidth={3.2} />
    </g>
  );
};

export const BatteryMascot: React.FC<{f: number; pct: number; g?: BatGesture; gPrev?: BatGesture; gt?: number; x?: number; y?: number; s?: number}> = ({f, pct, g = 'idle', gPrev = 'idle', gt = 99, x = 540, y = 262, s = 1}) => {
  const p = clamp(pct), q = io(clamp(gt / 9));
  const m2 = (a: number[], b: number[], k: number) => a.map((v, i) => lerp(v, b[i], k)), RD = [244, 58, 72], OR = [255, 140, 46], YL = [255, 214, 64], col = p < 0.25 ? m2(RD, OR, p * 4) : m2(OR, YL, clamp((p - 0.25) * 4));
  const c = `rgb(${col.map(Math.round).join(',')})`;
  const mix = (side: -1 | 1): HandT => { const a = target(gPrev, side, f), b = target(g, side, g === 'idle' ? f : gt); return {x: lerp(a.x, b.x, q), y: lerp(a.y, b.y, q), a: lerp(a.a, b.a, q), s: q < 0.5 ? a.s : b.s, sq: b.sq, el: [lerp(a.el[0], b.el[0], q), lerp(a.el[1], b.el[1], q)]}; };
  const R = mix(1), L = mix(-1);
  const hit = g === 'cover' && gt >= 8 ? Math.max(0, 1 - (gt - 8) / 10) : 0;
  const rot = Math.sin(f * 0.07) * 1.3 + (g === 'wave' ? Math.sin(gt * 0.27) * 2.4 : 0) + (g === 'cover' ? Math.sin(gt * 0.5) * 0.8 : 0) + (g === 'stop' ? -2.5 * q : 0);
  const by = Math.sin(f * 0.09) * 2.5 + hit * 6;
  const arm = (side: -1 | 1, h: HandT) => { const d = `M${side * (W / 2 - 4)},14 Q${h.el[0]},${h.el[1]} ${h.x},${h.y}`; return <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={21} /><path d={d} stroke="#7E88B8" strokeWidth={9} /></g>; };
  const shut = g === 'cover' && q > 0.5, happy = g === 'wave' && q > 0.5, stern = g === 'stop' && q > 0.5;
  const blink = (f % 83) < 5 || rand(Math.floor(f / 83)) > 0.8 && (f % 83) > 8 && (f % 83) < 13;
  const ix = W - 38, fillW = Math.max(p > 0 ? 7 : 0, ix * p);
  return (
    <g transform={`translate(${x},${y + by}) rotate(${rot}) scale(${s})`} style={{filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.45))'}}>
      {g === 'cover' ? null : <>{arm(-1, L)}{arm(1, R)}</>}
      <rect x={W / 2 - 6} y={-23} width={24} height={46} rx={9} fill="#C9C2B0" stroke={INK} strokeWidth={8} />
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(${k * 34 - 4},${-H / 2 - 12})`}>
          <circle r={20} fill="#fff" stroke={INK} strokeWidth={7} />
          {shut ? <path d={k < 0 ? 'M-9,-6 L8,0 L-9,7' : 'M9,-6 L-8,0 L9,7'} stroke={INK} strokeWidth={5.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : happy ? <path d="M-10,3 Q0,-12 10,3" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
            : blink ? <path d="M-11,0 H11" stroke={INK} strokeWidth={6} strokeLinecap="round" /> : <g><circle cx={Math.sin(f * 0.031) * 6} cy={5} r={8.5} fill={INK} /><circle cx={Math.sin(f * 0.031) * 6 + 3} cy={2} r={2.8} fill="#fff" />{stern ? <path d={k < 0 ? 'M-24,-20 L14,-10' : 'M24,-20 L-14,-10'} stroke={INK} strokeWidth={8} strokeLinecap="round" /> : null}</g>}
        </g>
      ))}
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={27} fill="#D8D1BF" stroke={INK} strokeWidth={9} /><rect x={-W / 2 + 5} y={-H / 2 + 5} width={W - 14} height={H - 18} rx={22} fill="#F8F4E8" />
      <rect x={-ix / 2} y={-H / 2 + 17} width={ix} height={H - 36} rx={14} fill="#2A2F4A" stroke={INK} strokeWidth={7} />
      <clipPath id="batfill"><rect x={-ix / 2 + 3} y={-H / 2 + 20} width={ix - 6} height={H - 42} rx={11} /></clipPath>
      <linearGradient id="batgr" gradientUnits="userSpaceOnUse" x1={-ix / 2} x2={ix * 0.02} y1={0} y2={0}><stop offset="0" stopColor="#F43A48" /><stop offset="0.5" stopColor="#FF8C2E" /><stop offset="1" stopColor="#FFD640" /></linearGradient><g clipPath="url(#batfill)"><rect x={-ix / 2} y={-H / 2} width={fillW} height={H} fill={p < 0.06 ? c : 'url(#batgr)'} /><path d={`M0,${-H / 2} V${H / 2}`} stroke="#fff" strokeWidth={3} strokeDasharray="7 7" opacity={0.35} /><rect x={-ix / 2} y={-H / 2 + 22} width={fillW} height={13} fill="#fff" opacity={0.4} /><rect x={-ix / 2 + fillW - 6} y={-H / 2} width={6} height={H} fill="#fff" opacity={0.75} /></g>
      <text y={17} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={49} fill="#fff" stroke={INK} strokeWidth={11} paintOrder="stroke fill" strokeLinejoin="round">{Math.round(p * 100)}%</text>
      <path d={`M${-W / 2 + 22},${-H / 2 + 9} H${W / 2 - 66}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      {g === 'cover' ? <>{arm(-1, L)}{arm(1, R)}</> : null}
      <Glove h={L} side={-1} /><Glove h={R} side={1} />
      {g === 'cover' && q > 0.6 ? <path transform={`translate(${W / 2 + 14},${-44 + (gt % 40) * 0.9})`} opacity={1 - (gt % 40) / 40} d="M0,-14 C9,0 10,6 6,11 C3,14 -3,14 -6,11 C-10,6 -9,0 0,-14Z" fill="#A9E4FF" stroke={INK} strokeWidth={4.5} /> : null}
      {hit > 0 ? <g stroke="#FFD84D" strokeWidth={6} strokeLinecap="round" opacity={hit}><path d="M22,-104 v-17 M54,-96 l10,-14 M-10,-98 l-9,-14" /></g> : null}
    </g>
  );
};
