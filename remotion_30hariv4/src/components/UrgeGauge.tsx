// Widget ukur BARU: UrgeGauge (jarum "DORONGAN", v 0..1, boleh < 0 = di bawah garis NORMAL) dan BarMeter (DOPAMIN / FOKUS).
import React from 'react';
import {FONT} from '../fonts';
import {clamp, lerp} from '../theme';
const arc = (r: number, a0: number, a1: number) => { const p = (a: number) => [Math.cos((a * Math.PI) / 180) * r, Math.sin((a * Math.PI) / 180) * r]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0},${y0}A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1},${y1}`; };
export const UrgeGauge: React.FC<{x: number; y: number; s?: number; v: number; label?: string; normal?: boolean; o?: number}> = ({x, y, s = 1, v, label = 'DORONGAN', normal, o = 1}) => {
  const A0 = 165, A1 = 375, a = lerp(A0, A1, clamp(v, -0.08, 1.04)), seg = ['#49C97A', '#B9D14A', '#F6B53C', '#F0503F'];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o} fontFamily={FONT}>
      <rect x={-140} y={-134} width={280} height={232} rx={40} fill="#0D0B12" opacity={0.4} transform="translate(0,8)" /><rect x={-140} y={-134} width={280} height={232} rx={40} fill="#231F2B" /><path d="M-102,-131H102" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.16} />
      <g fill="none" strokeWidth={24}>{seg.map((c, i) => <path key={c} d={arc(88, A0 + i * 52.5 + 2, A0 + (i + 1) * 52.5 - 2)} stroke={c} opacity={v * 4 > i - 0.1 ? 1 : 0.35} />)}</g>
      {normal ? <g><path d={`M${Math.cos((A0 + 60) * Math.PI / 180) * 66},${Math.sin((A0 + 60) * Math.PI / 180) * 66}L${Math.cos((A0 + 60) * Math.PI / 180) * 118},${Math.sin((A0 + 60) * Math.PI / 180) * 118}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" /><rect x={-206} y={-128} width={124} height={40} rx={14} fill="#F7F2E7" /><text x={-144} y={-99} textAnchor="middle" fontWeight={800} fontSize={25} fill="#2A2430">NORMAL</text></g> : null}
      <g transform={`rotate(${a})`}><path d="M-12,-9L80,-3V3L-12,9Z" fill="#fff" /></g><circle r={17} fill="#fff" /><circle r={8} fill="#231F2B" />
      <rect x={-104} y={44} width={208} height={42} rx={18} fill="#F7F2E7" /><text y={74} textAnchor="middle" fontWeight={800} fontSize={29} fill="#2A2430">{label}</text>
    </g>
  );
};
export const BarMeter: React.FC<{x: number; y: number; w?: number; v: number; label: string; c: string; s?: number; warn?: number; pct?: boolean}> = ({x, y, w = 330, v, label, c, s = 1, warn = 0, pct}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} fontFamily={FONT}><rect x={-w / 2 - 22} y={-58} width={w + 44} height={116} rx={30} fill="#1E1A25" opacity={0.96} /><text x={-w / 2} y={-14} fontWeight={800} fontSize={32} fill="#fff">{label}</text>{pct ? <text x={w / 2} y={-12} textAnchor="end" fontWeight={900} fontSize={42} fill={c}>{`${Math.round(v * 100)}%`}</text> : null}
    <rect x={-w / 2} y={6} width={w} height={30} rx={15} fill="#3A3344" /><rect x={-w / 2} y={6} width={Math.max(30, w * clamp(v))} height={30} rx={15} fill={c} opacity={v > 0.01 ? 1 : 0} />{warn ? <rect x={-w / 2 + 2} y={8} width={w - 4} height={26} rx={13} fill="none" stroke="#FF4A3D" strokeWidth={6} opacity={warn} /> : null}</g>
);
export const Tag: React.FC<{x: number; y: number; label: string; c?: string; ink?: string; size?: number; a?: number; s?: number; o?: number}> = ({x, y, label, c = '#F7F2E7', ink = '#241C22', size = 32, a = 0, s = 1, o = 1}) => { const w = label.length * size * 0.71 + size * 1.3; return <g transform={`translate(${x},${y}) rotate(${a}) scale(${Math.max(0.001, s)})`} opacity={o}><rect x={-w / 2} y={-size * 0.86} width={w} height={size * 1.72} rx={size * 0.6} fill={c} /><text y={size * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size} fill={ink}>{label}</text></g>; };
