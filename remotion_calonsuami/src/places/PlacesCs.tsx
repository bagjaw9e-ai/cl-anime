// TEMPAT BARU video "calon suami pecandu PMO" — ruangan nyata FULL BLEED (dinding sampai atas layar, lantai sampai bawah), TANPA vignette.
// Gaya: panggung potongan ruangan dari samping ala ref-1 + flat vector detail & hangat ala ref_2 (string lights, bokeh, glow lembut).
// Lantai mengkilap/basah MEMANTULKAN perabot (salinan terbalik + mask pudar) dan cahaya lampu. Fokus = cahaya + DOF blur (engine), bukan pinggiran gelap.
// Dunia digambar x -900..1980, y -800..2800 (kamera bebas pan/zoom); di zoom 1 dunia = layar. Garis lantai HZ = 1250 (kaki karakter).
// Kasur di tempat ini mengikuti geometri prop pose (permukaan kasur = HZ-170) supaya karakter bisa pakai noFurn.
// Tiap tempat punya beberapa TONE: [dasar, zoom-in 1, zoom-in 2, ...] → warna dan/atau kontras berubah, tempat tetap.
import React from 'react';
import {HZ, PTone} from './Places';
import {useSid} from '../components/Phone';
import {mix} from '../theme';

const X0 = -900, XW = 2880, Y0 = -800, YH = 3600;
const OUT = '#14121A';
const T = (wallTop: string, wallBot: string, floorTop: string, floorBot: string, light: string, accent: string,
  o: {dim?: number; tex?: PTone['tex']; texAmt?: number; sat?: number; con?: number} = {}): PTone =>
  ({wallTop, wallBot, floorTop, floorBot, light, accent, dim: o.dim ?? 0, tex: o.tex ?? 'none', texAmt: o.texAmt ?? 0, sat: o.sat ?? 1, con: o.con ?? 1});
const rnd = (s: number) => { const x = Math.sin(s * 57.31 + 9.7) * 43758.5453; return x - Math.floor(x); };

export const TONES_CS = {
  // ONE SHOT ZOOM IN: peach hangat → ungu → merah gelap (kontras naik bertahap)
  lamaran: [T('#F7D3B4', '#EDB892', '#D9A48A', '#B9806A', '#FFF1D6', '#FFB86B'),
    T('#E9B8B0', '#D69A98', '#B98290', '#946478', '#FFD9C8', '#FF8FA8', {con: 1.06}),
    T('#A9789E', '#8A5A86', '#7A4E7A', '#5A3660', '#E9B6FF', '#FF6FC0', {con: 1.12}),
    T('#6A2E5A', '#55224A', '#4A1C42', '#34122E', '#FF8AC8', '#FF4FA0', {con: 1.18, sat: 1.08}),
    T('#4A1428', '#3A0E20', '#34101E', '#220A14', '#FF6A8A', '#FF3B6B', {con: 1.28, sat: 1.15})],
  // ONE SHOT ZOOM OUT: merah gelap → ungu-biru malam (urutan dibalik dari zoom; tone 0 = akhir/ungu-biru)
  kamar: [T('#2A2C5A', '#353A72', '#3A2E4A', '#261E34', '#B9B0FF', '#FF7FC0'),
    T('#3A2458', '#4A2A68', '#3E2848', '#2A1A34', '#D6A8FF', '#FF6FB8', {con: 1.1}),
    T('#4A1A3E', '#5A1E48', '#42183A', '#2C1028', '#FF8AC0', '#FF4F9A', {con: 1.2}),
    T('#4A1428', '#3A0E20', '#34101E', '#220A14', '#FF6A8A', '#FF3B6B', {con: 1.28, sat: 1.15})],
  // FASE 1 panggung kamar: ungu gelap + glow kuning; 2 = merah (BULAN 6), 3 = lampu padam (uring-uringan)
  stage: [T('#1E1438', '#2C1E52', '#2E2240', '#1E162C', '#FFD86A', '#B48CFF'),
    T('#24164A', '#382466', '#34264A', '#221832', '#FFE08A', '#C9A8FF', {con: 1.12}),
    T('#3A1230', '#521A40', '#3E1834', '#2A1024', '#FF8A6A', '#FF4F7A', {con: 1.15, sat: 1.1}),
    T('#140E26', '#1C1436', '#1E162C', '#140E1E', '#C9A048', '#7A5AB0', {con: 1.1, sat: 0.85}),
    T('#1A1A44', '#28306A', '#2A2A4E', '#1C1C36', '#FFE9A0', '#8FB0FF', {con: 1.16})],
  // FASE 2 ruang makan + dapur: oranye hangat → merah saat ngamuk
  dapur: [T('#4A2A1C', '#6A3C24', '#5A3422', '#3A2016', '#FFC27A', '#FF9A3C'),
    T('#5A2E18', '#7E4220', '#62361E', '#402212', '#FFD08A', '#FFB04A', {con: 1.12}),
    T('#5A1A14', '#7E2418', '#601C14', '#3E100C', '#FF7A4A', '#FF3B2F', {con: 1.2, sat: 1.12}),
    T('#2A1A2E', '#3E2440', '#3A2234', '#241622', '#FFB07A', '#FF8A5A', {con: 1.08}),
    T('#5A3A14', '#86561C', '#6A4418', '#442A0E', '#FFE08A', '#FFC93C', {con: 1.1, sat: 1.1})],
  // FASE 3 teras belakang senja, lantai basah: teal-ungu
  teras: [T('#1E4A5A', '#3A4A78', '#2E3E52', '#1E2A3A', '#FFD08A', '#5FE0D0'),
    T('#164A56', '#2A5A72', '#284452', '#182C38', '#FFE0A0', '#3FE0F0', {con: 1.12}),
    T('#3A2A5E', '#58407E', '#3A3058', '#26203C', '#FFC2A0', '#C98AFF', {con: 1.12}),
    T('#2A1A3A', '#3A2050', '#2E2240', '#1E162C', '#FF9A7A', '#FF6FA8', {con: 1.2, sat: 1.1})],
  // PENUTUP ruang keluarga malam sepi: biru gelap + satu cahaya hangat
  keluarga: [T('#0E1634', '#17224A', '#1A2240', '#10162C', '#FFC27A', '#6F8CFF'),
    T('#0A1A3A', '#122A58', '#16243E', '#0E182C', '#FFD08A', '#5FB0FF', {con: 1.14}),
    T('#141236', '#221E52', '#1E1C3E', '#14122C', '#FFB07A', '#A08CFF', {con: 1.1}),
    T('#080C1E', '#0E142C', '#0E1222', '#080C16', '#C98A4A', '#3A4A80', {con: 1.06, sat: 0.8})],
};
export type PlaceCs = keyof typeof TONES_CS;
type PP = {tone: PTone; t: number};
type Light = {x: number; w?: number; c?: string; op?: number; y?: number};

