// TEMPAT BARU video "30 hari v3" — gaya ref-1: PANGGUNG SAMPING (diorama) di pita horizontal tengah, atas & bawah gelap pekat.
// Tiap tempat = tempat nyata dengan lantai REFLEKTIF (keramik, lapangan basah, lantai laundry, genangan rooftop, pasir basah).
// Pita panggung: plafon y≈STAGE_TOP (440), lantai HZ (1250) s/d ±HZ+200 lalu gelap. Digambar lebar x -900..1980 supaya kamera bebas pan/zoom.
// Furnitur/benda yang beranimasi (kipas, bohlam, nakas, lemari, lampu sorot, mesin cuci...) = elemen scene (illustrations/thIll.tsx).
// Tiap tempat punya 3 TONE: [dasar, zoom-in 1, zoom-in 2] — warna/kontras/tekstur berubah, tempat tetap.
import React from 'react';
import {HZ, PTone} from './Places';
import {useSid} from '../components/Phone';
import {mix} from '../theme';

export const STAGE_TOP = 440;
const X0 = -900, XW = 2880;
const T = (wallTop: string, wallBot: string, floorTop: string, floorBot: string, light: string, accent: string, dim = 0, tex: PTone['tex'] = 'none', texAmt = 0, sat = 1): PTone =>
  ({wallTop, wallBot, floorTop, floorBot, light, accent, dim, tex, texAmt, sat});

export const TONES_TH = {
  hookJar: [T('#2A2E38', '#323743', '#1E222A', '#101318', '#FFD23F', '#8FA6D0'), T('#30283A', '#3A2E46', '#221C2A', '#100C14', '#FFD23F', '#B9A8FF', 0.04, 'dots', 0.5)],
  hookCorner: [T('#2C2F36', '#363A44', '#20232A', '#101216', '#FFD23F', '#9FB4E0'), T('#1E2A36', '#26364A', '#1A222C', '#0A0E14', '#FFD23F', '#6FD0FF', 0.04, 'grid', 0.5)],
  hookStudy: [T('#2A2C34', '#34363F', '#1F2128', '#0F1014', '#FFD23F', '#FF6FAE'), T('#2E1E2C', '#3E2638', '#241A22', '#100A0E', '#FF6FAE', '#FFD23F', 0.05, 'scan', 0.4)],
  hookWall: [T('#2E323C', '#383C47', '#21242B', '#101216', '#FFD23F', '#9FB4E0'), T('#3A2A1A', '#4A3622', '#2A2018', '#120C08', '#FFD23F', '#FFB23F', 0.03, 'dots', 0.45)],
  kosNight: [T('#1E1A3A', '#2A2450', '#221E3A', '#0C0A18', '#FFD23F', '#B9A8FF'), T('#22123A', '#341A52', '#26163C', '#0E0618', '#FFC84A', '#E08AFF', 0.06, 'dots', 0.5),
    T('#0E1A34', '#162A50', '#141E34', '#060A14', '#FFE27A', '#7FB8FF', 0.1, 'scan', 0.35)],
  court: [T('#0C1830', '#14264A', '#1A2A44', '#08101C', '#FFB066', '#6FA8FF', 0, 'rain', 0.25), T('#2A1608', '#4A2610', '#3A2412', '#140A04', '#FFB066', '#FFD27A', 0.04, 'dots', 0.4),
    T('#061430', '#0C2A5A', '#10284A', '#040A18', '#9FD0FF', '#FF9A3A', 0.06, 'grid', 0.4)],
  laundry: [T('#1C3A3C', '#245050', '#204446', '#0A1818', '#8FF0E0', '#FFD23F'), T('#263434', '#2E3E3E', '#283636', '#101616', '#A8C8C4', '#FFD23F', 0.12, 'scan', 0.35, 0.5),
    T('#0C3A3E', '#0E5458', '#0E4044', '#041416', '#5FFFE8', '#FFD23F', 0.04, 'grid', 0.45, 1.3)],
  cta: [T('#140C04', '#2A1808', '#24160A', '#0A0602', '#FFB23F', '#FFD27A', 0.05), T('#1E1006', '#3A200A', '#2E1A0A', '#0E0804', '#FFC46A', '#FF8A3D', 0.04, 'bokeh', 0.6),
    T('#0E0804', '#22140A', '#1A1008', '#060402', '#FFB23F', '#FFE7A6', 0.1, 'dots', 0.5)],
  rooftop: [T('#6A9A8A', '#C8C690', '#4A5A3A', '#1A2414', '#FFE07A', '#7FD08A'), T('#B8904A', '#E8C878', '#5A4A2A', '#221A0C', '#FFD23F', '#FFE7A6', 0.02, 'bokeh', 0.5),
    T('#4A9A6A', '#A8D8A0', '#3A5A34', '#122010', '#E8FF9A', '#5BE37A', 0, 'dots', 0.35)],
  beach: [T('#5A8AC8', '#F2D29A', '#C8A878', '#5A4428', '#FFE7A6', '#7FC8E0'), T('#E8A060', '#FFD8A0', '#C89A6A', '#5A3A20', '#FFD23F', '#FFB066', 0, 'bokeh', 0.45),
    T('#3A9AD8', '#BFE8F2', '#B8A890', '#4A3E30', '#FFFFFF', '#5ADCF0', 0, 'dots', 0.3)],
  kosMorning: [T('#E8D8BE', '#F2E6D0', '#C8B496', '#5A4A38', '#FFE7A6', '#9FD0FF'), T('#F2D8A8', '#FAE8C4', '#D2B488', '#5E4630', '#FFD23F', '#FFB066', 0, 'bokeh', 0.4),
    T('#D8E4EC', '#EEF4F6', '#BCC4C4', '#4A5254', '#FFFFFF', '#7FD0E8', 0, 'dots', 0.3)],
};
export type PlaceTh = keyof typeof TONES_TH;
type PP = {tone: PTone; t: number};
type Light = {x: number; y: number; r?: number; c?: string; op?: number};
const OUT = '#14161C';

