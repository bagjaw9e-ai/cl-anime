// KARTU / MOCKUP BARU video "kortisol & magnesium" (gaya ref-2): kartu rapi sudut 16 px, bayangan lembut besar, miring ±2-6°, melayang pelan,
// efek "ditempel" (selotip) & "difoto" (bingkai polaroid + flash). Isi literal per beat. 18+ hanya blur + sensor bar + badge (Censor18Kt).
import React from 'react';
import {Censor18Kt, ChocolateBar, KtGlow, KtTag, Spinach} from '../components/KortisolProps';
import {useSid} from '../components/Phone';
import {MgFactoryKt, RubberStampKt} from '../illustrations/ktIll';

const OUT = '#14161C';
const F = 'Poppins';
const NAVY = '#0E1A33';
const TEAL = '#3FD0C0';
const cl = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const c = cl(x); return c * c * (3 - 2 * c); };

/* ---------- selotip ---------- */
export const TapeKt: React.FC<{x: number; y: number; rot?: number; w?: number}> = ({x, y, rot = -8, w = 110}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <path d={`M ${-w / 2} -17 L ${w / 2} -17 L ${w / 2 - 4} -9 L ${w / 2} -1 L ${w / 2 - 4} 8 L ${w / 2} 17 L ${-w / 2} 17 L ${-w / 2 + 4} 9 L ${-w / 2} 0 L ${-w / 2 + 4} -8 Z`}
      fill="#EFE3C2" opacity={0.86} />
    <rect x={-w / 2} y={-17} width={w} height={6} fill="#FFFFFF" opacity={0.25} />
  </g>
);

/* ---------- cangkang kartu: bayangan lembut + miring + melayang + selotip opsional ---------- */
export const CardShellKt: React.FC<{t: number; w: number; h: number; fill?: string; rot?: number; tape?: boolean; float?: boolean; r?: number; children?: React.ReactNode}> = ({
  t, w, h, fill = '#FBF8F2', rot = -3, tape = false, float = true, r = 16, children,
}) => {
  const id = useSid('cs');
  const fy = float ? Math.sin(t * 0.06) * 6 : 0, fr = float ? Math.sin(t * 0.045) * 0.6 : 0;
  return (
    <g transform={`translate(0,${fy}) rotate(${rot + fr})`}>
      <defs>
        <filter id={`${id}s`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={22} /></filter>
        <clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} /></clipPath>
      </defs>
      <rect x={-w / 2 + 14} y={-h / 2 + 30} width={w} height={h} rx={r} fill="#000" opacity={0.42} filter={`url(#${id}s)`} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={fill} />
      <g clipPath={`url(#${id}c)`}>{children}</g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={2} />
      {tape && <><TapeKt x={-w / 2 + 34} y={-h / 2 + 8} rot={-32} /><TapeKt x={w / 2 - 34} y={-h / 2 + 8} rot={32} /></>}
    </g>
  );
};

