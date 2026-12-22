// PROPS BARU video "sejak remaja" untuk 43 pose rigRemaja.ts (cek preview/used_assets.md: tidak ada yang dipakai ulang).
// rjHead/rjFront = di dalam badan (ikut filter siluet); rjOuterBack/rjOuterFront = di luar filter (benda bercahaya tetap terang).
// Benda menempel di tangan: digambar di frame torso (TORSO). noFurn = sembunyikan benda besar (bangku, dispenser, laptop) bila scene menggambar sendiri.
import React from 'react';
import {useSid} from './Phone';
import {LumenBrain} from './BrainModel';
import {TubeDigits} from './TubeLed';
import {TAB_PER, TAB_X, CATCH_T} from './rigRemaja';

type Pt = {x: number; y: number};
type Arm = {sh: Pt; el: Pt; hand: Pt; a2: number};
export type RjGeo = {cur: string; prev: string; age: number; t: number; AR: Arm; AL: Arm; torsoH: number; headY: number; tx: number; pitchDY: number; noProps?: boolean;
  noFurn?: boolean; pelvisY: number; k?: number; px: number; py: number; lean: number; liftY: number; headTilt: number; headS: number};
const cl = (x: number) => Math.max(0, Math.min(1, x));
const ss = (x: number) => { const c = cl(x); return c * c * (3 - 2 * c); };
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const F = 'Poppins', PINK = '#FF4FA3', RIM = '#FF9A4A';
const txt = (x: number, y: number, s: string, size: number, fill = '#F4F0E8', anchor: 'start' | 'middle' | 'end' = 'middle') =>
  <text x={x} y={y} textAnchor={anchor} fontFamily={F} fontWeight={800} fontSize={size} fill={fill}>{s}</text>;

/* ---------- isi layar 18+: blur pink + sensor bar + badge (tanpa gambar orang) dalam kotak w x h berpusat 0,0 ---------- */
export const Blur18: React.FC<{w: number; h: number; t: number; r?: number; badge?: boolean}> = ({w, h, t, r = 8, badge = true}) => {
  const id = useSid('b18'), m = Math.min(w, h);
  return (
    <g>
      <defs>
        <clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} /></clipPath>
        {[['a', '#FF8CC4'], ['b', '#FFC4DC'], ['d', '#B02A78']].map(([k, c]) => <radialGradient key={k} id={`${id}${k}`}><stop offset="0" stopColor={c} stopOpacity={0.95} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient>)}
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#5C1440" />
        <ellipse cx={-w * 0.18 + Math.sin(t / 23) * w * 0.05} cy={-h * 0.2} rx={w * 0.55} ry={h * 0.42} fill={`url(#${id}a)`} />
        <ellipse cx={w * 0.22} cy={h * 0.2 + Math.cos(t / 19) * h * 0.04} rx={w * 0.55} ry={h * 0.38} fill={`url(#${id}b)`} />
        <ellipse cx={-w * 0.2} cy={h * 0.4} rx={w * 0.5} ry={h * 0.26} fill={`url(#${id}d)`} />
        <rect x={-w} y={-m * 0.12} width={w * 2} height={m * 0.24} fill="#060408" transform="rotate(-9)" />
      </g>
      {badge && <g transform={`translate(${w * 0.24},${-h * 0.5 + m * 0.26})`}>
        <rect x={-m * 0.25} y={-m * 0.17} width={m * 0.5} height={m * 0.34} rx={m * 0.09} fill="#E3142E" stroke="#FFFFFF" strokeWidth={m * 0.035} />
        <text textAnchor="middle" y={m * 0.085} fontFamily={F} fontWeight={800} fontSize={m * 0.24} fill="#FFFFFF">18+</text></g>}
    </g>
  );
};
/* ---------- HP landai BARU (bodi tipis, tombol samping, kamera titik) ---------- */
export const PinkSlab: React.FC<{t: number; w?: number; glow?: number; children?: React.ReactNode; color?: string}> = ({t, w = 64, glow = 1, children, color = PINK}) => {
  const id = useSid('ps'), h = w * 2.02;
  return (
    <g>
      <defs><radialGradient id={`${id}g`}><stop offset="0" stopColor={color} stopOpacity={0.6} /><stop offset="1" stopColor={color} stopOpacity={0} /></radialGradient></defs>
      {glow > 0 && <ellipse rx={w * 2.3} ry={w * 2.3} fill={`url(#${id}g)`} opacity={glow * (0.88 + 0.12 * Math.sin(t * 0.3))} />}
      <rect x={-w / 2 - 3} y={-h / 2 - 3} width={w + 6} height={h + 6} rx={w * 0.2} fill="#15161D" stroke="#747A8C" strokeWidth={2.4} />
      <rect x={w / 2 + 2} y={-h * 0.2} width={3.5} height={h * 0.13} rx={1.5} fill="#747A8C" />
      {children ?? <Blur18 w={w - 5} h={h - 5} t={t} r={w * 0.15} />}
      <circle cx={0} cy={-h / 2 + 7} r={2.4} fill="#06070B" />
    </g>
  );
};

/* ---------- foto lama: karakter waktu remaja berseragam SMA (kemeja putih, dasi abu, saku OSIS polos) + HP nyala pink 18+ di tangannya ---------- */
export const TeenPhoto: React.FC<{t: number; w?: number}> = ({t, w = 128}) => {
  const id = useSid('tp'), s = w / 128;
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <clipPath id={`${id}c`}><rect x={-54} y={-68} width={108} height={112} /></clipPath>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9B98A" /><stop offset="1" stopColor="#8D6B47" /></linearGradient>
        <radialGradient id={`${id}p`}><stop offset="0" stopColor={PINK} stopOpacity={0.75} /><stop offset="1" stopColor={PINK} stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-64} y={-78} width={128} height={156} rx={4} fill="#EFE4CC" stroke="#B9A47E" strokeWidth={2} />
      <path d="M 40 78 L 64 78 L 64 56 Z" fill="#CDBB95" />
      <g clipPath={`url(#${id}c)`}>
        <rect x={-54} y={-68} width={108} height={112} fill={`url(#${id}b)`} />
        <rect x={-54} y={-30} width={108} height={3} fill="#A07E55" /><rect x={-40} y={-68} width={3} height={60} fill="#A07E55" /><rect x={34} y={-68} width={3} height={60} fill="#A07E55" />
        {/* badan seragam */}
        <path d="M -40 50 Q -38 14 -14 10 L 14 10 Q 38 14 40 50 Z" fill="#F4F2EC" stroke="#C9C2B2" strokeWidth={2} />
        <path d="M -12 9 L 0 22 L 12 9 L 0 5 Z" fill="#E3B48C" /><path d="M -13 9 L -3 24 L -17 20 Z M 13 9 L 3 24 L 17 20 Z" fill="#FFFFFF" stroke="#C9C2B2" strokeWidth={1.4} />
        <path d="M -4 22 L 4 22 L 6 44 L 0 50 L -6 44 Z" fill="#7C8394" /><rect x={15} y={26} width={13} height={13} rx={2} fill="none" stroke="#C9C2B2" strokeWidth={1.6} />
        {/* kepala: rambut belah samping yang sama, pipi lebih bulat */}
        <ellipse cx={-23} cy={-16} rx={4} ry={6} fill="#D9A882" /><ellipse cx={23} cy={-16} rx={4} ry={6} fill="#D9A882" />
        <path d="M 0 -42 C 17 -42 24 -31 24 -17 C 24 -2 13 10 0 11 C -13 10 -24 -2 -24 -17 C -24 -31 -17 -42 0 -42 Z" fill="#F1C9A5" />
        <path d="M -25 -16 C -29 -40 -12 -52 6 -50 C 24 -48 29 -32 25 -16 C 22 -26 17 -31 8 -33 C -2 -26 -14 -28 -20 -27 C -23 -24 -24 -20 -25 -16 Z" fill="#17141C" />
        <rect x={-15} y={-22} width={11} height={3} rx={1.5} fill="#17141C" /><rect x={5} y={-22} width={11} height={3} rx={1.5} fill="#17141C" />
        <ellipse cx={-9} cy={-13} rx={3} ry={3.4} fill="#2A1710" /><ellipse cx={11} cy={-13} rx={3} ry={3.4} fill="#2A1710" />
        <path d="M -5 1 Q 1 4 7 0" stroke="#7A3A2A" strokeWidth={2} fill="none" strokeLinecap="round" />
        {/* HP di tangan, nyala pink */}
        <circle cx={-26} cy={28} r={34} fill={`url(#${id}p)`} opacity={0.85 + 0.15 * Math.sin(t * 0.2)} />
        <g transform="translate(-28,26) rotate(-10)"><rect x={-11} y={-18} width={22} height={36} rx={4} fill="#14151B" /><Blur18 w={18} h={31} t={t} r={2} /></g>
        <ellipse cx={-22} cy={42} rx={9} ry={7} fill="#F1C9A5" />
        <rect x={-54} y={-68} width={108} height={112} fill="#C98B3E" opacity={0.16} />
      </g>
      <rect x={-54} y={-68} width={108} height={112} fill="none" stroke="#8D7A58" strokeWidth={1.6} />
      <path d="M -64 -78 L 64 -78" stroke={RIM} strokeWidth={3} opacity={0.8} />
    </g>
  );
};

