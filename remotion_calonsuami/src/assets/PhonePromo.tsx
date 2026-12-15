// HP BARU video promo "Stop PMO" (beda dari PhoneBody/Phone18/HandsetNk/HandsetTd lama): sudut sangat membulat (rx 18% lebar),
// bingkai aluminium terang tipis + kaca hitam, pulau kamera "pill" di atas, tombol samping kanan. Layar (mode):
//  'adult'   = 18+ : kaca buram pink-ungu bergaris diagonal (frosted) + sensor bar hitam + tag kotak "18+" (tanpa konten apa pun)
//  'off'     = layar mati (hitam + pantulan diagonal)
//  'product' = halaman produk: logo PMO SAVIOR di atas (selalu BARENG sampul e-book "STOP PMO" + thumbnail video ber-play), tombol "Dapatkan"
//  'player'  = pemutar video lanskap: progress bar + tombol "SKIP INTRO" (k: 0 = di awal, 1 = sudah loncat ke tengah)
//  'social'  = profil media sosial GENERIK fiktif (tanpa logo platform): avatar logo + nama + bio + teks link menyala (k = riak tap)
import React from 'react';
import {staticFile} from 'remotion';
import {useSid} from '../components/Phone';

export type PpMode = 'adult' | 'off' | 'product' | 'player' | 'social';
const F = 'Poppins';

export const Frosted18: React.FC<{w: number; h: number; t: number; seed?: number; tag?: number; bar?: boolean}> = ({w, h, t, seed = 1, tag = 1, bar = true}) => {
  const id = useSid('fr');
  const blobs = Array.from({length: 7}).map((_, i) => {
    const r = Math.abs(Math.sin(i * 7.31 + seed * 2.7)) ;
    return {x: (Math.sin(i * 3.1 + seed) * 0.35) * w, y: (Math.cos(i * 2.3 + seed) * 0.35) * h + Math.sin(t * 0.03 + i) * 4, r: (0.18 + r * 0.22) * Math.min(w, h)};
  });
  const m = Math.min(w, h * 0.7);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7A2E8E" /><stop offset="1" stopColor="#E0508E" /></linearGradient>
        <filter id={`${id}b`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={Math.max(3, m * 0.09)} /></filter>
        <clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath>
        <pattern id={`${id}p`} width={m * 0.09} height={m * 0.09} patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width={m * 0.045} height={m * 0.09} fill="#FFFFFF" opacity={0.08} />
        </pattern>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id}g)`} />
        <g filter={`url(#${id}b)`}>{blobs.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={i % 2 ? '#FFC2DC' : '#B24FA8'} opacity={0.8} />)}</g>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id}p)`} />
      </g>
      {bar && <rect x={-w * 0.44} y={-h * 0.06} width={w * 0.88} height={h * 0.12} rx={2} fill="#050507" opacity={0.92} />}
      {tag > 0 && (
        <g transform={`translate(${-w / 2 + m * 0.2},${-h / 2 + m * 0.14}) scale(${tag})`}>
          <rect x={-m * 0.15} y={-m * 0.08} width={m * 0.3} height={m * 0.16} rx={m * 0.03} fill="#111" stroke="#FF4D6D" strokeWidth={m * 0.018} />
          <text y={m * 0.05} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={m * 0.12} fill="#FF4D6D">18+</text>
        </g>
      )}
    </g>
  );
};

// neon logo flicker: k 0..0,6 berkedip tak beraturan, lalu stabil menyala
export const neonOn = (k: number, t: number) => (k >= 0.6 ? 1 : [0, 1, 0, 0.4, 1, 0, 1, 0.6, 0, 1][Math.floor(k * 16) % 10] * (0.85 + 0.15 * Math.sin(t * 2)));
const Logo: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <image href={staticFile('pmo_savior.png')} x={x - w / 2} y={y - (w * 339) / 498 / 2} width={w} height={(w * 339) / 498} />
);

