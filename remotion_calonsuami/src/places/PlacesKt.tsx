// TEMPAT BARU video "kortisol & magnesium" — tempat nyata FULL BLEED (dinding dari atas layar sampai lantai, lantai sampai bawah layar),
// TANPA vignette / gradasi hitam di tepi. Permukaan mengkilap (ubin, kayu, lantai arcade, marmer, kaca basah, lintasan basah) memantulkan
// lampu (+ pantulan elemen lewat engine). Fokus = cahaya + blur kedalaman (DOF) pada latar jauh, bukan pinggiran gelap.
// Digambar lebar x -900..1980, y -800..2800 supaya kamera bebas pan/zoom. Tiap tempat punya beberapa TONE: [dasar, zoom-in 1, zoom-in 2, ...]
// (warna dan/atau kontras `con` berubah, tempat tetap). Benda yang beranimasi = elemen scene (illustrations/ktIll.tsx, props pose).
import React from 'react';
import {HZ, PTone} from './Places';
import {useSid} from '../components/Phone';
import {mix} from '../theme';
import {TrafficJamKt} from '../illustrations/ktIll';

const X0 = -900, XW = 2880, Y0 = -800, YH = 3600;
const OUT = '#14161C';
const T = (wallTop: string, wallBot: string, floorTop: string, floorBot: string, light: string, accent: string,
  o: {dim?: number; tex?: PTone['tex']; texAmt?: number; sat?: number; con?: number} = {}): PTone =>
  ({wallTop, wallBot, floorTop, floorBot, light, accent, dim: o.dim ?? 0, tex: o.tex ?? 'none', texAmt: o.texAmt ?? 0, sat: o.sat ?? 1, con: o.con ?? 1});
const rnd = (s: number) => { const x = Math.sin(s * 73.13 + 11.7) * 43758.5453; return x - Math.floor(x); };

export const TONES_KT = {
  // HOOK B1: 0 siang, 1 malam (montase), 2 siang zoom (kontras naik)
  sink: [T('#CFDCE4', '#B4C6D2', '#7A8E9C', '#5E7282', '#FFF4D8', '#7FD0FF'), T('#3A4466', '#2C3552', '#2A3350', '#1E2640', '#9FB4FF', '#6F7CFF', {con: 1.08}),
    T('#D8E6EE', '#B0C8D8', '#7C94A6', '#5A7488', '#FFFFFF', '#5ADCF0', {con: 1.15, sat: 1.1})],
  // HOOK B2: kamar malam biru
  desk: [T('#262C48', '#323A5E', '#3A3046', '#2A2236', '#9FB4FF', '#FF6FAE'), T('#1E2650', '#2C3870', '#32284A', '#221A34', '#7FA8FF', '#FF6FAE', {con: 1.15}),
    T('#2E2048', '#40305E', '#3A2A48', '#261A32', '#C9A8FF', '#FF6FAE', {con: 1.1})],
  // HOOK B3 + ONE SHOT: 0 ungu, 1 ungu kontras (push B3), 2 magenta, 3 merah, 4 merah pekat kontras tinggi
  bed: [T('#2A1E4A', '#3A2A5E', '#3A2848', '#2A1C36', '#C9A8FF', '#FF5FA8'), T('#24204E', '#34306A', '#342A52', '#241C3C', '#B9B0FF', '#FF5FA8', {con: 1.1}),
    T('#3E1A44', '#55224E', '#44203E', '#30162C', '#FF8AC8', '#FF5FA8', {con: 1.12}),
    T('#4A1424', '#66182C', '#4A1622', '#340E18', '#FF6A6A', '#FF3B3B', {con: 1.2, sat: 1.1}),
    T('#5A0E14', '#7A1218', '#561016', '#3A0A0E', '#FF4B4B', '#FF2A2A', {con: 1.3, sat: 1.2})],
  // F1 arcade malam ungu neon; 3 = lampu padam (tuas)
  arcade: [T('#1C1032', '#2C1850', '#24163E', '#1A0F2E', '#B26BFF', '#FF5FA8'), T('#2C0F3A', '#48165A', '#33143F', '#22102E', '#FF5FA8', '#B26BFF', {con: 1.1}),
    T('#140E3A', '#1E1A5C', '#1C1A44', '#120F2E', '#7F8CFF', '#3FE0F0', {con: 1.15}), T('#0E0A18', '#16102A', '#140E22', '#0C0816', '#6A4A9A', '#5A3A7A', {con: 0.95, sat: 0.7})],
  // F2 dapur apartemen siang: hijau segar + putih, marmer mengkilap
  kitchen: [T('#F2F7F2', '#E2EEE4', '#9AABA2', '#7C8E85', '#FFF6DA', '#4BE38A'), T('#FFF4E0', '#F6E8CC', '#A8A08E', '#8A8270', '#FFE7A6', '#7FD08A', {con: 1.06}),
    T('#E6F6EC', '#CDEBD8', '#8AA89A', '#6C8A7C', '#FFFFFF', '#2FD07A', {con: 1.12, sat: 1.12})],
  // F3 taksi online, hujan, macet: merah-oranye
  taxi: [T('#3A1A14', '#4A2218', '#2A1612', '#22120E', '#FF7A3A', '#FF3B2F'), T('#4A1210', '#601814', '#341010', '#280C0C', '#FF4B3A', '#FF8A3A', {con: 1.15}),
    T('#4A260E', '#683412', '#36200E', '#2A180A', '#FFA040', '#FF5A2A', {con: 1.1, sat: 1.1})],
  // F4 taman kota: 0-2 malam biru gelap, 3-4 subuh emas
  park: [T('#0A1634', '#1E3062', '#5A2E2A', '#40221E', '#9FC2FF', '#FFC24A'), T('#08203A', '#14406A', '#4A2A2A', '#341C1C', '#7FD8FF', '#FFC24A', {con: 1.12}),
    T('#161438', '#2A2866', '#4E2A34', '#381C26', '#B9A8FF', '#FFC24A', {con: 1.08}),
    T('#2A3A72', '#F2A65A', '#9A4A34', '#6A3022', '#FFD27A', '#FFB648'), T('#4A4A7A', '#FFC46A', '#B05A3A', '#7A3A26', '#FFE7A0', '#FFB648', {con: 1.12, sat: 1.12})],
};
export type PlaceKt = keyof typeof TONES_KT;
type PP = {tone: PTone; t: number};
type Light = {x: number; w?: number; c?: string; op?: number};

