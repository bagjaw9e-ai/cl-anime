// TEMPAT NYATA video "sebelum tidur" (semua BARU) dengan REFLECTION (lantai mengkilap / kaca / genangan).
// Koordinat dunia: frame 1080x1920, garis lantai (horizon) HZ = 1250 (kaki karakter), digambar lebar x -900..1980 & y -400..2400
// supaya kamera bebas zoom/tilt/pan. Tiap tempat punya beberapa TONE (warna/kontras/tekstur) — tiap zoom-in pindah tone,
// tempat tetap sama (cameraTrack memilih & mencampur tone).
import React from 'react';
import {useSid} from '../components/Phone';
import {mix} from '../theme';
import {ArmLampTd, BillStack} from '../illustrations/fase2Ill';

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

// tone per tempat: [0] = dasar, [1..] = varian zoom (warna / kontras / tekstur berbeda)
export const TONES = {
  nightstand: [T('#1A1414', '#2E2018', '#3A2618', '#120C08', '#FF9A3C', '#FFB648'), T('#22100E', '#3E1A12', '#4A2416', '#140A06', '#FF7A2C', '#FF9A3C', 0.1, 'dots', 0.5)],
  bedtop: [T('#141A2A', '#141A2A', '#3A2A1E', '#1E140E', '#FF5FA2', '#FF8FBE'), T('#1A1022', '#1A1022', '#2E1E26', '#140A12', '#FF5FA2', '#FF8FBE', 0.15, 'scan', 0.5)],
  deskclock: [T('#1E0E10', '#3A1416', '#0E0A0C', '#050405', '#FF5A3A', '#FFB648'), T('#2A0A0C', '#4A1014', '#120808', '#050404', '#FF3A2A', '#FF8A5A', 0.1, 'grid', 0.5)],
  bedroom: [
    T('#2A2016', '#4A3820', '#4A321C', '#1A120A', '#FFC85A', '#FFD27A'),             // kuning hangat
    T('#2A1A34', '#4A2E58', '#3A2240', '#140C1A', '#C88AFF', '#E0B0FF', 0.05, 'dots', 0.25), // ungu
    T('#2A0E14', '#4A1620', '#3A1018', '#12060A', '#FF4A5A', '#FF7A8A', 0.15, 'dots', 0.7), // merah gelap, grain naik
  ],
  apartment: [
    T('#0E1230', '#24264E', '#2A2C4A', '#0C0E1E', '#9AA8FF', '#C9B0FF'),
    T('#120E30', '#2E1E58', '#30245A', '#0E0A22', '#B98BFF', '#E0C8FF', 0.05, 'bokeh', 0.6),
    T('#06102A', '#10224A', '#162A4A', '#060C1A', '#6FB4FF', '#9FD0FF', 0.1, 'grid', 0.5, 0.8),
    T('#160A26', '#341848', '#2A1640', '#0C0618', '#FF8FBE', '#FFB3D0', 0.12, 'scan', 0.5),
    T('#2A1A0E', '#4A3018', '#3A2614', '#140C06', '#FFB648', '#FFD27A', 0, 'bokeh', 0.5), // [4] amber (solusi)
  ],
  study: [
    T('#0E1E1C', '#1E3430', '#3A2A1E', '#140E0A', '#FF9A3C', '#FFB648', 0, 'none', 0, 0.8),
    T('#0A2420', '#14403A', '#30261C', '#100C08', '#FFB648', '#7CF2D6', 0.05, 'grid', 0.45, 0.85),
    T('#12201A', '#283A2C', '#3A2A1A', '#120C08', '#FF7A2C', '#FFB648', 0.12, 'dots', 0.5, 0.7),
    T('#081A1A', '#0E2E2C', '#22201A', '#0A0806', '#7CF2D6', '#B8FFF0', 0.15, 'scan', 0.45, 0.9),
  ],
  balcony: [
    T('#06102A', '#14244A', '#1A2438', '#070B14', '#6FB4FF', '#FFD27A'),
    T('#040C22', '#0E1E40', '#121C30', '#05080F', '#4A9AFF', '#9FD0FF', 0.08, 'rain', 0.7),
    T('#0A0E22', '#1E1A3A', '#1A1A30', '#06060E', '#FF5FA2', '#6FB4FF', 0.1, 'scan', 0.5),
    T('#5A6478', '#9AA4B4', '#5A6270', '#2A2E36', '#E8ECF4', '#FFE7C8', 0, 'none', 0, 0.6), // abu pucat subuh
  ],
};
export type PlaceName = keyof typeof TONES;

