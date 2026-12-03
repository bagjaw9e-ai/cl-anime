// HP BARU video "sebelum tidur" (beda dari PhoneBody/Phone18/HandsetNk lama): bodi bezel tipis sudut tajam (rx kecil), punch-hole
// kamera bulat di tengah atas, casing bening (garis tepi kebiruan), tombol samping. Mode layar:
//  'blur18'  = thumbnail blur pink ter-pixelate + sensor bar hitam + badge "18+" bulat merah (tanpa konten eksplisit)
//  'toggle'  = layar pengaturan "Mode Tidur" dengan toggle DEEP SLEEP (k = 0 terkunci gembok .. 1 terbuka/nyala)
//  'profile' = profil "PMO SAVIOR" bersih + tombol "LINK DI BIO" menyala amber
//  'search'  = kolom pencarian + kaca pembesar berputar
//  'back'    = tampak belakang (tertelungkup / dipegang menghadap pemiliknya): modul kamera 3 lensa + glow tepi
import React from 'react';
import {staticFile} from 'remotion';
import {useSid} from '../components/Phone';

export type HsMode = 'blur18' | 'toggle' | 'profile' | 'search' | 'back' | 'off';
export const PINK = '#FF5FA2';

export const Blur18: React.FC<{w: number; h: number; t: number; seed?: number; badge?: number; bar?: boolean}> = ({w, h, t, seed = 1, badge = 1, bar = true}) => {
  const id = useSid('b18');
  const bm = Math.min(w, h * 0.75);
  // blok pixelate pink-ungu acak (bukan gambar apa pun) + sensor bar + badge
  const n = 6, m = Math.round((n * h) / w);
  const cw = w / n, ch = h / m;
  const cells = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const r = Math.abs(Math.sin(i * 12.9898 * seed + j * 78.233 + seed * 3.1) * 43758.5453) % 1;
    const cx = i - n / 2 + 0.5, cy = j - m / 2 + 0.5, d = Math.hypot(cx / n, cy / m);
    const col = d < 0.28 ? (r > 0.5 ? '#FFB3D0' : '#FF8FBE') : r > 0.6 ? '#C2407E' : r > 0.3 ? '#8E2C6A' : '#5A1E52';
    cells.push(<rect key={`${i}-${j}`} x={-w / 2 + i * cw} y={-h / 2 + j * ch} width={cw + 0.5} height={ch + 0.5} fill={col} />);
  }
  return (
    <g>
      <defs>
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={Math.max(2, w * 0.045)} /></filter>
        <clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}><g filter={`url(#${id})`}>{cells}</g></g>
      {bar && <rect x={-w * 0.42} y={-h * 0.07} width={w * 0.84} height={h * 0.14} fill="#07070A" opacity={0.75 + 0.25 * Math.abs(Math.sin(t * 0.21))} />}
      {badge > 0 && (
        <g transform={`translate(${w / 2 - bm * 0.2},${-h / 2 + bm * 0.2}) scale(${badge * (1 + 0.06 * Math.sin(t * 0.3))})`}>
          <circle r={bm * 0.15} fill="#E0243C" stroke="#FFFFFF" strokeWidth={bm * 0.018} />
          <text y={bm * 0.055} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={bm * 0.14} fill="#FFFFFF">18+</text>
        </g>
      )}
    </g>
  );
};

