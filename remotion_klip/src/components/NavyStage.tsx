// Panggung navy ala referensi: gradasi #0E1420 -> #16202E, vignette, tekstur titik halftone samar (kiri bawah),
// glow marun samar (kanan bawah), partikel debu halus melayang.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {rand} from '../theme';
import {K} from '../klipTheme';

export const NavyStage: React.FC<{dim?: number; redGlow?: number}> = ({dim = 0, redGlow = 0.35}) => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${K.bg0} 0%, ${K.bg1} 55%, ${K.bg0} 100%)`}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <defs>
          <pattern id="ns-dots" width={14} height={14} patternUnits="userSpaceOnUse"><circle cx={7} cy={7} r={1.6} fill="#7F93AE" /></pattern>
          <radialGradient id="ns-dotmask-g" cx="0.1" cy="0.85" r="0.55"><stop offset="0" stopColor="#fff" stopOpacity={0.9} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient>
          <mask id="ns-dotmask"><rect width={1080} height={1920} fill="url(#ns-dotmask-g)" /></mask>
          <radialGradient id="ns-red" cx="0.95" cy="0.88" r="0.5"><stop offset="0" stopColor="#7A1E2A" stopOpacity={redGlow} /><stop offset="1" stopColor="#7A1E2A" stopOpacity={0} /></radialGradient>
          <radialGradient id="ns-top" cx="0.5" cy="0.3" r="0.55"><stop offset="0" stopColor="#2A3A52" stopOpacity={0.55} /><stop offset="1" stopColor="#2A3A52" stopOpacity={0} /></radialGradient>
          <radialGradient id="ns-vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.62} /></radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#ns-top)" />
        <rect width={1080} height={1920} fill="url(#ns-dots)" mask="url(#ns-dotmask)" opacity={0.16} />
        <rect width={1080} height={1920} fill="url(#ns-red)" />
        {Array.from({length: 46}).map((_, i) => {
          const x = (rand(i * 3.1) * 1080 + Math.sin(t * 0.21 + i) * 30 + t * (4 + rand(i) * 6)) % 1080;
          const y = (rand(i * 7.7) * 1920 - t * (8 + rand(i * 2.2) * 14) + 1920 * 4) % 1920;
          const r = 1 + rand(i * 5.3) * 2.2;
          return <circle key={i} cx={x} cy={y} r={r} fill="#D6E2F0" opacity={(0.1 + rand(i * 9.1) * 0.22) * (0.6 + 0.4 * Math.sin(t * 1.3 + i))} />;
        })}
        <rect width={1080} height={1920} fill="url(#ns-vig)" />
        {dim > 0 && <rect width={1080} height={1920} fill="#000" opacity={dim} />}
      </svg>
    </AbsoluteFill>
  );
};
