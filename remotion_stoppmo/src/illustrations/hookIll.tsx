// Ilustrasi HOOK + ONE SHOT (semua BARU): jam weker dua lonceng, komidi putar ikon pola (HP 18+ → tisu → kasur).
import React from 'react';
import {Blur18, PINK} from '../assets/HandsetTd';
import {TissueBoxTd} from '../components/TidurProps';
import {GlowTd, cl} from './common';

/* ---------- JAM WEKER DUA LONCENG (beda dari AlarmClock/WallClock/NightClock lama) ----------
 * minutes = menit sejak 23.00 (58 = 23.58, 60 = 00.00); ring 0..1 = palu memukul lonceng + badan bergetar. Diameter muka ±300. */
export const TwinBellClock: React.FC<{t: number; minutes?: number; ring?: number; s?: number}> = ({t, minutes = 58, ring = 0, s = 1}) => {
  const shakeA = ring * Math.sin(t * 2.6) * 4;
  const hammer = ring * Math.sin(t * 2.6) * 22;
  const mAng = (minutes % 60) * 6, hAng = (23 + minutes / 60) * 30;
  const face = '#F4EBD6';
  return (
    <g transform={`scale(${s}) rotate(${shakeA})`}>
      {/* kaki */}
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 90} 150 L ${sd * 130} 210`} stroke="#2A2E38" strokeWidth={20} strokeLinecap="round" />)}
      {/* lonceng */}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * 108},-150) rotate(${sd * 28})`}>
          <path d="M -70 30 Q -70 -60 0 -62 Q 70 -60 70 30 Z" fill="#C9A24A" />
          <path d="M -54 18 Q -52 -42 -6 -50" stroke="#FFE7A6" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
          <rect x={-76} y={26} width={152} height={12} rx={6} fill="#8E7030" />
          <circle cx={0} cy={-66} r={10} fill="#8E7030" />
        </g>
      ))}
      {/* palu lonceng */}
      <g transform={`translate(0,-160) rotate(${hammer})`}>
        <rect x={-5} y={-80} width={10} height={80} fill="#5A5E68" />
        <circle cx={0} cy={-84} r={14} fill="#8A8E98" />
      </g>
      {/* gagang atas */}
      <path d="M -60 -168 Q 0 -240 60 -168" stroke="#2A2E38" strokeWidth={16} fill="none" strokeLinecap="round" />
      {/* badan */}
      <circle r={190} fill="#2A2E38" />
      <circle r={176} fill="#3A3F4C" />
      <circle r={160} fill={face} />
      {Array.from({length: 60}).map((_, i) => (
        <rect key={i} x={-2} y={-152} width={4} height={i % 5 ? 10 : 22} fill="#3A3F4C" transform={`rotate(${i * 6})`} />
      ))}
      {[12, 3, 6, 9].map((n, i) => (
        <text key={n} x={Math.sin((i * Math.PI) / 2) * 112} y={-Math.cos((i * Math.PI) / 2) * 112 + 16} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={44} fill="#2A2E38">{n}</text>
      ))}
      <rect x={-9} y={-96} width={18} height={104} rx={9} fill="#2A2E38" transform={`rotate(${hAng})`} />
      <rect x={-6} y={-138} width={12} height={150} rx={6} fill="#C62F3E" transform={`rotate(${mAng})`} />
      <circle r={14} fill="#C62F3E" />
      <circle r={5} fill={face} />
      {/* kaca + pantulan */}
      <path d="M -120 -90 Q -60 -150 20 -150" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.22} strokeLinecap="round" />
      {ring > 0.05 && [-1, 1].map((sd) => [0, 1].map((k) => (
        <path key={`${sd}${k}`} d={`M ${sd * (200 + k * 26)} ${-200 - k * 20} q ${sd * 14} 20 0 40`} stroke="#FFE7A6" strokeWidth={6} fill="none" strokeLinecap="round"
          opacity={ring * (0.5 + 0.5 * Math.sin(t * 2.6 + k))} />
      )))}
    </g>
  );
};