/* ---------- dasar: dinding + lantai mengkilap penuh layar + pantulan lampu memanjang ---------- */
const Base: React.FC<{tone: PTone; t: number; lights?: Light[]; floor?: 'tile' | 'wood' | 'glossy' | 'marbleTile' | 'mat' | 'track'; children?: React.ReactNode; fg?: React.ReactNode}> = ({
  tone, t, lights = [], floor = 'tile', children, fg,
}) => {
  const id = useSid('kb');
  return (
    <g>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1={Y0} x2="0" y2={HZ} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.wallTop} /><stop offset="1" stopColor={tone.wallBot} /></linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1={HZ} x2="0" y2={HZ + 900} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.floorTop} /><stop offset="1" stopColor={tone.floorBot} /></linearGradient>
        <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={26} /></filter>
      </defs>
      <rect x={X0} y={Y0} width={XW} height={HZ - Y0} fill={`url(#${id}w)`} />
      {children}
      <rect x={X0} y={HZ} width={XW} height={Y0 + YH - HZ} fill={`url(#${id}f)`} />
      {floor === 'tile' && <g>
        {Array.from({length: 30}).map((_, i) => <line key={i} x1={X0 + i * 110} y1={HZ} x2={X0 + i * 110 + (X0 + i * 110 - 540) * 1.4} y2={HZ + 900} stroke="#000" strokeWidth={2.5} opacity={0.12} />)}
        {[50, 130, 250, 420, 650].map((y) => <line key={y} x1={X0} y1={HZ + y} x2={X0 + XW} y2={HZ + y} stroke="#000" strokeWidth={2.5} opacity={0.1} />)}
      </g>}
      {floor === 'marbleTile' && <g>
        {Array.from({length: 16}).map((_, i) => <line key={i} x1={X0 + i * 200} y1={HZ} x2={X0 + i * 200 + (X0 + i * 200 - 540) * 1.2} y2={HZ + 900} stroke="#E8EEEA" strokeWidth={2} opacity={0.3} />)}
        {[90, 260, 520].map((y) => <line key={y} x1={X0} y1={HZ + y} x2={X0 + XW} y2={HZ + y} stroke="#E8EEEA" strokeWidth={2} opacity={0.25} />)}
      </g>}
      {floor === 'wood' && Array.from({length: 7}).map((_, i) => <line key={i} x1={X0} y1={HZ + 24 + i * i * 16} x2={X0 + XW} y2={HZ + 24 + i * i * 16} stroke="#000" strokeWidth={2} opacity={0.16} />)}
      {floor === 'glossy' && <g>{Array.from({length: 24}).map((_, i) => <line key={i} x1={X0 + i * 130} y1={HZ} x2={X0 + i * 130 + (X0 + i * 130 - 540) * 1.6} y2={HZ + 900} stroke={tone.accent} strokeWidth={1.5} opacity={0.12} />)}</g>}
      {floor === 'mat' && <g>{Array.from({length: 40}).map((_, i) => <line key={i} x1={X0} y1={HZ + 14 + i * 18} x2={X0 + XW} y2={HZ + 14 + i * 18} stroke="#000" strokeWidth={2} opacity={0.12} />)}</g>}
      {floor === 'track' && <g>
        {[-1.6, -0.8, 0, 0.8, 1.6, 2.4, -2.4].map((k, i) => <line key={i} x1={540 + k * 260} y1={HZ} x2={540 + k * 260 * 3.2} y2={HZ + 900} stroke="#F4F1EA" strokeWidth={5} opacity={0.55} />)}
        {Array.from({length: 18}).map((_, i) => <ellipse key={`p${i}`} cx={-600 + rnd(i) * 2400} cy={HZ + 80 + rnd(i + 4) * 500} rx={80 + rnd(i + 2) * 120} ry={10 + rnd(i + 7) * 10}
          fill={tone.wallBot} opacity={0.22 + 0.06 * Math.sin(t * 0.05 + i)} />)}
      </g>}
      <rect x={X0} y={HZ - 2} width={XW} height={5} fill="#000" opacity={0.18} />
      <rect x={X0} y={HZ + 4} width={XW} height={8} fill="#FFFFFF" opacity={0.06} />
      {/* pantulan lampu di lantai mengkilap */}
      <g filter={`url(#${id}b)`}>
        {lights.map((l, i) => <ellipse key={i} cx={l.x} cy={HZ + 260} rx={l.w ?? 110} ry={300} fill={l.c ?? tone.light} opacity={(l.op ?? 0.28) * (0.9 + 0.1 * Math.sin(t * 0.07 + i))} />)}
      </g>
      {fg}
    </g>
  );
};
const Blur: React.FC<{s: number; children: React.ReactNode}> = ({s, children}) => {
  const id = useSid('bl');
  return <g><defs><filter id={id} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={s} /></filter></defs><g filter={`url(#${id})`}>{children}</g></g>;
};
const Glow: React.FC<{x: number; y: number; r: number; c: string; op?: number}> = ({x, y, r, c, op = 0.35}) => {
  const id = useSid('gl');
  return <g><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={op} /><stop offset="0.5" stopColor={c} stopOpacity={op * 0.35} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>;
};

