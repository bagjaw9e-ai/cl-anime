// Komponen TEKNIS yang boleh dipakai ulang: teks tebal ber-outline, stiker label, ledakan komik. Semua teks lewat sensor kata.
import React, {useId} from 'react';
import {FONT, MONO, textW} from '../fonts';
import {INK, OUT, STK, clamp, popS, rand} from '../theme';
import {censor} from '../utils/censor';
export const useUid = (p: string) => p + useId().replace(/[^a-zA-Z0-9]/g, '');
export const S = {stroke: INK, strokeWidth: OUT, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/* ---------- teks tebal ber-outline ---------- */
export const Txt: React.FC<{x?: number; y?: number; size: number; fill?: string; w?: number; anchor?: 'middle' | 'start' | 'end'; ink?: number; mono?: boolean; children: string}> = ({x = 0, y = 0, size, fill = '#111', w = 800, anchor = 'middle', ink = 0, mono, children}) => (
  <text x={x} y={y + size * 0.35} textAnchor={anchor} fontFamily={mono ? MONO : FONT} fontWeight={w} fontSize={size} fill={fill} stroke={ink ? INK : undefined} strokeWidth={ink || undefined} paintOrder="stroke fill" strokeLinejoin="round">{censor(children)}</text>
);

/* ---------- stiker label ala referensi: kotak rounded berwarna, outline gelap tebal, bayangan keras, miring ---------- */
export const stickerW = (text: string, size: number) => textW(censor(text), size, 800) + size * 0.95;
export const StickerLabel: React.FC<{text: string; x?: number; y?: number; size?: number; color?: string; rot?: number; t?: number; strike?: number; fill?: string; o?: number}> = ({text, x = 0, y = 0, size = 44, color = STK.biru, rot = -3, t = 99, strike = 0, fill = '#111', o = 1}) => {
  const w = stickerW(text, size), h = size * 1.62, k = popS(t), wob = t < 14 ? Math.sin(t * 1.1) * 4 * (1 - t / 14) : 0;
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot + wob}) scale(${k})`} opacity={o}>
      <rect x={-w / 2 + 5} y={-h / 2 + 9} width={w} height={h} rx={size * 0.24} fill={INK} opacity={0.75} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={size * 0.24} fill={color} stroke={INK} strokeWidth={Math.max(6, size * 0.13)} />
      <path d={`M${-w / 2 + size * 0.27},${-h / 2 + size * 0.15} H${w / 2 - size * 0.9}`} stroke="#fff" strokeWidth={size * 0.1} strokeLinecap="round" opacity={0.55} />
      <Txt size={size} fill={fill}>{text}</Txt>
      {strike > 0 ? <g strokeLinecap="round" fill="none">{[[-1, 1], [1, -1]].map(([a], i) => {
        const p = clamp(strike * 2 - i), x0 = -w * 0.46, y0 = a * h * 0.5;
        return p > 0 ? <g key={i}><path d={`M${x0},${y0} L${x0 + w * 0.92 * p},${y0 - 2 * y0 * p}`} stroke={INK} strokeWidth={size * 0.27} /><path d={`M${x0},${y0} L${x0 + w * 0.92 * p},${y0 - 2 * y0 * p}`} stroke="#FF3B47" strokeWidth={size * 0.15} /></g> : null;
      })}</g> : null}
    </g>
  );
};

/* ---------- ledakan komik ---------- */
export const ComicBurst: React.FC<{x?: number; y?: number; r?: number; color?: string; text?: string; size?: number; t?: number; rot?: number}> = ({x = 0, y = 0, r = 90, color = STK.kuning, text, size = 44, t = 99, rot = -6}) => {
  const n = 13, k = popS(t); let d = '';
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2, q = i % 2 ? 0.72 : 1 + (rand(i * 3.1) - 0.5) * 0.22; d += `${i ? 'L' : 'M'}${(Math.cos(a) * r * 1.35 * q).toFixed(1)},${(Math.sin(a) * r * q).toFixed(1)}`; }
  return k <= 0 ? null : <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}><path d={d + 'Z'} fill={INK} transform="translate(5,8)" opacity={0.7} /><path d={d + 'Z'} fill={color} {...S} />{text ? <Txt size={size}>{text}</Txt> : null}</g>;
};