// sampul e-book "STOP PMO" (dipakai di layar produk & aset lain)
export const EbookCover: React.FC<{w: number; h: number}> = ({w, h}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.04} fill="#122A3A" />
    <rect x={-w / 2} y={-h / 2} width={w * 0.08} height={h} fill="#0A1824" />
    <rect x={-w * 0.36} y={-h * 0.36} width={w * 0.72} height={h * 0.3} rx={w * 0.03} fill="#3EE6D0" opacity={0.18} />
    <text y={-h * 0.18} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={w * 0.2} fill="#FFFFFF">STOP</text>
    <text y={h * 0.02} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={w * 0.24} fill="#3EE6D0">PMO</text>
    <rect x={-w * 0.3} y={h * 0.1} width={w * 0.6} height={h * 0.025} rx={2} fill="#FFFFFF" opacity={0.5} />
    <rect x={-w * 0.22} y={h * 0.16} width={w * 0.44} height={h * 0.025} rx={2} fill="#FFFFFF" opacity={0.3} />
    <text y={h * 0.38} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={w * 0.08} fill="#FFB648">E-BOOK</text>
  </g>
);
// thumbnail video dengan tombol play
export const VideoThumb: React.FC<{w: number; h: number; t: number}> = ({w, h, t}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.05} fill="#1F2A44" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.5} rx={w * 0.05} fill="#2E3F66" opacity={0.6} />
    <circle cx={-w * 0.25} cy={-h * 0.05} r={h * 0.18} fill="#FFB648" opacity={0.25} />
    <circle r={h * 0.2 * (1 + 0.05 * Math.sin(t * 0.25))} fill="#FFFFFF" opacity={0.92} />
    <path d={`M ${-h * 0.06} ${-h * 0.1} L ${h * 0.11} 0 L ${-h * 0.06} ${h * 0.1} Z`} fill="#1F2A44" />
    <rect x={w * 0.22} y={h * 0.28} width={w * 0.22} height={h * 0.14} rx={3} fill="#000" opacity={0.6} />
    <text x={w * 0.33} y={h * 0.39} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={h * 0.1} fill="#FFFFFF">12:40</text>
  </g>
);