export const HandsetTd: React.FC<{w?: number; h?: number; mode?: HsMode; t: number; glow?: number; k?: number; color?: string; seed?: number}> = ({
  w = 120, h = 240, mode = 'blur18', t, glow = 1, k = 0, color = PINK, seed = 1,
}) => {
  const id = useSid('hs');
  const r = w * 0.07, bz = w * 0.035;
  const sw = w - bz * 2, sh = h - bz * 2;
  const flick = 0.9 + 0.06 * Math.sin(t * 0.37) + 0.04 * Math.sin(t * 1.3);
  const glowCol = mode === 'profile' ? '#FFB648' : mode === 'toggle' || mode === 'search' ? '#7FB8FF' : color;
  const screen = (() => {
    switch (mode) {
      case 'blur18': return <Blur18 w={sw} h={sh} t={t} seed={seed} />;
      case 'toggle': {
        const on = Math.min(1, Math.max(0, k));
        return (
          <g>
            <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#10141F" />
            <text x={-sw * 0.4} y={-sh * 0.36} fontFamily="Poppins" fontWeight={700} fontSize={sw * 0.1} fill="#E8ECF4">Mode Tidur</text>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(0,${-sh * 0.18 + i * sh * 0.17})`}>
                <rect x={-sw * 0.42} y={-sh * 0.06} width={sw * 0.84} height={sh * 0.12} rx={sw * 0.04} fill={i === 1 ? '#1C2436' : '#161C2A'} stroke={i === 1 ? '#3FD0C0' : 'none'} strokeWidth={sw * 0.012} />
                <text x={-sw * 0.36} y={sh * 0.018} fontFamily="Poppins" fontWeight={700} fontSize={sw * 0.075} fill={i === 1 ? '#FFFFFF' : '#7C8496'}>{['Alarm', 'DEEP SLEEP', 'Senyap'][i]}</text>
                <g transform={`translate(${sw * 0.27},0)`}>
                  <rect x={-sw * 0.09} y={-sh * 0.03} width={sw * 0.18} height={sh * 0.06} rx={sh * 0.03} fill={i === 1 ? (on > 0.5 ? '#3FD0C0' : '#3A4152') : '#2A3040'} />
                  <circle cx={i === 1 ? -sw * 0.05 + on * sw * 0.1 : -sw * 0.05} cy={0} r={sh * 0.024} fill="#E8ECF4" />
                </g>
                {i === 1 && on < 0.5 && (
                  <g transform={`translate(${sw * 0.27},${-sh * 0.005}) scale(${sw / 220})`} opacity={1 - on * 2}>
                    <rect x={-13} y={-8} width={26} height={22} rx={4} fill="#FFB648" />
                    <path d="M -8 -8 L -8 -16 A 8 8 0 0 1 8 -16 L 8 -8" stroke="#FFB648" strokeWidth={4.5} fill="none" />
                    <circle cx={0} cy={3} r={3} fill="#5A3A10" />
                  </g>
                )}
              </g>
            ))}
          </g>
        );
      }
      case 'profile':
        return (
          <g>
            <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#0F121A" />
            <circle cx={0} cy={-sh * 0.25} r={sw * 0.24} fill="#1A1E2A" stroke="#FFB648" strokeWidth={sw * 0.02} />
            <image href={staticFile('pmo_savior.png')} x={-sw * 0.21} y={-sh * 0.25 - sw * 0.21} width={sw * 0.42} height={sw * 0.42} preserveAspectRatio="xMidYMid meet" />
            <text y={-sh * 0.03} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={sw * 0.11} fill="#FFFFFF">PMO SAVIOR</text>
            <text y={sh * 0.03} textAnchor="middle" fontFamily="Poppins" fontWeight={600} fontSize={sw * 0.06} fill="#8A90A0">@pmosavior · neuroplasticity</text>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <text x={-sw * 0.3 + i * sw * 0.3} y={sh * 0.11} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={sw * 0.075} fill="#E8ECF4">{['128', '42K', '9'][i]}</text>
                <text x={-sw * 0.3 + i * sw * 0.3} y={sh * 0.15} textAnchor="middle" fontFamily="Poppins" fontWeight={500} fontSize={sw * 0.045} fill="#7C8496">{['post', 'pengikut', 'link'][i]}</text>
              </g>
            ))}
            <g transform={`translate(0,${sh * 0.27}) scale(${1 + 0.04 * Math.sin(t * 0.25)})`}>
              <rect x={-sw * 0.4} y={-sh * 0.055} width={sw * 0.8} height={sh * 0.11} rx={sh * 0.055} fill="#FFB648" opacity={0.35} transform="scale(1.12,1.3)" />
              <rect x={-sw * 0.4} y={-sh * 0.055} width={sw * 0.8} height={sh * 0.11} rx={sh * 0.055} fill="#FFB648" />
              <text y={sh * 0.02} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={sw * 0.085} fill="#1A1206">LINK DI BIO</text>
            </g>
          </g>
        );
      case 'search': {
        const typed = 'konten baru'.slice(0, Math.floor(((t * 0.35) % 1) * 12));
        return (
          <g>
            <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#10141F" />
            <rect x={-sw * 0.42} y={-sh * 0.36} width={sw * 0.84} height={sh * 0.1} rx={sh * 0.05} fill="#E8ECF4" />
            <text x={-sw * 0.3} y={-sh * 0.295} fontFamily="Poppins" fontWeight={600} fontSize={sw * 0.07} fill="#1A1E2A">{typed}{Math.sin(t * 0.5) > 0 ? '|' : ''}</text>
            <g transform={`translate(${-sw * 0.36},${-sh * 0.31}) rotate(${t * 9})`}>
              <circle r={sw * 0.025} fill="none" stroke="#3A4152" strokeWidth={sw * 0.012} />
            </g>
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(0,${-sh * 0.14 + i * sh * 0.15})`}>
                <g transform={`translate(${-sw * 0.25},0)`}><Blur18 w={sw * 0.32} h={sh * 0.11} t={t} seed={i + 2} badge={0} bar={false} /></g>
                <rect x={-sw * 0.04} y={-sh * 0.03} width={sw * 0.4} height={sh * 0.02} rx={sh * 0.01} fill="#5A6170" />
                <rect x={-sw * 0.04} y={sh * 0.01} width={sw * 0.28} height={sh * 0.02} rx={sh * 0.01} fill="#3A4152" />
              </g>
            ))}
          </g>
        );
      }
      default:
        return <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#07080C" />;
    }
  })();
  return (
    <g>
      <defs>
        <filter id={`${id}g`} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={w * 0.14} /></filter>
        <clipPath id={`${id}s`}><rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={r * 0.6} /></clipPath>
      </defs>
      {glow > 0 && mode !== 'off' && (
        <rect x={-w * 0.62} y={-h * 0.58} width={w * 1.24} height={h * 1.16} rx={w * 0.2} fill={glowCol} opacity={0.45 * glow * flick} filter={`url(#${id}g)`} />
      )}
      {/* casing bening + bodi */}
      <rect x={-w / 2 - w * 0.03} y={-h / 2 - w * 0.03} width={w * 1.06} height={h + w * 0.06} rx={r * 1.3} fill="none" stroke="#9FC4E8" strokeWidth={w * 0.02} opacity={0.55} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="#15171D" />
      <rect x={w / 2 - 1} y={-h * 0.22} width={w * 0.03} height={h * 0.12} rx={2} fill="#3A3F4C" />
      {mode === 'back' ? (
        <g>
          <rect x={-w / 2 + 2} y={-h / 2 + 2} width={w - 4} height={h - 4} rx={r} fill="#22262F" />
          <rect x={-w * 0.38} y={-h * 0.44} width={w * 0.42} height={w * 0.5} rx={w * 0.1} fill="#30353F" stroke="#454B58" strokeWidth={w * 0.015} />
          {[[-0.27, -0.37], [-0.08, -0.37], [-0.175, -0.27]].map(([x, y], i) => (
            <circle key={i} cx={w * x} cy={h * y + (i === 2 ? w * 0.02 : 0)} r={w * 0.07} fill="#0C0E12" stroke="#5A6170" strokeWidth={w * 0.012} />
          ))}
          <circle cx={0} cy={h * 0.05} r={w * 0.1} fill="none" stroke="#3A3F4C" strokeWidth={w * 0.015} />
          {glow > 0 && <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="none" stroke={glowCol} strokeWidth={w * 0.03} opacity={0.6 * glow * flick} />}
        </g>
      ) : (
        <g>
          <g clipPath={`url(#${id}s)`} opacity={mode === 'off' ? 1 : 0.8 + 0.2 * glow * flick}>{screen}</g>
          <circle cx={0} cy={-h / 2 + bz + w * 0.06} r={w * 0.028} fill="#050507" />
          <path d={`M ${-sw / 2 + 4} ${-sh / 2 + sh * 0.25} L ${-sw / 2 + sw * 0.35} ${-sh / 2 + 4}`} stroke="#FFFFFF" strokeWidth={w * 0.04} opacity={0.08} />
        </g>
      )}
    </g>
  );
};