/* ======================= HOOK B1: WASTAFEL KAMAR MANDI (ubin, cermin, lampu cermin) ======================= */
export const PlaceBathKt: React.FC<PP> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="tile" lights={[{x: 760, w: 160, op: 0.3}, {x: 150, w: 120, c: tone.accent, op: 0.2}]}>
    {/* ubin dinding */}
    {Array.from({length: 40}).map((_, i) => <line key={`v${i}`} x1={X0 + i * 80} y1={Y0} x2={X0 + i * 80} y2={HZ} stroke={mix(tone.wallBot, '#000', 0.3)} strokeWidth={2} opacity={0.35} />)}
    {Array.from({length: 26}).map((_, i) => <line key={`h${i}`} x1={X0} y1={Y0 + i * 80} x2={X0 + XW} y2={Y0 + i * 80} stroke={mix(tone.wallBot, '#000', 0.3)} strokeWidth={2} opacity={0.35} />)}
    <rect x={X0} y={960} width={XW} height={18} fill={mix(tone.wallBot, '#FFFFFF', 0.4)} opacity={0.7} />
    {/* rak kiri */}
    <g transform="translate(-60,600)">
      <rect x={-140} y={0} width={280} height={16} rx={4} fill="#EDEFF2" stroke={OUT} strokeWidth={3} />
      <path d="M -90 0 L -100 -70 L -40 -70 L -50 0 Z" fill="#5FA88A" stroke={OUT} strokeWidth={3} />
      <circle cx={-70} cy={-96} r={34} fill="#3F8F6A" stroke={OUT} strokeWidth={3} />
      <rect x={20} y={-62} width={34} height={62} rx={8} fill="#F4C9D8" stroke={OUT} strokeWidth={3} />
      <rect x={66} y={-46} width={30} height={46} rx={6} fill="#BFE0F2" stroke={OUT} strokeWidth={3} />
    </g>
    {/* cermin + lampu bar */}
    <Glow x={760} y={420} r={300} c={tone.light} op={0.45} />
    <rect x={590} y={404} width={340} height={22} rx={10} fill={mix(tone.light, '#FFFFFF', 0.4)} stroke={OUT} strokeWidth={3} />
    <rect x={570} y={440} width={380} height={420} rx={18} fill="#D9E6EE" stroke="#8A97A2" strokeWidth={8} />
    <rect x={584} y={454} width={352} height={392} rx={10} fill={mix(tone.wallTop, '#E8F2F8', 0.5)} />
    <path d="M 600 760 L 760 470 L 830 470 L 660 800 Z" fill="#FFFFFF" opacity={0.35} />
    <path d="M 700 830 L 880 500 L 905 500 L 730 840 Z" fill="#FFFFFF" opacity={0.25} />
    {/* wastafel + kabinet */}
    <rect x={520} y={890} width={480} height={34} rx={8} fill="#F6F6F2" stroke={OUT} strokeWidth={4} />
    <path d="M 640 890 Q 650 950 760 954 Q 870 950 880 890 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
    <g transform="translate(760,890)">
      <rect x={-10} y={-70} width={20} height={70} fill="#C9CED8" stroke={OUT} strokeWidth={3} />
      <path d="M -10 -70 Q -10 -96 30 -96 L 46 -96 L 46 -80 L 30 -80 Q 10 -80 10 -70" fill="#C9CED8" stroke={OUT} strokeWidth={3} />
    </g>
    <g transform="translate(930,890)"><rect x={-20} y={-74} width={40} height={74} rx={10} fill="#8FD3C8" stroke={OUT} strokeWidth={3} /><rect x={-8} y={-92} width={16} height={20} fill="#EDEFF2" stroke={OUT} strokeWidth={3} /></g>
    <rect x={540} y={924} width={440} height={326} fill="#E9ECEF" stroke={OUT} strokeWidth={4} />
    <line x1={760} y1={924} x2={760} y2={1250} stroke={OUT} strokeWidth={3} />
    {[700, 820].map((x) => <rect key={x} x={x - 4} y={1040} width={8} height={60} rx={4} fill="#8A919E" />)}
    {/* handuk */}
    <g transform="translate(1110,600)"><circle r={30} fill="none" stroke="#C9CED8" strokeWidth={8} /><rect x={-46} y={24} width={92} height={200} rx={10} fill="#7FB8E0" stroke={OUT} strokeWidth={3} /></g>
  </Base>
);

