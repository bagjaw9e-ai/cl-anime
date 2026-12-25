// TEKS POIN PENTING 💬 (komponen teknis lama, posisi baru per kalimat): stiker label 84-88 px, SATU baris, layer PALING DEPAN, tidak ikut kamera.
// Masuk POP 0→1.15→1 + goyang (8 frame). Subtitle otomatis disembunyikan selama stiker tampil (subtitles.ts).
import React from 'react';
import {textW} from '../fonts';
import {STK, clamp, lerp} from '../theme';
import {keyAt} from '../subtitles';
import {StickerLabel} from '../illustrations/base';
export const KEY_POS: Record<number, {y: number; x?: number; rot: number}> = {
  1: {y: 1160, rot: -4}, 2: {y: 1186, rot: 3}, 4: {y: 1170, rot: -3}, 5: {y: 1200, rot: 3}, 8: {y: 480, rot: -3}, 10: {y: 1180, rot: 4}, 11: {y: 480, rot: -3}, 14: {y: 1190, rot: -4}, 15: {y: 1190, rot: 3},
  17: {y: 470, rot: -3}, 19: {y: 1180, rot: 3}, 20: {y: 1190, rot: -4}, 21: {y: 1190, rot: 3}, 22: {y: 430, rot: -3}, 23: {y: 1190, rot: -3}, 25: {y: 1190, rot: -4}, 26: {y: 520, rot: 3},
};
export const KeySticker: React.FC<{f: number}> = ({f}) => {
  const k = keyAt(f); if (!k) return null; const p = KEY_POS[k.beat], t = f - k.f0, size = Math.min(88, (860 / (textW(k.text, 84, 800) + 80)) * 84), out = clamp((k.f1 - f) / 4);
  const wob = t < 14 ? Math.sin(t * 1.15) * 5 * (1 - t / 14) : Math.sin(f * 0.09) * 0.8, sc = (t < 5 ? ((t + 1) / 5) * 1.15 : t < 8 ? lerp(1.15, 1, (t - 4) / 4) : 1) * (0.4 + 0.6 * out);
  return <g transform={`translate(${p.x ?? 540},${p.y}) rotate(${p.rot + wob}) scale(${sc})`} opacity={out}><StickerLabel text={k.text} size={size} color={STK[k.color]} rot={0} /></g>;
};
