// HP BARU: layar blur (gumpalan warna lembut) + bar sensor hitam + badge "18+", glow pink. Varian telungkup (PhoneBack), kartu notif, badge.
import React, {useId} from 'react';
import {FONT} from '../fonts';
import {PINK, clamp} from '../theme';
import {Glow} from './light';
export const Badge18: React.FC<{x?: number; y?: number; r?: number}> = ({x = 0, y = 0, r = 26}) => <g transform={`translate(${x},${y})`}><circle r={r} fill="#fff" /><circle r={r * 0.86} fill="#E5243F" /><text y={r * 0.33} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={r * 0.92} fill="#fff">18+</text></g>;
/** isi 18+ = HANYA gumpalan warna blur, bar sensor, badge */
export const BlurFill: React.FC<{w: number; h: number; t: number; rx?: number; bar?: boolean; badge?: boolean}> = ({w, h, t, rx = 12, bar = true, badge = true}) => {
  const id = 'b' + useId().replace(/[^a-zA-Z0-9]/g, ''), m = Math.min(w, h), B: [number, number, number, string][] = [[0.3, 0.26, 0.6, '#FFB3D6'], [0.72, 0.42, 0.56, '#FF6FB0'], [0.34, 0.68, 0.62, '#B06BE8'], [0.74, 0.82, 0.5, '#FFA27C'], [0.12, 0.92, 0.42, '#6B4BD6']];
  return (
    <g transform={`translate(${-w / 2},${-h / 2})`}>
      <defs><clipPath id={id}><rect width={w} height={h} rx={rx} /></clipPath>{B.map((b, i) => <radialGradient key={i} id={`${id}${i}`}><stop offset="0" stopColor={b[3]} stopOpacity="0.95" /><stop offset="0.55" stopColor={b[3]} stopOpacity="0.5" /><stop offset="1" stopColor={b[3]} stopOpacity="0" /></radialGradient>)}</defs>
      <g clipPath={`url(#${id})`}><rect width={w} height={h} fill="#7B2C86" />{B.map((b, i) => <ellipse key={i} cx={w * b[0] + Math.sin(t * 0.09 + i * 2) * w * 0.05} cy={h * b[1] + Math.cos(t * 0.08 + i) * h * 0.03} rx={m * b[2]} ry={m * b[2] * 1.05} fill={`url(#${id}${i})`} />)}<path d={`M0,0H${w * 0.55}L${w * 0.2},${h}H0Z`} fill="#fff" opacity={0.08} /></g>
      {bar ? <rect x={w * 0.07} y={h * 0.44} width={w * 0.86} height={h * 0.12} rx={4} fill="#0B090D" /> : null}
      {badge ? <Badge18 x={w * 0.5} y={h * 0.72} r={Math.min(w * 0.22, h * 0.17)} /> : null}
    </g>
  );
};
export type PhoneProps = {x?: number; y?: number; w?: number; h?: number; a?: number; t: number; on?: number; glow?: number; children?: React.ReactNode; edge?: string; notif?: boolean};
export const BlurredPhone: React.FC<PhoneProps> = ({x = 0, y = 0, w = 118, h = 214, a = 0, t, on = 1, glow = 1, children, edge = '#3B3646'}) => {
  const id = 'p' + useId().replace(/[^a-zA-Z0-9]/g, ''), r = w * 0.15, b = w * 0.06;
  return (
    <g transform={`translate(${x},${y}) rotate(${a})`}>
      {glow > 0 ? <Glow id={id} r={h * 0.95} c={PINK.glow} o={0.5 * glow * on} /> : null}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={edge} /><rect x={-w / 2 + 2.5} y={-h / 2 + 2.5} width={w - 5} height={h - 5} rx={r - 2} fill="#15131A" />
      <g transform={`translate(0,0)`}>{children ?? (on > 0.02 ? <g opacity={clamp(on)}><BlurFill w={w - b * 2} h={h - b * 2} t={t} rx={r - b} /></g> : <path d={`M${-w * 0.3},${-h * 0.4}L${w * 0.1},${-h * 0.4}L${-w * 0.3},${h * 0.1}Z`} fill="#fff" opacity={0.06} />)}</g>
      <rect x={-w * 0.13} y={-h / 2 + b * 1.3} width={w * 0.26} height={w * 0.055} rx={w * 0.028} fill="#0A090C" />
    </g>
  );
};
export const PhoneBack: React.FC<{x?: number; y?: number; w?: number; h?: number; a?: number; flat?: number}> = ({x = 0, y = 0, w = 118, h = 214, a = 0, flat = 1}) => <g transform={`translate(${x},${y}) scale(1,${flat}) rotate(${a})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.15} fill="#5B5769" /><rect x={-w / 2 + 3} y={-h / 2 + 3} width={w - 6} height={h - 6} rx={w * 0.13} fill="#44404F" /><rect x={-w * 0.4} y={-h * 0.44} width={w * 0.34} height={w * 0.4} rx={w * 0.09} fill="#2C2935" /><circle cx={-w * 0.23} cy={-h * 0.44 + w * 0.12} r={w * 0.07} fill="#12101A" /><circle cx={-w * 0.23} cy={-h * 0.44 + w * 0.28} r={w * 0.07} fill="#12101A" /></g>;
/** kartu notifikasi 18+ (thumbnail blur + baris abu + badge) */
export const NotifCard: React.FC<{x: number; y: number; s?: number; t: number; o?: number; a?: number}> = ({x, y, s = 1, t, o = 1, a = 0}) => <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}><rect x={-150} y={-46} width={300} height={92} rx={24} fill="#F8F4F6" /><rect x={-150} y={20} width={300} height={26} rx={13} fill="#D8CFD6" opacity={0.6} /><rect x={-150} y={-46} width={300} height={84} rx={24} fill="#F8F4F6" /><g transform="translate(-104,-2)"><BlurFill w={66} h={62} t={t} rx={14} badge={false} /></g><rect x={-56} y={-24} width={104} height={15} rx={7} fill="#4B3F4C" /><rect x={-56} y={2} width={78} height={13} rx={6} fill="#B7A9B5" /><Badge18 x={106} y={-4} r={27} /></g>;
