// TEKS FASE gaya MEDALI referensi (atas tengah, y ±222-300): medali bulat bingkai emas tebal + isi ungu tua + outline gelap + efek timbul,
// berisi ikon fase; di kanannya pill label ungu tua berbingkai emas, teks putih-emas tebal 38 px, kilau halus lewat sesekali.
// Ganti fase: medali muter 360° (flip) lalu label slide keluar dari belakang medali. Tidak tampil di HOOK & ONE SHOT.
import React from 'react';
import {FONT} from '../fonts';
import {PhaseIcon, phaseLabelAt, PHASE_LABELS} from '../phaseLabels';

const cl = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const eout = (x: number) => 1 - Math.pow(1 - cl(x), 3);
const eback = (x: number) => { const k = cl(x), c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
const INK = '#1A1226', GOLD = '#FFC23D', PURP = '#3B2A5C';
export const LABEL_SIZE = 38;
let mctx: CanvasRenderingContext2D | null = null;
const measure = (s: string) => {
  if (typeof document === 'undefined') return s.length * LABEL_SIZE * 0.62;
  if (!mctx) mctx = document.createElement('canvas').getContext('2d');
  mctx!.font = `800 ${LABEL_SIZE}px "Plus Jakarta Sans"`;
  return mctx!.measureText(s).width;
};

export const Icon: React.FC<{name: PhaseIcon; t: number}> = ({name, t}) => {
  const st = {stroke: INK, strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  switch (name) {
    case 'moonEye': return (
      <g>
        <path d="M58 28 A24 24 0 1 0 64 66 A19 19 0 1 1 58 28 Z" fill={GOLD} {...st} />
        <path d="M33 50 Q41 41 49 50 Q41 58 33 50 Z" fill="#FFFFFF" {...st} strokeWidth={2.4} />
        <circle cx={41 + Math.sin(t * 2) * 1.5} cy={50} r={3.4} fill={INK} />
      </g>);
    case 'siren': return (
      <g>
        <rect x="34" y="58" width="32" height="9" rx="3" fill="#7A6AB0" {...st} />
        <path d="M37 58 V47 A13 13 0 0 1 63 47 V58 Z" fill="#FF5A4E" {...st} />
        <path d="M44 46 A6 6 0 0 1 50 40" stroke="#FFE2DC" strokeWidth={3} fill="none" strokeLinecap="round" />
        {[[-1, 0], [1, 0], [0, -1]].map(([dx, dy], i) => (
          <line key={i} x1={50 + dx * 18} y1={40 + dy * 14 - (dx ? 0 : 0)} x2={50 + dx * 26} y2={36 + dy * 22} stroke={GOLD} strokeWidth={4} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 8 + i)} />
        ))}
      </g>);
    case 'zz': return (
      <g fontFamily={FONT} fontWeight={800} fill={GOLD} stroke={INK} strokeWidth={2.5} paintOrder="stroke">
        <text x="30" y="66" fontSize="34">Z</text>
        <text x="54" y="48" fontSize="24">z</text>
        <text x="68" y="34" fontSize="16">z</text>
      </g>);
    case 'sunTired': return (
      <g>
        {Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2; return <line key={i} x1={50 + Math.cos(a) * 19} y1={52 + Math.sin(a) * 19} x2={50 + Math.cos(a) * 26} y2={52 + Math.sin(a) * 26} stroke={GOLD} strokeWidth={4} strokeLinecap="round" />; })}
        <circle cx="50" cy="52" r="15" fill={GOLD} {...st} />
        <path d="M42 51 H47 M53 51 H58" {...st} strokeWidth={2.6} />
        <path d="M44 58 Q50 55 56 58" fill="none" {...st} strokeWidth={2.4} />
      </g>);
    case 'magnet': return (
      <g>
        <path d="M33 34 V54 A17 17 0 0 0 67 54 V34 H57 V54 A7 7 0 0 1 43 54 V34 Z" fill="#E8434F" {...st} />
        <rect x="33" y="30" width="10" height="9" fill="#F4F1FA" {...st} strokeWidth={2.4} />
        <rect x="57" y="30" width="10" height="9" fill="#F4F1FA" {...st} strokeWidth={2.4} />
      </g>);
    case 'reset': return (
      <g>
        <path d="M66 50 A16 16 0 1 1 58 36" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <path d="M66 50 A16 16 0 1 1 58 36" fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
        <path d="M52 28 L63 34 L54 43 Z" fill={GOLD} {...st} />
      </g>);
  }
  return null;
};