/* ---------- polaroid "difoto": bingkai putih + foto + keterangan + flash ---------- */
export const PolaroidKt: React.FC<{t: number; w?: number; caption: string; bg?: string; flash?: number; rot?: number; children?: React.ReactNode}> = ({
  t, w = 300, caption, bg = '#2A3A30', flash = 0, rot = 4, children,
}) => {
  const ph = w - 36, h = w * 1.2;
  return (
    <CardShellKt t={t} w={w} h={h} fill="#FFFFFF" rot={rot} r={6}>
      <rect x={-ph / 2} y={-h / 2 + 18} width={ph} height={ph} fill={bg} />
      <g transform={`translate(0,${-h / 2 + 18 + ph / 2})`}>{children}</g>
      <rect x={-ph / 2} y={-h / 2 + 18} width={ph} height={ph * 0.35} fill="#FFFFFF" opacity={0.06} />
      <text y={h / 2 - 26} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={w * 0.11} letterSpacing={3} fill="#2A2E38">{caption}</text>
      {flash > 0 && <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#FFFFFF" opacity={flash} />}
      <TapeKt x={0} y={-h / 2 - 4} rot={-3} w={120} />
    </CardShellKt>
  );
};
// isi foto makanan (dipakai polaroid)
export const FoodShotKt: React.FC<{t: number; kind: 'almond' | 'kacang' | 'cokelat' | 'bayam'; s?: number}> = ({t, kind, s = 1}) => (
  <g transform={`scale(${s})`}>
    <KtGlow r={120} op={0.5} />
    {kind === 'almond' && <g transform="scale(1.5)">{Array.from({length: 9}).map((_, i) => (
      <g key={i} transform={`translate(${-40 + (i % 3) * 40 + Math.sin(i) * 6},${-30 + Math.floor(i / 3) * 30}) rotate(${i * 37 + Math.sin(t * 0.05 + i) * 3})`}>
        <path d="M 0 -16 C 12 -11 12 9 0 16 C -12 9 -12 -11 0 -16 Z" fill="#B8763F" stroke="#5A3216" strokeWidth={2.5} /><path d="M -3 -10 Q -6 0 -2 10" stroke="#8A5226" strokeWidth={1.5} fill="none" /></g>
    ))}</g>}
    {kind === 'kacang' && <g transform="scale(1.4)">{Array.from({length: 10}).map((_, i) => (
      <g key={i} transform={`translate(${-44 + (i % 4) * 30},${-28 + Math.floor(i / 4) * 26}) rotate(${i * 41 + Math.sin(t * 0.05 + i) * 3})`}>
        <path d="M -15 -7 C -22 -7 -22 7 -15 7 C -9 7 -5 4 0 4 C 5 4 9 7 15 7 C 22 7 22 -7 15 -7 C 9 -7 5 -4 0 -4 C -5 -4 -9 -7 -15 -7 Z" fill="#D9A766" stroke="#7A5226" strokeWidth={2.5} /></g>
    ))}</g>}
    {kind === 'cokelat' && <g transform="scale(1.6)"><ChocolateBar k={0.3 + 0.3 * Math.max(0, Math.sin(t * 0.08))} /></g>}
    {kind === 'bayam' && <g transform="translate(0,50) scale(1.5)"><Spinach t={t} /></g>}
  </g>
);

/* ---------- B11 · kartu tabel periodik "Mg · 12 · Magnesium" + sapuan cahaya ---------- */
export const PeriodicCardKt: React.FC<{t: number; sweep?: number}> = ({t, sweep = 1}) => {
  const sx = -420 + sm(sweep) * 840;
  return (
    <g>
      <KtGlow r={330} op={0.45} color="#4BE38A" />
      <CardShellKt t={t} w={440} h={540} rot={-4}>
        <text x={0} y={-218} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} letterSpacing={5} fill="#7A8478">TABEL PERIODIK</text>
        <rect x={-180} y={-190} width={360} height={360} rx={18} fill="#DFF7E7" stroke="#2FAA5A" strokeWidth={8} />
        <text x={-150} y={-130} fontFamily={F} fontWeight={800} fontSize={52} fill="#1E5A36">12</text>
        <text x={150} y={-136} textAnchor="end" fontFamily={F} fontWeight={700} fontSize={26} fill="#4A7A5A">24,305</text>
        <text x={0} y={36} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={170} fill="#123A24">Mg</text>
        <text x={0} y={142} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill="#1E5A36">Magnesium</text>
        <text x={0} y={232} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={24} letterSpacing={3} fill="#7A8478">LOGAM ALKALI TANAH</text>
        <g transform={`translate(${sx},0) skewX(-18)`}><rect x={-50} y={-300} width={100} height={600} fill="#FFFFFF" opacity={0.55} /><rect x={60} y={-300} width={24} height={600} fill="#FFFFFF" opacity={0.35} /></g>
      </CardShellKt>
    </g>
  );
};

