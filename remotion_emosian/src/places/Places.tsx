// TEMPAT NYATA video promo "Stop PMO" (semua BARU) dengan REFLECTION (lantai mengkilap / kaca / keramik basah).
// Infrastruktur (Base: dinding + lantai + pantulan lampu, Texture, mixPT) = komponen teknis dari kit /style4.
// Koordinat dunia: frame 1080x1920, garis lantai (horizon) HZ = 1250 (kaki karakter), digambar lebar x -900..1980 & y -400..2400
// supaya kamera bebas zoom/tilt/pan. Tiap tempat punya beberapa TONE (warna/kontras/tekstur) — tiap zoom-in pindah tone,
// tempat tetap sama (cameraTrack memilih & mencampur tone).
import React from 'react';
import {useSid} from '../components/Phone';
import {mix} from '../theme';
import {BathMirror} from '../illustrations/promoIll';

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
  outlet: [T('#1E1418', '#30202A', '#3A2820', '#120C0A', '#FF8FBE', '#FFB648'), T('#26101C', '#3E1830', '#341C24', '#100810', '#FF5FA2', '#FF8FBE', 0.1, 'scan', 0.45)],
  nakas: [T('#121A2A', '#1E2A40', '#3A2A1E', '#120E0A', '#FFB648', '#9FB4E0'), T('#0E1A26', '#16304A', '#2E2418', '#0C0A08', '#7CF2D6', '#FFB648', 0.08, 'grid', 0.4)],
  sink: [T('#C8D8DC', '#9CB4BA', '#7C9AA2', '#3E545A', '#E8FFFF', '#7CF2D6', 0.35), T('#A8D4D8', '#6E9EA6', '#5E828A', '#2A3E44', '#FFFFFF', '#9FE8DD', 0.3, 'dots', 0.4)],
  window: [T('#E6D6BE', '#C8B49A', '#A07A58', '#4A3424', '#FFF1C8', '#FFD27A', 0.2), T('#F0DCB8', '#D8B888', '#B08458', '#5A3C24', '#FFFFFF', '#FFE7A6', 0.15, 'bokeh', 0.5)],
  study: [
    T('#2A2016', '#4A3820', '#4A321C', '#1A120A', '#FFC85A', '#FFD27A'),                 // kuning hangat
    T('#1A2A2A', '#2A4642', '#2E3A32', '#101A16', '#9FE8DD', '#FFD27A', 0.05, 'dots', 0.3), // tengah
    T('#0E2A2C', '#145052', '#1E3A38', '#081A1A', '#7CF2D6', '#B8FFF0', 0.1, 'grid', 0.5),  // teal lembut, kontras naik
  ],
  studio: [T('#140E26', '#22183E', '#1A1430', '#0A0816', '#6FE0D0', '#B98BFF'), T('#0C1A26', '#123446', '#122030', '#060C14', '#7CF2D6', '#9F8CFF', 0.08, 'scan', 0.45),
    T('#1A0E2E', '#36185A', '#22143A', '#0C0618', '#C9A0FF', '#6FE0D0', 0.1, 'grid', 0.45)],
  living: [T('#F2DCB0', '#DCBE8A', '#C8A878', '#6A5638', '#FFF4D0', '#9FD88A', 0.18), T('#EAD8A0', '#C8C080', '#B8B07A', '#5A5636', '#FFFFFF', '#7CCB6A', 0.14, 'bokeh', 0.5),
    T('#F6D8A8', '#E0B47A', '#C89A6A', '#6A4A30', '#FFE7A6', '#FFB648', 0.16, 'dots', 0.35)],
};
export type PlaceName = keyof typeof TONES;