export const Medal: React.FC<{icon: PhaseIcon; size: number; t: number; spin?: number}> = ({icon, size, t, spin = 0}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{transform: `perspective(500px) rotateY(${spin}deg)`, overflow: 'visible'}}>
    <defs>
      <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE9A6" /><stop offset="0.45" stopColor="#FFC23D" /><stop offset="1" stopColor="#C8811C" /></linearGradient>
      <radialGradient id="mp" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#5A4386" /><stop offset="1" stopColor="#2A1D44" /></radialGradient>
    </defs>
    <circle cx="50" cy="52" r="48" fill={INK} opacity="0.45" />
    <circle cx="50" cy="50" r="48" fill={INK} />
    <circle cx="50" cy="50" r="44.5" fill="url(#mg)" />
    <circle cx="50" cy="50" r="35" fill={INK} />
    <circle cx="50" cy="50" r="32.5" fill="url(#mp)" />
    <path d="M22 36 A31 31 0 0 1 52 16" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.65" />
    <ellipse cx="34" cy="32" rx="9" ry="5" fill="#FFFFFF" opacity="0.18" transform="rotate(-35 34 32)" />
    <g transform="translate(50 50) scale(0.86) translate(-50 -50)"><Icon name={icon} t={t} /></g>
  </svg>
);

export const PhaseMedal: React.FC<{f: number; force?: number}> = ({f, force}) => {
  const ph = force !== undefined ? {...PHASE_LABELS[force], from: 0} : phaseLabelAt(f);
  if (!ph) return null;
  const lf = f - ph.from, t = f / 30;
  const M = 112, pillH = 68, cy = 262;
  const textW = measure(ph.text);
  const pillW = textW + M / 2 + 16 + 30; // padding kiri (di belakang medali) + jarak 16 px + kanan
  const total = M + pillW - 30;
  const x0 = (1080 - total) / 2;
  const pop = eback(lf / 9);
  const spin = lf < 16 ? (1 - eout(lf / 16)) * 360 : 0;
  const slide = eout((lf - 10) / 12);
  const shine = ((f + 40) % 110) / 26; // kilau lewat tiap ±3,7 dtk
  return (
    <div style={{position: 'absolute', left: x0, top: cy - M / 2, width: total, height: M}}>
      {/* pill label (keluar dari belakang medali) */}
      <div style={{position: 'absolute', left: M / 2, top: (M - pillH) / 2, width: pillW, height: pillH, overflow: 'hidden', borderRadius: pillH / 2}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: pillW, height: pillH, transform: `translateX(${-(1 - slide) * (pillW + 10)}px)`,
          borderRadius: pillH / 2, background: `linear-gradient(180deg, #54407E 0%, ${PURP} 55%, #2C1F47 100%)`, border: `4px solid ${GOLD}`,
          boxShadow: `inset 0 0 0 3px ${INK}, 0 0 0 3px ${INK}`, boxSizing: 'border-box', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 12, right: 12, top: 6, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.14)'}} />
          {shine < 1 ? <div style={{position: 'absolute', top: -10, height: pillH + 20, width: 60, left: -80 + shine * (pillW + 160), transform: 'skewX(-24deg)',
            background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,246,214,0.55), rgba(255,255,255,0))'}} /> : null}
          <div style={{position: 'absolute', left: M / 2 + 16, top: 0, height: pillH - 6, display: 'flex', alignItems: 'center', fontFamily: FONT, fontWeight: 800,
            fontSize: LABEL_SIZE, color: '#FFF1CF', whiteSpace: 'nowrap', letterSpacing: 0.5, WebkitTextStroke: `5px ${INK}`, paintOrder: 'stroke fill',
            textShadow: `0 3px 0 ${INK}, 0 0 14px rgba(255,194,61,0.35)`}}>{ph.text}</div>
        </div>
      </div>
      {/* medali */}
      <div style={{position: 'absolute', left: 0, top: 0, width: M, height: M, transform: `scale(${pop})`}}>
        <Medal icon={ph.icon} size={M} t={t} spin={spin} />
      </div>
    </div>
  );
};
