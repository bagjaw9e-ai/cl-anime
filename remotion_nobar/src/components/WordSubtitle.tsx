// Satu kata putih di bawah subjek. Masuk cepat 4 frame: naik + membesar sedikit lewat ukuran akhir lalu pas. Di luar kamera (tidak ikut zoom/miring).
import React from 'react';
import {FONT} from '../fonts';
import {SUB_Y, subAt, subSize} from '../subtitles';
const S = [0.62, 0.94, 1.09, 1.03], Y = [30, 10, -3, 0], O = [0.55, 1, 1, 1];
export const WordSubtitle: React.FC<{f: number}> = ({f}) => {
  const s = subAt(f); if (!s) return null; const t = f - s.from, k = S[t] ?? 1, size = subSize(s.w);
  return (
    <g transform={`translate(540,${SUB_Y + (Y[t] ?? 0)}) scale(${k})`} opacity={O[t] ?? 1}>
      <text textAnchor="middle" y={size * 0.34} fontFamily={FONT} fontWeight={800} fontSize={size} fill="#FFFFFF" stroke="#140B0C" strokeWidth={13} strokeLinejoin="round" paintOrder="stroke" style={{filter: 'drop-shadow(0 6px 6px rgba(0,0,0,.6)) drop-shadow(0 0 26px rgba(0,0,0,.7))'}}>{s.w}</text>
    </g>
  );
};
