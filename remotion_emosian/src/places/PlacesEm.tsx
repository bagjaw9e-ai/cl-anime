// TEMPAT NYATA video "suami emosian" (semua BARU) dengan REFLECTION (lantai keramik/kayu/marmer/linoleum mengkilap, beton basah).
// Infrastruktur Base/Texture/mixPT dari places/Places.tsx = komponen teknis. Koordinat dunia 1080x1920, lantai HZ = 1250,
// digambar lebar (x -900..1980) supaya kamera bebas zoom/tilt/pan. Tiap tempat punya beberapa TONE; tiap zoom-in pindah tone, tempat tetap.
import React from 'react';
import {Base, HZ, PTone} from './Places';

const T = (wallTop: string, wallBot: string, floorTop: string, floorBot: string, light: string, accent: string, dim = 0, tex: PTone['tex'] = 'none', texAmt = 0, sat = 1): PTone =>
  ({wallTop, wallBot, floorTop, floorBot, light, accent, dim, tex, texAmt, sat});

export const TONES_EM = {
  living: [T('#2A2220', '#3E302A', '#4A3A30', '#140E0C', '#FFC27A', '#6FA8FF'), T('#3A1416', '#5A2022', '#4A2220', '#160808', '#FF6A5A', '#FFB27A', 0.05, 'scan', 0.4)],
  carport: [T('#0E1622', '#1A2638', '#2A3442', '#080C12', '#FFB648', '#6FA8FF', 0, 'rain', 0.5), T('#1A0E14', '#2E1420', '#2A2030', '#0C0608', '#FF4A4A', '#FFB648', 0.05, 'rain', 0.6)],
  corner: [T('#120E18', '#1E1628', '#261C24', '#0A0608', '#FF6FB0', '#8A6AFF', 0.1), T('#1A0A1A', '#2E1030', '#2A1228', '#0C040C', '#FF4F9A', '#B86AF0', 0.12, 'scan', 0.5)],
  dining: [T('#3A2A18', '#5A4024', '#5A4630', '#1A120A', '#FFD27A', '#FFB648'), T('#4A2410', '#6A3418', '#5A3220', '#1C0C06', '#FF9A4A', '#FFD27A', 0.05, 'dots', 0.3),
    T('#3A0E0E', '#5A1414', '#4A1612', '#160404', '#FF4A3A', '#FF8A5A', 0.15, 'grid', 0.35)],
  kitchen: [T('#4A2A14', '#6A3C1C', '#5A3A22', '#1A0E06', '#FFA04A', '#FFD27A'), T('#4A1C10', '#6E2A16', '#5A2818', '#1A0806', '#FF6A3A', '#FFB04A', 0.05, 'dots', 0.35),
    T('#3E0A0C', '#62121A', '#4A1014', '#140406', '#FF3A3A', '#FF8A5A', 0.12, 'scan', 0.4)],
  bedroom: [T('#0E1830', '#1A2A4A', '#2A2A34', '#0A0C14', '#8FB8FF', '#C8D8FF'), T('#0A1428', '#12234A', '#1E2434', '#06080E', '#6FA8FF', '#BFE8FF', 0.08, 'dots', 0.35),
    T('#0C1C2C', '#183850', '#1E2E3C', '#060C12', '#BFE8FF', '#6FD0FF', 0.12, 'grid', 0.4)],
  rehab: [T('#B8C4C4', '#8C9C9C', '#8A9A96', '#3A4440', '#F4FFFF', '#FFB648', 0.35), T('#5A4A3A', '#4A3A2C', '#6A5240', '#2A1E14', '#FFD9A0', '#FFB23F', 0.2, 'bokeh', 0.4),
    T('#1A1626', '#241C34', '#2A2234', '#0C0A12', '#B86AF0', '#FFB648', 0.2, 'scan', 0.3)],
  family: [T('#1E0E26', '#341642', '#2E1A34', '#0E0612', '#E86AD8', '#9A6AFF'), T('#2A0A22', '#4A1038', '#3A1430', '#12040E', '#FF4FA8', '#C86AFF', 0.08, 'grid', 0.35),
    T('#5A4A60', '#7A6A80', '#6A5A70', '#2A2030', '#FFF0FF', '#FFB0E0', 0.05), T('#1A0616', '#2A0A22', '#24101E', '#0A0208', '#FFF0C0', '#E86AD8', 0.25, 'scan', 0.35)],
};
export type PlaceEm = keyof typeof TONES_EM;
type PP = {tone: PTone; t: number};