/* ---------- blok dasar: dinding + lantai mengkilap + pantulan lampu + tekstur ---------- */
type Light = {x: number; y: number; r?: number; c?: string; op?: number};
const Base: React.FC<{tone: PTone; t: number; lights?: Light[]; floor?: 'wood' | 'marble' | 'tile' | 'glass'; hz?: number; children?: React.ReactNode; wet?: number}> = ({
  tone, t, lights = [], floor = 'wood', hz = HZ, children, wet = 0,
}) => {
  const id = useSid('pl');
  return (
    <g>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="-400" x2="0" y2={hz} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.wallTop} /><stop offset="1" stopColor={tone.wallBot} /></linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1={hz} x2="0" y2="2400" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.floorTop} /><stop offset="1" stopColor={tone.floorBot} /></linearGradient>
        <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={26} /></filter>
        <filter id={`${id}b2`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={8} /></filter>
      </defs>
      <rect x={-900} y={-400} width={2880} height={hz + 400} fill={`url(#${id}w)`} />
      <rect x={-900} y={hz} width={2880} height={2400 - hz} fill={`url(#${id}f)`} />
      {/* motif lantai */}
      {floor === 'wood' && Array.from({length: 22}).map((_, i) => (
        <line key={i} x1={540 + (i - 11) * 90} y1={hz} x2={540 + (i - 11) * 300} y2={2400} stroke="#000" strokeWidth={3} opacity={0.18} />
      ))}
      {floor === 'wood' && [0, 1, 2, 3].map((i) => <line key={`h${i}`} x1={-900} y1={hz + 40 + i * i * 60} x2={1980} y2={hz + 40 + i * i * 60} stroke="#000" strokeWidth={2} opacity={0.12} />)}
      {floor === 'marble' && Array.from({length: 7}).map((_, i) => (
        <path key={i} d={`M ${-600 + i * 380} ${hz} Q ${-500 + i * 380} ${hz + 300} ${-700 + i * 420} 2400`} stroke="#FFFFFF" strokeWidth={2} fill="none" opacity={0.06} />
      ))}
      {floor === 'marble' && [0, 1, 2].map((i) => <line key={`m${i}`} x1={-900} y1={hz + 70 + i * i * 110} x2={1980} y2={hz + 70 + i * i * 110} stroke="#FFFFFF" strokeWidth={2} opacity={0.05} />)}
      {floor === 'tile' && Array.from({length: 18}).map((_, i) => (
        <line key={i} x1={540 + (i - 9) * 120} y1={hz} x2={540 + (i - 9) * 420} y2={2400} stroke="#000" strokeWidth={3} opacity={0.25} />
      ))}
      {floor === 'tile' && [0, 1, 2, 3].map((i) => <line key={`t${i}`} x1={-900} y1={hz + 50 + i * i * 70} x2={1980} y2={hz + 50 + i * i * 70} stroke="#000" strokeWidth={3} opacity={0.22} />)}
      <rect x={-900} y={hz - 3} width={2880} height={6} fill="#000" opacity={0.35} />
      {/* PANTULAN cahaya di lantai (memanjang ke bawah) */}
      <g filter={`url(#${id}b)`}>
        {lights.map((l, i) => {
          const ry = hz + (hz - l.y) * 0.7;
          return <ellipse key={i} cx={l.x} cy={ry} rx={(l.r ?? 90) * 0.8} ry={(hz - l.y) * 0.55 + 60} fill={l.c ?? tone.light} opacity={(l.op ?? 0.5) * (0.85 + 0.15 * Math.sin(t * 0.07 + i))} />;
        })}
      </g>
      <g filter={`url(#${id}b2)`} opacity={0.6 + wet * 0.4}>
        {lights.map((l, i) => {
          const ry = hz + (hz - l.y) * 0.7;
          return <rect key={i} x={l.x - 4 - wet * 4} y={hz + 10} width={8 + wet * 8} height={(ry - hz) * 1.6} fill={l.c ?? tone.light} opacity={(l.op ?? 0.5) * 0.7} />;
        })}
      </g>
      {/* kilap lantai global */}
      <rect x={-900} y={hz} width={2880} height={160} fill="#FFFFFF" opacity={0.035} />
      {children}
    </g>
  );
};