/* ---------- ikon kecil menyala untuk komidi putar ---------- */
export const IconPhone18: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-40} y={-70} width={80} height={140} rx={8} fill="#15171D" stroke="#9FC4E8" strokeWidth={3} />
    <g transform="translate(0,0)"><Blur18 w={70} h={128} t={t} /></g>
  </g>
);
export const IconBed: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-70} y={-50} width={12} height={90} rx={4} fill="#7A5640" />
    <rect x={-62} y={-4} width={132} height={34} rx={8} fill="#D7DBE6" />
    <rect x={-20} y={-14} width={90} height={24} rx={8} fill="#34436E" />
    <ellipse cx={-38} cy={-12} rx={22} ry={12} fill="#F2EEE6" />
    <rect x={-66} y={30} width={140} height={10} rx={4} fill="#5B3F2E" />
  </g>
);
const ICONS = ['phone', 'tissue', 'bed', 'phone', 'tissue', 'bed'] as const;
const ICOL = {phone: PINK, tissue: '#7CC2B3', bed: '#FFB648'};

/* ---------- KOMIDI PUTAR IKON POLA (one shot, menempel di dinding belakang kasur) ----------
 * ang = sudut putar (derajat, scene mengintegrasikan kecepatan yang makin cepat); R jari-jari ±280. Gondola tetap tegak. */
export const IconCarousel: React.FC<{t: number; ang: number; R?: number; glow?: number}> = ({t, ang, R = 280, glow = 1}) => {
  const spin = cl(Math.abs(ang) / 2000);
  return (
    <g>
      <circle r={R + 60} fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={0.06} />
      {/* panah putaran (pola berulang) */}
      <g transform={`rotate(${ang * 0.35})`} opacity={0.75}>
        {[0, 120, 240].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d={`M ${R + 46} 0 A ${R + 46} ${R + 46} 0 0 1 ${(R + 46) * Math.cos(1.2)} ${(R + 46) * Math.sin(1.2)}`} stroke="#FF8FBE" strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d={`M ${(R + 46) * Math.cos(1.2)} ${(R + 46) * Math.sin(1.2)} l 26 -4 l -14 24 Z`} fill="#FF8FBE" transform={`rotate(${0},${(R + 46) * Math.cos(1.2)},${(R + 46) * Math.sin(1.2)})`} />
          </g>
        ))}
      </g>
      <g transform={`rotate(${ang})`}>
        <circle r={R} fill="none" stroke="#C9CED8" strokeWidth={10} opacity={0.75} />
        <circle r={R * 0.55} fill="none" stroke="#8A90A0" strokeWidth={5} opacity={0.6} />
        {ICONS.map((_, i) => <line key={i} x1={0} y1={0} x2={0} y2={-R} stroke="#8A90A0" strokeWidth={6} transform={`rotate(${i * 60})`} />)}
        {Array.from({length: 24}).map((_, i) => (
          <circle key={i} cx={Math.sin((i * Math.PI) / 12) * R} cy={-Math.cos((i * Math.PI) / 12) * R} r={6}
            fill={['#FFD166', '#FF8FBE', '#9FE8DD'][i % 3]} opacity={0.5 + 0.5 * Math.sin(t * 0.4 + i)} />
        ))}
      </g>
      <circle r={44} fill="#3A3F4C" stroke="#C9CED8" strokeWidth={6} />
      <circle r={14} fill="#FF8FBE" />
      {ICONS.map((ic, i) => {
        const a = ((ang + i * 60) * Math.PI) / 180;
        const x = Math.sin(a) * R, y = -Math.cos(a) * R;
        const swing = Math.sin(t * 0.2 + i) * (4 + spin * 10);
        return (
          <g key={i} transform={`translate(${x},${y}) rotate(${swing})`}>
            <line x1={0} y1={0} x2={0} y2={24} stroke="#C9CED8" strokeWidth={4} />
            <GlowTd r={16} op={0.8 * glow}>
              <circle cx={0} cy={90} r={74} fill="#141824" stroke={ICOL[ic]} strokeWidth={6} />
            </GlowTd>
            <g transform="translate(0,90)">
              {ic === 'phone' && <IconPhone18 t={t} s={0.62} />}
              {ic === 'tissue' && <g transform="translate(0,26)"><TissueBoxTd t={t} s={0.55} pull={0.3} /></g>}
              {ic === 'bed' && <IconBed s={0.78} />}
            </g>
          </g>
        );
      })}
    </g>
  );
};