const Curtain: React.FC<{x: number; y: number; w: number; h: number; c: string; t: number; side: -1 | 1}> = ({x, y, w, h, c, t, side}) => (
  <g>
    <path d={`M ${x} ${y} L ${x + w} ${y} Q ${x + w - side * 20 + Math.sin(t * 0.03) * 6} ${y + h * 0.5} ${x + w + side * 10} ${y + h} L ${x} ${y + h} Z`} fill={c} />
    {[0.25, 0.5, 0.75].map((p) => <path key={p} d={`M ${x + w * p} ${y} Q ${x + w * p + Math.sin(t * 0.03 + p * 9) * 6} ${y + h * 0.5} ${x + w * p} ${y + h}`} stroke="#000" strokeWidth={6} opacity={0.18} fill="none" />)}
  </g>
);
const NightWindow: React.FC<{x: number; y: number; w: number; h: number; sky?: string; t: number}> = ({x, y, w, h, sky = '#0E1A34', t}) => (
  <g>
    <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} fill="#1A1410" />
    <rect x={x} y={y} width={w} height={h} fill={sky} />
    <circle cx={x + w * 0.7} cy={y + h * 0.3} r={26} fill="#E8EEFF" opacity={0.75} />
    {Array.from({length: 8}).map((_, i) => <circle key={i} cx={x + ((i * 97) % w)} cy={y + ((i * 61) % (h * 0.6))} r={2} fill="#FFFFFF" opacity={0.3 + 0.3 * Math.sin(t * 0.1 + i)} />)}
    <rect x={x + w / 2 - 5} y={y} width={10} height={h} fill="#1A1410" />
    <rect x={x} y={y + h / 2 - 5} width={w} height={10} fill="#1A1410" />
    <path d={`M ${x} ${y} L ${x + w * 0.4} ${y} L ${x} ${y + h * 0.5} Z`} fill="#FFFFFF" opacity={0.05} />
  </g>
);
const Frame: React.FC<{x: number; y: number; w: number; h: number; c: string}> = ({x, y, w, h, c}) => (
  <g><rect x={x} y={y} width={w} height={h} fill="#2A1E16" /><rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill={c} opacity={0.6} /></g>
);

/* HOOK 1 · RUANG TAMU malam: jendela bertirai, kabinet TV + TV menyala biru berkedip, lukisan, karpet; lantai keramik mengkilap */
export const PlaceLiving: React.FC<PP> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="tile" lights={[{x: 880, y: 900, r: 160, c: '#6FA8FF', op: 0.35}, {x: 120, y: 760, r: 120, op: 0.4}]}>
    <NightWindow x={-260} y={420} w={300} h={420} t={t} />
    <Curtain x={-330} y={380} w={100} h={560} c="#5A3A30" t={t} side={1} /><Curtain x={30} y={380} w={100} h={560} c="#5A3A30" t={t} side={-1} />
    <Frame x={240} y={520} w={180} h={130} c={tone.accent} /><Frame x={440} y={560} w={110} h={150} c={tone.light} />
    {/* kabinet + TV di kanan */}
    <rect x={720} y={1110} width={460} height={140} rx={8} fill="#2A1E18" />
    <rect x={740} y={1130} width={200} height={100} rx={4} fill="#3A2A20" /><rect x={960} y={1130} width={200} height={100} rx={4} fill="#3A2A20" />
    <rect x={740} y={820} width={400} height={240} rx={10} fill="#0A0C10" />
    <rect x={752} y={832} width={376} height={216} fill="#3A6AC8" opacity={0.45 + 0.25 * Math.sin(t * 0.9) * Math.sin(t * 0.37)} />
    <rect x={920} y={1060} width={40} height={50} fill="#14161A" />
    {/* lampu lantai kiri */}
    <rect x={110} y={820} width={10} height={430} fill="#2A2420" />
    <path d="M 60 820 L 170 820 L 150 740 L 80 740 Z" fill="#E8C890" />
    <ellipse cx={115} cy={1262} rx={420} ry={40} fill="#5A3A30" opacity={0.45} />
  </Base>
);