/* ======================= HOOK B2: MEJA KERJA DI KAMAR (malam biru, rak buku, jendela kota) ======================= */
export const PlaceDeskRoomKt: React.FC<PP> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="wood" lights={[{x: 240, w: 140, c: tone.light, op: 0.25}, {x: 720, w: 120, c: tone.accent, op: 0.12}]}>
    {/* jendela + gorden + kota bokeh (DOF) */}
    <Glow x={240} y={660} r={360} c={tone.light} op={0.3} />
    <rect x={60} y={420} width={360} height={500} rx={10} fill={mix(tone.wallTop, '#000', 0.55)} stroke={OUT} strokeWidth={6} />
    <Blur s={5}>
      {Array.from({length: 22}).map((_, i) => <circle key={i} cx={80 + rnd(i) * 320} cy={560 + rnd(i + 3) * 340} r={8 + rnd(i + 5) * 14} fill={i % 3 ? '#FFD27A' : tone.light} opacity={0.55} />)}
      <path d="M 66 900 L 66 760 L 130 760 L 130 700 L 200 700 L 200 790 L 280 790 L 280 680 L 360 680 L 360 820 L 414 820 L 414 900 Z" fill={mix(tone.wallTop, '#000', 0.4)} />
    </Blur>
    <rect x={236} y={420} width={8} height={500} fill="#2A2E38" />
    <rect x={60} y={666} width={360} height={8} fill="#2A2E38" />
    <path d={`M 30 400 Q ${60 + Math.sin(t * 0.03) * 4} 660 40 960 L 0 960 L 0 400 Z`} fill={mix(tone.accent, tone.wallBot, 0.55)} stroke={OUT} strokeWidth={4} />
    <path d={`M 450 400 Q ${420 + Math.sin(t * 0.03 + 1) * 4} 660 440 960 L 480 960 L 480 400 Z`} fill={mix(tone.accent, tone.wallBot, 0.55)} stroke={OUT} strokeWidth={4} />
    <rect x={-20} y={388} width={520} height={14} rx={6} fill="#8A919E" stroke={OUT} strokeWidth={3} />
    {/* bingkai poster abstrak */}
    <g transform="translate(560,470)">
      <rect x={0} y={0} width={150} height={190} fill="#EDEFF2" stroke={OUT} strokeWidth={4} />
      <rect x={12} y={12} width={126} height={166} fill={mix(tone.wallTop, '#6F7CFF', 0.4)} />
      <path d="M 12 178 L 60 100 L 90 140 L 110 112 L 138 178 Z" fill={mix(tone.wallBot, '#000', 0.3)} />
      <circle cx={104} cy={50} r={16} fill="#FFD27A" opacity={0.8} />
    </g>
    {/* rak buku dinding */}
    <g transform="translate(760,600)">
      <rect x={-20} y={0} width={340} height={16} rx={4} fill="#6B4A34" stroke={OUT} strokeWidth={3} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={i * 28} y={-80 + (i % 3) * 8} width={24} height={80 - (i % 3) * 8} rx={3} fill={['#7A8CB8', '#B85C7A', '#E8C27A', '#5FA88A', '#8A7AB8', '#C9CED8', '#7A5A4A'][i]} stroke={OUT} strokeWidth={2.5} />)}
      <path d="M 230 0 L 222 -50 L 270 -50 L 262 0 Z" fill="#9A6440" stroke={OUT} strokeWidth={3} />
      <path d="M 246 -50 Q 220 -100 236 -120 M 246 -50 Q 260 -110 280 -116 M 246 -50 Q 250 -90 300 -84" stroke="#4F9A6A" strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
    <rect x={X0} y={HZ - 34} width={XW} height={34} fill={mix(tone.wallBot, '#000', 0.35)} />
  </Base>
);

