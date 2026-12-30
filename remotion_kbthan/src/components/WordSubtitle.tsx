// Satu kata putih di bawah subjek. Masuk cepat 4 frame: naik + membesar sedikit lewat ukuran akhir lalu pas. Di luar kamera (tidak ikut zoom/miring).
import React from 'react';
import {FONT} from '../fonts';
import {SUB_Y, subAt, subSize} from '../subtitles';
const S = [0.62, 0.94, 1.09, 1.03], Y = [30, 10, -3, 0], O = [0.55, 1, 1, 1];
export const WordSubtitle: React.FC<{f: number}> = ({f}) => {
  const s = subAt(f); if (!s) return null; const t = f - s.from, k = S[t] ?? 1, size = subSize(s.w);
  return (
    <g transform={`translate(540,${SUB_Y + (Y[t] ?? 0)}) scale(${k})`} opacity={O[t] ?? 1}>
      <text textAnchor="middle" y={size * 0.34} fontFamily={FONT} fontWeight={800} fontSize={size} fill="#FFFFFF" style={{filter: 'drop-shadow(0 5px 5px rgba(0,0,0,.6)) drop-shadow(0 0 22px rgba(0,0,0,.55))'}}>{s.w}</text>
    </g>
  );
};