/* HOOK 2 · CARPORT MALAM: atap kanopi rangka, pagar besi, lampu dinding amber, beton basah memantul (mobil dari pose) */
export const PlaceCarport: React.FC<PP> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="tile" wet={1} lights={[{x: 180, y: 640, r: 130, op: 0.6}, {x: 1000, y: 1000, r: 120, c: '#E8343E', op: (t % 20) < 10 ? 0.5 : 0.15}]}>
    {/* pagar besi di belakang */}
    <rect x={-900} y={760} width={2880} height={14} fill="#1A2030" />
    {Array.from({length: 40}).map((_, i) => <rect key={i} x={-900 + i * 72} y={760} width={10} height={490} fill="#141A26" />)}
    <rect x={-900} y={1040} width={2880} height={10} fill="#1A2030" />
    {/* rumah tetangga gelap + langit */}
    <rect x={-900} y={-400} width={2880} height={1160} fill="#0A1020" opacity={0.6} />
    <path d="M 500 760 L 500 520 L 760 380 L 1020 520 L 1020 760 Z" fill="#121828" />
    <rect x={620} y={560} width={70} height={90} fill="#FFD27A" opacity={0.35} />
    {/* tembok kiri + lampu dinding */}
    <rect x={-900} y={240} width={1000} height={1010} fill="#1E2634" />
    <g transform="translate(180,600)"><rect x={-24} y={-40} width={48} height={64} rx={8} fill="#2A2A2E" /><rect x={-18} y={-30} width={36} height={44} rx={6} fill="#FFD27A" /></g>
    <path d="M 160 640 L -60 1250 L 420 1250 L 200 640 Z" fill="#FFB648" opacity={0.07} />
    {/* atap kanopi */}
    <rect x={-900} y={200} width={2880} height={40} fill="#20242C" />
    {Array.from({length: 12}).map((_, i) => <rect key={i} x={-900 + i * 260} y={140} width={20} height={100} fill="#2A2E36" />)}
    <rect x={1160} y={200} width={26} height={1050} fill="#2A2E36" />
  </Base>
);

/* HOOK 3 · SUDUT KAMAR GELAP: dua dinding bertemu, celah tirai cahaya bulan, kabel & tumpukan baju; lantai kayu mengkilap */
export const PlaceDarkCorner: React.FC<PP> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="wood" lights={[{x: 540, y: 900, r: 160, op: 0.45}]}>
    <path d={`M 760 -400 L 1980 -400 L 1980 ${HZ} L 760 ${HZ} Z`} fill="#000" opacity={0.3} />
    <line x1={760} y1={-400} x2={760} y2={HZ} stroke="#000" strokeWidth={8} opacity={0.4} />
    <rect x={-120} y={300} width={180} height={950} fill="#1A1424" />
    <rect x={60} y={300} width={24} height={950} fill="#9FB4E0" opacity={0.2 + 0.05 * Math.sin(t * 0.05)} />
    <path d="M 72 1250 L 240 1250 L 84 300 Z" fill="#9FB4E0" opacity={0.05} />
    <ellipse cx={940} cy={1236} rx={150} ry={26} fill="#2A2232" />
    <path d="M 820 1236 Q 900 1180 1060 1230" stroke="#3A2E44" strokeWidth={26} fill="none" strokeLinecap="round" />
    <path d="M 760 1180 Q 700 1240 620 1246" stroke="#14101A" strokeWidth={6} fill="none" />
  </Base>
);

/* ONE SHOT · RUANG MAKAN MALAM: panel kayu wainscot, lemari piring, jendela gelap, foto dinding; lantai keramik mengkilap.
   (lampu gantung kuning + meja + album digambar scene supaya bisa di-zoom) */