/* ======================= HOOK B3 + ONE SHOT: KAMAR TIDUR MALAM (ungu → merah) ======================= */
export const PlaceBedroomKt: React.FC<PP> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="wood" lights={[{x: 540, w: 200, c: tone.accent, op: 0.3}, {x: 900, w: 120, c: tone.light, op: 0.2}]}>
    {/* panel dinding vertikal */}
    {Array.from({length: 22}).map((_, i) => <rect key={i} x={X0 + i * 140} y={560} width={4} height={HZ - 560} fill="#000" opacity={0.14} />)}
    <rect x={X0} y={548} width={XW} height={14} fill={mix(tone.wallBot, '#FFFFFF', 0.12)} />
    {/* jendela bulan + gorden */}
    <Glow x={920} y={600} r={300} c={tone.light} op={0.3} />
    <rect x={800} y={420} width={250} height={360} rx={8} fill={mix(tone.wallTop, '#000', 0.6)} stroke={OUT} strokeWidth={6} />
    <circle cx={960} cy={500} r={36} fill="#F4F1DA" opacity={0.9} />
    <circle cx={974} cy={490} r={30} fill={mix(tone.wallTop, '#000', 0.6)} />
    {Array.from({length: 8}).map((_, i) => <circle key={i} cx={820 + rnd(i) * 210} cy={440 + rnd(i + 4) * 300} r={2.5} fill="#FFFFFF" opacity={0.4 + 0.4 * Math.sin(t * 0.15 + i)} />)}
    <rect x={922} y={420} width={6} height={360} fill="#2A2E38" />
    <path d={`M 770 400 Q ${800 + Math.sin(t * 0.03) * 4} 620 776 840 L 740 840 L 740 400 Z`} fill={mix(tone.accent, tone.wallBot, 0.6)} stroke={OUT} strokeWidth={4} />
    <path d={`M 1080 400 Q ${1050 + Math.sin(t * 0.03 + 1) * 4} 620 1074 840 L 1110 840 L 1110 400 Z`} fill={mix(tone.accent, tone.wallBot, 0.6)} stroke={OUT} strokeWidth={4} />
    {/* bingkai foto + lampu dinding mati */}
    <g transform="translate(110,560)"><rect x={0} y={-150} width={200} height={130} fill="#EDEFF2" stroke={OUT} strokeWidth={4} /><rect x={12} y={-138} width={176} height={106} fill={mix(tone.wallTop, tone.light, 0.35)} />
      <path d="M 12 -32 L 70 -90 L 110 -60 L 140 -84 L 188 -32 Z" fill={mix(tone.wallBot, '#000', 0.25)} /></g>
    {/* meja samping + tanaman */}
    <g transform="translate(-60,1250)">
      <rect x={-90} y={-220} width={180} height={220} rx={8} fill={mix(tone.wallBot, '#6B4A34', 0.6)} stroke={OUT} strokeWidth={4} />
      <rect x={-76} y={-150} width={152} height={60} rx={4} fill="#000" opacity={0.15} />
      <path d="M -30 -220 L -36 -290 L 36 -290 L 30 -220 Z" fill="#D2CBBB" stroke={OUT} strokeWidth={3} />
      <path d="M 0 -290 Q -50 -360 -40 -400 M 0 -290 Q 30 -370 60 -380 M 0 -290 Q 0 -350 10 -410" stroke="#3F8F6A" strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
  </Base>
);