/* ---------- tekstur per tone (titik grain halus, scanline, rintik, grid, bokeh) ---------- */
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

/* ======================= HOOK a: NAKAS SAMPING KASUR (dekat) ======================= */
export const PlaceNightstand: React.FC<{tone: PTone; t: number}> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="wood" lights={[{x: 830, y: 760, r: 140, op: 0.6}]}>
    {/* wallpaper garis halus + bingkai foto */}
    {Array.from({length: 26}).map((_, i) => <line key={i} x1={-900 + i * 110} y1={-400} x2={-900 + i * 110} y2={HZ} stroke="#000" strokeWidth={3} opacity={0.12} />)}
    <rect x={130} y={520} width={190} height={240} rx={6} fill="#120C08" stroke="#5A3E2E" strokeWidth={10} opacity={0.8} />
    {/* lampu dinding (sconce) di atas nakas — menyala oranye */}
    <ellipse cx={900} cy={760} rx={420} ry={420} fill={tone.light} opacity={0.12} />
    <ellipse cx={900} cy={760} rx={190} ry={190} fill={tone.light} opacity={0.14} />
    <rect x={880} y={790} width={40} height={60} rx={8} fill="#2A1E16" />
    <path d="M 900 800 Q 860 760 860 720" stroke="#2A1E16" strokeWidth={10} fill="none" />
    <path d="M 790 760 L 930 760 L 905 660 L 815 660 Z" fill={tone.accent} opacity={0.95} transform="translate(-30,0)" />
    <path d="M 760 760 L 900 760" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} />
    {/* tirai tebal di kiri */}
    <path d={`M -900 -400 L -120 -400 Q -80 ${400 + Math.sin(t * 0.03) * 10} -140 ${HZ} L -900 ${HZ} Z`} fill="#1A1218" opacity={0.85} />
  </Base>
);

/* ======================= HOOK b: LANTAI DARI ATAS (kasur tampak atas digambar pose) ======================= */
export const PlaceBedTop: React.FC<{tone: PTone; t: number}> = ({tone, t}) => {
  const id = useSid('bt');
  return (
    <g>
      <defs>
        <radialGradient id={id} cx="0.5" cy="0.45" r="0.7"><stop offset="0" stopColor={tone.floorTop} /><stop offset="1" stopColor={tone.floorBot} /></radialGradient>
      </defs>
      <rect x={-900} y={-400} width={2880} height={2800} fill={`url(#${id})`} />
      {/* papan lantai tampak atas + kilap */}
      {Array.from({length: 30}).map((_, i) => <rect key={i} x={-900 + i * 100} y={-400} width={4} height={2800} fill="#000" opacity={0.25} />)}
      {Array.from({length: 30}).map((_, i) => <rect key={`j${i}`} x={-900 + i * 100} y={-400 + ((i * 397) % 900)} width={100} height={4} fill="#000" opacity={0.2} />)}
      <path d="M -900 200 L 1980 -300 L 1980 0 L -900 500 Z" fill="#FFFFFF" opacity={0.04} />
      {/* karpet bulat + sandal + pantulan lampu (genangan cahaya mengkilap) */}
      <ellipse cx={540} cy={1550} rx={520} ry={300} fill="#2A2238" opacity={0.85} />
      <ellipse cx={540} cy={1550} rx={470} ry={260} fill="none" stroke="#4A3E5A" strokeWidth={10} opacity={0.7} />
      {[-1, 1].map((s) => <ellipse key={s} cx={540 + s * 60} cy={1700} rx={34} ry={70} fill="#5A6170" transform={`rotate(${s * 8},${540 + s * 60},1700)`} />)}
      <ellipse cx={1180} cy={420} rx={260} ry={160} fill={tone.light} opacity={0.1 + 0.03 * Math.sin(t * 0.1)} />
      <ellipse cx={-120} cy={1250} rx={200} ry={120} fill="#FFB648" opacity={0.08} />
    </g>
  );
};