export const PhonePromo: React.FC<{w?: number; h?: number; mode?: PpMode; t: number; k?: number; glow?: number; scroll?: number; flick?: number}> = ({
  w = 120, h = 250, mode = 'off', t, k = 0, glow = 1, scroll = 0, flick = -1,
}) => {
  const id = useSid('pp');
  const r = w * 0.18, bz = w * 0.045, sw = w - bz * 2, sh = h - bz * 2;
  const glowCol = mode === 'adult' ? '#E0508E' : mode === 'product' || mode === 'social' ? '#FFB648' : mode === 'player' ? '#6FB4FF' : '#000';
  const screen = (() => {
    switch (mode) {
      case 'adult': return <Frosted18 w={sw} h={sh} t={t} />;
      case 'product': {
        const sy = -scroll * sh * 0.18;
        return (
          <g>
            <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#F7F4EE" />
            <g transform={`translate(0,${sy})`}>
              <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh * 0.24} fill="#0E1420" />
              {flick >= 0 && <ellipse cx={0} cy={-sh / 2 + sh * 0.14} rx={sw * 0.3} ry={sh * 0.06} fill="#FFB648" opacity={0.35 * neonOn(flick, t)} />}
              <g opacity={flick >= 0 ? 0.15 + 0.85 * neonOn(flick, t) : 1}><Logo x={0} y={-sh / 2 + sh * 0.14} w={sw * 0.34} /></g>
              <g transform={`translate(${-sw * 0.2},${-sh * 0.12})`}><EbookCover w={sw * 0.42} h={sh * 0.27} /></g>
              <g transform={`translate(${sw * 0.22},${-sh * 0.12})`}><VideoThumb w={sw * 0.4} h={sh * 0.2} t={t} /></g>
              <text x={-sw * 0.42} y={sh * 0.1} fontFamily={F} fontWeight={800} fontSize={sw * 0.075} fill="#1A1E2A">Stop PMO</text>
              <text x={-sw * 0.42} y={sh * 0.15} fontFamily={F} fontWeight={600} fontSize={sw * 0.05} fill="#6A707E">e-book + video</text>
              {[0, 1, 2].map((i) => <rect key={i} x={-sw * 0.42} y={sh * 0.19 + i * sh * 0.04} width={sw * (0.84 - i * 0.18)} height={sh * 0.018} rx={3} fill="#D8D2C6" />)}
              <rect x={-sw * 0.4} y={sh * 0.33} width={sw * 0.8} height={sh * 0.08} rx={sh * 0.04} fill="#0E1420" />
              <text y={sh * 0.385} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={sw * 0.07} fill="#3EE6D0">Dapatkan</text>
            </g>
          </g>
        );
      }
      case 'player': {
        // layar lanskap: digambar dalam koordinat lanskap (lebar = sh, tinggi = sw), diputar -90
        const W = sh, H = sw, p = k > 0.5 ? 0.52 + (t % 300) / 3000 : 0.04 + k * 0.02;
        return (
          <g transform="rotate(-90)">
            <rect x={-W / 2} y={-H / 2} width={W} height={H} fill="#0B0F1A" />
            <circle cx={-W * 0.15} cy={-H * 0.05} r={H * 0.28} fill="#2E3F66" opacity={0.7} />
            <rect x={W * 0.05} y={-H * 0.3} width={W * 0.3} height={H * 0.4} rx={6} fill="#3A4A7A" opacity={0.6} />
            <text x={-W * 0.44} y={-H * 0.32} fontFamily={F} fontWeight={700} fontSize={H * 0.09} fill="#C9CED8">{k > 0.5 ? 'Bab 2 · Inti Materi' : 'Intro'}</text>
            <rect x={-W * 0.44} y={H * 0.3} width={W * 0.88} height={H * 0.035} rx={3} fill="#3A4152" />
            <rect x={-W * 0.44} y={H * 0.3} width={W * 0.88 * p} height={H * 0.035} rx={3} fill="#FF4D6D" />
            <circle cx={-W * 0.44 + W * 0.88 * p} cy={H * 0.318} r={H * 0.04} fill="#FFFFFF" />
            <g transform={`translate(${W * 0.31},${H * 0.12}) scale(${k > 0.2 && k < 0.5 ? 0.92 : 1})`}>
              <rect x={-W * 0.12} y={-H * 0.08} width={W * 0.24} height={H * 0.16} rx={H * 0.03} fill={k > 0.2 ? '#FFFFFF' : '#1A1E2A'} stroke="#FFFFFF" strokeWidth={2} opacity={0.95} />
              <text y={H * 0.03} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={H * 0.07} fill={k > 0.2 ? '#0B0F1A' : '#FFFFFF'}>SKIP INTRO ›</text>
            </g>
          </g>
        );
      }
      case 'social': {
        const rip = k > 0 ? (k * 3) % 1 : 0;
        return (
          <g>
            <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#F4F1EA" />
            <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh * 0.22} fill="#22314F" />
            <circle cx={0} cy={-sh * 0.27} r={sw * 0.2} fill="#0E1420" stroke="#F4F1EA" strokeWidth={sw * 0.025} />
            <Logo x={0} y={-sh * 0.27} w={sw * 0.32} />
            <text y={-sh * 0.08} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={sw * 0.085} fill="#1A1E2A">PMO Savior</text>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <text x={-sw * 0.28 + i * sw * 0.28} y={-sh * 0.0} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={sw * 0.06} fill="#1A1E2A">{['86', '51K', '1'][i]}</text>
                <text x={-sw * 0.28 + i * sw * 0.28} y={sh * 0.035} textAnchor="middle" fontFamily={F} fontWeight={500} fontSize={sw * 0.04} fill="#7C8496">{['post', 'pengikut', 'link'][i]}</text>
              </g>
            ))}
            {[0, 1].map((i) => <rect key={i} x={-sw * 0.38} y={sh * 0.08 + i * sh * 0.035} width={sw * (0.76 - i * 0.2)} height={sh * 0.018} rx={3} fill="#C9C3B6" />)}
            <g transform={`translate(0,${sh * 0.21})`}>
              <rect x={-sw * 0.42} y={-sh * 0.045} width={sw * 0.84} height={sh * 0.09} rx={sh * 0.045} fill="#FFB648" opacity={0.25 + 0.15 * Math.sin(t * 0.3)} />
              <text y={sh * 0.015} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={sw * 0.07} fill="#B8641A">link.bio/stop-pmo</text>
              {rip > 0 && <circle r={sw * (0.05 + rip * 0.35)} fill="none" stroke="#FFB648" strokeWidth={sw * 0.02} opacity={1 - rip} />}
            </g>
            {[0, 1, 2].map((i) => <rect key={i} x={-sw * 0.45 + i * sw * 0.31} y={sh * 0.3} width={sw * 0.28} height={sh * 0.17} fill={['#D8D2C6', '#C9C3B6', '#E2DDD2'][i]} />)}
          </g>
        );
      }
      default:
        return (
          <g>
            <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#08090D" />
            <path d={`M ${-sw / 2} ${sh * 0.1} L ${sw / 2} ${-sh * 0.3} L ${sw / 2} ${-sh * 0.15} L ${-sw / 2} ${sh * 0.25} Z`} fill="#FFFFFF" opacity={0.05} />
          </g>
        );
    }
  })();
  const on = mode !== 'off';
  return (
    <g>
      <defs>
        <filter id={`${id}g`} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={w * 0.16} /></filter>
        <clipPath id={`${id}s`}><rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={r * 0.75} /></clipPath>
      </defs>
      {on && glow > 0 && <rect x={-w * 0.6} y={-h * 0.56} width={w * 1.2} height={h * 1.12} rx={w * 0.3} fill={glowCol} opacity={0.4 * glow} filter={`url(#${id}g)`} />}
      <rect x={-w / 2 - w * 0.02} y={-h / 2 - w * 0.02} width={w * 1.04} height={h + w * 0.04} rx={r * 1.1} fill="#C9CDD6" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="#0B0C10" />
      <rect x={w / 2 + w * 0.01} y={-h * 0.18} width={w * 0.025} height={h * 0.1} rx={2} fill="#9AA0AC" />
      <g clipPath={`url(#${id}s)`}>{screen}</g>
      <rect x={-w * 0.13} y={-h / 2 + bz + w * 0.03} width={w * 0.26} height={w * 0.07} rx={w * 0.035} fill="#000" />
    </g>
  );
};