/* ======================= F1: ARCADE MALAM, NEON UNGU (lantai mengkilap, deret mesin blur) ======================= */
export const PlaceArcadeKt: React.FC<PP> = ({tone, t}) => {
  const cols = ['#3FE0F0', '#FF5FA8', '#FFE27A', '#7FFF9A'];
  return (
    <Base tone={tone} t={t} floor="glossy" lights={[{x: -200, w: 140, c: tone.accent}, {x: 200, w: 120, c: tone.light, op: 0.35}, {x: 540, w: 160, c: tone.light, op: 0.3},
      {x: 880, w: 120, c: tone.accent, op: 0.35}, {x: 1260, w: 140, c: tone.light}]}>
      {/* lampu sorot plafon */}
      {[-300, 160, 540, 920, 1380].map((x, i) => <path key={i} d={`M ${x - 30} 160 L ${x - 220} ${HZ} L ${x + 220} ${HZ} L ${x + 30} 160 Z`} fill={tone.light} opacity={0.06 + 0.02 * Math.sin(t * 0.05 + i)} />)}
      {/* tabung neon dinding */}
      {[380, 1170].map((y, j) => (
        <g key={y}><rect x={X0} y={y - 9} width={XW} height={18} fill={j ? tone.accent : tone.light} opacity={0.25} /><rect x={X0} y={y - 3} width={XW} height={6} fill={mix(j ? tone.accent : tone.light, '#FFFFFF', 0.5)} /></g>
      ))}
      {/* tanda neon: bintang + petir */}
      <Blur s={3}>
        <path d="M 60 470 L 82 530 L 146 532 L 96 572 L 114 634 L 60 598 L 6 634 L 24 572 L -26 532 L 38 530 Z" fill="none" stroke={tone.accent} strokeWidth={10} opacity={0.8} />
        <path d="M 1010 440 L 960 560 L 1004 560 L 970 680 L 1060 530 L 1014 530 L 1050 440 Z" fill="none" stroke={tone.light} strokeWidth={10} opacity={0.8} />
      </Blur>
      {/* deret mesin di latar (blur kedalaman) */}
      <Blur s={6}>
        {Array.from({length: 12}).map((_, i) => {
          const x = -820 + i * 260;
          return (
            <g key={i} opacity={0.85}>
              <path d={`M ${x - 90} ${HZ} L ${x - 90} 760 L ${x - 70} 720 L ${x + 70} 720 L ${x + 90} 760 L ${x + 90} ${HZ} Z`} fill={mix(tone.wallBot, '#000', 0.45)} />
              <rect x={x - 70} y={760} width={140} height={110} rx={6} fill={cols[i % 4]} opacity={0.45 + 0.2 * Math.sin(t * 0.1 + i)} />
              <rect x={x - 80} y={700} width={160} height={30} rx={6} fill={cols[(i + 1) % 4]} opacity={0.6} />
            </g>
          );
        })}
      </Blur>
    </Base>
  );
};

/* ======================= F2: DAPUR APARTEMEN SIANG (marmer mengkilap, hijau segar + putih) ======================= */
export const PlaceKitchenKt: React.FC<PP> = ({tone, t}) => (
  <Base tone={tone} t={t} floor="marbleTile" lights={[{x: 540, w: 200, c: '#FFFFFF', op: 0.35}, {x: 100, w: 120, c: tone.accent, op: 0.18}, {x: 980, w: 120, c: tone.accent, op: 0.18}]}>
    {/* jendela siang + tanaman */}
    <Glow x={540} y={540} r={420} c={tone.light} op={0.5} />
    <rect x={360} y={380} width={360} height={300} rx={10} fill="#BFE6FF" stroke="#FFFFFF" strokeWidth={14} />
    <rect x={360} y={380} width={360} height={300} rx={10} fill="none" stroke={OUT} strokeWidth={3} />
    <path d="M 372 600 Q 450 560 520 590 Q 600 540 708 580 L 708 668 L 372 668 Z" fill="#9AD8A8" opacity={0.7} />
    <rect x={536} y={380} width={8} height={300} fill="#FFFFFF" />
    {/* sorot matahari dari jendela */}
    <path d="M 380 680 L 700 680 L 980 1250 L 260 1250 Z" fill={tone.light} opacity={0.14 + 0.03 * Math.sin(t * 0.04)} />
    {/* kabinet atas */}
    {[[-480, 760], [-120, 340], [740, 1080], [1100, 1600]].map(([a, b], i) => (
      <g key={i}><rect x={a} y={360} width={b - a} height={250} rx={6} fill="#FBFCFA" stroke={OUT} strokeWidth={4} />
        <line x1={(a + b) / 2} y1={360} x2={(a + b) / 2} y2={610} stroke={OUT} strokeWidth={2.5} />
        {[(a + b) / 2 - 22, (a + b) / 2 + 14].map((x) => <rect key={x} x={x} y={560} width={8} height={34} rx={4} fill="#B8784A" />)}</g>
    ))}
    {/* backsplash ubin metro hijau */}
    <rect x={X0} y={700} width={XW} height={262} fill={mix(tone.accent, '#FFFFFF', 0.62)} />
    {Array.from({length: 6}).map((_, r) => Array.from({length: 30}).map((_, c) => (
      <rect key={`${r}-${c}`} x={X0 + c * 100 + (r % 2) * 50} y={704 + r * 43} width={94} height={38} rx={6} fill={mix(tone.accent, '#FFFFFF', 0.5)} opacity={0.8} />
    )))}
    {/* meja marmer + kabinet bawah sage */}
    <rect x={X0} y={958} width={XW} height={36} fill="#F7F7F3" stroke={OUT} strokeWidth={4} />
    {Array.from({length: 10}).map((_, i) => <path key={i} d={`M ${X0 + i * 300} 962 q 60 18 120 4 t 140 20`} stroke="#B9C0BC" strokeWidth={2} fill="none" opacity={0.7} />)}
    <rect x={X0} y={958} width={XW} height={10} fill="#FFFFFF" opacity={0.7} />
    <rect x={X0} y={994} width={XW} height={HZ - 994} fill={mix(tone.accent, '#5A8A6A', 0.55)} />
    {Array.from({length: 16}).map((_, i) => <g key={i}><rect x={X0 + 20 + i * 180} y={1010} width={160} height={222} rx={8} fill={mix(tone.accent, '#6A9A7A', 0.5)} stroke={OUT} strokeWidth={3} />
      <rect x={X0 + 90 + i * 180} y={1030} width={20} height={8} rx={4} fill="#E8D8B8" /></g>)}
    {/* tanaman pot di meja */}
    <g transform="translate(-60,958)"><path d="M -40 0 L -48 -80 L 48 -80 L 40 0 Z" fill="#EDE7DA" stroke={OUT} strokeWidth={3} />
      {[-40, -10, 20, 50].map((a, i) => <path key={i} d={`M 0 -80 Q ${a} -170 ${a * 1.6} -200`} stroke="#2FAA5A" strokeWidth={12} fill="none" strokeLinecap="round" />)}</g>
  </Base>
);

