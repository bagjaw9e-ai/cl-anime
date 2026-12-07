// INFRASTRUKTUR TONE (teknis): tipe PTone, mixPT, Texture (tekstur per tone), HZ = garis lantai dunia.
// Tempat/panggung video ini ada di places/Stages.tsx (semua BARU).
import React from 'react';
import {useSid} from '../components/Phone';
import {mix} from '../theme';

export const HZ = 1250;
export type Tex = 'none' | 'dots' | 'scan' | 'rain' | 'grid' | 'bokeh';
export type PTone = {wallTop: string; wallBot: string; floorTop: string; floorBot: string; light: string; accent: string; dim: number; tex: Tex; texAmt: number; sat: number};
const T = (wallTop: string, wallBot: string, floorTop: string, floorBot: string, light: string, accent: string, dim = 0, tex: Tex = 'none', texAmt = 0, sat = 1): PTone =>
  ({wallTop, wallBot, floorTop, floorBot, light, accent, dim, tex, texAmt, sat});
export const mixPT = (a: PTone, b: PTone, k: number): PTone => k <= 0 ? a : k >= 1 ? b : ({
  wallTop: mix(a.wallTop, b.wallTop, k), wallBot: mix(a.wallBot, b.wallBot, k), floorTop: mix(a.floorTop, b.floorTop, k), floorBot: mix(a.floorBot, b.floorBot, k),
  light: mix(a.light, b.light, k), accent: mix(a.accent, b.accent, k), dim: a.dim + (b.dim - a.dim) * k, tex: k < 0.5 ? a.tex : b.tex,
  texAmt: k < 0.5 ? a.texAmt * (1 - k * 2) : b.texAmt * (k * 2 - 1), sat: a.sat + (b.sat - a.sat) * k,
});

/* ---------- blok dasar: dinding + lantai mengkilap + pantulan lampu + tekstur ---------- */
type Light = {x: number; y: number; r?: number; c?: string; op?: number};
export const Texture: React.FC<{tone: PTone; t: number}> = ({tone, t}) => {
  const a = tone.texAmt;
  if (a <= 0.01 || tone.tex === 'none') return null;
  const els: React.ReactNode[] = [];
  if (tone.tex === 'dots') for (let i = 0; i < 260; i++) {
    const x = ((Math.sin(i * 91.7) * 0.5 + 0.5) * 2880 - 900), y = ((Math.sin(i * 47.3) * 0.5 + 0.5) * 2800 - 400);
    els.push(<circle key={i} cx={x} cy={y} r={2 + (i % 3)} fill="#FFFFFF" opacity={0.05 + 0.05 * Math.sin(t * 0.3 + i)} />);
  }
  if (tone.tex === 'scan') for (let i = 0; i < 140; i++) els.push(<rect key={i} x={-900} y={-400 + i * 20} width={2880} height={3} fill="#000" opacity={0.22} />);
  if (tone.tex === 'grid') for (let i = 0; i < 40; i++) {
    els.push(<line key={`v${i}`} x1={-900 + i * 80} y1={-400} x2={-900 + i * 80} y2={2400} stroke="#FFFFFF" strokeWidth={1.5} opacity={0.05} />);
    els.push(<line key={`h${i}`} x1={-900} y1={-400 + i * 80} x2={1980} y2={-400 + i * 80} stroke="#FFFFFF" strokeWidth={1.5} opacity={0.05} />);
  }
  if (tone.tex === 'rain') for (let i = 0; i < 90; i++) {
    const x = (Math.sin(i * 77.1) * 0.5 + 0.5) * 2880 - 900, y0 = ((Math.sin(i * 13.3) * 0.5 + 0.5) * 2800 + t * 34) % 2800 - 400;
    els.push(<line key={i} x1={x} y1={y0} x2={x - 10} y2={y0 + 70} stroke="#BFD8FF" strokeWidth={2.5} opacity={0.22} />);
  }
  if (tone.tex === 'bokeh') for (let i = 0; i < 40; i++) {
    const x = (Math.sin(i * 33.1) * 0.5 + 0.5) * 2880 - 900, y = (Math.sin(i * 17.9) * 0.5 + 0.5) * 1500 - 200;
    els.push(<circle key={i} cx={x} cy={y + Math.sin(t * 0.02 + i) * 20} r={20 + (i % 5) * 12} fill={i % 2 ? tone.light : tone.accent} opacity={0.08} />);
  }
  return <g opacity={a}>{els}</g>;
};

/* ======================= HOOK 1: SUDUT KAMAR dengan stop kontak (stop kontak digambar pose unplugging_charger) ======================= */