/* ---------- helper ---------- */
const Blur: React.FC<{s: number; children: React.ReactNode}> = ({s, children}) => {
  const id = useSid('bl');
  return <g><defs><filter id={id} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={s} /></filter></defs><g filter={`url(#${id})`}>{children}</g></g>;
};
const Glow: React.FC<{x: number; y: number; r: number; c: string; op?: number}> = ({x, y, r, c, op = 0.35}) => {
  const id = useSid('gl');
  return <g><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={op} /><stop offset="0.5" stopColor={c} stopOpacity={op * 0.35} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>;
};
// perabot berdiri di lantai + PANTULANNYA di lantai mengkilap (salinan terbalik, pudar ke bawah, sedikit blur)
const Refl: React.FC<{children: React.ReactNode; op?: number; depth?: number; floor?: number; wet?: boolean}> = ({children, op = 0.3, depth = 360, floor = HZ, wet}) => {
  const id = useSid('rf');
  return (
    <g>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1={floor} x2="0" y2={floor + depth} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff" stopOpacity={1} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient>
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x={X0} y={floor} width={XW} height={depth}><rect x={X0} y={floor} width={XW} height={depth} fill={`url(#${id}g)`} /></mask>
        <filter id={`${id}b`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={wet ? '3 6' : 2} /></filter>
      </defs>
      <g mask={`url(#${id}m)`} opacity={op}><g filter={`url(#${id}b)`} transform={`translate(0,${2 * floor}) scale(1,-1)`}>{children}</g></g>
      {children}
    </g>
  );
};
type FloorKind = 'tile' | 'wood' | 'wet' | 'check';
const Base: React.FC<{tone: PTone; t: number; lights?: Light[]; floor?: FloorKind; wall?: React.ReactNode; furn?: React.ReactNode; fg?: React.ReactNode; wet?: boolean}> = ({
  tone, t, lights = [], floor = 'tile', wall, furn, fg,
}) => {
  const id = useSid('cb');
  return (
    <g>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1={-200} x2="0" y2={HZ} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.wallTop} /><stop offset="1" stopColor={tone.wallBot} /></linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1={HZ} x2="0" y2={HZ + 800} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.floorTop} /><stop offset="1" stopColor={tone.floorBot} /></linearGradient>
      </defs>
      <rect x={X0} y={Y0} width={XW} height={HZ - Y0} fill={`url(#${id}w)`} />
      {wall}
      <rect x={X0} y={HZ} width={XW} height={Y0 + YH - HZ} fill={`url(#${id}f)`} />
      {floor === 'tile' && <g>
        {Array.from({length: 26}).map((_, i) => <line key={i} x1={X0 + i * 120} y1={HZ} x2={X0 + i * 120 + (X0 + i * 120 - 540) * 1.5} y2={HZ + 900} stroke="#FFFFFF" strokeWidth={2} opacity={0.12} />)}
        {[70, 190, 380, 660].map((y) => <line key={y} x1={X0} y1={HZ + y} x2={X0 + XW} y2={HZ + y} stroke="#FFFFFF" strokeWidth={2} opacity={0.1} />)}
      </g>}
      {floor === 'check' && <g>
        {Array.from({length: 4}).map((_, r) => Array.from({length: 28}).map((_, c) => {
          const y0 = HZ + [0, 60, 150, 300, 560][r], y1 = HZ + [60, 150, 300, 560][r];
          const xa = (y: number, i: number) => 540 + (X0 + i * 110 - 540) * (1 + (y - HZ) / 600);
          return (r + c) % 2 ? <path key={`${r}-${c}`} d={`M ${xa(y0, c)} ${y0} L ${xa(y0, c + 1)} ${y0} L ${xa(y1, c + 1)} ${y1} L ${xa(y1, c)} ${y1} Z`} fill="#000" opacity={0.12} /> : null;
        }))}
      </g>}
      {floor === 'wood' && <g>
        {Array.from({length: 9}).map((_, i) => <line key={i} x1={X0} y1={HZ + 18 + i * i * 12} x2={X0 + XW} y2={HZ + 18 + i * i * 12} stroke="#000" strokeWidth={2.2} opacity={0.16} />)}
        {Array.from({length: 40}).map((_, i) => { const r = Math.floor(i / 8), y = HZ + 18 + r * r * 12; return <line key={`s${i}`} x1={X0 + rnd(i) * XW} y1={y} x2={X0 + rnd(i) * XW} y2={HZ + 18 + (r + 1) * (r + 1) * 12} stroke="#000" strokeWidth={2} opacity={0.12} />; })}
      </g>}
      {floor === 'wet' && <g>
        {Array.from({length: 20}).map((_, i) => <line key={i} x1={X0 + i * 150} y1={HZ} x2={X0 + i * 150 + (X0 + i * 150 - 540) * 1.4} y2={HZ + 900} stroke="#000" strokeWidth={2.5} opacity={0.14} />)}
        {[80, 220, 470].map((y) => <line key={y} x1={X0} y1={HZ + y} x2={X0 + XW} y2={HZ + y} stroke="#000" strokeWidth={2.5} opacity={0.12} />)}
        {/* genangan memantulkan langit + riak */}
        {Array.from({length: 9}).map((_, i) => {
          const cx = -500 + rnd(i) * 2100, cy = HZ + 90 + rnd(i + 3) * 460, rx = 90 + rnd(i + 5) * 170;
          const rp = ((t * 0.02 + rnd(i + 9)) % 1);
          return (
            <g key={`p${i}`}>
              <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.16} fill={tone.wallTop} opacity={0.55} />
              <ellipse cx={cx} cy={cy} rx={rx * 0.9} ry={rx * 0.12} fill={tone.accent} opacity={0.12} />
              <ellipse cx={cx + rx * 0.2} cy={cy} rx={10 + rp * rx * 0.5} ry={(2 + rp * rx * 0.08)} fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={(1 - rp) * 0.35} />
            </g>
          );
        })}
      </g>}
      <rect x={X0} y={HZ - 3} width={XW} height={7} fill="#000" opacity={0.22} />
      <rect x={X0} y={HZ + 4} width={XW} height={6} fill="#FFFFFF" opacity={0.07} />
      {/* pantulan cahaya memanjang di lantai mengkilap */}
      <Blur s={24}>
        {lights.map((l, i) => <ellipse key={i} cx={l.x} cy={HZ + (l.y ?? 260)} rx={l.w ?? 110} ry={300} fill={l.c ?? tone.light} opacity={(l.op ?? 0.3) * (0.9 + 0.1 * Math.sin(t * 0.07 + i))} />)}
      </Blur>
      {furn}
      {fg}
    </g>
  );
};
// garis cahaya/bokeh lembut (ref_2)
const Bokeh: React.FC<{t: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; c: string; c2?: string; op?: number; seed?: number}> = ({t, n = 16, x0 = -600, x1 = 1700, y0 = 0, y1 = 900, c, c2, op = 0.14, seed = 0}) => (
  <g>{Array.from({length: n}).map((_, i) => (
    <circle key={i} cx={x0 + rnd(i + seed) * (x1 - x0)} cy={y0 + rnd(i * 3 + seed) * (y1 - y0) + Math.sin(t * 0.02 + i) * 12} r={18 + rnd(i * 7 + seed) * 46}
      fill={i % 2 && c2 ? c2 : c} opacity={op * (0.7 + 0.3 * Math.sin(t * 0.05 + i * 1.3))} />
  ))}</g>
);
// untaian lampu (string lights) melengkung di antara dua titik
const StringLightsCs: React.FC<{t: number; x0: number; x1: number; y: number; sag: number; n?: number; c?: string}> = ({t, x0, x1, y, sag, n = 16, c = '#FFD27A'}) => (
  <g>
    <path d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}`} stroke="#2A1E1A" strokeWidth={3} fill="none" />
    {Array.from({length: n}).map((_, i) => {
      const u = (i + 0.5) / n, x = x0 + (x1 - x0) * u, yy = y + 4 * sag * u * (1 - u) + 10;
      const tw = 0.75 + 0.25 * Math.sin(t * 0.11 + i * 1.9);
      return <g key={i}><circle cx={x} cy={yy} r={22} fill={c} opacity={0.16 * tw} /><ellipse cx={x} cy={yy} rx={6} ry={8} fill={c} opacity={0.6 + 0.4 * tw} /></g>;
    })}
  </g>
);

// meja seserahan (kaca + kayu, 3 nampan berhias) di depan sofa — set piece terpisah supaya bisa di DEPAN siluet tamu
export const SeserahanTableCs: React.FC<{tone: PTone}> = ({tone}) => {
  const wood = mix('#7A4A2A', tone.wallBot, 0.2);
  return (
    <Refl op={0.3}>
        {/* meja seserahan (kaca + kayu) di depan sofa */}
        <g transform="translate(540,0)">
          <rect x={-190} y={1176} width={380} height={18} rx={6} fill={mix('#CFE4EE', tone.wallTop, 0.3)} opacity={0.85} stroke={OUT} strokeWidth={3} />
          <rect x={-170} y={1194} width={340} height={12} fill={wood} />
          {[-160, 150].map((x) => <rect key={x} x={x} y={1200} width={12} height={50} fill={wood} />)}
          {/* nampan seserahan kecil berhias */}
          {[-110, 0, 110].map((x, i) => <g key={x} transform={`translate(${x},1174)`}>
            <ellipse cx={0} cy={0} rx={48} ry={10} fill="#D9B15A" stroke="#8A6A2A" strokeWidth={2} />
            {i === 0 && <g><rect x={-26} y={-44} width={52} height={40} rx={6} fill="#C2185B" /><rect x={-4} y={-44} width={8} height={40} fill="#F2D06A" /><path d="M -12 -48 Q 0 -60 12 -48" stroke="#F2D06A" strokeWidth={4} fill="none" /></g>}
            {i === 1 && <g>{[[-14, -12], [12, -14], [0, -30]].map(([a, b], j) => <circle key={j} cx={a} cy={b} r={14} fill={['#FF8A3A', '#E8454A', '#F2D06A'][j]} />)}<path d="M 0 -44 L 4 -54" stroke="#3F7F5A" strokeWidth={3} /></g>}
            {i === 2 && <g><path d="M -26 -6 L -20 -52 L 20 -52 L 26 -6 Z" fill="#F4EEDC" stroke="#C9B07A" strokeWidth={2} /><path d="M -20 -40 L 20 -40" stroke="#C9B07A" strokeWidth={3} strokeDasharray="4 3" /></g>}
          </g>)}
        </g>
    </Refl>
  );
};

/* ======================= ONE SHOT ZOOM IN: RUANG TAMU LAMARAN SORE ======================= */
// sofa panjang krem (tamu duduk di tengah), meja seserahan di depan, lampu hias meja kiri-kanan + lampu gantung rotan, jendela berkorden tipis
// dengan sinar sore miring, lukisan pemandangan, keramik besar mengkilap.
export const PlaceLamaranCs: React.FC<PP & {table?: boolean}> = ({tone, t, table = true}) => {
  const fabric = mix('#F4E6CE', tone.wallBot, 0.25), fabricD = mix('#D9C4A2', tone.wallBot, 0.3), wood = mix('#7A4A2A', tone.wallBot, 0.2);
  return (
    <Base tone={tone} t={t} floor="tile" lights={[{x: 150, w: 90, op: 0.35}, {x: 930, w: 90, op: 0.35}, {x: -120, w: 200, c: '#FFF1D6', op: 0.22}, {x: 540, w: 260, c: tone.accent, op: 0.12}]}
      wall={<g>
        {/* lis atas + panel wainscot */}
        <rect x={X0} y={150} width={XW} height={20} fill={mix(tone.wallTop, '#FFFFFF', 0.25)} />
        <rect x={X0} y={960} width={XW} height={290} fill={mix(tone.wallBot, '#000', 0.08)} />
        <rect x={X0} y={952} width={XW} height={14} fill={mix(tone.wallBot, '#FFFFFF', 0.25)} />
        {Array.from({length: 14}).map((_, i) => <rect key={i} x={X0 + 40 + i * 210} y={1000} width={170} height={210} rx={6} fill="none" stroke={mix(tone.wallBot, '#000', 0.18)} strokeWidth={4} />)}
        {/* jendela kiri + korden tipis + sinar sore */}
        <g transform="translate(-360,0)">
          <rect x={0} y={380} width={330} height={520} rx={6} fill={mix('#FFF3DA', tone.wallTop, 0.25)} stroke={wood} strokeWidth={14} />
          <rect x={160} y={380} width={10} height={520} fill={wood} /><rect x={0} y={630} width={330} height={10} fill={wood} />
          {[0, 1].map((s) => <path key={s} d={s ? `M 330 360 Q ${300 + Math.sin(t * 0.03) * 6} 640 320 930 L 360 930 L 370 360 Z` : `M 0 360 Q ${30 + Math.sin(t * 0.03 + 1) * 6} 640 10 930 L -30 930 L -40 360 Z`}
            fill="#FFFFFF" opacity={0.55} />)}
        </g>
        <path d="M -60 400 L 360 400 L 1100 1250 L 420 1250 Z" fill="#FFF1D6" opacity={0.12 + 0.03 * Math.sin(t * 0.02)} />
        {/* lukisan pemandangan di atas sofa */}
        <g transform="translate(540,560)">
          <rect x={-190} y={-110} width={380} height={220} rx={6} fill={wood} />
          <rect x={-172} y={-92} width={344} height={184} fill={mix('#BFD8E8', tone.wallTop, 0.35)} />
          <path d="M -172 60 L -80 -20 L 0 40 L 90 -40 L 172 40 L 172 92 L -172 92 Z" fill={mix('#6E9A7A', tone.wallBot, 0.35)} />
          <circle cx={110} cy={-46} r={22} fill="#FFE6A8" />
        </g>
        {/* lampu dinding hias kiri-kanan */}
        {[220, 860].map((x, i) => <g key={x}>
          <Glow x={x} y={700} r={200} c={tone.light} op={0.45} />
          <rect x={x - 6} y={680} width={12} height={40} fill="#C9A14A" />
          <path d={`M ${x - 36} 650 L ${x + 36} 650 L ${x + 26} 700 L ${x - 26} 700 Z`} fill={mix('#FFF1C8', tone.light, 0.4)} stroke="#C9A14A" strokeWidth={3} opacity={0.95 + 0.05 * Math.sin(t * 0.2 + i)} />
        </g>)}
        {/* lampu gantung rotan di atas */}
        <g transform={`translate(540,0) rotate(${Math.sin(t * 0.03) * 1.2})`}>
          <path d="M 0 -800 L 0 120" stroke="#3A2A1E" strokeWidth={4} />
          <Glow x={0} y={190} r={240} c={tone.light} op={0.5} />
          <path d="M -90 190 Q -90 110 0 110 Q 90 110 90 190 Z" fill={mix('#C99A5A', tone.wallBot, 0.2)} stroke="#7A5428" strokeWidth={4} />
          {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${-80 + i * 27} 186 Q ${-60 + i * 20} 130 0 114`} stroke="#7A5428" strokeWidth={2.5} fill="none" opacity={0.7} />)}
          <ellipse cx={0} cy={192} rx={60} ry={10} fill="#FFF4D0" />
        </g>
      </g>}
      furn={<Refl op={0.32}>
        {/* meja samping + lampu meja hias */}
        {[150, 930].map((x) => <g key={x}>
          <rect x={x - 60} y={1110} width={120} height={140} rx={6} fill={wood} stroke={OUT} strokeWidth={3} />
          <rect x={x - 48} y={1140} width={96} height={10} fill="#000" opacity={0.2} />
          <ellipse cx={x} cy={1104} rx={30} ry={8} fill="#C9A14A" /><path d={`M ${x - 18} 1102 Q ${x} 1040 ${x + 18} 1102 Z`} fill="#E8D8C0" />
        </g>)}
        {/* sofa panjang krem */}
        <rect x={250} y={930} width={580} height={190} rx={40} fill={fabricD} stroke={OUT} strokeWidth={4} />
        {[0, 1, 2].map((i) => <rect key={i} x={272 + i * 182} y={960} width={170} height={140} rx={28} fill={fabric} />)}
        <rect x={210} y={1020} width={90} height={160} rx={34} fill={fabricD} stroke={OUT} strokeWidth={4} />
        <rect x={780} y={1020} width={90} height={160} rx={34} fill={fabricD} stroke={OUT} strokeWidth={4} />
        <rect x={250} y={1100} width={580} height={70} rx={20} fill={fabric} stroke={OUT} strokeWidth={4} />
        {[0, 1, 2].map((i) => <line key={i} x1={252 + (i + 1) * 193} y1={1106} x2={252 + (i + 1) * 193} y2={1164} stroke={fabricD} strokeWidth={4} opacity={i < 2 ? 1 : 0} />)}
        {[230, 850].map((x) => <rect key={x} x={x - 10} y={1170} width={20} height={80} fill={wood} />)}
        {/* bantal hias batik */}
        {[330, 760].map((x, i) => <g key={x} transform={`translate(${x},1060) rotate(${i ? 8 : -8})`}>
          <rect x={-50} y={-44} width={100} height={88} rx={18} fill={mix('#B5532A', tone.wallBot, 0.15)} />
          {[-24, 0, 24].map((d) => <circle key={d} cx={d} cy={0} r={9} fill="none" stroke="#F2D06A" strokeWidth={3} />)}
        </g>)}
        {/* tanaman pot sudut kanan */}
        <g transform="translate(1180,1250)">
          <path d="M -50 0 L -60 -110 L 60 -110 L 50 0 Z" fill={mix('#D8C8B0', tone.wallBot, 0.2)} stroke={OUT} strokeWidth={3} />
          {[-60, -25, 10, 45].map((a, i) => <path key={i} d={`M 0 -110 Q ${a} -230 ${a * 1.6} -330`} stroke="#3F7F5A" strokeWidth={12} fill="none" strokeLinecap="round" />)}
          {[-90, -40, 20, 70].map((a, i) => <ellipse key={i} cx={a} cy={-300 + i * 10} rx={36} ry={16} fill="#4F9A6A" transform={`rotate(${a * 0.6},${a},${-300 + i * 10})`} />)}
        </g>
      </Refl>}
      fg={table ? <SeserahanTableCs tone={tone} /> : null}
    />
  );
};