/* ---------- ikon bercahaya: rem (pedal cakram), peta jalan panjang, target bidik ---------- */
export const GlowIcon: React.FC<{kind: 'rem' | 'peta' | 'target'; t: number; s?: number}> = ({kind, t, s = 1}) => {
  const id = useSid('gi'), c = {rem: '#FF6B4A', peta: '#6FD0FF', target: '#FFD24A'}[kind];
  return (
    <g transform={`scale(${s * (1 + 0.03 * Math.sin(t * 0.2))})`}>
      <defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
      <circle r={78} fill={`url(#${id})`} />
      <circle r={42} fill="#101218" stroke={c} strokeWidth={5} />
      {kind === 'rem' && <g stroke={c} strokeWidth={5} fill="none" strokeLinecap="round"><circle r={17} /><path d="M -25 -17 A 31 31 0 0 0 -25 17 M 25 -17 A 31 31 0 0 1 25 17" /><path d="M 0 -9 L 0 3" stroke="#FFFFFF" /><circle cy={10} r={1.6} stroke="#FFFFFF" /></g>}
      {kind === 'peta' && <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M -14 28 C 24 18 -26 2 4 -8 C 18 -13 10 -22 6 -26" stroke={c} strokeWidth={9} /><path d="M -14 28 C 24 18 -26 2 4 -8 C 18 -13 10 -22 6 -26" stroke="#FFFFFF" strokeWidth={2} strokeDasharray="5 6" /><path d="M 6 -26 L 6 -12 M 6 -26 L 20 -21 L 6 -17" stroke="#FFFFFF" strokeWidth={3} /></g>}
      {kind === 'target' && <g stroke={c} strokeWidth={4.5} fill="none"><circle r={24} /><circle r={13} /><circle r={3.5} fill="#FFFFFF" stroke="none" /><path d="M 0 -36 L 0 -18 M 0 36 L 0 18 M -36 0 L -18 0 M 36 0 L 18 0" strokeLinecap="round" /></g>}
    </g>
  );
};

export const TrafficCone: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M -10 -74 L 10 -74 L 27 0 L -27 0 Z" fill="#FF7A1F" /><path d="M -17 -44 L 17 -44 L 21.5 -24 L -21.5 -24 Z" fill="#F6F2EA" />
    <path d="M -10 -74 L -27 0 L -17 0 L -4 -74 Z" fill="#FFC08A" opacity={0.6} /><rect x={-38} y={-3} width={76} height={11} rx={3} fill="#D95A10" /><ellipse cy={-74} rx={10} ry={3} fill="#A8420A" />
  </g>
);
/* ---------- otak di atas peti dengan perancah mini ---------- */
export const ScaffoldBrain: React.FC<{t: number; k?: number}> = ({t, k = 1}) => (
  <g>
    {[0, 1].map((r) => <g key={r} transform={`translate(${r ? 4 : 0},${r * 64})`}><rect x={-176} y={-62} width={268} height={62} rx={5} fill="#3A2B1E" stroke="#7A5A3A" strokeWidth={3} /><path d="M -172 -41 L 88 -41 M -172 -20 L 88 -20" stroke="#8C6843" strokeWidth={3} opacity={0.6} /><path d="M -172 -60 L 88 -60" stroke="#FFC48A" strokeWidth={3} opacity={0.75} /></g>)}
    <rect x={-176} y={66} width={268} height={62} rx={5} fill="#2B2016" stroke="#5E452D" strokeWidth={3} />
    <g transform="translate(6,-136)"><LumenBrain t={t} s={0.9} pfc={1} glow={0.8} /></g>
    <g opacity={cl(k * 2)} strokeLinecap="round">{/* perancah besi di sisi lobus depan (kiri) */}
      {[-96, -46].map((x) => <path key={x} d={`M ${x} -62 L ${x} -232`} stroke="#C9A24A" strokeWidth={5} />)}
      {[-96, -146, -198].map((y) => <path key={y} d={`M -108 ${y} L -34 ${y}`} stroke="#E8C56A" strokeWidth={5} />)}
      <path d="M -96 -96 L -46 -146 M -46 -96 L -96 -146 M -96 -146 L -46 -198 M -46 -146 L -96 -198" stroke="#A07F35" strokeWidth={3} />
      <rect x={-112} y={-152} width={82} height={7} fill="#7A5836" /><rect x={-112} y={-204} width={82} height={7} fill="#7A5836" />
      <g transform={`translate(-72,-205) rotate(${-20 + Math.abs(Math.sin(t * 0.3)) * 46})`}><rect x={-3} y={-34} width={6} height={34} rx={2} fill="#B07A45" /><rect x={-12} y={-42} width={24} height={12} rx={2} fill="#C9CED8" /></g>
    </g>
  </g>
);
export const SAFETY_HAT = (
  <g>
    <path d="M -92 -58 C -96 -124 -52 -146 0 -146 C 52 -146 96 -124 92 -58 Z" fill="#FFB81F" /><path d="M -14 -146 Q 0 -152 14 -146 L 17 -60 L -17 -60 Z" fill="#FFD25E" />
    <path d="M -60 -132 Q -78 -106 -80 -66 M 60 -132 Q 78 -106 80 -66" stroke="#D98C00" strokeWidth={4} fill="none" /><path d="M -108 -58 Q 0 -80 108 -58 Q 112 -44 100 -44 Q 0 -64 -100 -44 Q -112 -44 -108 -58 Z" fill="#F2A200" />
  </g>
);