/* ======================= HOOK c: MEJA KACA HITAM + jam weker (pantulan di kaca) ======================= */
export const PlaceDeskClock: React.FC<{tone: PTone; t: number}> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="glass" hz={1180} lights={[{x: 540, y: 900, r: 260, op: 0.35}, {x: 1080, y: 700, r: 120, c: tone.accent, op: 0.4}]}>
    {/* rak buku blur di belakang */}
    {Array.from({length: 14}).map((_, i) => (
      <rect key={i} x={-300 + i * 120} y={560 + (i % 3) * 20} width={70 + (i % 4) * 14} height={260 - (i % 3) * 20} rx={6}
        fill={['#3A1A1E', '#2A1A2E', '#4A2A1A', '#1E2A3A'][i % 4]} opacity={0.55} />
    ))}
    <rect x={-900} y={820} width={2880} height={18} fill="#1A0C0E" opacity={0.8} />
    <ellipse cx={1080} cy={660} rx={300} ry={300} fill={tone.accent} opacity={0.1} />
    {/* tepi meja kaca */}
    <rect x={-900} y={1178} width={2880} height={6} fill="#FFFFFF" opacity={0.18} />
    <rect x={-900} y={1184} width={2880} height={40} fill="#FFFFFF" opacity={0.03} />
  </Base>
);

/* ======================= ONE SHOT: KAMAR TIDUR MALAM (lampu tidur kuning, lantai kayu mengkilap) ======================= */
export const BR = {bedX: 540, lampX: 960, windowX: -40, wallArt: 540};
export const PlaceBedroom: React.FC<{tone: PTone; t: number; lamp?: number}> = ({tone, t, lamp = 1}) => (
  <Base tone={tone} t={t} floor="wood" lights={[{x: BR.lampX, y: 980, r: 150, op: 0.55 * lamp}, {x: BR.windowX, y: 640, r: 160, c: '#6F8AD0', op: 0.25}]}>
    {/* panel dinding + lis */}
    {Array.from({length: 9}).map((_, i) => <rect key={i} x={-860 + i * 330} y={300} width={290} height={860} rx={8} fill="none" stroke="#000" strokeWidth={4} opacity={0.14} />)}
    <rect x={-900} y={1160} width={2880} height={26} fill="#000" opacity={0.25} />
    {/* jendela + tirai (kiri) */}
    <rect x={BR.windowX - 180} y={420} width={360} height={460} fill="#1A2448" />
    {Array.from({length: 12}).map((_, i) => <circle key={i} cx={BR.windowX - 150 + (i * 53) % 300} cy={460 + (i * 97) % 380} r={2.5} fill="#E8ECF4" opacity={0.4 + 0.4 * Math.sin(t * 0.1 + i)} />)}
    <rect x={BR.windowX - 180} y={420} width={360} height={460} fill="none" stroke="#2A1E16" strokeWidth={14} />
    <line x1={BR.windowX} y1={420} x2={BR.windowX} y2={880} stroke="#2A1E16" strokeWidth={10} />
    <path d={`M ${BR.windowX - 260} 380 L ${BR.windowX - 120} 380 Q ${BR.windowX - 150} 700 ${BR.windowX - 110} 960 L ${BR.windowX - 260} 960 Z`} fill={tone.accent} opacity={0.25} />
    <path d={`M ${BR.windowX + 120} 380 L ${BR.windowX + 260} 380 L ${BR.windowX + 260} 960 L ${BR.windowX + 110} 960 Q ${BR.windowX + 150} 700 ${BR.windowX + 120} 380 Z`} fill={tone.accent} opacity={0.25} />
    {/* nakas + lampu tidur kuning redup (kanan) */}
    <ellipse cx={BR.lampX} cy={980} rx={460 * lamp} ry={460 * lamp} fill={tone.light} opacity={0.1 * lamp} />
    <rect x={BR.lampX - 110} y={1060} width={220} height={190} rx={8} fill="#3A281C" />
    <rect x={BR.lampX - 118} y={1050} width={236} height={18} rx={6} fill="#5A3E2E" />
    <rect x={BR.lampX - 8} y={960} width={16} height={92} fill="#2A1E16" />
    <path d={`M ${BR.lampX - 70} 970 L ${BR.lampX + 70} 970 L ${BR.lampX + 48} 880 L ${BR.lampX - 48} 880 Z`} fill={mix('#3A2A1E', tone.light, lamp)} />
    <rect x={BR.lampX - 90} y={1110} width={180} height={50} rx={6} fill="#2A1E16" />
  </Base>
);