/* ======================= ONE SHOT ZOOM OUT: KAMAR PASANGAN MALAM ======================= */
// kasur dobel (sandaran kiri), foto pernikahan di dinding, nakas + lampu tidur, jendela bulan berkorden, lantai kayu mengkilap, karpet.
export const BED_TOP = HZ - 170;
const DoubleBed: React.FC<{tone: PTone; x0: number; x1: number; t: number; blanket?: string}> = ({tone, x0, x1, t, blanket}) => {
  const wood = mix('#5A3A2A', tone.wallBot, 0.25), sheet = mix('#F0EEF6', tone.wallTop, 0.25), bl = blanket ?? mix('#7A6AB8', tone.wallBot, 0.2);
  return (
    <g>
      <rect x={x0 - 30} y={BED_TOP - 260} width={46} height={260 + 170} rx={14} fill={wood} stroke={OUT} strokeWidth={4} />
      <rect x={x0 - 20} y={BED_TOP - 240} width={26} height={200} rx={8} fill={mix(wood, '#FFFFFF', 0.12)} />
      <rect x={x0} y={BED_TOP + 40} width={x1 - x0} height={70} rx={8} fill={wood} stroke={OUT} strokeWidth={4} />
      <rect x={x0} y={BED_TOP} width={x1 - x0} height={48} rx={14} fill={sheet} stroke={OUT} strokeWidth={3} />
      <path d={`M ${x0 + 220} ${BED_TOP - 6} Q ${(x0 + x1) / 2 + 60} ${BED_TOP - 16 + Math.sin(t * 0.04) * 2} ${x1 + 6} ${BED_TOP - 2} L ${x1 + 14} ${BED_TOP + 70} L ${x0 + 210} ${BED_TOP + 64} Z`} fill={bl} stroke={OUT} strokeWidth={3} />
      <path d={`M ${x0 + 240} ${BED_TOP + 20} L ${x1} ${BED_TOP + 22}`} stroke="#FFFFFF" strokeWidth={3} opacity={0.2} />
      <ellipse cx={x0 + 80} cy={BED_TOP - 8} rx={72} ry={22} fill="#FFFFFF" opacity={0.92} />
      {[x0 + 16, x1 - 20].map((x) => <rect key={x} x={x} y={BED_TOP + 108} width={18} height={62} fill={wood} />)}
    </g>
  );
};
const Nightstand: React.FC<{x: number; tone: PTone; lamp?: number}> = ({x, tone, lamp = 1}) => {
  const wood = mix('#6E4A32', tone.wallBot, 0.25);
  return (
    <g>
      <Glow x={x} y={HZ - 270} r={190} c={tone.light} op={0.4 * lamp} />
      <rect x={x - 62} y={HZ - 150} width={124} height={150} rx={6} fill={wood} stroke={OUT} strokeWidth={3} />
      <rect x={x - 50} y={HZ - 118} width={100} height={44} rx={4} fill="#000" opacity={0.18} /><circle cx={x} cy={HZ - 96} r={5} fill="#C9A14A" />
      <rect x={x - 8} y={HZ - 210} width={16} height={60} fill="#C9A14A" />
      <path d={`M ${x - 40} ${HZ - 205} L ${x + 40} ${HZ - 205} L ${x + 28} ${HZ - 260} L ${x - 28} ${HZ - 260} Z`} fill={lamp > 0.5 ? mix('#FFE8B8', tone.light, 0.3) : '#6A6070'} stroke="#8A6A3A" strokeWidth={3} />
      <rect x={x + 20} y={HZ - 186} width={22} height={36} rx={4} fill="#BFD8F0" opacity={0.6} />
    </g>
  );
};
export const PlaceKamarCs: React.FC<PP & {photo?: React.ReactNode}> = ({tone, t, photo}) => (
  <Base tone={tone} t={t} floor="wood" lights={[{x: 40, w: 100, op: 0.4}, {x: 960, w: 160, c: '#C9D6FF', op: 0.18}, {x: 540, w: 240, c: tone.accent, op: 0.1}]}
    wall={<g>
      {Array.from({length: 22}).map((_, i) => <rect key={i} x={X0 + i * 132} y={180} width={3} height={HZ - 180} fill="#000" opacity={0.12} />)}
      <rect x={X0} y={170} width={XW} height={12} fill={mix(tone.wallTop, '#FFFFFF', 0.12)} />
      <Bokeh t={t} n={10} y0={200} y1={700} c={tone.light} c2={tone.accent} op={0.06} />
      {/* jendela bulan berkorden (kanan) */}
      <g transform="translate(860,0)">
        <Glow x={140} y={560} r={330} c="#C9D6FF" op={0.22} />
        <rect x={20} y={360} width={250} height={420} rx={10} fill={mix(tone.wallTop, '#000', 0.55)} stroke={mix('#3A2A22', tone.wallBot, 0.3)} strokeWidth={12} />
        <circle cx={190} cy={450} r={38} fill="#F4F1DA" /><circle cx={205} cy={440} r={33} fill={mix(tone.wallTop, '#000', 0.55)} />
        {Array.from({length: 7}).map((_, i) => <circle key={i} cx={40 + rnd(i) * 210} cy={380 + rnd(i + 5) * 380} r={2.5} fill="#FFFFFF" opacity={0.4 + 0.4 * Math.sin(t * 0.1 + i)} />)}
        <rect x={140} y={360} width={8} height={420} fill={mix('#3A2A22', tone.wallBot, 0.3)} />
        <path d={`M -20 330 Q ${10 + Math.sin(t * 0.025) * 5} 580 -10 830 L -50 830 L -50 330 Z`} fill={mix(tone.accent, tone.wallBot, 0.65)} />
        <path d={`M 310 330 Q ${282 + Math.sin(t * 0.025 + 1) * 5} 580 300 830 L 340 830 L 340 330 Z`} fill={mix(tone.accent, tone.wallBot, 0.65)} />
        <rect x={-60} y={318} width={410} height={14} rx={6} fill="#2A2230" />
      </g>
      {/* slot foto pernikahan di atas kasur (ilustrasi WeddingPhotoCs) */}
      <g transform="translate(560,560)">{photo}</g>
    </g>}
    furn={<Refl op={0.3}>
      <Nightstand x={40} tone={tone} />
      <DoubleBed tone={tone} x0={160} x1={900} t={t} />
    </Refl>}
    fg={<g>
      <ellipse cx={560} cy={HZ + 120} rx={520} ry={60} fill={mix(tone.accent, tone.floorTop, 0.7)} opacity={0.45} />
    </g>}
  />
);