export const PlaceDining: React.FC<PP> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="tile" lights={[{x: 540, y: 620, r: 200, op: 0.55}]}>
    <rect x={-900} y={930} width={2880} height={320} fill="#000" opacity={0.18} />
    <rect x={-900} y={924} width={2880} height={12} fill="#6A4A30" opacity={0.8} />
    {Array.from({length: 26}).map((_, i) => <rect key={i} x={-900 + i * 112} y={950} width={90} height={280} rx={6} fill="none" stroke="#000" strokeWidth={4} opacity={0.15} />)}
    {/* lemari piring kiri */}
    <rect x={-160} y={520} width={300} height={730} fill="#3A2818" />
    {[0, 1, 2].map((r) => <rect key={r} x={-140} y={540 + r * 120} width={260} height={100} fill="#1A120A" />)}
    {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <ellipse key={`${r}${c}`} cx={-110 + c * 64} cy={600 + r * 120} rx={24} ry={30} fill="#E8E0D0" opacity={0.75} />))}
    <rect x={-140} y={920} width={260} height={300} fill="#2A1C10" />
    <NightWindow x={800} y={420} w={260} h={380} t={t} />
    <Frame x={380} y={430} w={150} h={110} c="#C9A7A0" /><Frame x={560} y={410} w={110} h={150} c="#A0B8C9" />
  </Base>
);

/* ALASAN 1 · RUANG MAKAN + DAPUR TERBUKA: kabinet atas, backsplash ubin, konter + kompor (ilustrasi), kulkas, rak dinding (vas) */
export const PlaceKitchen: React.FC<PP> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="tile" lights={[{x: 260, y: 640, r: 160, op: 0.5}, {x: 860, y: 600, r: 140, c: tone.accent, op: 0.35}]}>
    {/* dapur kiri */}
    <rect x={-640} y={380} width={1000} height={240} fill="#3A2A1E" />
    {Array.from({length: 5}).map((_, i) => <rect key={i} x={-630 + i * 198} y={392} width={186} height={216} rx={6} fill="#4A3626" stroke="#2A1E14" strokeWidth={4} />)}
    <rect x={-640} y={620} width={1000} height={360} fill="#D8C8B0" opacity={0.25} />
    {Array.from({length: 50}).map((_, i) => <rect key={i} x={-640 + (i % 10) * 100} y={620 + Math.floor(i / 10) * 72} width={98} height={70} fill="none" stroke="#000" strokeWidth={2} opacity={0.15} />)}
    <rect x={-660} y={980} width={1040} height={30} rx={6} fill="#C9C2B4" />
    <rect x={-640} y={1010} width={1000} height={240} fill="#3A2A1E" />
    {Array.from({length: 5}).map((_, i) => <g key={i}><rect x={-630 + i * 198} y={1022} width={186} height={216} rx={6} fill="#4A3626" /><rect x={-560 + i * 198} y={1040} width={50} height={8} rx={4} fill="#C9A06A" /></g>)}
    {/* tudung kompor */}
    <path d="M 120 380 L 360 380 L 400 520 L 80 520 Z" fill="#5A5E66" />
    <rect x={80} y={520} width={320} height={16} fill="#3A3E46" />
    <rect x={130} y={536} width={220} height={6} fill="#FFD27A" opacity={0.6} />
    {/* kulkas paling kiri */}
    <rect x={-900} y={420} width={250} height={830} rx={14} fill="#B8BEC8" /><rect x={-680} y={540} width={10} height={160} rx={5} fill="#6A707A" />
    {/* dinding ruang makan kanan + jendela */}
    <rect x={380} y={-400} width={1600} height={1650} fill="#000" opacity={0.08} />
    <NightWindow x={1180} y={420} w={260} h={380} t={t} />
  </Base>
);

