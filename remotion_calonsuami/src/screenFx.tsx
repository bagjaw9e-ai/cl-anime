// efek layar (tidak ikut kamera): fokus cahaya (sisi lain diredupkan), vignette, grain, penggelapan atas/bawah untuk overlay UI.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useSid} from './components/Phone';

// FocusLight: area di sekitar (cx,cy) terang, sisanya diredupkan `dim`; warna spot opsional (lapisan screen lembut)
export const FocusLight: React.FC<{cx?: number; cy?: number; rx?: number; ry?: number; dim?: number; color?: string; spot?: number}> = ({
  cx = 540, cy = 900, rx = 520, ry = 640, dim = 0.5, color = '#FFE7C8', spot = 0.08,
}) => {
  const id = useSid('fl');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <defs>
        <radialGradient id={id} cx={cx} cy={cy} r={Math.max(rx, ry)} gradientUnits="userSpaceOnUse" gradientTransform={`translate(${cx},${cy}) scale(${rx / Math.max(rx, ry)},${ry / Math.max(rx, ry)}) translate(${-cx},${-cy})`}>
          <stop offset="0.35" stopColor="#04060A" stopOpacity={0} />
          <stop offset="1" stopColor="#04060A" stopOpacity={dim} />
        </radialGradient>
        <radialGradient id={`${id}s`} cx={cx} cy={cy} r={Math.max(rx, ry) * 0.7} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={color} stopOpacity={spot} /><stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill={`url(#${id})`} />
      <rect width={1080} height={1920} fill={`url(#${id}s)`} />
    </svg>
  );
};

// gradasi gelap atas (zona baterai+subtitle) & bawah (zona UI TikTok) supaya overlay terbaca, latar tetap terlihat
export const EdgeShade: React.FC<{top?: number; bottom?: number}> = ({top = 0.55, bottom = 0.6}) => (
  <AbsoluteFill style={{pointerEvents: 'none', background: `linear-gradient(180deg, rgba(4,6,10,${top}) 0px, rgba(4,6,10,${top * 0.6}) 300px, rgba(4,6,10,0) 520px, rgba(4,6,10,0) 1380px, rgba(4,6,10,${bottom * 0.6}) 1620px, rgba(4,6,10,${bottom}) 1920px)`}} />
);