/* ---------- B12 · kartu siluet tubuh BERPAKAIAN + pabrik Mg kecil (pintu gulung tutup) + cap NGGAK PRODUKSI ---------- */
export const BodyFactoryCardKt: React.FC<{t: number; close?: number; stamp?: number}> = ({t, close = 0, stamp = 0}) => (
  <CardShellKt t={t} w={480} h={640} rot={3}>
    <rect x={-240} y={-320} width={480} height={640} fill="#EEF3F8" />
    <text x={0} y={-262} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={26} letterSpacing={5} fill="#6A7488">TUBUH KITA</text>
    {/* siluet berpakaian: kepala, kaos, celana, sepatu */}
    <g fill="#C9D3E2" stroke="#7A879C" strokeWidth={4}>
      <circle cx={0} cy={-190} r={46} />
      <rect x={-16} y={-146} width={32} height={22} />
      <path d="M -120 -122 L -40 -128 Q 0 -112 40 -128 L 120 -122 L 160 -40 L 118 -22 L 100 -60 L 100 120 L -100 120 L -100 -60 L -118 -22 L -160 -40 Z" />
      <path d="M -100 120 L 100 120 L 92 270 L 22 270 L 0 160 L -22 270 L -92 270 Z" fill="#AEBBD0" />
      <rect x={-98} y={268} width={78} height={22} rx={10} fill="#8A97AC" />
      <rect x={20} y={268} width={78} height={22} rx={10} fill="#8A97AC" />
    </g>
    <path d="M -40 -128 Q 0 -100 40 -128" stroke="#7A879C" strokeWidth={4} fill="none" />
    <g transform="translate(0,100) scale(0.5)"><MgFactoryKt t={t} close={close} /></g>
    {stamp > 0 && <g transform="translate(0,10)"><RubberStampKt t={t} k={stamp} text="NGGAK PRODUKSI" w={400} /></g>}
  </CardShellKt>
);