/* ---------- blok dasar panggung: gelap sekitar + pita dinding + plafon tipis + lantai mengkilap (pantulan cahaya memanjang) ---------- */
export const StageBase: React.FC<{tone: PTone; t: number; lights?: Light[]; floor?: 'tile' | 'court' | 'lino' | 'concrete' | 'sand' | 'wood' | 'stage'; ceiling?: boolean;
  wet?: number; children?: React.ReactNode; sky?: boolean}> = ({tone, t, lights = [], floor = 'tile', ceiling = true, wet = 0, children, sky = false}) => {
  const id = useSid('sb');
  const dark = mix(tone.wallBot, '#05060A', 0.86), top = sky ? STAGE_TOP - 260 : STAGE_TOP, FD = 230;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1={top} x2="0" y2={HZ} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.wallTop} /><stop offset="1" stopColor={tone.wallBot} /></linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1={HZ} x2="0" y2={HZ + FD} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.floorTop} /><stop offset="1" stopColor={tone.floorBot} /></linearGradient>
        <linearGradient id={`${id}d`} x1="0" y1={HZ + FD - 60} x2="0" y2={HZ + FD + 260} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={dark} stopOpacity={0} /><stop offset="0.35" stopColor={dark} /><stop offset="1" stopColor={dark} /></linearGradient>
        <linearGradient id={`${id}u`} x1="0" y1={top - 200} x2="0" y2={top + 60} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={dark} /><stop offset="0.75" stopColor={dark} /><stop offset="1" stopColor={dark} stopOpacity={0} /></linearGradient>
        <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={24} /></filter>
        <filter id={`${id}b2`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={7} /></filter>
      </defs>
      <rect x={X0} y={-600} width={XW} height={3200} fill={dark} />
      <rect x={X0} y={top} width={XW} height={HZ - top} fill={`url(#${id}w)`} />
      <rect x={X0} y={HZ} width={XW} height={FD + 40} fill={`url(#${id}f)`} />
      {/* motif lantai */}
      {floor === 'tile' && <g opacity={0.5}>
        {Array.from({length: 26}).map((_, i) => <line key={i} x1={X0 + i * 120} y1={HZ} x2={X0 + i * 120 + (i * 120 + X0 - 540) * 0.35} y2={HZ + FD} stroke="#000" strokeWidth={3} opacity={0.35} />)}
        {[40, 110, 200].map((y) => <line key={y} x1={X0} y1={HZ + y} x2={X0 + XW} y2={HZ + y} stroke="#000" strokeWidth={3} opacity={0.3} />)}
        <rect x={X0} y={HZ + 8} width={XW} height={10} fill="#FFFFFF" opacity={0.08} />
      </g>}
      {floor === 'wood' && Array.from({length: 4}).map((_, i) => <line key={i} x1={X0} y1={HZ + 30 + i * i * 22} x2={X0 + XW} y2={HZ + 30 + i * i * 22} stroke="#000" strokeWidth={2} opacity={0.18} />)}
      {floor === 'lino' && <g>{Array.from({length: 30}).map((_, i) => <rect key={i} x={X0 + i * 96} y={HZ} width={48} height={FD} fill="#FFFFFF" opacity={0.035} />)}</g>}
      {floor === 'court' && <g>
        <rect x={X0} y={HZ + 60} width={XW} height={8} fill="#F2F4F8" opacity={0.55} />
        <path d={`M 140 ${HZ} Q 540 ${HZ + 150} 940 ${HZ}`} stroke="#F2F4F8" strokeWidth={7} fill="none" opacity={0.45} />
        <rect x={1600} y={HZ} width={8} height={FD} fill="#F2F4F8" opacity={0.4} />
      </g>}
      {floor === 'concrete' && Array.from({length: 7}).map((_, i) => <ellipse key={i} cx={-500 + i * 420 + (i % 2) * 90} cy={HZ + 60 + (i % 3) * 50} rx={150 + (i % 3) * 40} ry={18 + (i % 2) * 8}
        fill={tone.wallTop} opacity={0.35 + 0.05 * Math.sin(t * 0.05 + i)} />)}
      {floor === 'sand' && <g>
        {Array.from({length: 60}).map((_, i) => <circle key={i} cx={X0 + ((i * 197) % XW)} cy={HZ + 20 + ((i * 53) % (FD - 30))} r={2 + (i % 3)} fill="#000" opacity={0.12} />)}
        <path d={`M ${X0} ${HZ + 4} Q 540 ${HZ + 22 + Math.sin(t * 0.04) * 6} ${X0 + XW} ${HZ + 4}`} stroke="#FFFFFF" strokeWidth={4} opacity={0.35} fill="none" />
      </g>}
      {floor === 'stage' && <g>{[0, 1, 2].map((i) => <rect key={i} x={X0} y={HZ + 20 + i * 60} width={XW} height={3} fill="#FFFFFF" opacity={0.04} />)}</g>}
      <rect x={X0} y={HZ - 3} width={XW} height={6} fill="#000" opacity={0.3} />
      {/* pantulan cahaya di lantai mengkilap */}
      <g filter={`url(#${id}b)`}>
        {lights.map((l, i) => <ellipse key={i} cx={l.x} cy={HZ + 40 + Math.min(120, (HZ - l.y) * 0.18)} rx={(l.r ?? 90) * 0.85} ry={60 + Math.min(140, (HZ - l.y) * 0.22)} fill={l.c ?? tone.light}
          opacity={(l.op ?? 0.5) * 0.55 * (0.85 + 0.15 * Math.sin(t * 0.07 + i))} />)}
      </g>
      <g filter={`url(#${id}b2)`} opacity={0.55 + wet * 0.45}>
        {lights.map((l, i) => <rect key={i} x={l.x - 4 - wet * 5} y={HZ + 8} width={8 + wet * 10} height={Math.min(FD - 20, 70 + (HZ - l.y) * 0.3)} fill={l.c ?? tone.light} opacity={(l.op ?? 0.5) * 0.6} />)}
      </g>
      <rect x={X0} y={HZ} width={XW} height={70} fill="#FFFFFF" opacity={0.03 + wet * 0.03} />
      {children}
      {/* plafon tipis (penanda diorama) */}
      {ceiling && <g><rect x={X0} y={top - 16} width={XW} height={18} fill={mix(tone.wallTop, '#000000', 0.5)} /><rect x={X0} y={top} width={XW} height={30} fill="#000" opacity={0.15} /></g>}
      {/* lantai menggelap ke bawah & atas menggelap (pita panggung) */}
      <rect x={X0} y={HZ + FD - 60} width={XW} height={2200} fill={`url(#${id}d)`} />
      <rect x={X0} y={top - 800} width={XW} height={860} fill={`url(#${id}u)`} />
    </g>
  );
};