/* ======================= FASE 1: KAMAR PANGGUNG SAMPING (ala ref-1) ======================= */
// lemari kiri, jendela bulan bundar di dinding belakang, kasur tengah (sandaran kiri), pintu KAMAR MANDI kayu panel di kanan + saklar lampu,
// garis cahaya kuning di bawah pintu. Lampu gantung = elemen (PendantLampCs) di (540, 0).
export const DOOR_X = 900;
export const SWITCH_POS = {x: 838, y: 870};
export const PlaceStageCs: React.FC<PP & {doorOpen?: number; doorLight?: number}> = ({tone, t, doorOpen = 0, doorLight = 0.5}) => {
  const wood = mix('#6A4A34', tone.wallBot, 0.3);
  return (
    <Base tone={tone} t={t} floor="wood" lights={[{x: 540, w: 160, op: 0.32}, {x: DOOR_X + 90, w: 90, c: '#FFD86A', op: 0.25 * doorLight + 0.08}, {x: 540, y: 120, w: 300, c: tone.accent, op: 0.1}]}
      wall={<g>
        {/* langit-langit potongan panggung */}
        <rect x={X0} y={Y0} width={XW} height={-Y0 + 60} fill={mix(tone.wallTop, '#000', 0.35)} />
        <rect x={X0} y={52} width={XW} height={12} fill={mix(tone.wallTop, '#FFFFFF', 0.1)} />
        {/* wallpaper motif titik lembut */}
        {Array.from({length: 90}).map((_, i) => <circle key={i} cx={X0 + 60 + (i % 18) * 160 + (Math.floor(i / 18) % 2) * 80} cy={140 + Math.floor(i / 18) * 200} r={5} fill="#FFFFFF" opacity={0.05} />)}
        {/* jendela bulan bundar */}
        <Glow x={560} y={560} r={330} c={tone.light} op={0.35} />
        <circle cx={560} cy={560} r={150} fill={mix(tone.wallTop, '#000', 0.55)} stroke={wood} strokeWidth={16} />
        <circle cx={600} cy={520} r={56} fill="#FFF1C0" /><circle cx={622} cy={506} r={48} fill={mix(tone.wallTop, '#000', 0.55)} />
        {Array.from({length: 6}).map((_, i) => <circle key={i} cx={460 + rnd(i) * 200} cy={460 + rnd(i + 4) * 200} r={2.5} fill="#FFFFFF" opacity={0.5 + 0.4 * Math.sin(t * 0.12 + i)} />)}
        <path d="M 410 560 L 710 560 M 560 410 L 560 710" stroke={wood} strokeWidth={8} />
        {/* saklar lampu dekat pintu */}
        <rect x={SWITCH_POS.x - 20} y={SWITCH_POS.y - 30} width={40} height={60} rx={6} fill="#EDE8DC" stroke="#9A948A" strokeWidth={2} />
        <rect x={SWITCH_POS.x - 7} y={SWITCH_POS.y - 14} width={14} height={28} rx={4} fill="#CFC8BA" />
      </g>}
      furn={<Refl op={0.3}>
        {/* lemari kiri */}
        <g transform="translate(-200,0)">
          <rect x={0} y={560} width={300} height={690} rx={8} fill={wood} stroke={OUT} strokeWidth={4} />
          <rect x={14} y={580} width={130} height={600} rx={6} fill={mix(wood, '#FFFFFF', 0.08)} /><rect x={156} y={580} width={130} height={600} rx={6} fill={mix(wood, '#FFFFFF', 0.08)} />
          <rect x={128} y={840} width={8} height={70} rx={4} fill="#C9A14A" /><rect x={164} y={840} width={8} height={70} rx={4} fill="#C9A14A" />
          <rect x={-10} y={540} width={320} height={24} rx={6} fill={mix(wood, '#000', 0.2)} />
          <rect x={30} y={500} width={90} height={40} rx={6} fill={mix('#B48CFF', tone.wallBot, 0.5)} /><rect x={140} y={510} width={70} height={30} rx={6} fill={mix('#FFB86B', tone.wallBot, 0.55)} />
        </g>
        <DoubleBed tone={tone} x0={250} x1={760} t={t} blanket={mix('#6A5AA8', tone.wallBot, 0.25)} />
        {/* pintu kamar mandi kayu panel + kusen */}
        <g transform={`translate(${DOOR_X},0)`}>
          <rect x={-14} y={560} width={208} height={690} fill={mix(wood, '#000', 0.25)} />
          <rect x={0} y={576} width={180} height={674} fill="#3A3048" />
          <g opacity={doorLight}><rect x={0} y={576} width={180 * doorOpen + 4} height={674} fill="#FFE8A0" opacity={0.8} /></g>
          <g transform={`translate(${180 * doorOpen},0) scale(${1 - doorOpen * 0.85},1)`}>
            <rect x={0} y={576} width={180} height={674} fill={mix('#8A5A3A', tone.wallBot, 0.3)} stroke={OUT} strokeWidth={4} />
            {[[18, 600, 144, 250], [18, 880, 144, 320]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={6} fill="none" stroke={mix('#5A3A22', tone.wallBot, 0.3)} strokeWidth={5} />)}
            <circle cx={156} cy={920} r={10} fill="#C9A14A" />
          </g>
          <rect x={0} y={1240} width={180} height={8} fill="#FFD86A" opacity={doorLight * (0.7 + 0.3 * Math.sin(t * 0.3))} />
        </g>
      </Refl>}
    />
  );
};

