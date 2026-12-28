// KERTAS BERTALI ref-2: digantung tali + paku merah, jatuh dari atas lalu berayun teredam.
import React from 'react';
import {clamp, ei} from '../theme';
import {RedPin, VowNote} from '../illustrations/props';
export const PinnedNote: React.FC<{x: number; y: number; t: number; f: number; s?: number; len?: number; children?: React.ReactNode}> = ({x, y, t, f, s = 1, len = 190, children}) => {
  if (t <= 0) return null; const fall = clamp(t / 9), dy = (1 - ei(fall)) * -900, u = Math.max(0, t - 9), a = Math.exp(-u * 0.045) * Math.sin(u * 0.27) * 17 + Math.sin(f * 0.05) * 1.3, hit = u > 0 && u < 8 ? Math.sin((u / 8) * Math.PI) * 10 : 0;
  return <g transform={`translate(${x},${y + dy + hit}) rotate(${a}) scale(${s})`}><path d={`M0,0 L-112,${len} M0,0 L112,${len}`} stroke="#0A0B14" strokeWidth={9} strokeLinecap="round" opacity={0.6} /><path d={`M0,0 L-112,${len} M0,0 L112,${len}`} stroke="#E9DDC2" strokeWidth={4.6} strokeLinecap="round" /><g transform={`translate(0,${len + 98})`}>{children ?? <VowNote pin={false} />}{[-112, 112].map((q) => <circle key={q} cx={q} cy={-96} r={8} fill="#2B2438" stroke="#C9B68A" strokeWidth={4} />)}</g><RedPin s={1.5} /></g>;
};