/* ---------- B19/B20 · kartu otak samping: amigdala bentuk almond + stiker 18+ nempel (dikelupas gagal) → menyala + senyum ---------- */
export const BrainAmygdalaCardKt: React.FC<{t: number; peel?: number; glow?: number; sticker?: boolean; stick?: number}> = ({t, peel = 0, glow = 0, sticker = true, stick = 1}) => {
  const ax = 30, ay = 70; // posisi amigdala
  // kelupas: sudut kanan atas terangkat lalu nempel lagi (gagal)
  const lift = peel < 0.7 ? sm(peel / 0.5) : 1 - sm((peel - 0.7) / 0.15);
  const sx = glow > 0 ? -70 : 0, sy = glow > 0 ? -52 : 0, srot = glow > 0 ? -18 : -6;
  const sw = 150, sh = 110;
  return (
    <CardShellKt t={t} w={600} h={500} rot={-3} fill="#FBF6EE">
      <text x={-270} y={-206} fontFamily={F} fontWeight={800} fontSize={24} letterSpacing={4} fill="#8A7A6A">OTAK · TAMPAK SAMPING</text>
      {/* otak */}
      <g transform="translate(0,20)">
        <path d="M -230 40 C -260 -60 -190 -170 -70 -180 C 10 -210 140 -190 200 -120 C 260 -60 250 40 190 70 C 170 110 120 120 80 100 C 40 130 -40 130 -90 110 C -160 120 -220 100 -230 40 Z"
          fill="#F4C3CF" stroke="#B85C7A" strokeWidth={6} />
        <path d="M 120 100 C 160 100 220 110 214 150 C 200 190 130 180 110 150 Z" fill="#E8A9BA" stroke="#B85C7A" strokeWidth={5} />
        <path d="M 60 110 C 70 150 60 190 50 220 L 20 220 C 30 180 30 140 20 112" fill="#E8A9BA" stroke="#B85C7A" strokeWidth={5} />
        <path d="M -170 -90 Q -120 -120 -90 -80 Q -60 -40 -110 -20 M -40 -150 Q 0 -110 -30 -70 Q -50 -40 0 -20 M 60 -160 Q 90 -120 60 -90 Q 40 -60 90 -40 M 150 -110 Q 120 -70 160 -40 M -200 0 Q -150 10 -140 50 M -60 30 Q -20 0 20 20"
          stroke="#C97A90" strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* amigdala */}
        {glow > 0 && <KtGlow x={ax} y={ay} r={120} op={0.7 * glow} color="#FFB648" />}
        <g transform={`translate(${ax},${ay}) rotate(-20)`}>
          <path d="M 0 -34 C 26 -26 28 20 0 34 C -28 20 -26 -26 0 -34 Z" fill={glow > 0 ? '#FFC24A' : '#D98A5A'} stroke="#7A3A1A" strokeWidth={4} />
          {glow > 0 && <g opacity={glow}><circle cx={-8} cy={-6} r={3.5} fill="#3A1A08" /><circle cx={8} cy={-6} r={3.5} fill="#3A1A08" />
            <path d="M -10 8 Q 0 18 10 8" stroke="#3A1A08" strokeWidth={3.5} fill="none" strokeLinecap="round" /></g>}
        </g>
        <line x1={ax + 30} y1={ay + 30} x2={200} y2={200} stroke="#2A2E38" strokeWidth={3} />
        <KtTag x={214} y={226} text="AMIGDALA" s={1} color="#FFFFFF" />
      </g>
      {/* stiker 18+ (blur + sensor + badge) */}
      {sticker && stick > 0 && (
        <g transform={`translate(${ax + sx},${ay + 20 + sy}) rotate(${srot + (1 - stick) * 14}) scale(${1 + (1 - stick) * 0.7})`} opacity={Math.min(1, stick * 2.5)}>
          <rect x={-sw / 2 - 8} y={-sh / 2 - 8} width={sw + 16} height={sh + 16} rx={14} fill="#000" opacity={0.25} transform="translate(5,7)" />
          <rect x={-sw / 2 - 8} y={-sh / 2 - 8} width={sw + 16} height={sh + 16} rx={14} fill="#FFFFFF" />
          <Censor18Kt w={sw} h={sh} t={t} />
          {lift > 0.02 && (
            <g>
              <path d={`M ${sw / 2 + 8 - 70 * lift} ${-sh / 2 - 8} L ${sw / 2 + 8} ${-sh / 2 - 8} L ${sw / 2 + 8} ${-sh / 2 - 8 + 60 * lift} Z`} fill="#FBF6EE" />
              <path d={`M ${sw / 2 + 8 - 70 * lift} ${-sh / 2 - 8} L ${sw / 2 + 8 - 10 * lift} ${-sh / 2 - 8 - 46 * lift} L ${sw / 2 + 8} ${-sh / 2 - 8 + 60 * lift} Z`} fill="#E8E2D6" stroke="#C9C2B4" strokeWidth={2} />
              {/* klik teal ala editor */}
              <circle cx={sw / 2 + 8 - 10 * lift} cy={-sh / 2 - 8 - 46 * lift} r={22 + 6 * Math.sin(t * 0.4)} fill="none" stroke={TEAL} strokeWidth={4} />
              <path d={`M ${sw / 2 + 4 - 10 * lift} ${-sh / 2 - 12 - 46 * lift} l 0 34 l 9 -8 l 7 14 l 6 -3 l -7 -14 l 12 -1 Z`} fill="#FFFFFF" stroke={NAVY} strokeWidth={2.5} />
            </g>
          )}
        </g>
      )}
    </CardShellKt>
  );
};