/* ---------- pipa semprot hidran + aliran pink bercahaya; sudut ke kanan atas ---------- */
export const PinkJet: React.FC<{t: number; p: number; len?: number; rise?: number}> = ({t, p, len = 330, rise = 250}) => {
  const id = useSid('pj'), L = len * p, R = rise * p, w = 14 + 32 * p;
  if (p < 0.02) return null;
  const N = 26;
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2={L} y2={-R} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.25" stopColor="#FF9CD0" /><stop offset="1" stopColor={PINK} stopOpacity={0.15} /></linearGradient></defs>
      <path d={`M 0 -7 Q ${L * 0.5} ${-R * 0.85 - w} ${L} ${-R - w * 1.3} L ${L + 26} ${-R + w} Q ${L * 0.52} ${-R * 0.62} 0 7 Z`} fill={PINK} opacity={0.22} />
      <path d={`M 0 -5 Q ${L * 0.5} ${-R * 0.8 - w * 0.5} ${L} ${-R - w * 0.6} L ${L + 10} ${-R + w * 0.6} Q ${L * 0.52} ${-R * 0.68} 0 5 Z`} fill={`url(#${id})`} />
      {Array.from({length: N}).map((_, i) => { const u = ((t * 0.045 + i / N) % 1), sp = Math.sin(i * 12.9) * w * (0.3 + u), x = 2 * u * (1 - u) * L * 0.52 + u * u * L * 1.06, y = -2 * u * (1 - u) * R * 0.72 - u * u * R * 1.02; return <circle key={i} cx={x} cy={y + sp} r={2.5 + (i % 4) * 1.5} fill={i % 3 ? '#FFC2E2' : '#FFFFFF'} opacity={Math.sin(Math.min(1, u * 1.1) * Math.PI) * 0.95} />; })}
    </g>
  );
};
export const HoseNozzle: React.FC = () => (
  <g>{/* pipa kuningan, moncong ke +x */}
    <rect x={-92} y={-11} width={62} height={22} rx={8} fill="#B8322A" /><rect x={-36} y={-14} width={16} height={28} rx={3} fill="#E0B24C" /><path d="M -20 -10 L 26 -7 L 26 7 L -20 10 Z" fill="#C99333" /><rect x={24} y={-10} width={12} height={20} rx={3} fill="#F1CF7A" />
    <path d="M -18 -7 L 24 -4.5" stroke="#FFF0C2" strokeWidth={3} opacity={0.8} />
  </g>
);
/* ---------- tongkat ukur tinggi: garis tiap 40, garis NORMAL hijau di h=420; dasar di 0,0 ---------- */
export const TallPole: React.FC<{h?: number; normal?: number}> = ({h = 620, normal = 400}) => (
  <g>
    <rect x={-13} y={-h} width={26} height={h} rx={5} fill="#E9E3D6" stroke="#8C8576" strokeWidth={2.4} /><rect x={-13} y={-h} width={8} height={h} rx={4} fill="#FFCB95" opacity={0.75} />
    {Array.from({length: Math.floor(h / 20)}).map((_, i) => <path key={i} d={`M 13 ${-i * 20 - 10} L ${i % 5 === 0 ? -6 : 3} ${-i * 20 - 10}`} stroke={i * 20 > normal ? '#D43A2A' : '#3A3D48'} strokeWidth={i % 5 === 0 ? 4 : 2.4} />)}
    <path d={`M -74 ${-normal} L 120 ${-normal}`} stroke="#4EEB8A" strokeWidth={6} strokeLinecap="round" /><path d={`M -74 ${-normal} L 120 ${-normal}`} stroke="#4EEB8A" strokeWidth={16} opacity={0.22} strokeLinecap="round" />
    <rect x={20} y={-normal + 8} width={104} height={30} rx={7} fill="#0D1712" stroke="#4EEB8A" strokeWidth={2.4} />{txt(72, -normal + 30, 'NORMAL', 21, '#8DFFB9')}
  </g>
);
/* ---------- buku pudar terbuka: k 0 = berwarna, 1 = abu ---------- */
export const FadedBook: React.FC<{t: number; k?: number; w?: number}> = ({t, k = 1, w = 168}) => {
  const flip = ((t / 74) % 1), fx = Math.cos(flip * Math.PI), hw = w / 2;
  return (
    <g>
      <path d={`M 0 12 Q ${-hw * 0.5} -8 ${-hw - 7} 8 L ${-hw - 7} 106 Q ${-hw * 0.5} 92 0 110 Q ${hw * 0.5} 92 ${hw + 7} 106 L ${hw + 7} 8 Q ${hw * 0.5} -8 0 12 Z`} fill="#5B606B" />
      <path d={`M 0 12 Q ${-hw * 0.5} -8 ${-hw - 7} 8 L ${-hw - 7} 106 Q ${-hw * 0.5} 92 0 110 Q ${hw * 0.5} 92 ${hw + 7} 106 L ${hw + 7} 8 Q ${hw * 0.5} -8 0 12 Z`} fill="#C2542E" opacity={1 - k} />
      {[-1, 1].map((s) => <g key={s}><path d={`M 0 8 Q ${s * hw * 0.5} -12 ${s * hw} 3 L ${s * hw} 98 Q ${s * hw * 0.5} 84 0 103 Z`} fill={k > 0.5 ? '#B4B7BD' : '#F3E9D2'} stroke="#7C808A" strokeWidth={1.6} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${s * 12} ${24 + i * 14} Q ${s * hw * 0.5} ${8 + i * 14} ${s * (hw - 12)} ${19 + i * 14}`} stroke="#83878F" strokeWidth={3} fill="none" opacity={0.75} />)}</g>)}
      <path d={`M 0 8 Q ${hw * 0.5 * fx} ${-12 - 26 * Math.sin(flip * Math.PI)} ${hw * fx} ${3 - 20 * Math.sin(flip * Math.PI)} L ${hw * fx} ${98 - 20 * Math.sin(flip * Math.PI)} Q ${hw * 0.5 * fx} ${84 - 24 * Math.sin(flip * Math.PI)} 0 103 Z`} fill="#CBCDD2" stroke="#7C808A" strokeWidth={1.4} opacity={0.94} />
    </g>
  );
};
/* ---------- jam tangan besar + gembok ---------- */
export const LockedWatch: React.FC<{t: number; lock?: number; s?: number}> = ({t, lock = 1, s = 1}) => {
  const id = useSid('lw'), q = ss(lock), a = t * 7;
  return (
    <g transform={`scale(${s})`}>
      <defs><radialGradient id={id}><stop offset="0" stopColor="#FF5A3A" stopOpacity={0.5} /><stop offset="1" stopColor="#FF5A3A" stopOpacity={0} /></radialGradient></defs>
      <circle r={92} fill={`url(#${id})`} />
      <rect x={-17} y={-62} width={34} height={124} rx={9} fill="#3B2418" stroke="#7A4E32" strokeWidth={2.5} />
      <circle r={41} fill="#C9CED8" /><circle r={36} fill="#0B0C12" stroke="#5E6474" strokeWidth={2} />
      <circle r={25} fill="none" stroke="#FF2A1F" strokeWidth={5} opacity={0.35} /><circle r={25} fill="none" stroke="#FF4A3A" strokeWidth={5} strokeDasharray="34 123" transform={`rotate(${a * 1.6})`} strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <path key={i} d="M 0 -34 L 0 -30" stroke="#F4F0E8" strokeWidth={i % 3 ? 1.8 : 3.4} transform={`rotate(${i * 30})`} />)}
      <path d="M 0 5 L 0 -19" stroke="#F4F0E8" strokeWidth={4.5} strokeLinecap="round" transform={`rotate(${a * 0.4})`} /><path d="M 0 7 L 0 -28" stroke="#FF5A3A" strokeWidth={3} strokeLinecap="round" transform={`rotate(${a * 1.6})`} /><circle r={4} fill="#F4F0E8" />
      <g transform={`translate(0,62)`}>{/* gembok melilit tali jam */}
        <path d={`M -14 14 L -14 ${-2 - 12 * (1 - q)} A 14 14 0 0 1 14 ${-2 - 12 * (1 - q)} L 14 ${q > 0.9 ? 14 : -2}`} stroke="#D8DCE6" strokeWidth={6.5} fill="none" />
        <rect x={-24} y={10} width={48} height={38} rx={7} fill="#E7A92E" stroke="#8C5F10" strokeWidth={2.5} /><path d="M -20 14 L 20 14" stroke="#FFE3A0" strokeWidth={3} strokeLinecap="round" /><circle cy={26} r={5} fill="#3A2606" /><rect x={-2} y={27} width={4} height={12} fill="#3A2606" />
      </g>
    </g>
  );
};
/* ---------- peta bercahaya SIRKUIT LIMBIK; pin geser 0..1 ---------- */
const PINS: Array<[number, number, number, number]> = [[-0.34, -0.22, -0.1, 0.12], [-0.12, 0.26, 0.2, 0.3], [0.1, -0.3, 0.38, -0.12], [0.32, 0.16, 0.02, -0.08]];
export const LimbicMap: React.FC<{t: number; w: number; h?: number; pins?: number}> = ({t, w, h = 196, pins = 0}) => {
  const id = useSid('lm'), pw = w / 4;
  const X = (u: number) => u * w, Y = (v: number) => v * h;
  return (
    <g>
      <defs><linearGradient id={`${id}p`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE9B8" /><stop offset="1" stopColor="#E8A95C" /></linearGradient>
        <radialGradient id={`${id}g`}><stop offset="0" stopColor="#FFC46A" stopOpacity={0.5} /><stop offset="1" stopColor="#FFC46A" stopOpacity={0} /></radialGradient></defs>
      <ellipse rx={w * 0.8} ry={h * 1.05} fill={`url(#${id}g)`} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-w / 2 + i * pw} ${-h / 2 + (i % 2 ? 9 : 0)} L ${-w / 2 + (i + 1) * pw} ${-h / 2 + (i % 2 ? 0 : 9)} L ${-w / 2 + (i + 1) * pw} ${h / 2 - (i % 2 ? 9 : 0)} L ${-w / 2 + i * pw} ${h / 2 - (i % 2 ? 0 : 9)} Z`} fill={`url(#${id}p)`} stroke="#A8703A" strokeWidth={1.6} />)}
      {[1, 3].map((i) => <rect key={i} x={-w / 2 + i * pw} y={-h / 2 + 5} width={pw} height={h - 10} fill="#7A4618" opacity={0.13} />)}
      {w > 150 && <g>
        <g fill="none" strokeLinecap="round"><path d={`M ${X(-0.36)} ${Y(0.12)} C ${X(-0.3)} ${Y(-0.36)} ${X(0.24)} ${Y(-0.42)} ${X(0.32)} ${Y(-0.04)} C ${X(0.36)} ${Y(0.24)} ${X(0.04)} ${Y(0.34)} ${X(-0.02)} ${Y(0.1)} C ${X(-0.06)} ${Y(-0.08)} ${X(-0.2)} ${Y(0)} ${X(-0.16)} ${Y(0.22)}`} stroke="#B0461E" strokeWidth={7} opacity={0.85} />
          <path d={`M ${X(-0.36)} ${Y(0.12)} C ${X(-0.3)} ${Y(-0.36)} ${X(0.24)} ${Y(-0.42)} ${X(0.32)} ${Y(-0.04)}`} stroke="#FFF6DC" strokeWidth={2.6} strokeDasharray="7 9" strokeDashoffset={-t * 0.8} />
          <path d={`M ${X(-0.42)} ${Y(-0.24)} L ${X(-0.28)} ${Y(-0.1)} M ${X(0.32)} ${Y(-0.04)} L ${X(0.43)} ${Y(0.14)} M ${X(0.08)} ${Y(0.24)} L ${X(0.1)} ${Y(0.4)}`} stroke="#B0461E" strokeWidth={4} opacity={0.7} /></g>
        {PINS.map(([x0, y0, x1, y1], i) => { const q = ss(pins * 1.5 - i * 0.14), x = X(mx(x0, x1, q)), y = Y(mx(y0, y1, q)) - Math.sin(q * Math.PI) * 26; return (
          <g key={i}><path d={`M ${X(x0)} ${Y(y0)} L ${x} ${y}`} stroke="#D9281E" strokeWidth={3} strokeDasharray="4 6" opacity={q > 0.02 ? 0.75 : 0} /><ellipse cx={X(mx(x0, x1, q))} cy={Y(mx(y0, y1, q)) + 2} rx={8} ry={3} fill="#5A2A10" opacity={0.5} />
            <path d={`M ${x} ${y} C ${x - 18} ${y - 22} ${x - 13} ${y - 42} ${x} ${y - 42} C ${x + 13} ${y - 42} ${x + 18} ${y - 22} ${x} ${y} Z`} fill="#F0281E" stroke="#7A0A08" strokeWidth={2} /><circle cx={x} cy={y - 28} r={5} fill="#FFE4DC" /></g>); })}
        <rect x={-88} y={h / 2 - 33} width={176} height={25} rx={6} fill="#3A1A0A" />{txt(0, h / 2 - 14, 'SIRKUIT LIMBIK', 18, '#FFE2AE')}
      </g>}
    </g>
  );
};
/* ---------- dispenser bensin (dasar 0,0) + nozzle + jeriken ---------- */
export const FuelPump: React.FC<{t: number; liters?: string; label?: string; screen18?: boolean; on?: number}> = ({t, liters = '00.00', label, screen18, on = 1}) => {
  const id = useSid('fp');
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3A3E4C" /><stop offset="0.5" stopColor="#22252F" /><stop offset="1" stopColor="#12141B" /></linearGradient></defs>
      <rect x={-92} y={-18} width={184} height={18} rx={3} fill="#1A1C24" /><rect x={-78} y={-430} width={156} height={414} rx={14} fill={`url(#${id})`} stroke="#555B6E" strokeWidth={3} />
      <path d="M -74 -416 L -74 -24" stroke={RIM} strokeWidth={4} opacity={0.75} /><path d="M -66 -427 L 66 -427" stroke="#FFD9AE" strokeWidth={4} opacity={0.8} strokeLinecap="round" />
      <rect x={-66} y={-414} width={132} height={40} rx={7} fill="#C62A22" />{txt(0, -385, label ?? 'BENSIN', 23, '#FFFFFF')}
      <g transform="translate(0,-326)" opacity={on}>{screen18 ? <Blur18 w={124} h={76} t={t} r={7} /> : <><rect x={-62} y={-38} width={124} height={76} rx={7} fill="#0A0304" stroke="#4A4E5C" strokeWidth={2.5} /><g transform="skewX(-5)"><TubeDigits text={liters} h={36} /></g></>}</g>
      <rect x={-48} y={-270} width={96} height={9} rx={4} fill="#0E1016" />
      {[0, 1, 2].map((i) => <rect key={i} x={-46 + i * 34} y={-250} width={24} height={16} rx={4} fill={i === 0 ? '#4EEB8A' : '#3A3E4C'} opacity={0.85} />)}
      <rect x={-50} y={-216} width={100} height={170} rx={8} fill="#181A22" stroke="#3A3E4C" strokeWidth={2} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M -36 ${-80 + i * 9} L 36 ${-80 + i * 9}`} stroke="#2E323E" strokeWidth={3} />)}
    </g>
  );
};
export const FuelNozzle: React.FC<{color?: string; tag?: string}> = ({color = '#D6322A', tag}) => (
  <g>{/* pegangan di 0,0; moncong ke kanan bawah */}
    <path d="M -34 6 L 12 -12 L 40 -6 L 92 24 L 87 33 L 36 10 L 14 14 L -26 30 Q -42 26 -34 6 Z" fill="#2A2D38" stroke="#7B8194" strokeWidth={2.4} strokeLinejoin="round" /><path d="M -36 4 L 12 -15 L 22 -12 L 20 6 L -26 24 Q -44 22 -36 4 Z" fill={color} />
    <path d="M -10 24 Q 6 38 18 16" stroke="#7B8194" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M -30 2 L 12 -13" stroke="#FFE0C0" strokeWidth={3} strokeLinecap="round" opacity={0.8} /><path d="M 86 30 L 104 40" stroke="#B9BECC" strokeWidth={8} strokeLinecap="round" />
    {tag && <g transform="translate(-8,-40)"><rect x={-40} y={-17} width={80} height={32} rx={7} fill="#1A0508" stroke="#FF3A2F" strokeWidth={2.6} />{txt(0, 8, tag, 22, '#FF6A5A')}</g>}
  </g>
);
export const JerryCan: React.FC<{t: number; fill?: number}> = ({t, fill = 0.7}) => (
  <g>
    <path d="M -52 0 L -52 -112 Q -52 -128 -36 -128 L 18 -128 L 30 -150 L 52 -150 L 52 -8 Q 52 0 44 0 Z" fill="#2A2F3D" stroke="#7B8194" strokeWidth={3} strokeLinejoin="round" /><path d="M -34 -128 Q -34 -152 -8 -152 Q 10 -152 10 -128" stroke="#7B8194" strokeWidth={9} fill="none" />
    <rect x={-42} y={-10 - 96 * fill} width={84} height={96 * fill} rx={6} fill={PINK} opacity={0.6} /><path d={`M -42 ${-10 - 96 * fill} q 21 ${Math.sin(t * 0.3) * 7} 42 0 q 21 ${-Math.sin(t * 0.3) * 7} 42 0`} stroke="#FFC2E2" strokeWidth={4} fill="none" />
    <path d="M -48 -6 L -48 -110" stroke={RIM} strokeWidth={4} opacity={0.8} /><rect x={-32} y={-70} width={64} height={32} rx={6} fill="#14151C" />{txt(0, -46, 'PMO', 23, '#FFD3E8')}
  </g>
);
/* ---------- APAR berlabel 18+ (blur) + corong + awan semprot ---------- */
export const Extinguisher: React.FC<{t: number}> = ({t}) => (
  <g>{/* pegangan atas di 0,0; tabung menggantung */}
    <path d="M -22 -6 L 22 -12 L 24 -2 L -20 6 Z" fill="#23262F" /><path d="M -20 8 L 20 6" stroke="#B9BECC" strokeWidth={6} strokeLinecap="round" /><rect x={-9} y={8} width={18} height={16} fill="#8A8F9E" />
    <path d="M -29 40 Q -29 20 0 20 Q 29 20 29 40 L 29 142 Q 29 150 20 150 L -20 150 Q -29 150 -29 142 Z" fill="#D2241E" stroke="#6E0C0A" strokeWidth={2.4} /><path d="M -21 38 L -21 140" stroke="#FF9A7A" strokeWidth={6} strokeLinecap="round" opacity={0.75} /><rect x={-30} y={136} width={60} height={9} fill="#1C1E26" />
    <g transform="translate(3,84)"><Blur18 w={44} h={58} t={t} r={5} /></g>
  </g>
);
export const FoamSpray: React.FC<{t: number; p: number; dx?: number; dy?: number; n?: number}> = ({t, p, dx = 190, dy = 120, n = 20}) => {
  const id = useSid('fs');
  return <g><defs><radialGradient id={id}><stop offset="0" stopColor="#FFFFFF" stopOpacity={0.9} /><stop offset="0.6" stopColor="#D5E2F5" stopOpacity={0.5} /><stop offset="1" stopColor="#D5E2F5" stopOpacity={0} /></radialGradient></defs>
    {p > 0.01 && Array.from({length: n}).map((_, i) => { const u = ((t * 0.038 + i / n) % 1), a = Math.sin(i * 7.3) * u; return <circle key={i} cx={dx * u - dy * a * 0.35} cy={dy * u + dx * a * 0.3} r={9 + u * 50} fill={`url(#${id})`} opacity={p * Math.sin(Math.min(1, u * 1.05 + 0.1) * Math.PI) * 0.95} />; })}</g>;
};
/* ---------- gelembung ---------- */
export const Bubble: React.FC<{w: number; h: number; tail?: [number, number]; fill?: string; stroke?: string; children?: React.ReactNode; dash?: boolean}> = ({w, h, tail, fill = '#F4F0E8', stroke = '#C9C2B4', children, dash}) => (
  <g>
    {tail && <path d={`M ${-w * 0.1 + Math.sign(tail[0]) * w * 0.16} ${Math.sign(tail[1]) * h * 0.4} L ${tail[0]} ${tail[1]} L ${w * 0.1 + Math.sign(tail[0]) * w * 0.16} ${Math.sign(tail[1]) * h * 0.4} Z`} fill={fill} />}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(h * 0.42, 34)} fill={fill} stroke={stroke} strokeWidth={3} strokeDasharray={dash ? '10 9' : undefined} />{children}
  </g>
);
export const FogPuffs: React.FC<{t: number; n?: number; w?: number; h?: number; op?: number; seed?: number}> = ({t, n = 12, w = 320, h = 150, op = 0.7, seed = 0}) => {
  const id = useSid('fg');
  return <g><defs><radialGradient id={id}><stop offset="0" stopColor="#DDE6F5" stopOpacity={0.62} /><stop offset="0.55" stopColor="#AFC0DC" stopOpacity={0.34} /><stop offset="1" stopColor="#8FA4C8" stopOpacity={0} /></radialGradient></defs>
    {Array.from({length: n}).map((_, i) => { const r = (k: number) => { const v = Math.sin((i + 1 + seed) * k * 12.9898) * 43758.5453; return v - Math.floor(v); }; return <ellipse key={i} cx={(r(1.3) - 0.5) * w + Math.sin(t * 0.016 + i * 1.7) * 34} cy={(r(2.1) - 0.5) * h + Math.cos(t * 0.013 + i) * 13} rx={78 + r(3.7) * 70} ry={36 + r(4.9) * 32} fill={`url(#${id})`} opacity={op} />; })}</g>;
};
/* ---------- laptop + meja lipat (dasar di lantai 0,0, permukaan y -146) ---------- */
export type LapMode = 'revisi' | 'type' | 'iq';
const SENT = 'tolong cek lagi ya';
export const LaptopStand: React.FC<{t: number; mode: LapMode; noTable?: boolean}> = ({t, mode, noTable}) => {
  const id = useSid('ls');
  const per = 74, c = (t % per) / per, n = c < 0.55 ? Math.floor((c / 0.55) * SENT.length) : Math.max(0, Math.floor(SENT.length * (1 - (c - 0.55) / 0.4)));
  return (
    <g>
      <defs><radialGradient id={`${id}g`}><stop offset="0" stopColor="#8FBEFF" stopOpacity={0.5} /><stop offset="1" stopColor="#8FBEFF" stopOpacity={0} /></radialGradient><clipPath id={`${id}s`}><rect x={-118} y={-76} width={236} height={152} rx={6} /></clipPath></defs>
      {!noTable && <g><path d="M -96 -140 L 92 0 M 92 -140 L -96 0" stroke="#4A4F60" strokeWidth={9} strokeLinecap="round" /><path d="M -96 -140 L 92 0" stroke={RIM} strokeWidth={2} opacity={0.6} /><rect x={-138} y={-148} width={276} height={13} rx={4} fill="#5B3F2A" stroke="#8C6843" strokeWidth={2} /></g>}
      <ellipse cx={8} cy={-250} rx={220} ry={170} fill={`url(#${id}g)`} />
      <g transform="translate(14,-252) skewX(-4)">
        <rect x={-127} y={-85} width={254} height={170} rx={11} fill="#1A1C25" stroke="#8A91A6" strokeWidth={3} />
        <g clipPath={`url(#${id}s)`}>
          <rect x={-118} y={-76} width={236} height={152} fill={mode === 'iq' ? '#0A0D16' : '#E8EEF9'} />
          {mode === 'revisi' && <g><rect x={-118} y={-76} width={236} height={24} fill="#2E57C8" />{txt(-106, -58, 'skripsi_final_v7', 14, '#FFFFFF', 'start')}{txt(0, -18, 'REVISI', 34, '#D22A22')}<path d="M -62 -10 L 62 -10" stroke="#D22A22" strokeWidth={4} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-92} y={8 + i * 16} width={184 - (i % 3) * 34} height={6} rx={3} fill="#9AA6BE" />{i % 2 === 0 && <rect x={-92} y={5 + i * 16} width={60} height={12} rx={2} fill="#FF6A5A" opacity={0.35} />}</g>)}</g>}
          {mode === 'type' && <g><rect x={-118} y={-76} width={236} height={24} fill="#3B4258" /><rect x={-104} y={-30} width={208} height={44} rx={9} fill="#FFFFFF" stroke="#AAB6CE" strokeWidth={2} />{txt(-34, -1, SENT.slice(0, n), 17, '#1F2430', 'start')}
            <rect x={-92 + n * 10.6} y={-20} width={3} height={24} fill="#D22A22" opacity={Math.sin(t * 0.6) > -0.3 ? 1 : 0} />{c >= 0.55 && <g transform="translate(0,46)"><rect x={-66} y={-16} width={132} height={30} rx={8} fill="#D22A22" />{txt(0, 6, '⌫ hapus', 17, '#FFFFFF')}</g>}</g>}
          {mode === 'iq' && <g>{txt(0, -42, 'IQ', 27, '#F4F0E8')}<g transform="translate(0,2) skewX(-5)"><TubeDigits text="108" h={52} /></g><rect x={-92} y={46} width={184} height={11} rx={5} fill="#1C2233" /><rect x={-92} y={46} width={130} height={11} rx={5} fill="#4EEB8A" /><path d={`M -92 64 L 92 64`} stroke="#4EEB8A" strokeWidth={2.5} opacity={0.8} /><circle cx={-92 + ((t * 2.2) % 184)} cy={64} r={4} fill="#B6FFD0" /></g>}
        </g>
      </g>
      <path d="M -132 -148 L 118 -148 L 138 -166 L -102 -166 Z" fill="#2B2F3C" stroke="#8A91A6" strokeWidth={2.4} strokeLinejoin="round" />{[0, 1, 2].map((r) => <path key={r} d={`M ${-104 + r * 6} ${-152 - r * 5} L ${114 + r * 4} ${-152 - r * 5}`} stroke="#5B6176" strokeWidth={3} strokeDasharray="13 4" />)}
      {mode === 'type' && <rect x={-114} y={-157} width={34} height={8} rx={2} fill="#FF4A3A" />}
    </g>
  );
};
/* ---------- bangku jembatan besi-kayu dengan sandaran (dudukan y -142) ---------- */
export const BridgeBench: React.FC<{w?: number}> = ({w = 420}) => (
  <g>
    {[-1, 1].map((s) => <g key={s}><path d={`M ${s * (w / 2 - 34)} -286 Q ${s * (w / 2 - 22)} -200 ${s * (w / 2 - 34)} -138 L ${s * (w / 2 - 20)} 0 M ${s * (w / 2 - 34)} -138 L ${s * (w / 2 - 54)} 0`} stroke="#2A3040" strokeWidth={12} fill="none" strokeLinecap="round" /><path d={`M ${s * (w / 2 - 34)} -286 Q ${s * (w / 2 - 22)} -200 ${s * (w / 2 - 34)} -138`} stroke="#8FB4E8" strokeWidth={2.4} fill="none" opacity={0.7} /></g>)}
    {[-282, -250, -218].map((y) => <g key={y}><rect x={-w / 2} y={y} width={w} height={20} rx={5} fill="#4A3527" /><path d={`M ${-w / 2 + 5} ${y + 2} L ${w / 2 - 5} ${y + 2}`} stroke="#FFC48A" strokeWidth={2.6} opacity={0.65} /></g>)}
    <rect x={-w / 2 - 6} y={-146} width={w + 12} height={16} rx={5} fill="#5B412E" /><path d={`M ${-w / 2} ${-144} L ${w / 2} ${-144}`} stroke="#FFD3A0" strokeWidth={3} opacity={0.8} /><rect x={-w / 2 - 6} y={-128} width={w + 12} height={10} rx={4} fill="#35261B" />
  </g>
);
export const Bleacher: React.FC<{w?: number}> = ({w = 460}) => (
  <g>{[[0, -142, 1], [0, -262, 0.94]].map(([x, y, q], i) => <g key={i} transform={`translate(${x},0)`}><rect x={-w * q / 2} y={y} width={w * q} height={20} rx={4} fill="#7A8296" /><path d={`M ${-w * q / 2 + 4} ${y + 2} L ${w * q / 2 - 4} ${y + 2}`} stroke="#FFE2C0" strokeWidth={3.4} opacity={0.85} /><rect x={-w * q / 2} y={y + 20} width={w * q} height={i ? 92 : 122} fill="#1E2330" />{[-0.4, 0, 0.4].map((k) => <rect key={k} x={k * w - 5} y={y + 20} width={10} height={i ? 92 : 122} fill="#39415A" />)}</g>).reverse()}</g>
);
/* ---------- lembar modul; hl 0..3 baris distabilo ---------- */
export const ModulePage: React.FC<{hl?: number; w?: number}> = ({hl = 0, w = 150}) => {
  const h = w * 1.28;
  return <g><path d={`M ${-w / 2} ${-h / 2} L ${w / 2} ${-h / 2} L ${w / 2} ${h / 2 - 16} L ${w / 2 - 16} ${h / 2} L ${-w / 2} ${h / 2} Z`} fill="#F8F3E6" stroke="#B9AF98" strokeWidth={2} /><path d={`M ${w / 2 - 16} ${h / 2} L ${w / 2 - 16} ${h / 2 - 16} L ${w / 2} ${h / 2 - 16} Z`} fill="#D9CFB8" />
    <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={25} rx={5} fill="#24407E" />{txt(0, -h / 2 + 31, 'MODUL', 18, '#FFFFFF')}
    {Array.from({length: 7}).map((_, i) => { const y = -h / 2 + 54 + i * (h - 70) / 7, L = (w - 28) * [1, 0.92, 1, 0.8, 1, 0.94, 0.6][i], q = i < 3 ? cl(hl - i) : 0; return <g key={i}>{q > 0 && <rect x={-w / 2 + 10} y={y - 8} width={(w - 20) * q} height={17} rx={3} fill="#F2FF3A" opacity={0.95} />}<rect x={-w / 2 + 14} y={y - 2.5} width={L} height={5.5} rx={2.5} fill={i < 3 ? '#4A4F5E' : '#A8AAB2'} opacity={hl >= 3 && i >= 3 ? 0.35 : 1} /></g>; })}</g>;
};
/* ---------- kabel saraf kusut antar dua titik (p0 kiri, p1 kanan) ---------- */
export const KinkedCable: React.FC<{t: number; p0: Pt; p1: Pt; k?: number}> = ({t, p0, p1, k = 0}) => {
  const q = 1.4 - 0.7 * cl(k), cx = (p0.x + p1.x) / 2, cy = (p0.y + p1.y) / 2 + 6;
  const d = `M ${p0.x - 62} ${p0.y + 96} Q ${p0.x - 60} ${p0.y + 20} ${p0.x} ${p0.y} C ${cx - 40} ${cy - 66 * q} ${cx + 66 * q} ${cy - 50 * q} ${cx + 34 * q} ${cy + 8} C ${cx + 10} ${cy + 58 * q} ${cx - 66 * q} ${cy + 44 * q} ${cx - 42 * q} ${cy - 6} C ${cx - 20} ${cy - 44 * q} ${cx + 20} ${cy + 66 * q} ${cx + 52} ${cy + 26 * q} S ${p1.x - 20} ${p1.y + 10} ${p1.x} ${p1.y} Q ${p1.x + 58} ${p1.y + 6} ${p1.x + 74} ${p1.y - 92}`;
  const u = (t % 46) / 46, st = u < 0.3 ? u * 1.15 : u < 0.55 ? 0.345 + (u - 0.3) * 0.16 : u < 0.7 ? 0.385 + (u - 0.55) * 1.2 : u < 0.88 ? 0.565 + (u - 0.7) * 0.16 : 0.594 + (u - 0.88) * 3.4; // denyut tersendat di dua lipatan
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#6FC8FF" strokeWidth={24} opacity={0.2} /><path d={d} stroke="#123A66" strokeWidth={14} /><path d={d} stroke="#6FC8FF" strokeWidth={8} /><path d={d} stroke="#E6F7FF" strokeWidth={2.6} opacity={0.85} />
    {[0, 0.05, 0.1].map((o, i) => <path key={i} d={d} pathLength={1} strokeDasharray="0.035 2" strokeDashoffset={-(st - o)} stroke={i ? '#FFB05A' : '#FFFFFF'} strokeWidth={13 - i * 3} />)}
    {[[cx + 34 * q, cy + 8], [cx - 42 * q, cy - 6]].map(([x, y], i) => <g key={i} opacity={1 - 0.6 * cl(k)}><circle cx={x} cy={y} r={19 + Math.sin(t * 0.4 + i) * 3} stroke="#FF4A3A" strokeWidth={3.4} /><path d={`M ${x - 26} ${y - 24} l 7 7 M ${x + 26} ${y - 24} l -7 7`} stroke="#FF8A6A" strokeWidth={4} /></g>)}</g>;
};
/* ---------- jendela tab dengan tombol X yang kabur (koordinat torso, sinkron dengan kejaran tangan di rjMove) ---------- */
export const TabSwarm: React.FC<{t: number; n?: number}> = ({t, n = 6}) => {
  const s = t / 30, nn = Math.floor(s / TAB_PER), c = s / TAB_PER - nn;
  return <g>{TAB_X.slice(0, n).map(([x, y], i) => { const act = nn % 6 === i, dodge = act ? ss((c - 0.48) / 0.16) : 0, dx = dodge * (i % 2 ? -34 : 38), dy = dodge * (i % 3 ? -40 : 30); return (
    <g key={i} transform={`translate(${x + dx + Math.sin(t * 0.05 + i) * 4},${y + dy + Math.cos(t * 0.06 + i * 2) * 4}) rotate(${dodge * 9})`}>
      <rect x={-16} y={-14} width={118} height={78} rx={8} fill="#121A2E" stroke={act ? '#FF6A5A' : '#5E7FC0'} strokeWidth={3} /><rect x={-16} y={-14} width={118} height={24} rx={8} fill="#2B4176" />
      <rect x={-6} y={20} width={74} height={7} rx={3} fill="#5E7FC0" opacity={0.8} /><rect x={-6} y={34} width={94} height={7} rx={3} fill="#3E5894" /><rect x={-6} y={47} width={58} height={7} rx={3} fill="#3E5894" />
      <g transform={`translate(0,-2)`}><circle r={13} fill="#F0332A" stroke="#FFFFFF" strokeWidth={2.4} /><path d="M -5 -5 L 5 5 M 5 -5 L -5 5" stroke="#FFFFFF" strokeWidth={3.6} strokeLinecap="round" />{dodge > 0.05 && dodge < 0.98 && <path d="M 18 14 l 12 10 M 12 20 l 8 13" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.8} />}</g>
    </g>); })}</g>;
};
const Bolt: React.FC<{x: number; y: number; r: number; on: number; s?: number}> = ({x, y, r, on, s = 1}) => <path d="M -8 -34 L 12 -34 L 3 -8 L 17 -8 L -12 36 L -3 4 L -17 4 Z" fill="#FFF4B0" stroke="#FFC21F" strokeWidth={3} strokeLinejoin="round" transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} opacity={on} />;
export const Molecule: React.FC<{c?: string}> = ({c = '#FF9AD0'}) => <g stroke={c} strokeWidth={5} fill="#1A0E1A"><path d="M 0 -22 L 19 -11 L 19 11 L 0 22 L -19 11 L -19 -11 Z M 19 -11 L 36 -21 M -19 11 L -35 20" strokeLinejoin="round" /><circle cx={39} cy={-23} r={6} fill={c} /><circle cx={-38} cy={22} r={6} fill={c} /><circle r={6} fill={c} /></g>;

