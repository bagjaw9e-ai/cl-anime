// PETIR CHARGE BARU: digambar ulang dengan animasi stroke-draw setiap ±1,5 dtk (45 frame):
// garis menelusuri bentuk petir (12 frame) -> isi menyala + kilau (6 frame) -> tahan -> memudar sebelum siklus berikutnya.
import React from 'react';

const BOLT = 'M 6 -22 L -11 3 L -1 3 L -6 22 L 12 -4 L 2 -4 Z';
const LEN = 150; // panjang keliling path (dibulatkan ke atas)
const cl = (v: number) => Math.max(0, Math.min(1, v));
export const BOLT_CYCLE = 45;

export const StrokeBolt: React.FC<{x: number; y: number; s?: number; f: number; color?: string}> = ({x, y, s = 1, f, color = '#FFE45C'}) => {
  const k = ((f % BOLT_CYCLE) + BOLT_CYCLE) % BOLT_CYCLE;
  const draw = 1 - Math.pow(1 - cl(k / 12), 2);           // stroke 0 -> 1
  const fill = cl((k - 10) / 6) * (1 - cl((k - 38) / 7));  // isi menyala, pudar di akhir siklus
  const glow = cl((k - 10) / 4) * (1 - cl((k - 16) / 10));  // kilau sesaat setelah selesai digambar
  const fade = 1 - 0.65 * cl((k - 38) / 7);
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 + 0.1 * glow)})`} opacity={fade}>
      <path d={BOLT} fill={color} opacity={0.35 * glow} transform="scale(1.6)" style={{filter: 'blur(4px)'}} />
      <path d={BOLT} fill={color} opacity={fill} />
      <path d={BOLT} fill="none" stroke="#0A0D12" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={LEN} strokeDashoffset={LEN * (1 - draw)} />
      <path d={BOLT} fill="none" stroke="#FFFFFF" strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={LEN} strokeDashoffset={LEN * (1 - draw)} />
    </g>
  );
};
