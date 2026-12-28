// KARTU UI ref-2: kertas/panel bersih tanpa outline tinta, sudut membulat, bayangan lembut, label mono kecil di pojok. CardFly = masuk/keluar dengan motion blur dari atas/samping.
import React from 'react';
import {MONO} from '../fonts';
import {UI, clamp, eo, ei} from '../theme';
import {useUid} from '../illustrations/base';
import {censor} from '../utils/censor';
export const MonoTag: React.FC<{x: number; y: number; children: string; c?: string; size?: number; anchor?: 'start' | 'end' | 'middle'; w?: number}> = ({x, y, children, c = UI.sub, size = 17, anchor = 'start', w = 700}) => <text x={x} y={y} fontFamily={MONO} fontWeight={w} fontSize={size} letterSpacing={0.6} fill={c} textAnchor={anchor}>{censor(children)}</text>;
export const Sh: React.FC<{w: number; h: number; r?: number; o?: number}> = ({w, h, r = 24, o = 0.5}) => <><rect x={-w / 2 + 4} y={-h / 2 + 26} width={w - 8} height={h - 8} rx={r} fill="#010208" opacity={o} style={{filter: 'blur(22px)'}} /><rect x={-w / 2} y={-h / 2 + 5} width={w} height={h} rx={r} fill="#010208" opacity={o * 0.6} style={{filter: 'blur(5px)'}} /></>;
/** badan kartu; dark = panel gelap ala peta titik ref-2 */
export const UICard: React.FC<{w: number; h: number; tag?: string; tagR?: string; dark?: boolean; r?: number; children?: React.ReactNode; bg?: string; glow?: string}> = ({w, h, tag = 'ILUSTRASI · CONTOH FIKTIF', tagR, dark, r = 24, children, bg, glow}) => { const id = useUid('uc'); return (
  <g>{glow ? <rect x={-w / 2 - 12} y={-h / 2 - 12} width={w + 24} height={h + 24} rx={r + 12} fill={glow} opacity={0.42} style={{filter: 'blur(26px)'}} /> : null}<Sh w={w} h={h} r={r} /><clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} /></clipPath><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={bg ?? (dark ? '#111A2C' : UI.paper)} /><rect x={-w / 2 + 1.5} y={-h / 2 + 1.5} width={w - 3} height={h - 3} rx={r - 1.5} fill="none" stroke={dark ? '#33435F' : '#FFFFFF'} strokeWidth={3} />
    <g clipPath={`url(#${id})`}>{children}</g>{tag ? <MonoTag x={-w / 2 + 24} y={h / 2 - 17} c={dark ? '#6F83A8' : '#9AA3B4'}>{tag}</MonoTag> : null}{tagR ? <MonoTag x={w / 2 - 24} y={h / 2 - 17} c={dark ? '#6F83A8' : '#9AA3B4'} anchor="end">{tagR}</MonoTag> : null}</g>); };
/** masuk (t dari 0) dan keluar (out turun ke 0) dengan motion blur searah gerak */
export const CardFly: React.FC<{t: number; out?: number; from?: [number, number]; to?: [number, number]; x: number; y: number; s?: number; rot?: number; r0?: number; d?: number; children: React.ReactNode}> = ({t, out = 99, from = [0, -900], to = [700, -60], x, y, s = 1, rot = 0, r0 = 10, d = 13, children}) => {
  const id = useUid('cf'); if (t <= 0 || out <= 0) return null;
  const a = 1 - eo(t / d), b = out < 9 ? ei(1 - out / 9) : 0, v = a > 0 ? 3 * Math.pow(1 - clamp(t / d), 2) / d : 0, vb = out < 9 ? (3 * Math.pow(1 - out / 9, 2)) / 9 : 0, bx = Math.abs(from[0]) * v * 0.55 + Math.abs(to[0]) * vb * 0.55, by = Math.abs(from[1]) * v * 0.55 + Math.abs(to[1]) * vb * 0.55, bl = bx + by > 1.2;
  return <g transform={`translate(${x + from[0] * a + to[0] * b},${y + from[1] * a + to[1] * b}) rotate(${rot + r0 * a - r0 * b}) scale(${s})`}>{bl ? <filter id={id} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={`${Math.min(46, bx).toFixed(1)} ${Math.min(46, by).toFixed(1)}`} /></filter> : null}<g filter={bl ? `url(#${id})` : undefined}>{children}</g></g>;
};
