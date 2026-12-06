// MOCKUP BARU video promo "Stop PMO" (gaya ref-2: kartu/HP rapi, miring sedikit, bayangan lembut, mengambang). k = progres beat, t = frame.
import React from 'react';
import {Card, BrowserBar} from './Card';
import {PhonePromo, VideoThumb} from './PhonePromo';

const F = 'Poppins';
// jari telunjuk (tangan karakter dari bawah) untuk tap/skip di mockup
export const TapFinger: React.FC<{x: number; y: number; press: number}> = ({x, y, press}) => (
  <g transform={`translate(${x},${y + (1 - press) * 26})`}>
    <rect x={-14} y={0} width={28} height={90} rx={14} fill="#F1C9A5" />
    <rect x={-26} y={70} width={70} height={110} rx={30} fill="#F1C9A5" />
    <ellipse cx={0} cy={10} rx={9} ry={8} fill="#F8DCC0" />
    <rect x={-30} y={150} width={78} height={60} rx={16} fill="#26346A" />
  </g>
);

// B7: pemutar video (kartu gelap ala browser) — tombol SKIP INTRO ditekan (k 0,3) lalu progress loncat ke tengah
export const PlayerMockup: React.FC<{t: number; k: number}> = ({t, k}) => {
  const press = k > 0.22 && k < 0.42 ? 1 : 0, jumped = k > 0.38;
  const p = jumped ? Math.min(0.55, 0.06 + (k - 0.38) * 3) : 0.03 + k * 0.05;
  return (
    <Card w={700} h={470} t={t} variant="dark" tilt={-2} label="SIMULASI · PEMUTAR VIDEO">
      <BrowserBar w={700} top={-235} url="kelas · stop-pmo / video 1" dark />
      <g transform="translate(0,-10)"><VideoThumb w={640} h={300} t={t} /></g>
      <text x={-310} y={-130} fontFamily={F} fontWeight={700} fontSize={20} fill="#C9CED8">{jumped ? 'Bab 2 · Inti Materi' : 'Intro'}</text>
      <rect x={-310} y={160} width={620} height={8} rx={4} fill="#3A4152" />
      <rect x={-310} y={160} width={620 * p} height={8} rx={4} fill="#FF4D6D" />
      <circle cx={-310 + 620 * p} cy={164} r={11} fill="#FFFFFF" />
      {jumped && k < 0.6 && <path d={`M ${-310 + 620 * 0.06} 140 Q ${-310 + 620 * 0.3} 90 ${-310 + 620 * p} 140`} stroke="#FFB648" strokeWidth={4} fill="none" strokeDasharray="8 8" />}
      <g transform={`translate(200,90) scale(${press ? 0.92 : 1})`}>
        <rect x={-100} y={-30} width={200} height={60} rx={14} fill={press || jumped ? '#FFFFFF' : '#0B0F1A'} stroke="#FFFFFF" strokeWidth={3} opacity={0.95} />
        <text y={10} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} fill={press || jumped ? '#0B0F1A' : '#FFFFFF'}>SKIP INTRO ›</text>
        {k > 0.22 && k < 0.6 && <circle r={30 + (k - 0.22) * 260} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={Math.max(0, 0.6 - (k - 0.22) * 1.6)} />}
      </g>
      {k < 0.45 && <TapFinger x={230} y={110} press={press} />}
    </Card>
  );
};

// B8-9: HP besar halaman produk STOP PMO (logo SELALU bareng sampul e-book + thumbnail video), digulir pelan; flick = logo neon flicker
export const ProductMockup: React.FC<{t: number; scroll?: number; flick?: number; s?: number}> = ({t, scroll = 0, flick = -1, s = 1}) => (
  <g transform={`scale(${s}) rotate(${-3 + Math.sin(t * 0.03) * 0.6}) translate(0,${Math.sin(t * 0.05) * 6})`}>
    <PhonePromo t={t} w={330} h={680} mode="product" scroll={scroll} flick={flick} glow={1} />
  </g>
);

// B10: HP besar profil sosial generik — jari mengetuk teks link di bio, riak tap (k)
export const SocialMockup: React.FC<{t: number; k: number; s?: number}> = ({t, k, s = 1}) => {
  const press = k > 0.25 ? 1 : 0;
  return (
    <g transform={`scale(${s}) rotate(${2 + Math.sin(t * 0.03) * 0.6}) translate(0,${Math.sin(t * 0.05) * 6})`}>
      <PhonePromo t={t} w={330} h={680} mode="social" k={k > 0.25 ? (k - 0.25) * 0.66 : 0} glow={1} />
      <TapFinger x={118} y={150} press={press} />
    </g>
  );
};