/* ======================= FASE 2: RUANG MAKAN + DAPUR MALAM (ala ruangan ref_2) ======================= */
// kiri: jendela kota malam (bokeh) + lampu gantung kubah di atas meja makan (meja = elemen DiningTableCs di x≈420),
// tengah-kanan: dinding cermin (elemen), meja dapur + rak piring + lemari atas + kompor listrik tertutup, string lights di atas;
// paling kanan (x 1420-1800): pintu kamar mandi terbuka sedikit (beat 14 panggung terbagi).
export const PlaceDapurCs: React.FC<PP & {bathLight?: number}> = ({tone, t, bathLight = 0.6}) => {
  const cab = mix('#E8D8BE', tone.wallBot, 0.45), cabD = mix('#B89A74', tone.wallBot, 0.45), wood = mix('#6E4226', tone.wallBot, 0.25);
  return (
    <Base tone={tone} t={t} floor="check" lights={[{x: 420, w: 150, op: 0.38}, {x: -180, w: 160, c: '#9FB4FF', op: 0.16}, {x: 1000, w: 220, c: tone.accent, op: 0.14}, {x: 1600, w: 100, c: '#BFE8FF', op: 0.2 * bathLight}]}
      wall={<g>
        <rect x={X0} y={Y0} width={XW} height={-Y0 + 40} fill={mix(tone.wallTop, '#000', 0.3)} />
        {/* jendela kota malam */}
        <g transform="translate(-380,360)">
          <rect x={0} y={0} width={420} height={520} rx={8} fill="#0C1430" stroke={wood} strokeWidth={14} />
          {Array.from({length: 8}).map((_, i) => <rect key={i} x={10 + i * 52} y={260 - rnd(i) * 160} width={44} height={300} fill="#18224A" />)}
          {Array.from({length: 30}).map((_, i) => <rect key={`w${i}`} x={18 + (i % 8) * 52} y={300 - rnd(i % 8) * 150 + Math.floor(i / 8) * 40} width={10} height={14} fill="#FFD27A" opacity={rnd(i * 5) > 0.45 ? 0.85 : 0.15} />)}
          <Bokeh t={t} n={9} x0={20} x1={400} y0={60} y1={480} c="#FFD27A" c2="#FF8A5A" op={0.2} seed={4} />
          <rect x={205} y={0} width={10} height={520} fill={wood} />
        </g>
        {/* string lights */}
        <StringLightsCs t={t} x0={-500} x1={600} y={150} sag={46} n={14} />
        <StringLightsCs t={t + 30} x0={560} x1={1480} y={140} sag={40} n={12} />
        {/* lampu gantung kubah di atas meja makan */}
        <g transform={`translate(420,0) rotate(${Math.sin(t * 0.03) * 1})`}>
          <path d="M 0 -800 L 0 300" stroke="#2A1E1A" strokeWidth={4} />
          <Glow x={0} y={380} r={260} c={tone.light} op={0.5} />
          <path d="M -80 360 Q -80 290 0 290 Q 80 290 80 360 Z" fill={mix('#2E3A2E', tone.wallBot, 0.3)} stroke={OUT} strokeWidth={3} />
          <ellipse cx={0} cy={362} rx={58} ry={10} fill="#FFF0C0" />
          <path d="M -120 370 L -260 1250 L 260 1250 L 120 370 Z" fill={tone.light} opacity={0.06} />
        </g>
        {/* backsplash ubin dapur */}
        <rect x={600} y={640} width={860} height={360} fill={mix('#F4EEE2', tone.wallBot, 0.55)} />
        {Array.from({length: 54}).map((_, i) => <rect key={i} x={600 + (i % 18) * 48 + (Math.floor(i / 18) % 2) * 24} y={640 + Math.floor(i / 18) * 120} width={46} height={118} fill="none" stroke="#000" strokeOpacity={0.08} strokeWidth={2} />)}
        {/* lemari atas */}
        {[0, 1, 2, 3].map((i) => <g key={i}>
          <rect x={620 + i * 205} y={300} width={195} height={300} rx={6} fill={cab} stroke={OUT} strokeWidth={3} />
          <rect x={638 + i * 205} y={318} width={159} height={264} rx={4} fill="none" stroke={cabD} strokeWidth={3} />
          <rect x={i % 2 ? 640 + i * 205 : 776 + i * 205} y={540} width={8} height={30} rx={4} fill="#9A8A6A" />
        </g>)}
        {/* pintu kamar mandi kanan (terbuka sedikit) */}
        <g transform="translate(1480,0)">
          <rect x={-14} y={560} width={300} height={690} fill={mix(wood, '#000', 0.3)} />
          <rect x={0} y={576} width={272} height={674} fill={mix('#9FC8D8', tone.wallTop, 0.55)} opacity={0.4 + 0.6 * bathLight} />
          {Array.from({length: 40}).map((_, i) => <rect key={i} x={(i % 5) * 54} y={576 + Math.floor(i / 5) * 84} width={54} height={84} fill="none" stroke="#FFFFFF" strokeOpacity={0.15} strokeWidth={2} />)}
          <g transform="translate(272,0) scale(0.35,1)"><rect x={-272} y={576} width={272} height={674} fill={mix('#8A5A3A', tone.wallBot, 0.3)} stroke={OUT} strokeWidth={4} /></g>
        </g>
      </g>}
      furn={<Refl op={0.32}>
        {/* meja dapur bawah + wastafel + rak piring */}
        <rect x={600} y={1000} width={860} height={30} rx={6} fill={mix('#D8D2C6', tone.wallBot, 0.4)} stroke={OUT} strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => <g key={i}>
          <rect x={612 + i * 210} y={1030} width={200} height={220} rx={4} fill={cabD} stroke={OUT} strokeWidth={3} />
          <rect x={700 + i * 210} y={1060} width={24} height={8} rx={4} fill="#5A4A3A" />
        </g>)}
        <path d="M 980 1000 Q 980 940 1030 940 L 1030 960" stroke="#B9C2CE" strokeWidth={10} fill="none" strokeLinecap="round" />
        <g transform="translate(1260,1000)">
          <rect x={-110} y={-12} width={220} height={12} rx={4} fill="#9AA4B2" />
          {Array.from({length: 6}).map((_, i) => <g key={i}><path d={`M ${-90 + i * 34} -12 L ${-90 + i * 34} -110`} stroke="#9AA4B2" strokeWidth={4} />
            <ellipse cx={-76 + i * 34} cy={-62} rx={10} ry={52} fill={i % 2 ? '#F4F1EA' : mix('#9FD3E8', tone.wallBot, 0.3)} stroke="#B9B4AA" strokeWidth={2} /></g>)}
        </g>
        <g transform="translate(760,1000)">
          <rect x={-40} y={-90} width={80} height={90} rx={10} fill={mix('#E8454A', tone.wallBot, 0.3)} />
          <rect x={-44} y={-100} width={88} height={14} rx={7} fill={mix('#C22A30', tone.wallBot, 0.3)} />
        </g>
      </Refl>}
    />
  );
};