/* ALASAN 2 · KAMAR TIDUR PASANGAN MALAM: jendela bulan bertirai biru, lemari, lampu tidur, pintu kamar mandi KACA BURAM di kanan; lantai kayu mengkilap */
export const PlaceBedroomEm: React.FC<PP & {lamp?: number}> = ({tone, t, lamp = 1}) => (
  <Base tone={tone} t={t} floor="wood" lights={[{x: 120, y: 640, r: 170, c: '#BFD8FF', op: 0.4}, {x: 860, y: 880, r: 110, c: '#FFD9A0', op: 0.35 * lamp}]}>
    <NightWindow x={-40} y={420} w={320} h={420} sky="#0A1430" t={t} />
    <Curtain x={-120} y={380} w={110} h={580} c="#2A3A5A" t={t} side={1} /><Curtain x={290} y={380} w={110} h={580} c="#2A3A5A" t={t} side={-1} />
    <path d="M 60 840 L -200 1250 L 420 1250 L 260 840 Z" fill="#BFD8FF" opacity={0.06} />
    {/* nakas + lampu tidur */}
    <rect x={780} y={1060} width={180} height={190} rx={8} fill="#3A2A20" /><rect x={800} y={1100} width={140} height={10} fill="#2A1E16" />
    <rect x={862} y={940} width={14} height={120} fill="#C9C2B4" />
    <path d="M 810 940 L 930 940 L 905 860 L 835 860 Z" fill="#F2E2C0" opacity={0.6 + 0.4 * lamp} />
    {/* lemari baju */}
    <rect x={-700} y={400} width={420} height={850} fill="#2A2030" />
    <line x1={-490} y1={410} x2={-490} y2={1240} stroke="#1A1420" strokeWidth={6} />
    {/* pintu kamar mandi kaca buram (kanan) */}
    <rect x={1120} y={420} width={320} height={830} fill="#5A6370" />
    <rect x={1140} y={440} width={280} height={810} fill="#A9B8C6" opacity={0.75} />
    {Array.from({length: 8}).map((_, i) => <rect key={i} x={1150} y={460 + i * 100} width={260} height={3} fill="#FFFFFF" opacity={0.3} />)}
    <rect x={1150} y={800} width={16} height={90} rx={8} fill="#3A4250" />
    <path d="M 1140 1250 L 1420 1250 L 1500 1500 L 1080 1500 Z" fill="#DDE7EF" opacity={0.05} />
  </Base>
);

/* BUKAN PANTI REHAB · LORONG PANTI REHAB: perspektif sepi & bersih, pintu-pintu samping, neon plafon, linoleum mengkilap,
   cahaya amber di ujung lorong (amber 0..1), lampu padam satu-satu (off 0..1) */
export const PlaceRehab: React.FC<PP & {amber?: number; off?: number}> = ({tone, t, amber = 0, off = 0}) => {
  const vx = 540, vy = 800;
  const lit = (i: number) => (off > 0 ? (i / 6 < 1 - off ? 1 : 0) : 1);
  return (
    <Base tone={tone} t={t} floor="tile" lights={Array.from({length: 4}).map((_, i) => ({x: vx, y: 320 + i * 110, r: 220 - i * 40, c: tone.light, op: 0.35 * lit(i)}))}>
      {/* lantai & dinding perspektif */}
      <path d={`M -900 2400 L ${vx - 120} ${vy + 120} L ${vx + 120} ${vy + 120} L 1980 2400 Z`} fill="#000" opacity={0.08} />
      <path d={`M -900 -400 L ${vx - 120} ${vy - 160} L ${vx - 120} ${vy + 120} L -900 2400 Z`} fill="#000" opacity={0.12} />
      <path d={`M 1980 -400 L ${vx + 120} ${vy - 160} L ${vx + 120} ${vy + 120} L 1980 2400 Z`} fill="#000" opacity={0.16} />
      <path d={`M -900 -400 L ${vx - 120} ${vy - 160} L ${vx + 120} ${vy - 160} L 1980 -400 Z`} fill="#FFFFFF" opacity={0.06} />
      {/* garis linoleum */}
      {Array.from({length: 9}).map((_, i) => <line key={i} x1={vx - 120 + i * 30} y1={vy + 120} x2={-900 + i * 360} y2={2400} stroke="#000" strokeWidth={3} opacity={0.12} />)}
      {/* pintu kamar di kiri & kanan (makin kecil ke ujung) */}
      {[0, 1, 2].map((i) => {
        const s = 1 - i * 0.28, xL = vx - 120 - (660 - i * 200), w = 120 * s;
        return <g key={i}>
          <path d={`M ${xL} ${vy + 120 + 380 * s} L ${xL + w} ${vy + 120 + 300 * s} L ${xL + w} ${vy + 120 - 300 * s} L ${xL} ${vy + 120 - 200 * s - 100} Z`} fill="#6A7A78" />
          <path d={`M ${1080 - xL} ${vy + 120 + 380 * s} L ${1080 - xL - w} ${vy + 120 + 300 * s} L ${1080 - xL - w} ${vy + 120 - 300 * s} L ${1080 - xL} ${vy + 120 - 200 * s - 100} Z`} fill="#6A7A78" />
        </g>;
      })}
      {/* neon plafon */}
      {Array.from({length: 6}).map((_, i) => {
        const p = i / 6, y = 120 + p * (vy - 160 - 120) * 1.1, w = 360 * (1 - p * 0.8);
        return <g key={i}>
          <rect x={vx - w / 2} y={y} width={w} height={14 * (1 - p * 0.6)} rx={6} fill={lit(i) ? '#F4FFFF' : '#2A2E36'} />
          {lit(i) > 0 && <rect x={vx - w / 2 - 20} y={y - 10} width={w + 40} height={34 * (1 - p * 0.6)} rx={14} fill="#E8FFFF" opacity={0.2 + 0.05 * Math.sin(t * 0.7 + i)} />}
        </g>;
      })}
      {/* ujung lorong: pintu ganda + cahaya amber */}
      <rect x={vx - 120} y={vy - 160} width={240} height={280} fill="#4A5654" />
      <rect x={vx - 90} y={vy - 120} width={180} height={240} fill="#FFD9A0" opacity={0.15 + 0.75 * amber} />
      <ellipse cx={vx} cy={vy} rx={420 * amber + 10} ry={360 * amber + 10} fill="#FFB23F" opacity={0.22 * amber} />
      <path d={`M ${vx - 90} ${vy + 120} L ${vx - 400} 1600 L ${vx + 400} 1600 L ${vx + 90} ${vy + 120} Z`} fill="#FFB23F" opacity={0.1 * amber} />
      {/* rel pegangan dinding */}
      <path d={`M -900 1060 L ${vx - 120} ${vy + 40}`} stroke="#C9D2D0" strokeWidth={10} opacity={0.5} />
      <path d={`M 1980 1060 L ${vx + 120} ${vy + 40}`} stroke="#C9D2D0" strokeWidth={10} opacity={0.5} />
    </Base>
  );
};

