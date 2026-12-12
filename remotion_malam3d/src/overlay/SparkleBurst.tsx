// Ledakan sparkle 2D (bintang 4 sudut emas/putih + titik) — dipakai plat poin penting & pemisah transisi. lf = frame lokal sejak mulai.
import React from 'react';

const INK = '#1A1226';
const star = (r: number) => `M0 ${-r} L${r * 0.22} ${-r * 0.22} L${r} 0 L${r * 0.22} ${r * 0.22} L0 ${r} L${-r * 0.22} ${r * 0.22} L${-r} 0 L${-r * 0.22} ${-r * 0.22} Z`;
export const SparkleBurst: React.FC<{lf: number; cx: number; cy: number; radius?: number; n?: number; dur?: number; seed?: number; size?: number}> = ({lf, cx, cy, radius = 180, n = 8, dur = 16, seed = 0, size = 22}) => {
  if (lf < 0 || lf > dur) return null;
  const k = lf / dur;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {Array.from({length: n}, (_, i) => {
        const a = (i / n) * Math.PI * 2 + seed + Math.sin(i * 3.1 + seed) * 0.3;
        const d = radius * (0.35 + 0.75 * (1 - Math.pow(1 - k, 3))) * (0.75 + 0.35 * ((i * 7 + seed * 3) % 5) / 4);
        const s = size * (i % 3 === 0 ? 1.25 : 0.8) * Math.sin(Math.min(1, k * 1.15) * Math.PI);
        const col = i % 2 ? '#FFFFFF' : '#FFC23D';
        return (
          <g key={i} transform={`translate(${cx + Math.cos(a) * d} ${cy + Math.sin(a) * d * 0.75}) rotate(${k * 90 + i * 20})`}>
            {i % 4 === 3 ? <circle r={s * 0.28} fill={col} stroke={INK} strokeWidth={2} /> : <path d={star(Math.max(0, s))} fill={col} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />}
          </g>
        );
      })}
    </svg>
  );
};