/* ---------- B21 · notifikasi menumpuk (fiktif) ---------- */
const NOTIF = [
  {app: 'KANTOR', c: '#FF8A3A', msg: 'Revisi laporan malam ini ya'},
  {app: 'TAGIHAN', c: '#E8343E', msg: 'Jatuh tempo besok'},
  {app: 'GRUP KELUARGA', c: '#2FAA5A', msg: '27 pesan baru'},
  {app: 'PERJALANAN', c: '#4E8BFF', msg: 'Macet total · +45 menit'},
];
export const NotifStackKt: React.FC<{t: number; n?: number}> = ({t, n = 4}) => {
  const W = 540, H = 112, G = 18;
  const vis = Math.min(NOTIF.length, Math.ceil(n));
  return (
    <g>
      {NOTIF.slice(0, vis).map((it, i) => {
        const k = sm(n - i); // masuk dari atas
        const slot = vis - 1 - i; // terbaru di atas
        const y = slot * (H + G) - (1 - k) * 120 + Math.sin(t * 0.06 + i) * 3;
        return (
          <g key={i} transform={`translate(0,${y}) rotate(${(i % 2 ? 1.5 : -1.5)})`} opacity={k}>
            <rect x={-W / 2 + 8} y={14} width={W} height={H} rx={24} fill="#000" opacity={0.3} />
            <rect x={-W / 2} y={0} width={W} height={H} rx={24} fill="#F7F8FB" opacity={0.96} />
            <rect x={-W / 2 + 18} y={22} width={68} height={68} rx={16} fill={it.c} />
            <text x={-W / 2 + 52} y={70} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={36} fill="#FFFFFF">{it.app[0]}</text>
            <text x={-W / 2 + 104} y={46} fontFamily={F} fontWeight={800} fontSize={24} letterSpacing={1.5} fill="#2A2E38">{it.app}</text>
            <text x={W / 2 - 22} y={46} textAnchor="end" fontFamily={F} fontWeight={700} fontSize={20} fill="#9AA0AA">baru</text>
            <text x={-W / 2 + 104} y={84} fontFamily={F} fontWeight={700} fontSize={26} fill="#4A5060">{it.msg}</text>
          </g>
        );
      })}
    </g>
  );
};

