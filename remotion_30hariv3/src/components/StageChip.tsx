// CHIP KONTEKS ala ref-1 (di atas panggung, ikut kamera = bagian dunia): teks putih kapital kecil berspasi lebar + garis bawah tipis
// + titik kuning kecil; masuk = huruf diketik cepat + garis memanjang, keluar = pudar. Dipakai di SVG dunia (koordinat panggung).
import React from 'react';
import {FONT} from '../fonts';

const cl = (v: number) => Math.max(0, Math.min(1, v));
export const StageChip: React.FC<{x: number; y: number; text: string; t: number; dur?: number; s?: number}> = ({x, y, text, t, dur = 999, s = 1}) => {
  const n = Math.round(cl(t / Math.max(6, text.length * 0.7)) * text.length);
  const line = 1 - Math.pow(1 - cl((t - 2) / 10), 3);
  const o = cl(t / 3) * cl((dur - t) / 6);
  const w = text.length * 17 + 20;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={-w / 2 - 18} y={-30} width={w + 36} height={46} rx={8} fill="#000" opacity={0.25} />
      <circle cx={-w / 2 - 4} cy={-7} r={5} fill="#FFD23F" style={{filter: 'drop-shadow(0 0 6px #FFD23F)'}} opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 0.15))} />
      <text x={6} y={0} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} letterSpacing={4} fill="#F2F4F8">{text.slice(0, n)}</text>
      <rect x={-w / 2 + 6 + (w - 12) * (1 - line) / 2} y={9} width={(w - 12) * line} height={2} fill="#F2F4F8" opacity={0.45} />
    </g>
  );
};