/* ======================= F3: DI DALAM TAKSI ONLINE, MACET HUJAN MALAM (kaca basah, merah-oranye) ======================= */
export const PlaceTaxiKt: React.FC<PP & {honk?: number}> = ({tone, t, honk = 0}) => {
  const id = useSid('tx');
  return (
    <Base tone={tone} t={t} floor="mat" lights={[{x: 300, w: 160, c: tone.accent, op: 0.3}, {x: 760, w: 160, c: tone.light, op: 0.3}]}>
      {/* plafon mobil */}
      <rect x={X0} y={Y0} width={XW} height={1180} fill={mix(tone.wallTop, '#8A7060', 0.25)} />
      <path d={`M ${X0} 340 Q 540 300 ${X0 + XW} 340 L ${X0 + XW} 380 L ${X0} 380 Z`} fill={mix(tone.wallTop, '#000', 0.3)} />
      <rect x={480} y={330} width={120} height={22} rx={10} fill={mix(tone.wallTop, '#C9CED8', 0.4)} stroke={OUT} strokeWidth={3} />
      {/* jendela samping besar: luar = kota hujan bokeh (blur) + tetes air */}
      <defs><clipPath id={`${id}w`}><path d="M 40 980 L 40 470 Q 50 400 130 396 L 940 396 Q 1010 400 1030 470 L 1040 980 Z" /></clipPath></defs>
      <g clipPath={`url(#${id}w)`}>
        <rect x={0} y={380} width={1080} height={620} fill={mix(tone.wallTop, '#000', 0.35)} />
        <Blur s={9}>
          {Array.from({length: 30}).map((_, i) => <circle key={i} cx={20 + rnd(i) * 1040} cy={600 + rnd(i + 2) * 380} r={18 + rnd(i + 7) * 30}
            fill={i % 3 === 0 ? tone.light : i % 3 === 1 ? tone.accent : '#FFD27A'} opacity={0.5 + 0.2 * Math.sin(t * 0.08 + i)} />)}
          <path d="M 0 700 L 0 560 L 120 560 L 120 480 L 240 480 L 240 620 L 380 620 L 380 520 L 520 520 L 520 640 L 700 640 L 700 500 L 820 500 L 820 600 L 1080 600 L 1080 700 Z" fill={mix(tone.wallTop, '#000', 0.55)} opacity={0.8} />
        </Blur>
        {/* antrean mobil macet di luar (sedikit blur kedalaman) + klakson */}
        <Blur s={2.5}><g transform="translate(250,975)"><TrafficJamKt t={t} honk={0} /></g></Blur>
        {honk > 0 && <g transform="translate(250,975)" opacity={0.95}><TrafficJamKt t={t} honk={honk} hornsOnly /></g>}
        {Array.from({length: 46}).map((_, i) => {
          const x = 50 + rnd(i) * 980, sp = 0.6 + rnd(i + 3) * 1.6, y = 400 + ((rnd(i + 9) * 600 + t * sp) % 600), r = 3 + rnd(i + 5) * 6;
          return <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 1.25} fill="#FFFFFF" opacity={0.28} /><ellipse cx={x - r * 0.3} cy={y - r * 0.4} rx={r * 0.35} ry={r * 0.35} fill="#FFFFFF" opacity={0.7} />
            {i % 4 === 0 && <rect x={x - 1} y={y - 60} width={2} height={60} fill="#FFFFFF" opacity={0.15} />}</g>;
        })}
        <path d="M 80 980 L 380 396 L 470 396 L 170 980 Z" fill="#FFFFFF" opacity={0.06} />
      </g>
      <path d="M 40 980 L 40 470 Q 50 400 130 396 L 940 396 Q 1010 400 1030 470 L 1040 980 Z" fill="none" stroke={mix(tone.wallTop, '#000', 0.5)} strokeWidth={22} />
      {/* panel pintu bawah jendela */}
      <rect x={X0} y={990} width={XW} height={HZ - 990} fill={mix(tone.wallBot, '#000', 0.45)} />
      <rect x={X0} y={980} width={XW} height={20} fill={mix(tone.wallBot, '#C9CED8', 0.2)} />
      <rect x={80} y={1060} width={920} height={46} rx={20} fill={mix(tone.wallBot, '#000', 0.25)} stroke={OUT} strokeWidth={3} />
      <rect x={760} y={1030} width={110} height={24} rx={10} fill="#B9C0CC" stroke={OUT} strokeWidth={3} />
      <rect x={X0} y={1036} width={XW} height={4} fill={tone.light} opacity={0.35} />
      {/* sandaran kursi depan (gelap) di kiri */}
      <path d="M -300 1250 L -300 560 Q -290 470 -180 470 L -60 470 Q 20 480 20 600 L 20 1250 Z" fill={mix(tone.wallBot, '#000', 0.6)} stroke={OUT} strokeWidth={4} />
    </Base>
  );
};