/* ---------- bagian dekor kecil (semua baru) ---------- */
const Window: React.FC<{x: number; y: number; w: number; h: number; sky: [string, string]; moon?: boolean; sun?: boolean; t: number; frame?: string}> = ({x, y, w, h, sky, moon, sun, t, frame = '#3A2E28'}) => {
  const id = useSid('wn');
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
      <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={6} fill={frame} />
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
      {moon && <circle cx={x + w * 0.72} cy={y + h * 0.28} r={22} fill="#EEF0FF" opacity={0.8} />}
      {moon && Array.from({length: 6}).map((_, i) => <circle key={i} cx={x + ((i * 83) % w)} cy={y + 18 + ((i * 47) % (h * 0.5))} r={2} fill="#FFFFFF" opacity={0.3 + 0.3 * Math.sin(t * 0.1 + i)} />)}
      {sun && <circle cx={x + w * 0.3} cy={y + h * 0.62} r={40} fill="#FFE7A6" opacity={0.95} />}
      <rect x={x + w / 2 - 5} y={y} width={10} height={h} fill={frame} />
      <rect x={x} y={y + h / 2 - 5} width={w} height={10} fill={frame} />
      <rect x={x - 22} y={y + h + 10} width={w + 44} height={16} rx={4} fill={frame} />
    </g>
  );
};
const Poster: React.FC<{x: number; y: number; w: number; h: number; c: string; rot?: number}> = ({x, y, w, h, c, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={0} width={w} height={h} fill="#1A1C22" opacity={0.5} transform="translate(6,6)" />
    <rect x={-w / 2} y={0} width={w} height={h} fill={c} />
    <path d={`M ${-w / 2 + 14} ${h - 20} L ${-w / 6} ${h * 0.45} L 0 ${h * 0.7} L ${w / 5} ${h * 0.35} L ${w / 2 - 14} ${h - 20} Z`} fill="#000" opacity={0.22} />
    <circle cx={0} cy={-2} r={5} fill="#C8CCD4" />
  </g>
);
const Shelf: React.FC<{x: number; y: number; w: number; t: number}> = ({x, y, w}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-w / 2} y={0} width={w} height={14} rx={3} fill="#5A4130" />
    {[['#6A7AA8', 22, 80], ['#A86A5A', 18, 70], ['#5A8A7A', 26, 90], ['#C8A85A', 16, 64], ['#7A6A9A', 20, 76]].map(([c, bw, bh], i) =>
      <rect key={i} x={-w / 2 + 16 + i * 30} y={-(bh as number)} width={bw as number} height={bh as number} rx={3} fill={c as string} opacity={0.75} />)}
    <path d={`M ${w / 2 - 90} 0 q 20 -50 50 -40 q 10 30 -10 40 Z`} fill="#4A7A5A" opacity={0.8} />
  </g>
);
const Switch: React.FC<{x: number; y: number}> = ({x, y}) => <g><rect x={x - 18} y={y - 26} width={36} height={52} rx={6} fill="#D8DCE4" opacity={0.6} /><rect x={x - 6} y={y - 12} width={12} height={20} rx={3} fill="#9AA0AC" /></g>;
const Skirting: React.FC<{c: string}> = ({c}) => <rect x={X0} y={HZ - 22} width={XW} height={22} fill={c} />;
const BedFrame: React.FC<{x: number; w?: number; sheet: string; tidy?: boolean; t: number}> = ({x, w = 660, sheet, tidy = false}) => (
  <g transform={`translate(${x},${HZ})`}>
    <rect x={-w / 2 - 30} y={-330} width={34} height={330} rx={8} fill="#6B4C36" stroke={OUT} strokeWidth={4} />
    <rect x={w / 2 - 6} y={-210} width={30} height={210} rx={8} fill="#6B4C36" stroke={OUT} strokeWidth={4} />
    <rect x={-w / 2} y={-150} width={w} height={70} rx={10} fill="#7A583E" stroke={OUT} strokeWidth={4} />
    <rect x={-w / 2 + 10} y={-80} width={16} height={80} fill="#4A3424" /><rect x={w / 2 - 26} y={-80} width={16} height={80} fill="#4A3424" />
    <rect x={-w / 2 - 4} y={-226} width={w + 8} height={84} rx={20} fill={sheet} stroke={OUT} strokeWidth={4} />
    <rect x={-w / 2 + 16} y={-270} width={150} height={56} rx={24} fill="#EEF0F6" stroke={OUT} strokeWidth={4} />
    {tidy ? <rect x={-w / 2 + 190} y={-232} width={w - 210} height={30} rx={12} fill={mix(sheet, '#FFFFFF', 0.25)} stroke={OUT} strokeWidth={3} />
      : <path d={`M ${-w / 2 + 180} -226 Q ${-w / 2 + 300} -270 ${-w / 2 + 420} -226 Q ${w / 2 - 80} -250 ${w / 2} -200`} fill={mix(sheet, '#000000', 0.15)} stroke={OUT} strokeWidth={3} />}
  </g>
);
const Rug: React.FC<{x: number; w: number; c: string}> = ({x, w, c}) => <ellipse cx={x} cy={HZ + 34} rx={w / 2} ry={26} fill={c} opacity={0.55} />;