const TORSO = (g: RjGeo, el: React.ReactNode) => <g transform={`translate(${g.px},${g.py + g.liftY}) rotate(${g.lean})`}>{el}</g>;
const BRAIN_FAM = new Set(['holding_old_teen_photo', 'cradling_glowing_brain', 'staring_into_convex_mirror']); // otak + foto tetap ada saat pose berganti (one shot kontinu)
const BENCH = new Set(['sitting_bench_laptop_revision', 'holding_module_page', 'eyes_empty_after_three_lines', 'reading_friend_chat', 'blank_memory_bubble', 'hammering_backspace', 'relieved_at_steady_meter']);
const LAP: Record<string, LapMode> = {sitting_bench_laptop_revision: 'revisi', hammering_backspace: 'type', relieved_at_steady_meter: 'iq'};
// props muncul halus saat pose berganti
const fadeIn = (g: RjGeo) => (BRAIN_FAM.has(g.cur) && BRAIN_FAM.has(g.prev) ? 1 : ss(g.age / 7));

export const rjOuterBack = (g: RjGeo) => {
  if (g.noProps) return null;
  const {t} = g, k = g.k ?? 0, op = fadeIn(g);
  const el = (() => {
    if (g.noFurn) return null;
    if (BENCH.has(g.cur)) return <g><g transform={LAP[g.cur] ? 'translate(60,0)' : undefined}><BridgeBench w={LAP[g.cur] ? 520 : 420} /></g>{LAP[g.cur] && <g transform="translate(206,0)"><LaptopStand t={t} mode={LAP[g.cur]} /></g>}</g>;
    switch (g.cur) {
      case 'zoning_out_on_bleacher_call': return <Bleacher />;
      case 'leaning_on_pump_bored': return <g transform="translate(-168,0)"><FuelPump t={t} /></g>;
      case 'refueling_nonstop': return <g transform="translate(-196,0)"><FuelPump t={t} liters={((t * 0.37) % 100).toFixed(2).padStart(5, '0')} /></g>;
      case 'wearing_hardhat_holding_cone': return <g transform="translate(296,-128)"><ScaffoldBrain t={t} /></g>;
      case 'pushing_school_gate_open': return <g transform={`translate(${254 + k * 40},0)`}>{[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M ${i * 30} 0 L ${i * 30} ${-470 - (3 - Math.abs(i)) * 12}`} stroke="#4A5470" strokeWidth={10} strokeLinecap="round" />)}{[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M ${i * 30 - 3} -8 L ${i * 30 - 3} ${-466 - (3 - Math.abs(i)) * 12}`} stroke="#FFC48A" strokeWidth={2.4} opacity={0.75} />)}{[-60, -250, -430].map((y) => <rect key={y} x={-100} y={y} width={200} height={12} rx={4} fill="#5B6684" />)}</g>;
      case 'walking_into_fog': return <g transform="translate(0,-470)"><FogPuffs t={t} n={14} w={460} h={300} op={0.8} seed={9} /></g>;
      default: return null;
    }
  })();
  return el ? <g opacity={op}>{el}</g> : null;
};
export const rjFront = (_g: RjGeo) => null;
export const rjHead = (g: RjGeo) => (g.noProps || g.cur !== 'wearing_hardhat_holding_cone' ? null : <g transform={`translate(${g.tx * 0.5},${g.pitchDY * 0.3 - (1 - ss(g.age / 8)) * 60}) rotate(-3)`} opacity={ss(g.age / 5)}>{SAFETY_HAT}</g>);