/* ---------- blok dasar: dinding + lantai mengkilap + pantulan lampu + tekstur ---------- */
type Light = {x: number; y: number; r?: number; c?: string; op?: number};
export const Base: React.FC<{tone: PTone; t: number; lights?: Light[]; floor?: 'wood' | 'marble' | 'tile' | 'glass'; hz?: number; children?: React.ReactNode; wet?: number}> = ({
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

/* ======================= HOOK 1: SUDUT KAMAR dengan stop kontak (stop kontak digambar pose unplugging_charger) ======================= */
export const PlaceOutletCorner: React.FC<{tone: PTone; t: number}> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="wood" lights={[{x: 320, y: 860, r: 140, c: tone.light, op: 0.35}, {x: 1300, y: 700, r: 120, c: tone.accent, op: 0.25}]}>
    {/* dua dinding bertemu di sudut (x 1080) + list bawah */}
    <path d={`M 1080 -400 L 1980 -400 L 1980 ${HZ} L 1080 ${HZ} Z`} fill="#000" opacity={0.22} />
    <line x1={1080} y1={-400} x2={1080} y2={HZ} stroke="#000" strokeWidth={6} opacity={0.35} />
    <rect x={-900} y={HZ - 36} width={2880} height={36} fill="#E8E2D6" opacity={0.18} />
    {Array.from({length: 18}).map((_, i) => <rect key={i} x={-900 + i * 110} y={-400} width={4} height={HZ + 400 - 36} fill="#000" opacity={0.06} />)}
    {/* rak dinding kecil + tanaman (kiri) */}
    <rect x={-160} y={640} width={300} height={14} rx={4} fill="#5A3E2E" />
    <path d="M -80 640 L -100 560 L -20 560 L -40 640 Z" fill="#8A5A3E" />
    {[-1, 0, 1].map((i) => <path key={i} d={`M -60 560 Q ${-60 + i * 40} ${470 + Math.sin(t * 0.04 + i) * 6} ${-60 + i * 60} 430`} stroke="#3E7A4E" strokeWidth={10} fill="none" strokeLinecap="round" />)}
    <rect x={40} y={590} width={70} height={50} rx={4} fill="#C9A86A" />
    <ellipse cx={320} cy={860} rx={330} ry={330} fill={tone.light} opacity={0.08} />
  </Base>
);

/* ======================= HOOK 2: SISI KASUR + NAKAS (nakas & kotak digambar pose locking_phone_box) ======================= */
export const PlaceLockNakas: React.FC<{tone: PTone; t: number}> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="wood" lights={[{x: 900, y: 760, r: 140, op: 0.45}]}>
    {/* headboard kasur di kiri + bantal */}
    <rect x={-700} y={700} width={720} height={400} rx={24} fill="#3A2E3E" />
    <rect x={-700} y={1100} width={760} height={150} rx={10} fill="#E8E2D6" />
    <rect x={-700} y={1060} width={760} height={60} rx={20} fill="#34436E" />
    <ellipse cx={-320} cy={1050} rx={170} ry={46} fill="#F4F1EA" />
    {/* lampu dinding + bingkai */}
    <ellipse cx={900} cy={760} rx={300} ry={300} fill={tone.light} opacity={0.12} />
    <path d="M 840 720 L 960 720 L 935 640 L 865 640 Z" fill={tone.light} opacity={0.9} />
    <rect x={892} y={720} width={16} height={60} fill="#2A2018" />
    <rect x={300} y={420} width={220} height={160} rx={6} fill="#1A1E28" stroke="#5A4A3A" strokeWidth={10} />
    <path d="M 320 560 L 380 490 L 430 530 L 470 480 L 500 560 Z" fill="#3E5A7A" opacity={0.8} />
  </Base>
);

/* ======================= HOOK 3: WASTAFEL + CERMIN kamar mandi (ubin, lantai keramik basah). Pantulan di cermin = children ======================= */
export const PlaceSinkMirror: React.FC<{tone: PTone; t: number; fog?: number; reflection?: React.ReactNode}> = ({tone, t, fog = 0.2, reflection}) => (
  <Base tone={tone} t={t} floor="tile" wet={0.8} lights={[{x: 540, y: 520, r: 220, c: '#FFF4D8', op: 0.5}, {x: 120, y: 700, r: 120, c: tone.accent, op: 0.3}]}>
    {/* ubin dinding */}
    {Array.from({length: 30}).map((_, i) => <line key={`v${i}`} x1={-900 + i * 100} y1={-400} x2={-900 + i * 100} y2={HZ} stroke="#FFFFFF" strokeWidth={3} opacity={0.35} />)}
    {Array.from({length: 18}).map((_, i) => <line key={`h${i}`} x1={-900} y1={-400 + i * 100} x2={1980} y2={-400 + i * 100} stroke="#FFFFFF" strokeWidth={3} opacity={0.35} />)}
    <rect x={-900} y={880} width={2880} height={40} fill="#5E828A" opacity={0.5} />
    {/* rak kaca + botol sabun (kanan) */}
    <rect x={860} y={760} width={260} height={10} rx={4} fill="#E8FFFF" opacity={0.7} />
    {[0, 1, 2].map((i) => <rect key={i} x={880 + i * 70} y={680 - (i % 2) * 20} width={44} height={80 + (i % 2) * 20} rx={10} fill={['#7CF2D6', '#FFB3C8', '#F2EEE6'][i]} opacity={0.85} />)}
    <g transform="translate(540,560)"><BathMirror t={t} fog={fog} w={440} h={560}>{reflection}</BathMirror></g>
  </Base>
);

