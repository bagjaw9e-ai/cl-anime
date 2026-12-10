// HP BARU video "suami emosian" (bukan PhonePromo/HandsetTd/HandsetNk lama): casing grafit bertekstur, sudut membulat 16 %, punch-hole
// kamera kiri-atas, tombol samping, layar dengan pantulan kaca miring. Semua mode selalu bergerak (t = frame).
// Konten 18+ HANYA mosaik blur (Censor18): kotak-kotak warna kulit-pink acak + sensor bar hitam + badge bulat "18+".
import React from 'react';
import {useSid} from '../components/Phone';

export type EmMode = 'adult' | 'map' | 'msg' | 'off' | 'plus' | 'vault' | 'lock' | 'dark';
const F = 'Poppins';
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* mosaik 18+: grid kotak kasar (bukan frosted/blur lama), bergeser pelan, + sensor bar miring + badge bulat */
export const Censor18: React.FC<{w: number; h: number; t: number; seed?: number; badge?: number}> = ({w, h, t, seed = 3, badge = 1}) => {
  const n = 7, m = Math.max(5, Math.round((h / w) * n)), cw = w / n, ch = h / m;
  const pal = ['#C96A7E', '#E08C8C', '#B85470', '#F0A8A0', '#8E3A58', '#D9787A'];
  return (
    <g>
      {Array.from({length: n * m}).map((_, i) => {
        const cx = i % n, cy = Math.floor(i / n), ph = Math.floor(t / 9 + rnd(seed + i) * 4);
        return <rect key={i} x={-w / 2 + cx * cw} y={-h / 2 + cy * ch} width={cw + 0.6} height={ch + 0.6} fill={pal[Math.floor(rnd(seed + i * 7 + ph) * pal.length)]} />;
      })}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#2A0E1A" opacity={0.25} />
      <g transform={`rotate(-14)`}><rect x={-w * 0.62} y={-h * 0.07} width={w * 1.24} height={h * 0.14} fill="#050507" /></g>
      {badge > 0 && (
        <g transform={`translate(${w * 0.3},${-h * 0.36}) scale(${(w / 120) * badge})`}>
          <circle r={19} fill="#E8202E" stroke="#FFFFFF" strokeWidth={3} />
          <text y={6.5} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={17} fill="#FFFFFF">18+</text>
        </g>
      )}
    </g>
  );
};