/* ======================= FASE 3: TERAS BELAKANG SENJA (lantai basah habis hujan) ======================= */
// atap kayu (balok) + tetesan dari tepi atap, dinding rumah + pintu kaca geser (cahaya dalam rumah hangat) di kiri, lampu teras dinding,
// pagar kayu rendah + taman siluet + langit senja teal-ungu di kanan, tanaman pot & tanaman gantung, genangan memantulkan langit & lampu.
export const LANTERN_POS = {x: 430, y: 560};
export const PlaceTerasCs: React.FC<PP> = ({tone, t}) => {
  const beam = mix('#4A3424', tone.wallBot, 0.35), wallH = mix('#C9B8A0', tone.wallBot, 0.55);
  const id = useSid('sky');
  return (
    <Base tone={tone} t={t} floor="wet" lights={[{x: LANTERN_POS.x, w: 120, op: 0.42}, {x: -120, w: 200, c: '#FFC27A', op: 0.3}, {x: 900, w: 260, c: tone.accent, op: 0.14}]}
      wall={<g>
        {/* langit senja (di balik pagar kanan) */}
        <defs><linearGradient id={id} x1="0" y1="100" x2="0" y2="1250" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={mix(tone.wallTop, '#0A1430', 0.3)} /><stop offset="0.6" stopColor={tone.wallBot} /><stop offset="1" stopColor={mix(tone.light, tone.wallBot, 0.55)} />
        </linearGradient></defs>
        <rect x={560} y={100} width={1500} height={1150} fill={`url(#${id})`} />
        {Array.from({length: 4}).map((_, i) => <ellipse key={i} cx={700 + i * 330 + Math.sin(t * 0.004 + i) * 30} cy={330 + rnd(i) * 200} rx={180} ry={36} fill="#FFFFFF" opacity={0.08} />)}
        <circle cx={1260} cy={760} r={60} fill={tone.light} opacity={0.35} />
        {/* siluet pepohonan taman */}
        {Array.from({length: 9}).map((_, i) => <ellipse key={i} cx={600 + i * 170} cy={1030 - rnd(i) * 90} rx={110 + rnd(i + 2) * 60} ry={120 + rnd(i + 3) * 60} fill={mix(tone.wallBot, '#000', 0.55)} />)}
        {/* dinding rumah + pintu kaca geser */}
        <rect x={X0} y={100} width={1460} height={1150} fill={wallH} />
        <rect x={X0} y={100} width={1460} height={1150} fill={tone.wallBot} opacity={0.35} />
        <g transform="translate(-420,420)">
          <rect x={0} y={0} width={480} height={830} fill="#2A2018" />
          <rect x={14} y={14} width={220} height={816} fill="#FFC27A" opacity={0.55} /><rect x={246} y={14} width={220} height={816} fill="#FFC27A" opacity={0.4} />
          <Bokeh t={t} n={6} x0={20} x1={460} y0={60} y1={600} c="#FFE0A0" op={0.25} seed={8} />
          <rect x={232} y={0} width={14} height={830} fill="#2A2018" />
          <rect x={30} y={30} width={40} height={780} fill="#FFFFFF" opacity={0.12} />
        </g>
        {/* lampu teras dinding */}
        <g transform={`translate(${LANTERN_POS.x},${LANTERN_POS.y})`}>
          <Glow x={0} y={20} r={260} c={tone.light} op={0.55} />
          <rect x={-8} y={-70} width={16} height={30} fill="#2A2018" />
          <path d="M -34 -40 L 34 -40 L 28 60 L -28 60 Z" fill="#FFE6B0" stroke="#2A2018" strokeWidth={6} />
          <path d="M -40 -46 L 40 -46 L 0 -76 Z" fill="#2A2018" /><rect x={-30} y={58} width={60} height={10} fill="#2A2018" />
        </g>
        {/* tiang + atap balok */}
        <rect x={X0} y={Y0} width={XW} height={-Y0 + 110} fill={beam} />
        {Array.from({length: 14}).map((_, i) => <rect key={i} x={X0 + i * 220} y={60} width={40} height={60} fill={mix(beam, '#000', 0.25)} />)}
        <rect x={X0} y={110} width={XW} height={14} fill={mix(beam, '#000', 0.3)} />
        {[560, 1660].map((x) => <rect key={x} x={x - 24} y={110} width={48} height={1140} fill={beam} stroke={OUT} strokeWidth={3} />)}
        {/* tetesan air dari tepi atap */}
        {Array.from({length: 12}).map((_, i) => {
          const x = 600 + i * 95 + rnd(i) * 40, ph = ((t * 0.02 + rnd(i + 2)) % 1);
          return <ellipse key={i} cx={x} cy={128 + ph * 1110} rx={3} ry={9} fill="#BFE8FF" opacity={0.5 * (1 - ph * 0.6)} />;
        })}
        {/* tanaman gantung */}
        <g transform={`translate(800,124) rotate(${Math.sin(t * 0.04) * 3})`}>
          <path d="M 0 0 L 0 140" stroke="#2A2018" strokeWidth={3} />
          <path d="M -36 140 L 36 140 L 26 190 L -26 190 Z" fill={mix('#B86A3A', tone.wallBot, 0.3)} />
          {[-40, -14, 14, 40].map((x, i) => <path key={i} d={`M ${x * 0.5} 150 Q ${x} 220 ${x * 1.2} ${280 + i * 20}`} stroke="#3F8F6A" strokeWidth={7} fill="none" strokeLinecap="round" />)}
        </g>
      </g>}
      furn={<Refl op={0.4} wet>
        {/* pagar kayu rendah */}
        {Array.from({length: 12}).map((_, i) => <rect key={i} x={600 + i * 100} y={1020} width={22} height={230} fill={beam} />)}
        <rect x={580} y={1040} width={1300} height={20} fill={beam} /><rect x={580} y={1150} width={1300} height={18} fill={beam} />
        {/* tanaman pot */}
        {[[60, 1.1], [1000, 0.9], [-260, 1]].map(([x, s], i) => (
          <g key={i} transform={`translate(${x},1250) scale(${s})`}>
            <path d="M -60 0 L -72 -130 L 72 -130 L 60 0 Z" fill={mix(['#C9763A', '#3A4A5A', '#B8A88A'][i], tone.wallBot, 0.3)} stroke={OUT} strokeWidth={3} />
            {i === 0 ? Array.from({length: 6}).map((_, j) => <path key={j} d={`M 0 -130 Q ${(j - 2.5) * 40} -260 ${(j - 2.5) * 70} ${-300 - rnd(j) * 60}`} stroke="#4F9A6A" strokeWidth={10} fill="none" strokeLinecap="round" />)
              : i === 1 ? Array.from({length: 5}).map((_, j) => <path key={j} d={`M ${(j - 2) * 14} -130 L ${(j - 2) * 22} ${-300 - rnd(j + 4) * 80} L ${(j - 2) * 14 + 10} -130 Z`} fill="#3F7F5A" />)
              : Array.from({length: 4}).map((_, j) => <ellipse key={j} cx={(j - 1.5) * 40} cy={-200 - (j % 2) * 40} rx={50} ry={30} fill="#4F9A6A" transform={`rotate(${(j - 1.5) * 30},${(j - 1.5) * 40},${-200 - (j % 2) * 40})`} />)}
          </g>
        ))}
      </Refl>}
    />
  );
};