/* ALASAN 3 · RUANG KELUARGA MALAM: TV mati di konsol, lampu lantai melengkung, tanaman, lukisan, tirai; lantai MARMER mengkilap */
export const PlaceFamilyEm: React.FC<PP & {bright?: number}> = ({tone, t, bright = 0}) => (
  <Base tone={tone} t={t} floor="marble" lights={[{x: 130, y: 560, r: 150, op: 0.55}, {x: 900, y: 860, r: 120, c: tone.accent, op: 0.25}]}>
    {/* lampu lantai busur kiri */}
    <path d="M 40 1250 L 40 560 Q 40 420 200 440" stroke="#2A2430" strokeWidth={12} fill="none" />
    <ellipse cx={40} cy={1250} rx={70} ry={14} fill="#1A1420" />
    <path d="M 150 440 L 250 440 L 230 500 L 170 500 Z" fill="#F2D8F0" />
    <path d="M 170 500 L 20 1250 L 420 1250 L 230 500 Z" fill={tone.light} opacity={0.08 + 0.1 * bright} />
    {/* konsol + TV mati (layar hitam memantulkan ruangan) */}
    <rect x={640} y={1120} width={520} height={130} rx={8} fill="#1E1624" />
    <rect x={660} y={1140} width={230} height={90} rx={4} fill="#2A2030" /><rect x={910} y={1140} width={230} height={90} rx={4} fill="#2A2030" />
    <rect x={680} y={800} width={440} height={260} rx={10} fill="#050507" />
    <path d="M 690 810 L 860 810 L 690 980 Z" fill="#FFFFFF" opacity={0.06} />
    <rect x={880} y={1060} width={40} height={60} fill="#0E0A12" />
    <circle cx={1100} cy={1048} r={4} fill="#FF2A2A" opacity={0.8} />
    {/* tanaman */}
    <path d="M 560 1250 L 540 1160 L 620 1160 L 600 1250 Z" fill="#3A2A30" />
    {[-1, 0, 1, 2].map((i) => <path key={i} d={`M 580 1160 Q ${560 + i * 30} ${1060 + Math.sin(t * 0.04 + i) * 6} ${540 + i * 40} 1000`} stroke="#2E5A3A" strokeWidth={12} fill="none" strokeLinecap="round" />)}
    {/* lukisan + tirai */}
    <Frame x={260} y={480} w={260} h={170} c={tone.accent} />
    <Curtain x={1200} y={360} w={160} h={890} c="#3A1A40" t={t} side={-1} />
    {bright > 0 && <rect x={-900} y={-400} width={2880} height={1650} fill="#FFFFFF" opacity={0.06 * bright} />}
  </Base>
);