/* ======================= F4: JALUR JOGGING TAMAN KOTA (malam biru → subuh emas, lintasan basah) ======================= */
export const PlaceParkKt: React.FC<PP> = ({tone, t}) => {
  const night = 1 - Math.max(0, Math.min(1, (parseInt(tone.wallBot.slice(1, 3), 16) - 40) / 160));
  return (
    <Base tone={tone} t={t} floor="track" lights={[{x: 200, w: 120, c: tone.accent, op: 0.3}, {x: 880, w: 120, c: tone.accent, op: 0.3}, {x: 540, w: 260, c: tone.wallBot, op: 0.35}]}>
      {/* bintang (pudar saat subuh) */}
      {Array.from({length: 40}).map((_, i) => <circle key={i} cx={X0 + rnd(i) * XW} cy={Y0 + 200 + rnd(i + 3) * 1100} r={2 + rnd(i + 1) * 2} fill="#FFFFFF" opacity={night * (0.4 + 0.4 * Math.sin(t * 0.1 + i))} />)}
      {/* siluet kota jauh (DOF) */}
      <Blur s={4}>
        {Array.from({length: 22}).map((_, i) => {
          const x = X0 + i * 135, h = 160 + rnd(i) * 260;
          return <g key={i}><rect x={x} y={1110 - h} width={120} height={h} fill={mix(tone.wallTop, '#000', 0.45)} />
            {Array.from({length: Math.floor(h / 50)}).map((_, j) => <rect key={j} x={x + 20 + (j % 2) * 50} y={1110 - h + 20 + j * 44} width={18} height={18} fill="#FFD27A" opacity={(rnd(i * 7 + j) > 0.5 ? 0.7 : 0.1) * (0.4 + night * 0.6)} />)}</g>;
        })}
      </Blur>
      {/* deret pohon + semak */}
      <Blur s={2}>
        {Array.from({length: 18}).map((_, i) => {
          const x = X0 + 60 + i * 170, r = 90 + rnd(i + 2) * 50;
          return <g key={i}><rect x={x - 10} y={1060} width={20} height={120} fill={mix(tone.wallTop, '#000', 0.7)} /><circle cx={x} cy={1060 - r * 0.5} r={r} fill={mix(tone.wallTop, '#1E3A2E', 0.55)} opacity={0.95} /></g>;
        })}
      </Blur>
      <rect x={X0} y={1150} width={XW} height={100} fill={mix('#1E3A2E', tone.wallBot, 0.25)} />
      {Array.from({length: 60}).map((_, i) => <path key={i} d={`M ${X0 + i * 48} 1250 l 8 ${-24 - (i % 3) * 8} l 8 ${24 + (i % 3) * 8}`} fill={mix('#2F6B3A', tone.wallBot, 0.2)} />)}
    </Base>
  );
};

export const PLACE_KT: Record<PlaceKt, React.FC<PP>> = {
  sink: PlaceBathKt, desk: PlaceDeskRoomKt, bed: PlaceBedroomKt, arcade: PlaceArcadeKt, kitchen: PlaceKitchenKt, taxi: PlaceTaxiKt, park: PlaceParkKt,
};