const front = (g: RjGeo): React.ReactNode => {
  const {AR, AL, t, headY} = g, k = g.k ?? 0, R = AR.hand, L = AL.hand, mid = {x: (R.x + L.x) / 2, y: (R.y + L.y) / 2};
  const mouth = {x: g.tx * 1.1, y: headY + 58 + g.pitchDY * 0.9};
  switch (g.cur) {
    case 'holding_old_teen_photo': case 'cradling_glowing_brain': case 'staring_into_convex_mirror': // foto (kanan) + otak (kiri) — k = retak
      return <><g transform={`translate(${R.x - 6},${R.y - 62}) rotate(-9)`}><TeenPhoto t={t} w={118} /></g><g transform={`translate(${L.x + 16},${L.y - 54})`}><LumenBrain t={t} s={0.86} crack={g.cur === 'staring_into_convex_mirror' ? 1 : k} /></g></>;
    case 'balancing_brain_on_palm': return <g transform={`translate(${L.x + 8},${L.y - 64}) rotate(${Math.sin(t * 0.115) * 5})`}><LumenBrain t={t} s={0.98} pfc={k || 0.001} label /></g>;
    case 'catching_floating_icons': { const b = {x: L.x + 14, y: L.y - 58}; return <><g transform={`translate(${b.x},${b.y})`}><LumenBrain t={t} s={0.9} pfc={0.8} /></g>
      {(['rem', 'peta', 'target'] as const).map((kd, i) => { const u = (k - i) / 0.52; if (u <= 0) return null; const e = ss(u), [cx, cy] = CATCH_T[i]; const s1 = ss((k - i - 1) / 0.3), s2 = ss((k - i - 2) / 0.3); // ikon lama bergeser menumpuk di atas tangan
        const hx = R.x - 6 + mx(mx(0, -74, s1), -34, s2), hy = R.y - 44 - mx(mx(0, 34, s1), 112, s2);
        const fx = mx(b.x - 30, cx - 6, e), fy = mx(b.y - 20, cy - 44, e) - Math.sin(e * Math.PI) * 60; const q = ss((u - 1) / 0.35);
        return <g key={kd} transform={`translate(${mx(fx, hx, q)},${mx(fy, hy, q)})`}><GlowIcon kind={kd} t={t} s={mx(0.35, 0.94, e)} /></g>; })}</>; }
    case 'wearing_hardhat_holding_cone': return <g transform={`translate(${L.x + 4},${L.y + 48}) rotate(${-g.lean})`}><TrafficCone s={0.78} /></g>;
    case 'picking_up_sliding_phone': return k < 0 ? null : <g transform={`translate(${L.x + 6},${L.y - 6 - 26 * ss(k)}) rotate(${mx(62, 4, ss(k)) - (k < 0.05 ? g.lean : 0)})`}><PinkSlab t={t} w={56} /></g>;
    case 'gripping_spraying_hose': { const p = k > 0 ? cl(k) : 1; const an = Math.atan2(L.y - R.y, L.x - R.x) * 180 / Math.PI - 8; return <>
      <path d={`M ${R.x - 26} ${R.y + 10} C ${R.x - 120} ${R.y + 40} ${-150} ${-20} ${-120} ${90} S ${-210} ${190} ${-300} ${206}`} stroke="#8C231D" strokeWidth={26} fill="none" strokeLinecap="round" /><path d={`M ${R.x - 26} ${R.y + 4} C ${R.x - 120} ${R.y + 34} ${-156} ${-20} ${-126} ${90}`} stroke="#FF9A6A" strokeWidth={4} fill="none" opacity={0.8} />
      <g transform={`translate(${L.x + 8},${L.y}) rotate(${an})`}><HoseNozzle /><g transform="translate(36,0) rotate(-2)"><PinkJet t={t} p={p} len={330} rise={70} /></g></g>
      <g transform={`translate(${-128},${60}) rotate(8)`}><rect x={-98} y={-19} width={196} height={37} rx={9} fill="#2A0A1C" stroke={PINK} strokeWidth={3} />{txt(0, 8, 'DOPAMIN BUATAN', 20, '#FFC2E2')}</g></>; }
    case 'measuring_with_tall_pole': return <g transform={`translate(${L.x + 2},${L.y}) rotate(${-g.lean})`}><g transform={`translate(0,${g.pelvisY - L.y})`}><TallPole /></g>{[0, 1, 2].map((i) => <rect key={i} x={-17} y={-13 + i * 11} width={33} height={11} rx={5.5} fill="#F1C9A5" stroke="#C99870" strokeWidth={1.6} />)}</g>;
    case 'holding_grey_book_yawning': return <g transform={`translate(${mid.x},${mid.y - 58})`}><FadedBook t={t} k={k || 1} /></g>;
    case 'zoning_out_on_bleacher_call': return <><g transform={`translate(${R.x + 12},${R.y - 2}) rotate(-14)`}><rect x={-13} y={-44} width={26} height={86} rx={7} fill="#15161D" stroke="#8A91A6" strokeWidth={2.4} /><rect x={-15} y={-38} width={5} height={74} rx={2} fill="#7FB2FF" opacity={0.85} /></g>
      <g transform={`translate(${R.x - 116},${R.y - 96}) rotate(-4)`}><Bubble w={214} h={74} tail={[86, 72]} fill="#E9EEF8" stroke="#8FA4C8">{Array.from({length: 17}).map((_, i) => { const h = 8 + 34 * Math.abs(Math.sin(t * 0.17 + i * 1.3) * Math.cos(i * 0.7 + t * 0.05)); return <rect key={i} x={-84 + i * 10} y={-h / 2} width={5.5} height={h} rx={2.7} fill="#4A6CB8" />; })}</Bubble></g></>;
    case 'chewing_bland_gum': { const q = k || 1, col = q > 0.5 ? '#A9ACB3' : '#FF8FC0', far = Math.hypot(R.x - mouth.x, R.y - mouth.y); return <>{far > 26 && <path d={`M ${mouth.x - 3} ${mouth.y + 4} Q ${(mouth.x + R.x) / 2} ${(mouth.y + R.y) / 2 + 24} ${R.x + 6} ${R.y - 8}`} stroke={col} strokeWidth={Math.max(3.5, 13 - far * 0.07)} fill="none" strokeLinecap="round" />}<circle cx={mouth.x - 2} cy={mouth.y + 3} r={9} fill={col} /><circle cx={R.x + 5} cy={R.y - 9} r={9} fill={col} /></>; }
    case 'staring_at_locked_watch': { const wx = mx(AL.el.x, L.x, 0.66), wy = mx(AL.el.y, L.y, 0.66); return <g transform={`translate(${wx},${wy})`}><LockedWatch t={t} lock={k || 1} s={1.05} /></g>; }
    case 'unfolding_map_pins_shifting': return <g transform={`translate(${mid.x},${mid.y + 18}) rotate(${Math.atan2(L.y - R.y, L.x - R.x) * 180 / Math.PI})`}><LimbicMap t={t} w={Math.max(40, L.x - R.x - 8)} pins={k > 1 ? k - 1 : k > 0 ? 0 : (Math.sin(t * 0.05) + 1) / 2} /></g>;
    case 'leaning_on_pump_bored': return <><g transform={`translate(34,${headY - 158})`}><g fill="#3A3F52">{[[-44, 6, 30], [-10, -14, 38], [30, 2, 32], [0, 14, 34]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + Math.sin(t * 0.12 + i) * 2} />)}</g><path d="M -34 6 l 14 -14 l 12 18 l 14 -20 l 12 18 l 14 -12" stroke="#FF8A5A" strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>
      <g transform={`translate(150,${headY - 46 + Math.sin(t * 0.06) * 4})`}><Bubble w={92} h={62} tail={[-62, 34]}>{txt(0, 10, 'hoaam', 21, '#4A4F5E')}</Bubble></g></>;
    case 'spraying_fire_extinguisher': { const p = k > 0 ? cl(k) : 1; return <><path d={`M ${R.x + 14} ${R.y + 16} C ${R.x + 60} ${R.y + 90} ${L.x - 70} ${L.y + 66} ${L.x - 8} ${L.y + 4}`} stroke="#15161D" strokeWidth={13} fill="none" strokeLinecap="round" /><g transform={`translate(${R.x},${R.y + 8}) rotate(${-g.lean + 4})`}><Extinguisher t={t} /></g>
      <g transform={`translate(${L.x},${L.y}) rotate(22)`}><path d="M -12 -8 L 14 -10 L 60 -23 L 60 23 L 14 10 L -12 8 Z" fill="#15161D" stroke="#8A91A6" strokeWidth={2.4} /><g transform="translate(62,0)"><FoamSpray t={t} p={p} dx={220} dy={70} /></g></g></>; }
    case 'looking_back_at_unsolved_pile': return <g transform={`translate(${R.x},${R.y + 8}) rotate(${-g.lean - 5}) scale(0.94)`}><Extinguisher t={t} /></g>;
    case 'refueling_nonstop': return <><path d={`M ${L.x - 24} ${L.y + 12} C ${L.x - 70} ${L.y + 130} ${-60} ${120} ${-150} ${20}`} stroke="#15161D" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M ${L.x - 28} ${L.y + 10} C ${L.x - 74} ${L.y + 126} ${-62} ${114} ${-150} ${14}`} stroke="#8A91A6" strokeWidth={3} fill="none" opacity={0.7} /><g transform={`translate(${L.x},${L.y + 2}) rotate(${26 - g.lean})`}><FuelNozzle color={PINK} /></g></>;
    case 'choosing_highest_nozzle': { const p = ss(((k > 0 ? k : 1) - 0.72) / 0.1); return p > 0 ? <g opacity={p}><path d={`M ${L.x - 24} ${L.y + 14} C ${L.x - 30} ${L.y + 170} ${L.x + 60} ${L.y + 190} ${L.x + 78} ${L.y + 60}`} stroke="#15161D" strokeWidth={14} fill="none" strokeLinecap="round" /><g transform={`translate(${L.x},${L.y}) rotate(-14)`}><FuelNozzle color="#E3142E" tag="MAX" /></g></g> : null; }
    case 'tiny_relief_sigh': return <><g opacity={0.8}>{[0, 1, 2].map((i) => { const u = ((t / 72 + i * 0.12) % 1), v = cl((u - 0.3) / 0.4); return v > 0 && v < 1 ? <circle key={i} cx={mouth.x - 22 - v * 74 - i * 12} cy={mouth.y - v * 12} r={7 + v * 13} fill="#E9F1FF" opacity={(1 - v) * 0.75} /> : null; })}</g>
      <g transform={`translate(112,${headY - 116 + Math.sin(t * 0.08) * 4}) scale(${1 + Math.sin(t * 0.2) * 0.02})`}><Bubble w={76} h={38} tail={[-30, 34]} fill="#C9F5D8" stroke="#4EEB8A">{txt(0, 8, 'LEGA', 20, '#0E5A2E')}</Bubble></g></>;
    case 'watching_brain_sprout_wires': return <g transform={`translate(${mid.x},${mid.y - 50})`}><LumenBrain t={t} s={0.94} crack={0.55} wires={k || 0.001} glow={1.2} /></g>;
    case 'putting_plaster_on_brain': { const q = k > 0 ? k : 1, on = ss((q - 0.4) / 0.35); return <><g transform={`translate(${L.x - 40},${L.y - 50})`}><LumenBrain t={t} s={1.02} crack={0.75} heal={ss((q - 0.5) / 0.5)} plaster={on} wires={0.42} /></g>
      {on < 0.5 && <g transform={`translate(${R.x + 14},${R.y - 6}) rotate(-24)`}><rect x={-30} y={-9} width={60} height={18} rx={9} fill="#F0C79A" stroke="#C08E5E" strokeWidth={2} /></g>}</>; }
    case 'walking_into_fog': return <g transform={`translate(0,${headY + 34})`}><FogPuffs t={t} n={11} w={360} h={190} op={0.42 + 0.3 * k} /></g>;
    case 'getting_zapped_by_sparks': { const c = ((t / 30) % 0.55) / 0.55, z = c < 0.36 ? 1 : 0, n = Math.floor(t / 16.5); const P: Array<[number, number, number]> = [[-150, -372, 30], [160, -392, -28], [-206, -76, 74], [214, -66, -70], [0, -470, 0]]; return <>
      {P.map(([x, y, r], i) => { const fl = Math.sin(t * 0.09 + i) * 8; return <g key={i} transform={`translate(${x * 1.02},${y + fl})`}>{i % 2 ? <g><rect x={-37} y={-27} width={74} height={54} rx={7} fill="#15161D" stroke="#8A91A6" strokeWidth={2.4} /><Blur18 w={66} h={46} t={t + i * 20} r={4} /></g> : <g transform="scale(1.1)"><Molecule c={i ? '#FFC24A' : '#FF9AD0'} /></g>}<g>{(n + i) % 3 !== 0 && <Bolt x={-x * 0.3} y={(-190 - y) * 0.3} r={r + 180 * (y < -300 ? 0 : 1)} on={z} s={0.95} />}</g></g>; })}</>; }
    case 'watching_slow_signal_brain': return <g transform={`translate(${R.x + 6},${R.y - 66})`}><LumenBrain t={t} s={1.06} slow={1} tint="rose" glow={0.8} /></g>;
    case 'chasing_runaway_close_buttons': return <><TabSwarm t={t} /></>;
    case 'holding_module_page': return <g transform={`translate(${R.x - 22},${R.y - 66}) rotate(${-9 + Math.sin(t * 0.09) * 2.5})`}><ModulePage w={142} /></g>;
    case 'eyes_empty_after_three_lines': { const e = cl((k - 3) / 0.6), dr = e * e; /* setelah 3 baris lembar modul lepas & jatuh dari tangan */
      return e >= 1 ? null : <g opacity={1 - ss((e - 0.1) / 0.8)} transform={`translate(${mid.x + dr * 30},${mid.y - 8 + dr * 170}) rotate(${Math.sin(t * 0.06) * 1.2 + dr * 22})`}><ModulePage hl={Math.min(3, k)} w={146} /></g>; }
    case 'reading_friend_chat': return <><g transform={`translate(${L.x + 6},${L.y - 40}) rotate(5)`}><PinkSlab t={t} w={66} color="#7FB2FF" glow={0.8}><g><rect x={-30} y={-64} width={60} height={128} rx={9} fill="#0F1A30" /><rect x={-30} y={-64} width={60} height={22} fill="#1D3260" />{txt(0, -48, 'Teman', 13, '#FFFFFF')}<rect x={-25} y={-32} width={44} height={24} rx={7} fill="#F4F0E8" /><rect x={-20} y={-25} width={33} height={3.6} rx={1.8} fill="#5B6684" /><rect x={-20} y={-18} width={24} height={3.6} rx={1.8} fill="#5B6684" />{[0, 1, 2].map((i) => <circle key={i} cx={-2 + i * 9} cy={42} r={3} fill="#7FB2FF" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 0.14 - i * 0.6))} />)}</g></PinkSlab></g>
      <g transform={`translate(${L.x + 112},${L.y - 212}) scale(${ss((g.age - 4) / 9) || 0.001})`}><Bubble w={232} h={96} tail={[-88, 104]}>{txt(0, -6, 'tadi kita', 25, '#1F2430')}{txt(0, 26, 'ngomongin apa?', 25, '#1F2430')}</Bubble></g></>;
    case 'blank_memory_bubble': return <g transform={`translate(${L.x + 78},${L.y - 104})`}>{[[-52, 66, 9], [-70, 86, 6]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#C9D6EC" opacity={0.8} />)}<g transform={`scale(${1 + 0.02 * Math.sin(t * 0.3)})`}><Bubble w={236} h={146} fill="rgba(226,235,250,0.42)" stroke="#FFFFFF" dash /><path d="M -62 -28 Q -40 -42 -10 -42" stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" /></g></g>;
    case 'untangling_kinked_cable': return <KinkedCable t={t} p0={R} p1={L} k={k} />;
    case 'yawning_phone_glow': return <g transform={`translate(43,${-g.torsoH + 78})`}><PinkSlab t={t} w={30} /><path d="M -21 4 L 21 4 L 21 30 Q 0 36 -21 30 Z" fill="#26305C" stroke="#4A5CA8" strokeWidth={2.4} /><path d="M -21 11 L 21 11" stroke="#4A5CA8" strokeWidth={2} />{[0, 1].map((s) => { const v = Math.sin(t * 1.4) > 0 ? 1 : 0.4; return <path key={s} d={s ? 'M 28 -26 q 8 10 0 20 M 36 -32 q 12 16 0 32' : 'M -28 -26 q -8 10 0 20 M -36 -32 q -12 16 0 32'} stroke="#FFC2E2" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={v} />; })}</g>;
    case 'followed_by_thought_bubble': return <g transform={`rotate(${-g.lean})`}>{[[-74, -396, 10], [-104, -424, 15]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y + Math.sin(t * 0.08 + i) * 4} r={r} fill="#F2D8E8" opacity={0.92} />)}<g transform={`translate(${-166 + Math.sin(t * 0.05) * 9},${-522 + Math.sin(t * 0.07) * 7})`}><g fill="#F2D8E8">{[[-92, 8, 50], [-50, -38, 54], [12, -48, 58], [70, -26, 52], [96, 20, 46], [44, 46, 52], [-34, 48, 52]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + Math.sin(t * 0.1 + i * 1.3) * 2.5} />)}</g><Blur18 w={176} h={112} t={t} r={18} /></g></g>;
    default: return null;
  }
};
export const rjOuterFront = (g: RjGeo) => {
  if (g.noProps) return null;
  const el = front(g);
  const extra = g.cur === 'refueling_nonstop' && !g.noFurn ? <g transform="translate(196,0)"><JerryCan t={g.t} fill={0.72} /></g> : null;
  return el || extra ? <g opacity={fadeIn(g)}>{extra}{el && TORSO(g, el)}</g> : null;
};