/* ================= HOOK (4 panggung mini, quick cut) ================= */
// HOOK 1 · meja kamar: dinding + rak buku + poster + lampu meja; MEJA & TOPLES OTAK dari pose staring_at_brain_jar
export const PlaceHookJar: React.FC<PP> = ({tone, t}) => (
  <StageBase tone={tone} t={t} floor="wood" lights={[{x: 700, y: 900, r: 160, op: 0.55}, {x: 260, y: 640, r: 90, c: tone.accent, op: 0.3}]}>
    <Window x={-150} y={600} w={240} h={300} sky={['#141A34', '#2A2450']} moon t={t} />
    <Shelf x={720} y={700} w={240} t={t} />
    <Poster x={300} y={590} w={150} h={200} c="#3A4A6A" rot={-3} />
    <Switch x={1000} y={900} />
    <Skirting c="#1A1C22" />
  </StageBase>
);
// HOOK 2 · pojok kamar: sudut dua dinding, keranjang baju, tanaman, stop kontak; TONG SAMPAH dari pose
export const PlaceHookCorner: React.FC<PP> = ({tone, t}) => (
  <StageBase tone={tone} t={t} floor="tile" lights={[{x: 900, y: 700, r: 140, op: 0.4}]}>
    <path d={`M 1000 ${STAGE_TOP} L 1100 ${STAGE_TOP + 60} L 1100 ${HZ - 40} L 1000 ${HZ}`} fill="#000" opacity={0.22} />
    <path d={`M 1100 ${STAGE_TOP + 60} L 1980 ${STAGE_TOP + 60} L 1980 ${HZ - 40} L 1100 ${HZ - 40} Z`} fill="#000" opacity={0.12} />
    <Poster x={-60} y={640} w={130} h={170} c="#5A3A4A" rot={4} />
    <g transform={`translate(80,${HZ})`}>
      <path d="M -70 0 L -80 -150 L 80 -150 L 70 0 Z" fill="#8A7A5A" stroke={OUT} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={-76} y1={-30 - i * 30} x2={76} y2={-30 - i * 30} stroke="#5A4A34" strokeWidth={3} />)}
      <path d="M -60 -150 Q -30 -200 10 -160 Q 40 -190 66 -150 Z" fill="#7A8AB8" />
    </g>
    <g transform={`translate(820,${HZ})`}>
      <path d="M -40 0 L -50 -90 L 50 -90 L 40 0 Z" fill="#B86A4A" stroke={OUT} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M 0 -90 Q ${-60 + i * 30} ${-170 - (i % 2) * 40} ${-80 + i * 40 + Math.sin(t * 0.05 + i) * 5} ${-230 + Math.abs(i - 2) * 30}`} stroke="#4A8A5A" strokeWidth={14} fill="none" strokeLinecap="round" />)}
    </g>
    <rect x={560} y={1150} width={44} height={30} rx={6} fill="#D8DCE4" opacity={0.6} />
    <Skirting c="#1C1E24" />
  </StageBase>
);
// HOOK 3 · meja belajar: meja panjang + lampu belajar + papan gabus + buku bertumpuk
export const PlaceHookStudy: React.FC<PP> = ({tone, t}) => (
  <StageBase tone={tone} t={t} floor="wood" lights={[{x: 820, y: 860, r: 150, op: 0.55}]}>
    <g transform="translate(780,620)">
      <rect x={-170} y={0} width={340} height={230} rx={8} fill="#A8805A" stroke={OUT} strokeWidth={4} />
      {[[-120, 30, '#FFF4C8', -4], [-20, 50, '#C8E6FF', 3], [80, 26, '#FFD8E4', -2], [-90, 130, '#E6FFD8', 5], [40, 130, '#FFFFFF', -3]].map(([x, y, c, r], i) =>
        <g key={i} transform={`translate(${x},${y}) rotate(${r})`}><rect width={80} height={70} fill={c as string} /><circle cx={40} cy={6} r={6} fill="#E8343E" /></g>)}
    </g>
    <g transform={`translate(700,${HZ})`}>
      <rect x={-260} y={-300} width={520} height={24} rx={5} fill="#5A4636" stroke={OUT} strokeWidth={4} />
      <rect x={-240} y={-276} width={18} height={276} fill="#3A2C22" /><rect x={222} y={-276} width={18} height={276} fill="#3A2C22" />
      <rect x={60} y={-276} width={160} height={120} rx={4} fill="#4A3A2C" stroke={OUT} strokeWidth={3} />
      {[0, 1, 2].map((i) => <rect key={i} x={-220 + i * 6} y={-328 - i * 22} width={130 - i * 10} height={22} rx={3} fill={['#6A7AA8', '#C86A5A', '#5A9A7A'][i]} stroke={OUT} strokeWidth={2} />)}
      <g transform="translate(160,-300)">
        <path d="M -40 0 L 40 0" stroke="#2A2E36" strokeWidth={10} strokeLinecap="round" />
        <path d="M 0 0 L -30 -120 L 40 -170" stroke="#2A2E36" strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d="M 20 -190 L 90 -150 L 60 -130 Z" fill="#3A3E48" />
        <ellipse cx={74} cy={-136} rx={22} ry={8} fill="#FFE27A" opacity={0.6 + 0.1 * Math.sin(t * 0.2)} />
      </g>
    </g>
    <Skirting c="#1A1C22" />
  </StageBase>
);
// HOOK 4 · dinding kamar: jam dinding berdetak, gantungan jaket, foto polaroid; WHITEBOARD KECIL dari pose
export const PlaceHookWall: React.FC<PP> = ({tone, t}) => {
  const a = (t * 6) % 360;
  return (
    <StageBase tone={tone} t={t} floor="tile" lights={[{x: 300, y: 760, r: 150, op: 0.45}]}>
      <g transform="translate(860,640)">
        <circle r={74} fill="#EEF0F4" stroke={OUT} strokeWidth={6} />
        {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-62} x2={0} y2={-52} stroke="#3A3E48" strokeWidth={4} transform={`rotate(${i * 30})`} />)}
        <line x1={0} y1={0} x2={0} y2={-36} stroke="#1A1C22" strokeWidth={7} strokeLinecap="round" transform="rotate(-50)" />
        <line x1={0} y1={0} x2={0} y2={-56} stroke="#E8343E" strokeWidth={3} strokeLinecap="round" transform={`rotate(${a})`} />
      </g>
      <g transform="translate(760,820)">
        <rect x={-60} y={0} width={180} height={12} rx={4} fill="#6A4C36" />
        {[-30, 30, 90].map((x) => <path key={x} d={`M ${x} 10 q 0 22 14 26`} stroke="#9AA0AC" strokeWidth={5} fill="none" />)}
        <path d="M 10 30 L -30 60 L -26 260 L 70 260 L 74 60 L 40 30 Z" fill="#2F4A6A" stroke={OUT} strokeWidth={4} />
      </g>
      {[[-80, 600, -6], [40, 640, 5]].map(([x, y, r], i) => <g key={i} transform={`translate(${x},${y}) rotate(${r})`}><rect width={96} height={112} fill="#F4F2EA" /><rect x={8} y={8} width={80} height={76} fill={['#5A7AA8', '#A87A5A'][i]} /></g>)}
      <Skirting c="#1C1E24" />
    </StageBase>
  );
};

/* ================= HARI 1-3 · KAMAR KOS (malam) & 66 HARI · KAMAR KOS (pagi, rapi) ================= */
// tata letak tetap: jendela x -260, ranjang x 260 (kasur dari pose bila berbaring → posisikan karakter di x 260), poster, saklar,
// nakas (elemen) x≈700, lemari (elemen) x≈1180. Kamar pagi = tempat yang sama, cahaya matahari & seprai rapi.
export const PlaceKos: React.FC<PP & {morning?: boolean; bed?: boolean}> = ({tone, t, morning = false, bed = true}) => (
  <StageBase tone={tone} t={t} floor="tile" lights={morning ? [{x: -200, y: 760, r: 220, c: '#FFE7A6', op: 0.7}, {x: 600, y: 600, r: 140, op: 0.35}] : [{x: 560, y: 760, r: 150, op: 0.5}, {x: -230, y: 700, r: 110, c: '#9F8AFF', op: 0.35}]}>
    <Window x={-380} y={590} w={260} h={330} sky={morning ? ['#9FD0FF', '#FFE7B8'] : ['#141A3A', '#3A2A5A']} moon={!morning} sun={morning} t={t} frame={morning ? '#E8DCC8' : '#3A2E3A'} />
    {morning && <path d={`M -380 590 L -120 590 L 260 ${HZ} L -560 ${HZ} Z`} fill="#FFE7A6" opacity={0.13 + 0.02 * Math.sin(t * 0.05)} />}
    <path d={`M -400 ${STAGE_TOP + 20} L -100 ${STAGE_TOP + 20}`} stroke={morning ? '#C8B8A0' : '#3A3448'} strokeWidth={8} />
    <path d={`M -410 ${STAGE_TOP + 24} q 30 ${morning ? 200 : 380} ${morning ? -10 : 50} ${morning ? 260 : 480} L -440 ${STAGE_TOP + 24 + (morning ? 260 : 480)} Z`} fill={morning ? '#E8C8A0' : '#5A3A5A'} opacity={0.9} />
    <Poster x={300} y={600} w={140} h={180} c={morning ? '#7AA8C8' : '#3A3A6A'} rot={-2} />
    <Poster x={470} y={630} w={100} h={130} c={morning ? '#E8A87A' : '#5A3A4A'} rot={3} />
    <Switch x={940} y={930} />
    {bed && <BedFrame x={260} sheet={morning ? '#B9C8E6' : '#5A6A9A'} tidy={morning} t={t} />}
    <Rug x={760} w={360} c={morning ? '#C8A07A' : '#3A2A4A'} />
    {morning && <g transform={`translate(-560,${HZ})`}><path d="M -40 0 L -50 -90 L 50 -90 L 40 0 Z" fill="#C87A5A" stroke={OUT} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-40 + i * 20} cy={-130 - (i % 2) * 30} rx={16} ry={34} fill="#5AA86A" transform={`rotate(${-30 + i * 15},${-40 + i * 20},${-130})`} />)}</g>}
    <Skirting c={morning ? '#C8B49A' : '#18142A'} />
  </StageBase>
);
export const PlaceKosNight: React.FC<PP> = (p) => <PlaceKos {...p} />;
export const PlaceKosMorning: React.FC<PP> = (p) => <PlaceKos {...p} morning />;

/* ================= HARI 7 · LAPANGAN BASKET MALAM (lantai basah) ================= */
// pagar kawat + siluet kota + bangku; lampu sorot (FloodlightRowTh) & ring (HoopPoleTh) = elemen
export const PlaceCourt: React.FC<PP> = ({tone, t}) => (
  <StageBase tone={tone} t={t} floor="court" wet={1} ceiling={false} sky lights={[{x: 540, y: 300, r: 260, c: '#FFF2C0', op: 0.5}, {x: 1260, y: 640, r: 120, c: tone.light, op: 0.6}, {x: -200, y: 640, r: 120, c: tone.accent, op: 0.45}]}>
    {/* siluet kota jauh */}
    {Array.from({length: 18}).map((_, i) => {
      const w = 90 + ((i * 37) % 70), h = 160 + ((i * 53) % 220), x = X0 + i * 165;
      return <g key={i}><rect x={x} y={HZ - 380 - h} width={w} height={h + 380} fill={mix(tone.wallTop, '#000000', 0.35)} />
        {Array.from({length: 4}).map((_, j) => <rect key={j} x={x + 16 + (j % 2) * 34} y={HZ - 360 - h + 30 + Math.floor(j / 2) * 46} width={16} height={22} fill={tone.light}
          opacity={((i + j) % 3 === 0) ? 0.5 : 0.08} />)}</g>;
    })}
    {/* pagar kawat */}
    <rect x={X0} y={720} width={XW} height={10} fill="#5A6478" opacity={0.8} />
    {Array.from({length: 24}).map((_, i) => <rect key={i} x={X0 + i * 130} y={720} width={8} height={HZ - 720} fill="#4A5468" opacity={0.85} />)}
    <g opacity={0.28}>{Array.from({length: 90}).map((_, i) => <line key={i} x1={X0 + i * 34} y1={730} x2={X0 + i * 34 + 260} y2={HZ} stroke="#9AA6BE" strokeWidth={2} />)}
      {Array.from({length: 90}).map((_, i) => <line key={`b${i}`} x1={X0 + i * 34} y1={730} x2={X0 + i * 34 - 260} y2={HZ} stroke="#9AA6BE" strokeWidth={2} />)}</g>
    {/* bangku */}
    <g transform={`translate(-260,${HZ})`}>
      <rect x={-160} y={-110} width={320} height={22} rx={6} fill="#C8602A" stroke={OUT} strokeWidth={4} />
      <rect x={-140} y={-88} width={14} height={88} fill="#5A6070" /><rect x={126} y={-88} width={14} height={88} fill="#5A6070" />
      <rect x={60} y={-150} width={60} height={40} rx={8} fill="#3A8ADA" stroke={OUT} strokeWidth={3} />
    </g>
    {/* genangan */}
    {[[300, 60], [900, 110], [-400, 90]].map(([x, y], i) => <ellipse key={i} cx={x} cy={HZ + y} rx={140} ry={14} fill="#9FC0FF" opacity={0.12 + 0.04 * Math.sin(t * 0.06 + i)} />)}
  </StageBase>
);

/* ================= MINGGU 2 · LAUNDRY KOIN MALAM ================= */
// dinding keramik putih-teal, lampu neon tabung, papan "24 JAM", mesin penukar koin, deret mesin cuci jauh (redup); mesin utama = elemen WasherTh
export const PlaceLaundry: React.FC<PP> = ({tone, t}) => {
  const flick = (Math.floor(t / 3) % 23 === 0) ? 0.4 : 1;
  return (
    <StageBase tone={tone} t={t} floor="lino" lights={[{x: 200, y: 480, r: 220, c: '#E8FFFA', op: 0.45 * flick}, {x: 900, y: 480, r: 220, c: '#E8FFFA', op: 0.45}, {x: 1300, y: 760, r: 120, c: '#FF5FA2', op: 0.4}]}>
      <g opacity={0.35}>{Array.from({length: 30}).map((_, i) => <line key={i} x1={X0 + i * 100} y1={900} x2={X0 + i * 100} y2={HZ} stroke="#FFFFFF" strokeWidth={2} opacity={0.25} />)}
        {[960, 1020, 1080, 1140, 1200].map((y) => <line key={y} x1={X0} y1={y} x2={X0 + XW} y2={y} stroke="#FFFFFF" strokeWidth={2} opacity={0.25} />)}</g>
      <rect x={X0} y={890} width={XW} height={12} fill="#E8F4F2" opacity={0.25} />
      {/* lampu neon tabung di plafon */}
      {[200, 900, 1600, -500].map((x, i) => <g key={x}><rect x={x - 140} y={STAGE_TOP + 4} width={280} height={18} rx={9} fill="#F2FFFC" opacity={i === 0 ? flick : 1} />
        <rect x={x - 160} y={STAGE_TOP + 8} width={320} height={60} fill="#E8FFFA" opacity={0.05} /></g>)}
      {/* papan neon "24 JAM" */}
      <g transform="translate(1260,620)">
        <rect x={-120} y={-50} width={240} height={100} rx={20} fill="#120A10" stroke="#FF5FA2" strokeWidth={6} opacity={0.95} />
        <text y={20} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={54} fill="#FF8FC0" opacity={0.85 + 0.15 * Math.sin(t * 0.3)}>24 JAM</text>
      </g>
      {/* mesin penukar koin */}
      <g transform={`translate(-340,${HZ})`}>
        <rect x={-80} y={-420} width={160} height={420} rx={12} fill="#C8CED8" stroke={OUT} strokeWidth={4} />
        <rect x={-56} y={-380} width={112} height={60} rx={6} fill="#1A2A24" /><text y={-342} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={22} fill="#5BE37A">KOIN</text>
        <rect x={-14} y={-280} width={28} height={50} rx={4} fill="#3A3E48" /><rect x={-50} y={-120} width={100} height={60} rx={6} fill="#3A3E48" />
      </g>
      {/* deret mesin cuci jauh (redup, kanan) */}
      {[1500, 1700, 1900].map((x, i) => <g key={x} transform={`translate(${x},${HZ})`} opacity={0.55}>
        <rect x={-90} y={-300} width={180} height={300} rx={12} fill="#AEB6C2" stroke={OUT} strokeWidth={3} />
        <circle cy={-130} r={64} fill="#5A6472" /><circle cy={-130} r={48} fill="#26323E" />
        <path d="M -30 -130 Q 0 -160 30 -130" stroke="#7FA6D8" strokeWidth={10} fill="none" transform={`rotate(${t * (8 + i * 3)},0,-130)`} />
      </g>)}
      {/* kursi plastik deret (tanpa yang dipakai pose) */}
      {[-640, -560].map((x) => <g key={x} transform={`translate(${x},${HZ})`}><path d="M -40 -110 L 40 -110 L 44 -96 L -44 -96 Z" fill="#2E8C8C" /><path d="M -36 -110 Q -44 -170 -30 -210 L 30 -210 Q 44 -170 36 -110 Z" fill="#37A3A1" />
        <path d="M -36 -96 L -44 0 M 36 -96 L 44 0" stroke="#AEB4BE" strokeWidth={6} /></g>)}
      <Skirting c="#2A3A3A" />
    </StageBase>
  );
};

/* ================= CTA · PANGGUNG MINIMAL GELAP + SPOTLIGHT AMBER ================= */
export const PlaceCta: React.FC<PP> = ({tone, t}) => (
  <StageBase tone={tone} t={t} floor="stage" ceiling={false} lights={[{x: 540, y: 500, r: 260, op: 0.65}]}>
    {/* tirai beludru gelap di belakang */}
    {Array.from({length: 26}).map((_, i) => <rect key={i} x={X0 + i * 112} y={STAGE_TOP - 100} width={56} height={HZ - STAGE_TOP + 100} fill="#000" opacity={0.18 + 0.04 * Math.sin(i * 1.3 + t * 0.02)} />)}
    {/* tepi panggung kayu */}
    <rect x={X0} y={HZ} width={XW} height={14} fill={tone.accent} opacity={0.25} />
    <ellipse cx={540} cy={HZ + 40} rx={360} ry={40} fill={tone.light} opacity={0.18} />
  </StageBase>
);

/* ================= MINGGU 3-4 · ROOFTOP GARDEN PAGI (genangan) ================= */
export const PlaceRooftop: React.FC<PP> = ({tone, t}) => (
  <StageBase tone={tone} t={t} floor="concrete" wet={0.6} ceiling={false} sky lights={[{x: 1300, y: 560, r: 240, c: '#FFE7A6', op: 0.6}, {x: 300, y: 820, r: 140, op: 0.3}]}>
    <circle cx={1320} cy={620} r={90} fill="#FFF0C0" opacity={0.85} />
    {/* awan */}
    {[[-300, 420], [500, 380], [1600, 460]].map(([x, y], i) => <g key={i} transform={`translate(${x + ((t * 0.3) % 400)},${y})`} opacity={0.5}>
      <ellipse rx={110} ry={30} fill="#FFFFFF" /><ellipse cx={50} cy={-20} rx={60} ry={30} fill="#FFFFFF" /></g>)}
    {/* gedung jauh */}
    {Array.from({length: 16}).map((_, i) => { const w = 110 + ((i * 41) % 60), h = 120 + ((i * 67) % 200); return <rect key={i} x={X0 + i * 185} y={HZ - 170 - h} width={w} height={h + 60} fill={mix(tone.wallBot, '#5A7080', 0.5)} opacity={0.55} />; })}
    {/* tembok pembatas rooftop (parapet) */}
    <rect x={X0} y={HZ - 170} width={XW} height={170} fill={mix(tone.floorTop, '#BFB8A8', 0.5)} />
    <rect x={X0} y={HZ - 182} width={XW} height={16} fill={mix(tone.floorTop, '#E8E2D2', 0.5)} />
    {/* lampu tali */}
    <path d={`M -900 560 Q -400 640 100 570 Q 600 640 1100 570 Q 1600 640 1980 570`} stroke="#3A3A2A" strokeWidth={3} fill="none" />
    {Array.from({length: 24}).map((_, i) => { const x = -880 + i * 120, u = ((x + 900) % 500) / 500; return <circle key={i} cx={x} cy={570 + Math.sin(u * Math.PI) * 60} r={9} fill="#FFE7A6" opacity={0.6 + 0.3 * Math.sin(t * 0.1 + i)} />; })}
    {/* bak tanaman */}
    {[-520, 760, 1480].map((x, i) => <g key={x} transform={`translate(${x},${HZ})`}>
      <rect x={-130} y={-120} width={260} height={120} rx={8} fill="#8A6446" stroke={OUT} strokeWidth={4} />
      {Array.from({length: 7}).map((_, j) => <ellipse key={j} cx={-100 + j * 34} cy={-150 - (j % 3) * 22} rx={22} ry={46} fill={['#4A9A5A', '#6AB86A', '#3A8A4A'][j % 3]}
        transform={`rotate(${-20 + j * 7 + Math.sin(t * 0.05 + j + i) * 4},${-100 + j * 34},-130)`} />)}
      {i === 1 && [0, 1, 2].map((j) => <circle key={j} cx={-60 + j * 60} cy={-210} r={12} fill={['#FF8A8A', '#FFD23F', '#FFB0E0'][j]} />)}
    </g>)}
    {/* tandon air */}
    <g transform={`translate(-80,${HZ - 182})`}><rect x={-70} y={-160} width={140} height={160} rx={20} fill="#5A8AC8" stroke={OUT} strokeWidth={4} /><rect x={-60} y={-100} width={120} height={8} fill="#4A7AB8" /></g>
  </StageBase>
);

/* ================= 66 HARI · PANTAI PAGI (pasir basah mengkilap) ================= */
// laut di belakang garis pantai (horizon y 900), pasir dari HZ; ombak depan (SeaWavesTh) bisa ditambah sebagai elemen
export const PlaceBeach: React.FC<PP> = ({tone, t}) => {
  const id = useSid('bc');
  return (
    <StageBase tone={tone} t={t} floor="sand" wet={0.8} ceiling={false} sky lights={[{x: 1240, y: 760, r: 200, c: '#FFE7A6', op: 0.7}]}>
      <defs><linearGradient id={id} x1="0" y1="900" x2="0" y2={HZ} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#3E8FB8" /><stop offset="1" stopColor="#7FC8E0" /></linearGradient></defs>
      <circle cx={1240} cy={840} r={100} fill="#FFF0C0" opacity={0.9} />
      {[[-200, 560], [700, 500]].map(([x, y], i) => <g key={i} transform={`translate(${x + ((t * 0.4) % 300)},${y})`} opacity={0.6}><ellipse rx={130} ry={32} fill="#FFFFFF" /><ellipse cx={60} cy={-20} rx={70} ry={32} fill="#FFFFFF" /></g>)}
      <rect x={X0} y={900} width={XW} height={HZ - 900 - 40} fill={`url(#${id})`} />
      <path d={`M 1000 912 L 1480 912 L 1300 ${HZ - 60} L 1180 ${HZ - 60} Z`} fill="#FFE7A6" opacity={0.25} />
      {Array.from({length: 10}).map((_, i) => <rect key={i} x={X0 + ((i * 331 + t * 1.2) % XW)} y={940 + i * 26} width={120 + (i % 3) * 60} height={4} rx={2} fill="#FFFFFF" opacity={0.3} />)}
      {/* garis buih di tepi */}
      <path d={`M ${X0} ${HZ - 40} ${Array.from({length: 40}).map((_, i) => `Q ${X0 + i * 72 + 36} ${HZ - 52 + Math.sin(t * 0.06 + i) * 8} ${X0 + i * 72 + 72} ${HZ - 40}`).join(' ')} L ${X0 + XW} ${HZ} L ${X0} ${HZ} Z`} fill="#E8F6F8" opacity={0.85} />
      <rect x={X0} y={HZ - 30} width={XW} height={30} fill={tone.floorTop} opacity={0.6} />
      {/* pohon kelapa kiri */}
      <g transform={`translate(-520,${HZ})`}>
        <path d="M 0 0 Q 30 -260 80 -520" stroke="#7A5A3A" strokeWidth={30} fill="none" strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M 80 -520 q ${-140 + i * 70} ${-40 + Math.abs(i - 2) * 30} ${-200 + i * 100 + Math.sin(t * 0.05 + i) * 8} ${60 + Math.abs(i - 2) * 30}`} stroke="#3A8A4A" strokeWidth={22} fill="none" strokeLinecap="round" />)}
      </g>
    </StageBase>
  );
};

export const PLACE_TH: Record<PlaceTh, React.FC<PP>> = {
  hookJar: PlaceHookJar, hookCorner: PlaceHookCorner, hookStudy: PlaceHookStudy, hookWall: PlaceHookWall, kosNight: PlaceKosNight, court: PlaceCourt,
  laundry: PlaceLaundry, cta: PlaceCta, rooftop: PlaceRooftop, beach: PlaceBeach, kosMorning: PlaceKosMorning,
};