/* ======================= FASE 1: APARTEMEN LANTAI ATAS, jendela kaca besar ke kota, lantai marmer ======================= */
export const AP = {window: [-500, 1580] as [number, number], bedX: 540, bulbX: 300};
const CITY = Array.from({length: 26}).map((_, i) => ({x: -560 + i * 82, w: 60 + (i * 37) % 50, h: 180 + ((i * 131) % 420)}));
export const PlaceHighriseApt: React.FC<{tone: PTone; t: number}> = ({tone, t}) => {
  const [wx0, wx1] = AP.window, wy0 = 260, wy1 = 1120;
  return (
    <Base tone={tone} t={t} floor="marble" lights={[{x: 100, y: 700, r: 200, op: 0.3}, {x: 900, y: 650, r: 220, c: tone.accent, op: 0.3}, {x: 520, y: 760, r: 160, op: 0.25}]}>
      {/* langit + kota */}
      <rect x={wx0} y={wy0} width={wx1 - wx0} height={wy1 - wy0} fill={mix(tone.wallTop, '#000000', 0.35)} />
      {CITY.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={wy1 - b.h} width={b.w} height={b.h} fill={mix(tone.wallTop, '#000', 0.55)} />
          {Array.from({length: Math.floor(b.h / 40)}).map((_, j) => [0, 1].map((k) => ((i * 7 + j * 3 + k) % 5 > 1) && (
            <rect key={`${j}${k}`} x={b.x + 10 + k * (b.w / 2 - 4)} y={wy1 - b.h + 14 + j * 40} width={b.w / 2 - 16} height={14} fill={(i + j) % 3 ? tone.light : tone.accent}
              opacity={0.35 + 0.25 * Math.sin(t * 0.05 + i + j)} />
          )))}
        </g>
      ))}
      {Array.from({length: 18}).map((_, i) => <circle key={i} cx={wx0 + ((i * 271) % (wx1 - wx0))} cy={wy0 + 40 + ((i * 89) % 260)} r={2} fill="#FFFFFF" opacity={0.5} />)}
      {/* pantulan ruangan di kaca + bingkai */}
      <path d={`M ${wx0} ${wy0} L ${wx0 + 500} ${wy0} L ${wx0 + 200} ${wy1} L ${wx0} ${wy1} Z`} fill="#FFFFFF" opacity={0.05} />
      <path d={`M ${wx0 + 900} ${wy0} L ${wx0 + 1100} ${wy0} L ${wx0 + 800} ${wy1} L ${wx0 + 700} ${wy1} Z`} fill="#FFFFFF" opacity={0.04} />
      {[wx0, wx0 + 520, wx0 + 1040, wx1].map((x) => <rect key={x} x={x - 9} y={wy0} width={18} height={wy1 - wy0} fill="#0A0C18" />)}
      <rect x={wx0 - 10} y={wy0 - 10} width={wx1 - wx0 + 20} height={20} fill="#0A0C18" />
      <rect x={wx0 - 10} y={wy1 - 10} width={wx1 - wx0 + 20} height={26} fill="#0A0C18" />
      <rect x={-900} y={wy1 + 16} width={2880} height={HZ - wy1 - 16} fill={mix(tone.wallBot, '#000', 0.3)} />
    </Base>
  );
};