/* layar per mode (koordinat tengah layar, sw x sh) */
const Screen: React.FC<{sw: number; sh: number; t: number; mode: EmMode; k: number}> = ({sw, sh, t, mode, k}) => {
  const u = sw / 100;
  switch (mode) {
    case 'adult':
      return (
        <g>
          <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#1A0A12" />
          <Censor18 w={sw} h={sh * 0.62} t={t} />
          <rect x={-sw * 0.42} y={sh * 0.36} width={sw * 0.84} height={u * 3} rx={u * 1.5} fill="#4A2A36" />
          <rect x={-sw * 0.42} y={sh * 0.36} width={sw * 0.84 * ((t / 240) % 1)} height={u * 3} rx={u * 1.5} fill="#FF4F7A" />
        </g>
      );
    case 'map': {
      // peta gelap + jalan; panah lokasi berputar liar; banner merah KEHILANGAN SINYAL berkedip
      const spin = t * 9 + Math.sin(t * 0.21) * 140;
      return (
        <g>
          <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#16202B" />
          {[-0.3, 0, 0.28].map((y, i) => <rect key={i} x={-sw / 2} y={sh * y - u * 2} width={sw} height={u * 4} fill="#2C3A4A" />)}
          {[-0.22, 0.18].map((x, i) => <rect key={i} x={sw * x - u * 2} y={-sh / 2} width={u * 4} height={sh} fill="#2C3A4A" />)}
          <path d={`M ${-sw / 2} ${sh * 0.4} Q 0 ${sh * 0.1} ${sw / 2} ${-sh * 0.42}`} stroke="#3A4C60" strokeWidth={u * 5} fill="none" />
          <circle r={u * (18 + 6 * Math.sin(t * 0.3))} fill="#3FA0FF" opacity={0.18} />
          <g transform={`rotate(${spin})`}><path d={`M 0 ${-u * 11} L ${u * 8} ${u * 9} L 0 ${u * 4} L ${-u * 8} ${u * 9} Z`} fill="#4FB0FF" stroke="#FFFFFF" strokeWidth={u * 1.6} /></g>
          <g opacity={Math.sin(t * 0.35) > -0.3 ? 1 : 0.35}>
            <rect x={-sw * 0.44} y={-sh * 0.44} width={sw * 0.88} height={u * 15} rx={u * 4} fill="#E8202E" />
            <text y={-sh * 0.44 + u * 10} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={u * 7.2} fill="#FFFFFF">KEHILANGAN SINYAL</text>
          </g>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={sw * 0.18 + i * u * 6} y={sh * 0.4 - i * u * 3} width={u * 4} height={u * (4 + i * 3)} fill={i < 1 + (Math.floor(t / 8) % 2) ? '#FFFFFF' : '#4A5664'} />)}
        </g>
      );
    }
    case 'msg':
      // notifikasi pesan keluarga: "Ibu masuk RS" (kartu putih, ikon rumah sakit, titik baru berkedip)
      return (
        <g>
          <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#1C2533" />
          <text y={-sh * 0.3} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={u * 16} fill="#E8ECF4">21:47</text>
          <g transform={`translate(0,${-sh * 0.02 + Math.sin(t * 0.15) * u})`}>
            <rect x={-sw * 0.44} y={-u * 14} width={sw * 0.88} height={u * 30} rx={u * 6} fill="#F4F6FA" />
            <rect x={-sw * 0.38} y={-u * 9} width={u * 14} height={u * 14} rx={u * 3} fill="#E8202E" />
            <path d={`M ${-sw * 0.38 + u * 7} ${-u * 6} v ${u * 8} M ${-sw * 0.38 + u * 3} ${-u * 2} h ${u * 8}`} stroke="#FFFFFF" strokeWidth={u * 2.4} />
            <text x={-sw * 0.38 + u * 18} y={-u * 3} fontFamily={F} fontWeight={800} fontSize={u * 6.4} fill="#141A26">Kakak</text>
            <text x={-sw * 0.38 + u * 18} y={u * 7} fontFamily={F} fontWeight={700} fontSize={u * 6.4} fill="#C0283A">Ibu masuk RS</text>
            <circle cx={sw * 0.38} cy={-u * 8} r={u * 2.6} fill="#E8202E" opacity={0.5 + 0.5 * Math.sin(t * 0.4)} />
          </g>
        </g>
      );
    case 'plus': {
      // tombol "+" ditekan berkali-kali, angka DOPAMIN melonjak naik-turun
      const tap = (t % 12) < 3;
      const val = Math.round(40 + 55 * Math.abs(Math.sin(t * 0.09)) + (tap ? 10 : 0));
      return (
        <g>
          <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#140F1E" />
          <text y={-sh * 0.3} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={u * 7} fill="#B8A8D8" letterSpacing={u}>DOPAMIN</text>
          <text y={-sh * 0.08} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={u * 26} fill="#FF6FD0">{val}</text>
          <g transform={`translate(0,${sh * 0.22}) scale(${tap ? 0.9 : 1})`}>
            <circle r={u * 18} fill="#FF4FB8" opacity={tap ? 1 : 0.85} />
            <path d={`M ${-u * 8} 0 H ${u * 8} M 0 ${-u * 8} V ${u * 8}`} stroke="#FFFFFF" strokeWidth={u * 4} strokeLinecap="round" />
            {tap && <circle r={u * 26} fill="none" stroke="#FF9FE0" strokeWidth={u * 1.6} opacity={0.7} />}
          </g>
        </g>
      );
    }
    case 'vault':
      // ikon "Kalkulator" yang ternyata brankas: k < 0.5 = layar utama (ikon kalkulator berdenyut), k >= 0.5 = brankas terbuka berisi folder blur
      return k < 0.5 ? (
        <g>
          <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#1E2A3A" />
          {Array.from({length: 12}).map((_, i) => (
            <rect key={i} x={-sw * 0.36 + (i % 3) * sw * 0.27} y={-sh * 0.36 + Math.floor(i / 3) * sh * 0.17} width={sw * 0.18} height={sw * 0.18} rx={u * 4}
              fill={i === 7 ? '#FF9F1C' : ['#3A6EA5', '#4FA36B', '#8A5AC2', '#C9564A', '#3F8C8A'][i % 5]} opacity={i === 7 ? 1 : 0.55} />
          ))}
          <g transform={`translate(${-sw * 0.36 + sw * 0.27 + sw * 0.09},${-sh * 0.36 + 2 * sh * 0.17 + sw * 0.09}) scale(${1 + 0.06 * Math.sin(t * 0.3)})`}>
            <text y={u * 5} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={u * 13} fill="#FFFFFF">÷</text>
          </g>
        </g>
      ) : (
        <g>
          <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#0F1218" />
          <text y={-sh * 0.38} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={u * 7} fill="#FF9F1C">BRANKAS</text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${(i % 2 ? 1 : -1) * sw * 0.21},${-sh * 0.14 + Math.floor(i / 2) * sh * 0.28})`}>
              <path d={`M ${-sw * 0.17} ${-sh * 0.1} h ${sw * 0.12} l ${u * 4} ${u * 4} h ${sw * 0.18} v ${sh * 0.2} h ${-sw * 0.34} Z`} fill="#3A3F4C" />
              <g transform={`translate(0,${sh * 0.02})`}><Censor18 w={sw * 0.28} h={sh * 0.12} t={t} seed={i * 5 + 2} badge={0} /></g>
            </g>
          ))}
          <g transform={`translate(0,${sh * 0.4})`}><rect x={-u * 9} y={-u * 7} width={u * 18} height={u * 13} rx={u * 2} fill="#FF9F1C" /><path d={`M ${-u * 5} ${-u * 7} v ${-u * 4} a ${u * 5} ${u * 5} 0 0 1 ${u * 10} 0 v ${u * 4}`} stroke="#FF9F1C" strokeWidth={u * 2.4} fill="none" /></g>
        </g>
      );
    case 'lock': {
      // layar kunci berlapis: pola titik + PIN + Face ID; "SALAH" berkedip & layar bergetar setiap ±0,8 dtk
      const err = (t % 24) < 10;
      return (
        <g transform={`translate(${err ? Math.sin(t * 2.4) * u * 2 : 0},0)`}>
          <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#141A26" />
          <g transform={`translate(0,${-sh * 0.33})`}>
            <rect x={-u * 10} y={-u * 10} width={u * 20} height={u * 20} rx={u * 5} fill="none" stroke={err ? '#FF4F5A' : '#8FB0D8'} strokeWidth={u * 1.6} />
            <circle cx={-u * 3.5} cy={-u * 2} r={u * 1.4} fill={err ? '#FF4F5A' : '#8FB0D8'} /><circle cx={u * 3.5} cy={-u * 2} r={u * 1.4} fill={err ? '#FF4F5A' : '#8FB0D8'} />
            <path d={`M ${-u * 4} ${u * 4} Q 0 ${u * (err ? 1 : 7)} ${u * 4} ${u * 4}`} stroke={err ? '#FF4F5A' : '#8FB0D8'} strokeWidth={u * 1.4} fill="none" />
          </g>
          <g transform={`translate(0,${-sh * 0.14})`}>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={(i - 2.5) * u * 9} r={u * 2.6} fill={i < (Math.floor(t / 4) % 7) ? '#E8ECF4' : 'none'} stroke="#E8ECF4" strokeWidth={u * 1.2} />)}</g>
          <g transform={`translate(0,${sh * 0.16})`}>
            {Array.from({length: 9}).map((_, i) => <circle key={i} cx={((i % 3) - 1) * u * 22} cy={(Math.floor(i / 3) - 1) * u * 22} r={u * 3} fill="#8FB0D8" opacity={0.8} />)}
            <path d={`M ${-u * 22} ${-u * 22} L 0 ${-u * 22} L 0 0 L ${u * 22} ${u * 22}`} stroke="#4FB0FF" strokeWidth={u * 2.4} fill="none" strokeLinejoin="round" opacity={0.85} />
          </g>
          {err && (
            <g transform={`translate(0,${sh * 0.42})`}>
              <rect x={-sw * 0.3} y={-u * 7} width={sw * 0.6} height={u * 13} rx={u * 6} fill="#E8202E" />
              <text y={u * 3.4} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={u * 8} fill="#FFFFFF">SALAH</text>
            </g>
          )}
        </g>
      );
    }
    case 'dark':
      return <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#0A0C10" />;
    default:
      return <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#07080B" />;
  }
};

export const HandsetEm: React.FC<{w?: number; h?: number; t: number; mode?: EmMode; k?: number; glow?: number; glowColor?: string; back?: boolean}> = ({
  w = 90, h = 186, t, mode = 'off', k = 0, glow = 0, glowColor, back = false,
}) => {
  const id = useSid('hem');
  const r = w * 0.16, b = w * 0.05, sw = w - b * 2, sh = h - b * 2;
  const gc = glowColor ?? (mode === 'adult' || mode === 'plus' ? '#FF4F9A' : mode === 'map' || mode === 'lock' ? '#4FB0FF' : '#FFE2B8');
  if (back) {
    return (
      <g>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="#2A2E36" />
        <rect x={-w / 2 + w * 0.08} y={-h / 2 + w * 0.08} width={w * 0.42} height={w * 0.42} rx={w * 0.1} fill="#1A1D23" />
        {[0, 1].map((i) => <circle key={i} cx={-w / 2 + w * 0.2 + i * w * 0.18} cy={-h / 2 + w * 0.2} r={w * 0.07} fill="#0A0B0E" stroke="#4A4F5A" strokeWidth={w * 0.015} />)}
        {glow > 0 && <ellipse cx={0} cy={0} rx={w * 1.1} ry={h * 0.75} fill={gc} opacity={0.12 * glow} />}
      </g>
    );
  }
  return (
    <g>
      <defs>
        <clipPath id={`${id}c`}><rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={r * 0.75} /></clipPath>
        <radialGradient id={`${id}g`}><stop offset="0" stopColor={gc} stopOpacity={0.55} /><stop offset="1" stopColor={gc} stopOpacity={0} /></radialGradient>
      </defs>
      {glow > 0 && <ellipse cx={0} cy={0} rx={w * 1.6} ry={h * 1.05} fill={`url(#${id}g)`} opacity={glow * (0.85 + 0.15 * Math.sin(t * 0.37))} />}
      <rect x={w / 2 - 1} y={-h * 0.22} width={w * 0.04} height={h * 0.14} rx={w * 0.02} fill="#3A3F4A" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="#30343D" />
      <rect x={-w / 2 + 1.5} y={-h / 2 + 1.5} width={w - 3} height={h - 3} rx={r - 1} fill="none" stroke="#5A606C" strokeWidth={Math.max(1, w * 0.012)} />
      <g clipPath={`url(#${id}c)`}>
        <Screen sw={sw} sh={sh} t={t} mode={mode} k={k} />
        <path d={`M ${-sw / 2} ${-sh * 0.1} L ${sw * 0.2} ${-sh / 2} L ${sw * 0.42} ${-sh / 2} L ${-sw / 2} ${sh * 0.12} Z`} fill="#FFFFFF" opacity={0.06} />
      </g>
      <circle cx={-sw * 0.3} cy={-sh / 2 + w * 0.07} r={w * 0.035} fill="#050608" />
    </g>
  );
};