/* ======================= PENUTUP: RUANG KELUARGA MALAM SEPI ======================= */
// sofa panjang biru tua kosong (kiri-tengah), rak dinding papan (bingkai kosong = elemen EmptyFramesCs di atas papan SHELF), karpet,
// meja samping + mug, lampu berdiri = elemen (FloorLampCs) — satu-satunya cahaya hangat. Jendela = elemen WindowPromiseCs di dinding kiri.
export const SHELF = {x: 800, y: 760, w: 420};
export const PlaceKeluargaCs: React.FC<PP & {lamp?: number}> = ({tone, t, lamp = 1}) => {
  const sofa = mix('#3A4A7A', tone.wallBot, 0.35), sofaD = mix('#26325A', tone.wallBot, 0.35), wood = mix('#5A3A26', tone.wallBot, 0.35);
  return (
    <Base tone={tone} t={t} floor="wood" lights={[{x: 1000, w: 130, c: '#FFB648', op: 0.38 * lamp}, {x: 220, w: 160, c: '#9FB4FF', op: 0.14}]}
      wall={<g>
        {Array.from({length: 16}).map((_, i) => <rect key={i} x={X0 + i * 190} y={160} width={180} height={HZ - 360} rx={4} fill="none" stroke="#FFFFFF" strokeOpacity={0.04} strokeWidth={3} />)}
        <rect x={X0} y={HZ - 180} width={XW} height={180} fill="#000" opacity={0.12} />
        <rect x={X0} y={HZ - 186} width={XW} height={8} fill="#FFFFFF" opacity={0.05} />
        {/* papan rak dinding + braket */}
        {[SHELF.y, SHELF.y + 230].map((y, i) => <g key={y}>
          <rect x={SHELF.x - SHELF.w / 2} y={y} width={SHELF.w} height={18} rx={4} fill={wood} stroke={OUT} strokeWidth={3} />
          {[-1, 1].map((sd) => <path key={sd} d={`M ${SHELF.x + sd * (SHELF.w / 2 - 40)} ${y + 18} l 0 40 l ${-sd * 20} -40 Z`} fill={wood} />)}
          {i === 1 && <g><rect x={SHELF.x - 160} y={y - 90} width={30} height={90} fill={mix('#8A6AB8', tone.wallBot, 0.4)} /><rect x={SHELF.x - 126} y={y - 76} width={26} height={76} fill={mix('#B8907A', tone.wallBot, 0.4)} />
            <rect x={SHELF.x - 96} y={y - 96} width={28} height={96} fill={mix('#5A7AB8', tone.wallBot, 0.4)} /><circle cx={SHELF.x + 120} cy={y - 34} r={34} fill={mix('#9AA4B2', tone.wallBot, 0.4)} /></g>}
        </g>)}
        <Bokeh t={t} n={6} x0={-300} x1={1400} y0={200} y1={800} c={tone.accent} op={0.05} seed={12} />
      </g>}
      furn={<Refl op={0.32}>
        {/* sofa panjang kosong */}
        <rect x={60} y={940} width={600} height={190} rx={40} fill={sofaD} stroke={OUT} strokeWidth={4} />
        {[0, 1, 2].map((i) => <rect key={`c${i}`} x={82 + i * 188} y={966} width={176} height={140} rx={28} fill={sofa} />)}
        <rect x={20} y={1030} width={90} height={150} rx={34} fill={sofaD} stroke={OUT} strokeWidth={4} />
        <rect x={610} y={1030} width={90} height={150} rx={34} fill={sofaD} stroke={OUT} strokeWidth={4} />
        <rect x={60} y={1106} width={600} height={70} rx={20} fill={sofa} stroke={OUT} strokeWidth={4} />
        <rect x={500} y={1040} width={90} height={80} rx={20} fill={mix('#C9A88A', tone.wallBot, 0.4)} transform="rotate(10,545,1080)" />
        {[40, 680].map((x) => <rect key={x} x={x - 10} y={1176} width={20} height={74} fill={wood} />)}
        {/* meja samping kecil + mug kosong */}
        <rect x={-150} y={1110} width={130} height={140} rx={6} fill={wood} stroke={OUT} strokeWidth={3} />
        <rect x={-110} y={1078} width={34} height={32} rx={6} fill={mix('#E8E2D8', tone.wallBot, 0.3)} />
        <path d="M -76 1086 q 14 2 0 18" stroke={mix('#E8E2D8', tone.wallBot, 0.3)} strokeWidth={5} fill="none" />
      </Refl>}
      fg={<g>
        <ellipse cx={400} cy={HZ + 140} rx={560} ry={70} fill={mix('#4A5A8A', tone.floorTop, 0.6)} opacity={0.4} />
      </g>}
    />
  );
};

export const PLACE_CS: Record<PlaceCs, React.FC<PP>> = {
  lamaran: PlaceLamaranCs, kamar: PlaceKamarCs, stage: PlaceStageCs, dapur: PlaceDapurCs, teras: PlaceTerasCs, keluarga: PlaceKeluargaCs,
};
