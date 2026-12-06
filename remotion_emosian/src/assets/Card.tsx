// KARTU / MOCKUP ala ref-2 (BARU): sudut membulat, miring sedikit, bayangan lembut besar, idle float, opsi selotip ("ditempel"),
// chrome browser (titik merah-kuning-hijau + URL bar), label mono kapital di pill gelap, cap karet, kilat "difoto".
import React from 'react';
import {useSid} from '../components/Phone';

export const MONO = 'DejaVu Sans Mono, Menlo, monospace';
export type CardVariant = 'paper' | 'dark' | 'glass';
const BG: Record<CardVariant, string> = {paper: '#F6F3EC', dark: '#131824', glass: '#1B2233'};

export const Card: React.FC<{w: number; h: number; t: number; tilt?: number; variant?: CardVariant; tape?: boolean; float?: number; r?: number;
  label?: string; border?: string; children?: React.ReactNode}> = ({w, h, t, tilt = -2, variant = 'paper', tape, float = 1, r = 16, label, border, children}) => {
  const id = useSid('cd');
  const fy = Math.sin(t * 0.05) * 6 * float, ft = Math.sin(t * 0.031) * 0.6 * float;
  return (
    <g transform={`translate(0,${fy}) rotate(${tilt + ft})`}>
      <defs>
        <filter id={`${id}s`} x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation={22} /></filter>
        <clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} /></clipPath>
      </defs>
      <rect x={-w / 2 + 10} y={-h / 2 + 26} width={w} height={h} rx={r} fill="#000" opacity={0.5} filter={`url(#${id}s)`} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={BG[variant]} stroke={border ?? (variant === 'paper' ? '#E2DDD2' : '#2E3850')} strokeWidth={2} />
      <g clipPath={`url(#${id}c)`}>{children}</g>
      {label && (
        <g transform={`translate(${-w / 2 + 18},${h / 2 - 18})`}>
          <rect x={0} y={-30} width={label.length * 11.5 + 24} height={30} rx={6} fill="#0B0F17" opacity={0.86} />
          <text x={12} y={-10} fontFamily={MONO} fontWeight={700} fontSize={16} fill="#9AA3B5" letterSpacing={1.5}>{label}</text>
        </g>
      )}
      {tape && [-1, 1].map((sd) => (
        <rect key={sd} x={sd * (w / 2 - 40) - 50} y={-h / 2 - 16} width={100} height={34} fill="#F2E7B8" opacity={0.8} transform={`rotate(${sd * 28},${sd * (w / 2 - 40)},${-h / 2})`} />
      ))}
    </g>
  );
};

// chrome browser ala ref-2 (di dalam kartu, y atas = -h/2)
export const BrowserBar: React.FC<{w: number; top: number; url: string; dark?: boolean}> = ({w, top, url, dark}) => (
  <g>
    <rect x={-w / 2} y={top} width={w} height={54} fill={dark ? '#1E2536' : '#ECE8E0'} />
    {['#FF5F57', '#FEBC2E', '#28C840'].map((c, i) => <circle key={c} cx={-w / 2 + 26 + i * 24} cy={top + 27} r={8} fill={c} />)}
    <rect x={-w / 2 + 110} y={top + 11} width={w - 136} height={32} rx={16} fill={dark ? '#131824' : '#FFFFFF'} />
    <path d={`M ${-w / 2 + 128} ${top + 24} l 0 -3 a 5 5 0 0 1 10 0 l 0 3 M ${-w / 2 + 125} ${top + 24} h 16 v 10 h -16 Z`} stroke={dark ? '#8A90A0' : '#6A707E'} strokeWidth={2} fill="none" />
    <text x={-w / 2 + 152} y={top + 34} fontFamily="Poppins" fontWeight={600} fontSize={18} fill={dark ? '#C9CED8' : '#2A2E38'}>{url}</text>
  </g>
);

// cap karet bulat (masuk: k 0..1 = turun dari atas besar lalu "jedug")
export const StampTd: React.FC<{text: string; k?: number; color?: string; r?: number; rot?: number}> = ({text, k = 1, color = '#D9263A', r = 92, rot = -14}) => {
  if (k <= 0) return null;
  const s = k < 0.6 ? 1.9 - (k / 0.6) * 0.9 : 1 + Math.sin(((k - 0.6) / 0.4) * Math.PI) * 0.06;
  return (
    <g transform={`rotate(${rot}) scale(${s})`} opacity={Math.min(1, k * 2.5) * 0.92}>
      <circle r={r} fill="none" stroke={color} strokeWidth={9} />
      <circle r={r - 16} fill="none" stroke={color} strokeWidth={3} />
      <text y={r * 0.17} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={r * (text.length > 5 ? 0.36 : 0.46)} fill={color} letterSpacing={3}>{text}</text>
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={Math.cos(i * 1.7) * r * 0.7} cy={Math.sin(i * 2.3) * r * 0.62} r={3} fill="#F6F3EC" opacity={0.7} />)}
    </g>
  );
};

// kilat "difoto": bingkai putih + flash (k 0..1, puncak di awal)
export const PhotoFlash: React.FC<{k: number; w?: number; h?: number}> = ({k, w = 1080, h = 1920}) => {
  if (k <= 0 || k >= 1) return null;
  const a = k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85;
  return <rect x={0} y={0} width={w} height={h} fill="#FFFFFF" opacity={a * 0.85} />;
};

export const Checkbox: React.FC<{x: number; y: number; on: number; s?: number}> = ({x, y, on, s = 34}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={6} fill="none" stroke="#2A2E38" strokeWidth={4} />
    {on > 0 && <path d={`M ${-s * 0.32} 0 L ${-s * 0.06} ${s * 0.28} L ${s * 0.48} ${-s * 0.42}`} stroke="#1F9E6E" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round"
      strokeDasharray={120} strokeDashoffset={120 * (1 - Math.min(1, on))} />}
  </g>
);