/* ======================= FASE 2: RUANG KERJA RUMAH (meja + laptop + tagihan + lampu meja, lantai kayu mengkilap) ======================= */
export const ST = {deskX0: -120, deskX1: 470, deskTop: 1010, laptopX: 120, shelfX: 820, sofaX: 1500, lampX: 400};
export const PlaceStudy: React.FC<{tone: PTone; t: number; lamp?: number; billPat?: number}> = ({tone, t, lamp = 1, billPat = 0}) => (
  <Base tone={tone} t={t} floor="wood" lights={[{x: ST.lampX, y: 900, r: 160, c: tone.light, op: 0.55 * lamp}, {x: ST.laptopX, y: 930, r: 140, c: '#9FD0FF', op: 0.35}]}>
    {/* wallpaper vertikal kusam + papan pengumuman kosong + rak buku */}
    {Array.from({length: 30}).map((_, i) => <rect key={i} x={-900 + i * 96} y={-400} width={48} height={HZ + 400} fill="#000" opacity={0.06} />)}
    <rect x={-60} y={420} width={420} height={280} rx={10} fill="#3A2E22" opacity={0.8} />
    <rect x={-44} y={436} width={388} height={248} rx={6} fill="#5A4430" opacity={0.6} />
    {[0, 1, 2].map((i) => <rect key={i} x={-20 + i * 120} y={470 + (i % 2) * 40} width={90} height={70} fill={['#E8E2C8', '#F2D27A', '#E8B8C8'][i]} opacity={0.6} transform={`rotate(${(i - 1) * 6},${25 + i * 120},${505})`} />)}
    <g transform={`translate(${ST.shelfX},0)`}>
      <rect x={-150} y={460} width={300} height={790} fill="#2A2018" />
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x={-150} y={600 + r * 170} width={300} height={14} fill="#3A2A1E" />
          {Array.from({length: 7}).map((_, i) => <rect key={i} x={-136 + i * 40} y={600 + r * 170 - 110 + (i % 3) * 14} width={30} height={110 - (i % 3) * 14} fill={['#2E4A44', '#5A3A2A', '#3A3A5A', '#6A5A3A'][(i + r) % 4]} />)}
        </g>
      ))}
    </g>
    {/* meja kerja + laptop + lampu meja dipasang scene (ArmLampTd) */}
    <ellipse cx={ST.lampX} cy={900} rx={380 * lamp} ry={300 * lamp} fill={tone.light} opacity={0.1 * lamp} />
    <rect x={ST.deskX0} y={ST.deskTop} width={ST.deskX1 - ST.deskX0} height={24} rx={6} fill="#5A3E2A" />
    <rect x={ST.deskX0 + 20} y={ST.deskTop + 24} width={20} height={HZ - ST.deskTop - 24} fill="#3A281C" />
    <rect x={ST.deskX1 - 40} y={ST.deskTop + 24} width={20} height={HZ - ST.deskTop - 24} fill="#3A281C" />
    <rect x={ST.deskX0 + 260} y={ST.deskTop + 24} width={170} height={120} fill="#3A281C" />
    <g transform={`translate(${ST.laptopX},${ST.deskTop})`}>
      <path d="M -130 0 L 130 0 L 150 14 L -150 14 Z" fill="#8A90A0" />
      <rect x={-120} y={-170} width={240} height={168} rx={10} fill="#1A1E28" />
      <rect x={-110} y={-160} width={220} height={146} rx={4} fill="#9FD0FF" opacity={0.25 + 0.05 * Math.sin(t * 0.2)} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-96} y={-146 + i * 30} width={150 - (i % 2) * 50} height={10} rx={4} fill="#DCEBFF" opacity={0.5} />)}
      <rect x={-110} y={-160} width={220} height={20} fill="#C62F3E" opacity={0.6} />
    </g>
    <g transform={`translate(270,${ST.deskTop}) scale(0.55)`}><BillStack t={t} n={9} pat={billPat} /></g>
    <g transform={`translate(${ST.lampX},${ST.deskTop}) scale(0.62)`}><ArmLampTd t={t} on={lamp} /></g>
  </Base>
);

