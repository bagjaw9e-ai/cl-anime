// TEKS POIN PENTING 💬: gaya stiker label, 84 px, satu baris, layer PALING DEPAN, tidak ikut kamera. POP 0→1.15→1 + goyang (8 frame); COUNT untuk angka;
// 'drop' = stiker itu sendiri yang jatuh menimpa kepala (kalimat 10); 'settle' = mengecil jadi stiker di atas kepala (kalimat 21).
import React from 'react';
import {textW} from '../fonts';
import {STK, clamp, io, lerp} from '../theme';
import {keyAt} from '../subtitles';
import {W} from '../timeline';
import {StickerLabel} from '../illustrations/props';

type KP = {y: number; x?: number; rot?: number; mode?: 'pop' | 'drop' | 'settle'; to?: [number, number, number]};
export const KEY_POS: Record<number, KP> = {1: {y: 1130, rot: -4}, 2: {y: 1150, rot: 3}, 3: {y: 812, rot: -3}, 4: {y: 1150, rot: 3}, 5: {y: 1196, rot: -4}, 6: {y: 700, rot: 4}, 9: {y: 470, rot: -3}, 10: {y: 512, rot: -5, mode: 'drop'},
  12: {y: 1180, rot: -4}, 13: {y: 1236, rot: 3}, 14: {y: 1180, rot: -3}, 15: {y: 1236, rot: 3}, 16: {y: 1228, rot: -3}, 18: {y: 1180, rot: 3}, 19: {y: 1200, rot: -3}, 20: {y: 1190, rot: 4}, 21: {y: 505, rot: -3, mode: 'settle', to: [470, 511, 0.69]}};
export const KeySticker: React.FC<{f: number}> = ({f}) => {
  const k = keyAt(f); if (!k) return null; const p = KEY_POS[k.beat], t = f - k.f0, col = STK[k.color];
  let text = k.text; if (k.count) { const n = [W(13, 'tiga'), W(13, 'dua')].findIndex((q) => f >= q); text = `RONDE ${n === 0 ? 3 : n === 1 ? 2 : 1}`; }
  const size = Math.min(88, (850 / (textW(text, 84, 800) + 84)) * 84), out = p.mode === 'settle' ? 1 : clamp((k.f1 - f) / 4), x = p.x ?? 540;
  if (p.mode === 'drop') { const u = clamp(t / 6), sq = t > 5 && t < 13 ? Math.sin(((t - 5) / 8) * Math.PI) * 0.12 : 0; return <g transform={`translate(${x + clamp((t - 6) / 8) * 14},${lerp(-160, p.y, u * u) + sq * 60}) rotate(${(p.rot ?? 0) + clamp((t - 6) / 8) * 9}) scale(${1 + sq},${1 - sq})`}><StickerLabel text={text} size={size} color={col} rot={0} /></g>; }
  const bump = k.count ? [W(13, 'tiga'), W(13, 'dua')].reduce((v, q) => f >= q && f < q + 8 ? 1 + 0.16 * Math.sin(((f - q) / 8) * Math.PI) : v, 1) : 1;
  const st = p.mode === 'settle' ? io(clamp((t - 11) / 11)) : 0, wob = t < 14 ? Math.sin(t * 1.15) * 5 * (1 - t / 14) : Math.sin(f * 0.09) * 0.8, sc = (t < 5 ? (t + 1) / 5 * 1.15 : t < 8 ? lerp(1.15, 1, (t - 4) / 4) : 1) * bump * lerp(1, p.to?.[2] ?? 1, st) * (0.4 + 0.6 * out);
  return <g transform={`translate(${lerp(x, p.to?.[0] ?? x, st)},${lerp(p.y, p.to?.[1] ?? p.y, st)}) rotate(${(p.rot ?? -3) + wob}) scale(${sc})`} opacity={out}><StickerLabel text={text} size={size} color={col} rot={0} /></g>;
};
