// GLITCH 2D singkat (4-6 frame) di atas layer 3D: irisan horizontal bergeser + garis RGB tipis. CA utama tetap di PostFx (3D).
import React from 'react';

export const GlitchFx: React.FC<{lf: number; dur?: number; seed?: number}> = ({lf, dur = 5, seed = 0}) => {
  if (lf < 0 || lf >= dur) return null;
  const rnd = (i: number) => { const x = Math.sin((i + 1) * 91.7 + seed * 13.1 + lf * 7.7) * 43758.5; return x - Math.floor(x); };
  const k = 1 - lf / dur;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, pointerEvents: 'none', mixBlendMode: 'screen'}}>
      {Array.from({length: 6}, (_, i) => {
        const y = rnd(i) * 1920, h = 8 + rnd(i + 10) * 46, dx = (rnd(i + 20) - 0.5) * 120 * k;
        return <div key={i} style={{position: 'absolute', left: dx, top: y, width: 1080, height: h,
          background: i % 2 ? `rgba(255,60,140,${0.22 * k})` : `rgba(70,230,255,${0.22 * k})`}} />;
      })}
    </div>
  );
};