/* ======================= HOOK 4: JENDELA KAMAR PAGI (jendela + tirai digambar pose throwing_curtains_open) ======================= */
export const PlaceMorningWindow: React.FC<{tone: PTone; t: number; light?: number}> = ({tone, t, light = 1}) => (
  <Base tone={tone} t={t} floor="wood" lights={[{x: 540, y: 600, r: 300, c: '#FFF4D0', op: 0.6 * light}, {x: 200, y: 700, r: 140, c: tone.accent, op: 0.3 * light}]}>
    {Array.from({length: 16}).map((_, i) => <rect key={i} x={-900 + i * 190} y={-400} width={90} height={HZ + 400} fill="#FFFFFF" opacity={0.05} />)}
    <rect x={-900} y={HZ - 30} width={2880} height={30} fill="#FFFFFF" opacity={0.3} />
    {/* rak buku kiri + pot kanan */}
    <rect x={-560} y={620} width={260} height={630} fill="#8A6A4A" />
    {[0, 1, 2].map((r) => <rect key={r} x={-560} y={780 + r * 160} width={260} height={12} fill="#6A4A30" />)}
    {[0, 1, 2].map((r) => Array.from({length: 5}).map((_, i) => <rect key={`${r}${i}`} x={-546 + i * 48} y={700 + r * 160} width={36} height={80} fill={['#C9A86A', '#7CCB6A', '#E8A87A', '#9FB4E0', '#F2EEE6'][(i + r) % 5]} />))}
    <path d="M 1080 1250 L 1060 1100 L 1200 1100 L 1180 1250 Z" fill="#C88A5A" />
    {[-1, 0, 1].map((i) => <path key={i} d={`M 1130 1100 Q ${1130 + i * 60} ${980 + Math.sin(t * 0.05 + i) * 6} ${1130 + i * 90} 900`} stroke="#4E9A5E" strokeWidth={16} fill="none" strokeLinecap="round" />)}
  </Base>
);

/* ======================= ONE SHOT: MEJA BELAJAR MALAM, lampu meja hangat, lantai kayu mengkilap (meja digambar pose) ======================= */
export const SD = {lampX: 250, deskTop: 1083};
export const PlaceStudyDesk: React.FC<{tone: PTone; t: number}> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="wood" lights={[{x: SD.lampX, y: 900, r: 160, c: tone.light, op: 0.55}, {x: 980, y: 560, r: 140, c: '#6F8AD0', op: 0.2}]}>
    {/* jendela malam kanan + rak kiri */}
    <rect x={820} y={360} width={340} height={420} fill="#0E1430" />
    {Array.from({length: 14}).map((_, i) => <circle key={i} cx={840 + (i * 61) % 300} cy={390 + (i * 97) % 360} r={2.5} fill="#E8ECF4" opacity={0.3 + 0.4 * Math.sin(t * 0.08 + i)} />)}
    <rect x={820} y={360} width={340} height={420} fill="none" stroke="#2A2018" strokeWidth={14} />
    <line x1={990} y1={360} x2={990} y2={780} stroke="#2A2018" strokeWidth={10} />
    <rect x={-420} y={420} width={300} height={14} rx={4} fill="#5A3E2E" />
    {Array.from({length: 6}).map((_, i) => <rect key={i} x={-410 + i * 46} y={330 + (i % 3) * 10} width={36} height={90 - (i % 3) * 10} fill={['#C9A86A', '#7A9AC8', '#C8806A', '#8AB07A'][i % 4]} />)}
    {/* lampu meja (di atas meja pose) */}
    <ellipse cx={SD.lampX} cy={900} rx={420} ry={380} fill={tone.light} opacity={0.12} />
    <g transform={`translate(${SD.lampX},${SD.deskTop})`}>
      <ellipse cx={0} cy={-6} rx={56} ry={12} fill="#2A2E38" />
      <path d="M 0 -10 L 20 -170 L 90 -230" stroke="#3A3F4C" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(90,-230) rotate(28)">
        <path d="M -46 0 L 46 0 L 26 -56 L -26 -56 Z" fill="#3E7A6A" />
        <ellipse cx={0} cy={0} rx={46} ry={11} fill="#FFE7A6" opacity={0.9 + 0.1 * Math.sin(t * 0.3)} />
      </g>
      <path d="M 90 -224 L 20 0 L 240 0 Z" fill={tone.light} opacity={0.1} />
    </g>
  </Base>
);