/* ---------- B22 · peta navigasi HP: "PULANG – RUTE TERCEPAT", tujuan tertutup blur 18+ ---------- */
export const NavMapCardKt: React.FC<{t: number; route?: number; w?: number}> = ({t, route = 1, w = 400}) => {
  const id = useSid('nav');
  const h = w * 1.95, sw = w - 30, sh = h - 40;
  const path = 'M -90 300 L -90 160 L 40 160 L 40 60 L -40 60 L -40 0 L 90 0 L 90 -80';
  return (
    <g transform={`rotate(4) translate(0,${Math.sin(t * 0.06) * 6})`}>
      <defs><clipPath id={`${id}s`}><rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={30} /></clipPath>
        <filter id={`${id}b`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={20} /></filter></defs>
      <rect x={-w / 2 + 14} y={-h / 2 + 30} width={w} height={h} rx={46} fill="#000" opacity={0.42} filter={`url(#${id}b)`} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={46} fill="#151821" stroke={OUT} strokeWidth={5} />
      <g clipPath={`url(#${id}s)`}>
        <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#EAE4D6" />
        <path d="M -200 -60 Q -60 -20 0 -80 Q 80 -150 200 -110 L 200 -80 Q 80 -120 10 -50 Q -60 10 -200 -30 Z" fill="#9FD0F0" />
        <rect x={60} y={80} width={130} height={150} rx={20} fill="#BFE2B0" />
        {[-140, -40, 40, 140].map((x) => <rect key={x} x={x - 7} y={-sh / 2} width={14} height={sh} fill="#FFFFFF" />)}
        {[-230, -120, 20, 160, 300].map((y) => <rect key={y} x={-sw / 2} y={y - 7} width={sw} height={14} fill="#FFFFFF" />)}
        <path d={path} stroke="#2F7BFF" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1100" strokeDashoffset={1100 * (1 - cl(route))} />
        <circle cx={-90} cy={300} r={14} fill="#2F7BFF" stroke="#FFFFFF" strokeWidth={5} />
        {/* tujuan: blur 18+ */}
        <KtGlow x={90} y={-196} r={110} op={0.6} color="#FF5FA8" />
        <g transform="translate(90,-196)"><Censor18Kt w={130} h={92} t={t} /></g>
        <path d="M 90 -200 C 70 -224 62 -236 62 -250 A 28 28 0 0 1 118 -250 C 118 -236 110 -224 90 -200 Z" fill="#E8343E" stroke="#FFFFFF" strokeWidth={3} transform="translate(0,120)" />
        {/* bar atas */}
        <rect x={-sw / 2} y={-sh / 2} width={sw} height={118} fill="#1E5A3A" />
        <text x={-sw / 2 + 26} y={-sh / 2 + 48} fontFamily={F} fontWeight={900} fontSize={30} fill="#FFFFFF">PULANG</text>
        <text x={-sw / 2 + 26} y={-sh / 2 + 88} fontFamily={F} fontWeight={700} fontSize={23} fill="#BFF2D2">RUTE TERCEPAT</text>
        <path d={`M ${sw / 2 - 60} ${-sh / 2 + 70} l 0 -26 l -12 12 m 12 -12 l 12 12`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* chip ETA */}
        <rect x={-sw / 2 + 20} y={sh / 2 - 108} width={sw - 40} height={86} rx={20} fill="#FFFFFF" />
        <text x={-sw / 2 + 44} y={sh / 2 - 56} fontFamily={F} fontWeight={900} fontSize={32} fill="#1E5A3A">12 mnt</text>
        <text x={sw / 2 - 40} y={sh / 2 - 56} textAnchor="end" fontFamily={F} fontWeight={700} fontSize={24} fill="#6A7488">4,2 km</text>
      </g>
      <rect x={-46} y={-h / 2 + 14} width={92} height={18} rx={9} fill="#0B0D12" />
    </g>
  );
};

/* ---------- B3 · thumbnail video 18+ (blur + sensor bar + badge, tanpa isi) ---------- */
export const Thumb18CardKt: React.FC<{t: number; w?: number}> = ({t, w = 460}) => {
  const h = w * 0.72, vh = w * 0.56;
  return (
    <CardShellKt t={t} w={w} h={h} fill="#1A1D25" rot={-4}>
      <g transform={`translate(0,${-h / 2 + vh / 2})`}><Censor18Kt w={w} h={vh} t={t} /></g>
      <g transform={`translate(0,${-h / 2 + vh / 2 - 40})`}><circle r={40} fill="#0B0D12" opacity={0.6} /><path d="M -12 -20 L 22 0 L -12 20 Z" fill="#FFFFFF" /></g>
      <rect x={-w / 2} y={-h / 2 + vh - 8} width={w} height={8} fill="#3A3F4C" />
      <rect x={-w / 2} y={-h / 2 + vh - 8} width={w * (0.35 + 0.1 * Math.sin(t * 0.02))} height={8} fill="#E8343E" />
      <rect x={-w / 2 + 24} y={-h / 2 + vh + 22} width={w * 0.62} height={18} rx={9} fill="#4A4F5C" />
      <rect x={-w / 2 + 24} y={-h / 2 + vh + 54} width={w * 0.4} height={14} rx={7} fill="#3A3F4C" />
      <rect x={w / 2 - 96} y={-h / 2 + vh - 50} width={78} height={32} rx={8} fill="#0B0D12" opacity={0.8} />
      <text x={w / 2 - 57} y={-h / 2 + vh - 26} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={20} fill="#FFFFFF">12:47</text>
    </CardShellKt>
  );
};

