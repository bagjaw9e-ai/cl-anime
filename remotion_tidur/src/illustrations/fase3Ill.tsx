// Ilustrasi FASE 3 (semua BARU): sinar biru layar mendorong ikon bulan menjauh, piramida kebutuhan dengan HP 18+ menyelip
// ke lantai dasar, gunting besar.
import React from 'react';
import {HandsetTd} from '../assets/HandsetTd';
import {GlowTd, Label, cl, sm} from './common';

/* ---------- SINAR BIRU LAYAR MENDORONG BULAN (k 0..1 = bulan terdorong menjauh & mengecil) ---------- */
export const MoonPushed: React.FC<{t: number; k?: number}> = ({t, k = 0}) => {
  const p = sm(k);
  const mx = 120 + p * 200, my = -150 - p * 90, ms = 1 - p * 0.45;
  return (
    <g>
      <g transform="translate(-220,120) rotate(-28)"><HandsetTd t={t} w={110} h={214} mode="search" glow={1} color="#7FB8FF" /></g>
      {/* sinar biru bergelombang */}
      {[0, 1, 2, 3].map((i) => {
        const ph = (t / 26 + i / 4) % 1;
        const x = -170 + ph * (mx + 170 - 60 * ms), y = 60 + ph * (my - 60);
        return <GlowTd key={i} r={10}><path d={`M ${x} ${y - 46} q 26 46 0 92`} stroke="#6FB4FF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={Math.sin(ph * Math.PI)} /></GlowTd>;
      })}
      <path d={`M -160 70 L ${mx - 40} ${my - 70} L ${mx - 40} ${my + 70} Z`} fill="#6FB4FF" opacity={0.1} />
      <g transform={`translate(${mx},${my}) scale(${ms}) rotate(${Math.sin(t * 0.08) * 6 + p * 20})`}>
        <circle r={110} fill="#FFE7A6" opacity={0.15} />
        <GlowTd r={12}><path d="M 30 -80 A 84 84 0 1 0 30 80 A 66 66 0 1 1 30 -80 Z" fill="#FFE7A6" /></GlowTd>
        {[0, 1, 2].map((i) => {
          const ph = (t / 60 + i / 3) % 1;
          return <text key={i} x={60 + ph * 50} y={-60 - ph * 60} fontFamily="Poppins" fontWeight={800} fontSize={30 + ph * 14} fill="#FFE7A6" opacity={Math.sin(ph * Math.PI) * (1 - p)}>z</text>;
        })}
      </g>
    </g>
  );
};

/* ---------- PIRAMIDA KEBUTUHAN: HP 18+ menyelip ke lantai dasar (k 0..1) ---------- */
const TIERS = ['AKTUALISASI DIRI', 'PENGHARGAAN', 'RASA AMAN', 'MAKAN · MINUM · TIDUR'];
export const NeedsPyramid: React.FC<{t: number; k?: number}> = ({t, k = 0}) => {
  const p = sm(k);
  const H = 130, top = -260;
  const gap = p * 120;
  return (
    <g>
      {TIERS.map((txt, i) => {
        const y0 = top + i * H, y1 = y0 + H - 8;
        const w0 = 70 + i * 110, w1 = 70 + (i + 1) * 110;
        const base = i === 3;
        const shift = base ? gap / 2 : 0;
        const col = ['#3A4A7A', '#4A5A8A', '#5A6A9A', '#C9A24A'][i];
        if (!base) return (
          <g key={i}>
            <path d={`M ${-w0} ${y0} L ${w0} ${y0} L ${w1} ${y1} L ${-w1} ${y1} Z`} fill={col} stroke="#8FA4D8" strokeWidth={3} />
            <Label y={(y0 + y1) / 2 + 9} text={txt} size={26} fill="#E8ECF4" ls={0.06} />
          </g>
        );
        return (
          <g key={i}>
            {/* lantai dasar terbelah dua, celah diisi HP 18+ */}
            <path d={`M ${-w0 - shift} ${y0} L ${-shift} ${y0} L ${-shift} ${y1} L ${-w1 - shift} ${y1} Z`} fill={col} stroke="#FFE7A6" strokeWidth={3} />
            <path d={`M ${shift} ${y0} L ${w0 + shift} ${y0} L ${w1 + shift} ${y1} L ${shift} ${y1} Z`} fill={col} stroke="#FFE7A6" strokeWidth={3} />
            <Label x={-w0 / 2 - shift - 10} y={(y0 + y1) / 2 + 9} text="MAKAN · MINUM" size={22} fill="#1A1E2A" ls={0.04} />
            <Label x={w0 / 2 + shift + 10} y={(y0 + y1) / 2 + 9} text="TIDUR" size={24} fill="#1A1E2A" ls={0.06} />
            <g transform={`translate(0,${(y0 + y1) / 2 - (1 - p) * 420}) rotate(${(1 - p) * -25})`} opacity={cl(k * 4)}>
              <circle r={120} fill="#FF5FA2" opacity={0.18 + 0.08 * Math.sin(t * 0.4)} />
              <g transform="rotate(90)"><HandsetTd t={t} w={108} h={210} mode="blur18" glow={1} /></g>
            </g>
          </g>
        );
      })}
    </g>
  );
};

/* ---------- GUNTING BESAR (open 0..1) ---------- */
export const ScissorsTd: React.FC<{open?: number; s?: number}> = ({open = 0.5, s = 1}) => {
  const a = 4 + open * 26;
  return (
    <g transform={`scale(${s})`}>
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`rotate(${sd * a})`}>
          <path d={`M 0 ${sd * 4} L 250 ${sd * 10} Q 262 ${sd * 2} 250 ${-sd * 6} L 0 ${-sd * 8} Z`} fill={sd > 0 ? '#DCE3F0' : '#C3CBD8'} />
          <path d={`M -20 0 Q -60 ${sd * 10} -110 ${sd * 26}`} stroke="#C62F3E" strokeWidth={14} fill="none" strokeLinecap="round" />
          <ellipse cx={-140} cy={sd * 36} rx={40} ry={26} fill="none" stroke="#C62F3E" strokeWidth={14} />
        </g>
      ))}
      <circle r={10} fill="#5A6170" /><circle r={4} fill="#C9CED8" />
    </g>
  );
};