/* ======================= BEAT 6-7: RUANG KERJA/STUDIO KECIL GELAP (laptop digambar pose / ilustrasi), lantai mengkilap, ungu-teal ======================= */
export const PlaceDarkStudio: React.FC<{tone: PTone; t: number}> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="marble" lights={[{x: 540, y: 520, r: 300, c: tone.accent, op: 0.4}, {x: 1200, y: 760, r: 140, c: tone.light, op: 0.4}, {x: -100, y: 760, r: 140, c: tone.light, op: 0.35}]}>
    {/* strip LED dinding + panel akustik + rak menyala */}
    <rect x={-900} y={300} width={2880} height={8} fill={tone.accent} opacity={0.75 + 0.2 * Math.sin(t * 0.1)} />
    {Array.from({length: 10}).map((_, i) => <rect key={i} x={-760 + i * 150} y={360} width={120} height={300} rx={10} fill="#000" opacity={0.18} />)}
    {[[-200, 760], [1200, 760]].map(([x, y], i) => (
      <g key={i}>
        <rect x={x - 130} y={y - 200} width={260} height={14} fill="#2A2238" />
        <rect x={x - 130} y={y} width={260} height={14} fill="#2A2238" />
        {[0, 1, 2].map((k) => <rect key={k} x={x - 110 + k * 80} y={y - 70} width={50} height={70} rx={6} fill={[tone.light, tone.accent, '#FFB648'][k]} opacity={0.35 + 0.15 * Math.sin(t * 0.07 + k + i)} />)}
      </g>
    ))}
    <ellipse cx={540} cy={560} rx={520} ry={360} fill={tone.accent} opacity={0.08} />
  </Base>
);

/* ======================= BEAT 8-10: RUANG TAMU PAGI cerah hangat, lantai keramik mengkilap, amber-hijau segar ======================= */
export const PlaceSunnyLiving: React.FC<{tone: PTone; t: number}> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="tile" lights={[{x: -260, y: 560, r: 240, c: '#FFF4D0', op: 0.6}, {x: 1360, y: 560, r: 240, c: '#FFF4D0', op: 0.55}, {x: 540, y: 900, r: 160, c: tone.accent, op: 0.25}]}>
    {/* dua jendela besar terang + sinar */}
    {[-260, 1360].map((x) => (
      <g key={x}>
        <rect x={x - 230} y={300} width={460} height={600} fill="#FFF8E6" />
        <rect x={x - 230} y={300} width={460} height={600} fill="#BFE6FF" opacity={0.35} />
        <line x1={x} y1={300} x2={x} y2={900} stroke="#E8DCC0" strokeWidth={12} />
        <rect x={x - 240} y={290} width={480} height={620} fill="none" stroke="#E8DCC0" strokeWidth={16} />
        <path d={`M ${x - 220} 900 L ${x - 420} ${HZ + 400} L ${x + 140} ${HZ + 400} L ${x + 220} 900 Z`} fill="#FFF4D0" opacity={0.12} />
      </g>
    ))}
    {/* sofa + tanaman + karpet */}
    <rect x={150} y={1010} width={780} height={180} rx={40} fill="#7CA88A" />
    <rect x={150} y={940} width={780} height={110} rx={40} fill="#8CB89A" />
    {[0, 1, 2].map((i) => <rect key={i} x={190 + i * 250} y={950} width={210} height={90} rx={26} fill="#A8D0B0" opacity={0.6} />)}
    <rect x={110} y={980} width={90} height={210} rx={34} fill="#6A9878" /><rect x={880} y={980} width={90} height={210} rx={34} fill="#6A9878" />
    <ellipse cx={540} cy={1330} rx={520} ry={70} fill="#E8C88A" opacity={0.5} />
    <path d="M 1660 1250 L 1640 1080 L 1800 1080 L 1780 1250 Z" fill="#C88A5A" />
    {[-1, 0, 1, 2].map((i) => <path key={i} d={`M 1720 1080 Q ${1720 + i * 50} ${950 + Math.sin(t * 0.05 + i) * 8} ${1720 + i * 80} ${860 - i * 10}`} stroke="#4E9A5E" strokeWidth={18} fill="none" strokeLinecap="round" />)}
  </Base>
);