/* ======================= FASE 3: BALKON APARTEMEN habis hujan (lantai basah memantulkan lampu kota) → subuh ======================= */
const SKY = Array.from({length: 30}).map((_, i) => ({x: -800 + i * 100, w: 70 + (i * 41) % 60, h: 240 + ((i * 173) % 520)}));
export const BC = {doorX: -300, railY: 1000, chairX: 600, plantX: 1150};
export const PlaceBalcony: React.FC<{tone: PTone; t: number; dawn?: number}> = ({tone, t, dawn = 0}) => {
  const id = useSid('bk');
  const cityOn = 1 - dawn * 0.85;
  return (
    <Base tone={tone} t={t} floor="tile" wet={1} lights={[
      {x: 0, y: 760, r: 120, c: '#FFD27A', op: 0.45 * cityOn}, {x: 420, y: 720, r: 110, c: tone.light, op: 0.4 * cityOn},
      {x: 820, y: 780, r: 130, c: '#FF8FBE', op: 0.3 * cityOn}, {x: 1300, y: 740, r: 110, c: '#FFD27A', op: 0.4 * cityOn}, {x: BC.doorX, y: 900, r: 160, c: '#FFC27A', op: 0.45}]}>
      <defs>
        <linearGradient id={id} x1="0" y1="-400" x2="0" y2={BC.railY} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={mix(tone.wallTop, '#C9B8C8', dawn * 0.4)} /><stop offset="1" stopColor={mix(tone.wallBot, '#E8D8D0', dawn * 0.5)} />
        </linearGradient>
      </defs>
      <rect x={-900} y={-400} width={2880} height={BC.railY + 400} fill={`url(#${id})`} />
      {SKY.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={BC.railY - b.h} width={b.w} height={b.h} fill={mix('#080C1A', '#6A7284', dawn)} />
          {Array.from({length: Math.floor(b.h / 46)}).map((_, j) => ((i * 5 + j * 3) % 4 > 1) && (
            <rect key={j} x={b.x + 10} y={BC.railY - b.h + 16 + j * 46} width={b.w - 20} height={12} fill={j % 3 ? '#FFD27A' : tone.light} opacity={(0.3 + 0.2 * Math.sin(t * 0.04 + i * 2 + j)) * cityOn} />
          ))}
        </g>
      ))}
      {/* atap balkon + tetes sisa hujan */}
      <rect x={-900} y={-400} width={2880} height={420} fill="#0A0E18" opacity={0.85} />
      <rect x={-900} y={10} width={2880} height={22} fill="#1A2030" />
      {Array.from({length: 9}).map((_, i) => {
        const ph = ((t + i * 13) % 50) / 50, x = -700 + i * 330;
        return <ellipse key={i} cx={x} cy={40 + ph * ph * 1150} rx={4} ry={9} fill="#BFD8FF" opacity={0.6 * (1 - ph)} />;
      })}
      {/* pintu kaca geser (kiri) dengan cahaya hangat dari dalam */}
      <rect x={BC.doorX - 260} y={160} width={300} height={HZ - 160} fill="#3A2A1E" />
      <rect x={BC.doorX - 240} y={180} width={260} height={HZ - 190} fill="#FFC27A" opacity={0.35} />
      <path d={`M ${BC.doorX - 240} 180 L ${BC.doorX - 120} 180 L ${BC.doorX - 220} ${HZ - 10} L ${BC.doorX - 240} ${HZ - 10} Z`} fill="#FFFFFF" opacity={0.08} />
      {/* pagar kaca + pegangan logam */}
      <rect x={-200} y={BC.railY} width={2180} height={HZ - BC.railY} fill="#9FC4E8" opacity={0.1} />
      <rect x={-200} y={BC.railY - 10} width={2180} height={16} rx={6} fill="#8A90A0" />
      {Array.from({length: 10}).map((_, i) => <rect key={i} x={-180 + i * 220} y={BC.railY} width={10} height={HZ - BC.railY} fill="#6A707E" />)}
      {Array.from({length: 14}).map((_, i) => <circle key={`d${i}`} cx={-150 + i * 150} cy={BC.railY + 30 + (i * 37) % 160} r={4} fill="#DCEBFF" opacity={0.35} />)}
      {/* tanaman pot */}
      <g transform={`translate(${BC.plantX},${HZ})`}>
        <path d="M -60 0 L -70 -120 L 70 -120 L 60 0 Z" fill="#5A3E2E" />
        {[-40, -10, 20, 50].map((x, i) => <path key={i} d={`M ${x / 3} -120 Q ${x} -260 ${x * 1.6} -300`} stroke="#2E5A3A" strokeWidth={12} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(t * 0.04 + i) * 3},0,-120)`} />)}
      </g>
      {/* genangan di lantai */}
      {[[200, 1420, 220], [900, 1560, 300], [-300, 1700, 260]].map(([x, y, w], i) => <ellipse key={i} cx={x} cy={y} rx={w} ry={w * 0.12} fill="#BFD8FF" opacity={0.07 + 0.02 * Math.sin(t * 0.1 + i)} />)}
    </Base>
  );
};
