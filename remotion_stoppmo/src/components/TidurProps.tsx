// PROPS & FURNITUR POSE BARU video "sebelum tidur" (rig pria Character). Semua props selalu bergerak (t = frame).
// Layer: tdOuterBack (frame luar, asal = tanah di bawah karakter, TANPA rim light: furnitur di belakang), tdUnder (frame badan, di belakang kaki),
// tdBack (frame torso, di belakang torso), tdMid (frame torso, di atas badan & kepala, DI BELAKANG lengan: selimut),
// tdFront (frame torso, paling depan: barang di tangan), tdHead (frame kepala), tdOuterFront (frame luar, paling depan: kasur/meja depan).
import React from 'react';
import {HandsetTd, PINK} from '../assets/HandsetTd';

type Pt = {x: number; y: number};
type Arm = {sh: Pt; el: Pt; hand: Pt; a2: number};
export type TdGeo = {cur: string; t: number; AR: Arm; AL: Arm; torsoH: number; headY: number; tx: number; pitchDY: number; noProps?: boolean;
  pelvisY: number; k?: number; ex?: string; back?: number};

export const TD_POSES = [
  'reaching_for_tissue_box', 'phone_under_blanket', 'slumped_on_bed_phone_on_chest', 'eyelids_heavy', 'melting_into_mattress',
  'sleep_toggle_tapping', 'tossing_turning_in_bed', 'counting_sheep_fail', 'holding_clean_phone_showing_profile', 'cupping_ear_listening',
  'rubbing_temples_stressed', 'sitting_up_wide_awake', 'checking_smartwatch', 'tense_shoulders_rolling', 'exhale_relief_lying',
  'nail_hammering', 'sitting_on_balcony_chair_scrolling', 'typing_search_fast', 'red_eyes_staring', 'dozing_off_in_chair',
  'zombie_at_desk_with_coffee',
] as const;

const BED_SIT = new Set(['reaching_for_tissue_box', 'eyelids_heavy', 'sleep_toggle_tapping']);
const LYING_BED = new Set(['melting_into_mattress', 'tossing_turning_in_bed', 'counting_sheep_fail']);
const RATTAN = new Set(['sitting_on_balcony_chair_scrolling', 'typing_search_fast', 'red_eyes_staring', 'dozing_off_in_chair']);
const OFFICE = new Set(['rubbing_temples_stressed', 'sitting_up_wide_awake', 'zombie_at_desk_with_coffee']);
const dirv = (a: number) => [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180)];

// palet furnitur (netral gelap; scene memberi cahaya/tone)
const F = {duvet: '#34436E', duvetHi: '#4A5C90', sheet: '#D7DBE6', sheetSh: '#A9AFBF', wood: '#5B3F2E', woodHi: '#7A5640', woodDk: '#3A281D',
  pillow: '#E6E2DA', pillowSh: '#B9B3A8', chair: '#2B303B', chairHi: '#424957', rattan: '#B07A44', rattanDk: '#7E5328', sofa: '#5A4A6E', sofaHi: '#6E5C86', sofaDk: '#3E3250'};

/* ---------- kotak tisu BARU (rendah, motif daun garis) ---------- */
export const TissueBoxTd: React.FC<{t: number; s?: number; pull?: number}> = ({t, s = 1, pull = 0}) => {
  const sway = Math.sin(t * 0.18) * 4;
  return (
    <g transform={`scale(${s})`}>
      <path d={`M -4 -44 C ${-14 + sway} ${-70 - pull * 40} ${10 + sway} ${-86 - pull * 60} ${2 + sway * 1.6} ${-104 - pull * 90} C ${16 + sway} ${-90 - pull * 60} ${18 + sway} ${-66 - pull * 40} 10 -44 Z`} fill="#F7F5F0" opacity={0.96} />
      <rect x={-92} y={-46} width={184} height={70} rx={10} fill="#5FA89A" />
      <rect x={-92} y={-46} width={184} height={16} rx={8} fill="#7CC2B3" />
      {[-60, -20, 20, 60].map((x) => (
        <g key={x} transform={`translate(${x},-4)`} opacity={0.55}>
          <path d="M 0 14 Q -2 0 0 -14 M 0 6 L -8 -2 M 0 -2 L 8 -10 M 0 0 L 8 -6" stroke="#E7F4EF" strokeWidth={2.5} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <ellipse cx={0} cy={-44} rx={34} ry={6} fill="#2F5E55" />
    </g>
  );
};

/* ---------- selimut quilt baru (frame torso): jahitan kotak-kotak + lipatan sprei ---------- */
const Quilt: React.FC<{t: number; top: number; bottom: number; w?: number; tangled?: number; c1?: string}> = ({t, top, bottom, w = 132, tangled = 0, c1 = F.duvet}) => {
  const br = Math.sin(t * 0.13) * 4;
  const tw = tangled * Math.sin(t * 0.21) * 10;
  return (
    <g>
      <path d={`M ${-w} ${top - br} Q 0 ${top - 24 - br} ${w} ${top - br} L ${w + 10 + tw} ${bottom} Q 0 ${bottom + 26} ${-w - 10} ${bottom} Z`} fill={c1} />
      <path d={`M ${-w} ${top - br} Q 0 ${top - 24 - br} ${w} ${top - br} L ${w} ${top + 26 - br} Q 0 ${top + 4 - br} ${-w} ${top + 26 - br} Z`} fill={F.sheet} />
      {Array.from({length: 4}).map((_, i) => (
        <path key={i} d={`M ${-w + 18} ${top + 70 + i * ((bottom - top - 80) / 4)} Q 0 ${top + 60 + i * ((bottom - top - 80) / 4) + tw} ${w - 8} ${top + 70 + i * ((bottom - top - 80) / 4)}`}
          stroke={F.duvetHi} strokeWidth={3} fill="none" strokeDasharray="10 8" opacity={0.7} />
      ))}
      {[-1, 0, 1].map((i) => <path key={i} d={`M ${i * 60} ${top + 40} L ${i * 60 + tw} ${bottom - 10}`} stroke={F.duvetHi} strokeWidth={3} strokeDasharray="10 8" opacity={0.55} />)}
      {tangled > 0 && <path d={`M ${-w + 10} ${top + 120} q 60 -40 ${w} 10 q 50 30 ${w - 20} -20`} stroke="#25305A" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.8} />}
    </g>
  );
};

const Pillow: React.FC<{x: number; y: number; w?: number; h?: number; rot?: number; dent?: number}> = ({x, y, w = 240, h = 86, rot = 0, dent = 0.5}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <path d={`M ${-w / 2} ${-h / 2 + 8} Q 0 ${-h / 2 - 6 + dent * 16} ${w / 2} ${-h / 2 + 8} Q ${w / 2 + 12} 0 ${w / 2} ${h / 2 - 8} Q 0 ${h / 2 + 6} ${-w / 2} ${h / 2 - 8} Q ${-w / 2 - 12} 0 ${-w / 2} ${-h / 2 + 8} Z`} fill={F.pillow} />
    <path d={`M ${-w / 2 + 16} ${h / 2 - 16} Q 0 ${h / 2 - 4} ${w / 2 - 16} ${h / 2 - 16}`} stroke={F.pillowSh} strokeWidth={5} fill="none" opacity={0.7} />
  </g>
);

// kasur dilihat dari depan: permukaan atas (strip) + muka depan + rangka kayu
const BedFront: React.FC<{x0: number; x1: number; top: number; face?: number; legs?: number; sink?: number; sinkX?: [number, number]; frontOnly?: boolean}> = ({
  x0, x1, top, face = 70, legs = 40, sink = 0, sinkX = [0, 0], frontOnly = false,
}) => {
  const [s0, s1] = sinkX;
  const dip = sink * 74;
  const topEdge = sink > 0
    ? `M ${x0} ${top} L ${s0 - 60} ${top} C ${s0 - 10} ${top} ${s0} ${top - dip} ${s0 + 40} ${top - dip} L ${s1 - 40} ${top - dip} C ${s1} ${top - dip} ${s1 + 10} ${top} ${s1 + 60} ${top} L ${x1} ${top}`
    : `M ${x0} ${top} L ${x1} ${top}`;
  return (
    <g>
      {!frontOnly && <rect x={x0} y={top - 34} width={x1 - x0} height={40} rx={10} fill={F.sheetSh} />}
      <path d={`${topEdge} L ${x1} ${top + face} L ${x0} ${top + face} Z`} fill={F.sheet} />
      <path d={`M ${x0} ${top + face * 0.55} L ${x1} ${top + face * 0.55}`} stroke={F.sheetSh} strokeWidth={3} opacity={0.6} />
      <rect x={x0 - 8} y={top + face} width={x1 - x0 + 16} height={26} rx={6} fill={F.wood} />
      <rect x={x0 - 8} y={top + face} width={x1 - x0 + 16} height={6} fill={F.woodHi} />
      {[x0 + 6, x1 - 26].map((lx) => <rect key={lx} x={lx} y={top + face + 26} width={20} height={legs} fill={F.woodDk} />)}
    </g>
  );
};

const OfficeChair: React.FC<{seat: number; arms?: boolean}> = ({seat, arms}) => (
  <g>
    <path d={`M -134 ${seat - 360} Q 0 ${seat - 396} 134 ${seat - 360} L 120 ${seat - 40} Q 0 ${seat - 26} -120 ${seat - 40} Z`} fill={F.chair} />
    <path d={`M -108 ${seat - 344} Q 0 ${seat - 374} 108 ${seat - 344}`} stroke={F.chairHi} strokeWidth={6} fill="none" opacity={0.7} />
    {Array.from({length: 5}).map((_, i) => <line key={i} x1={-112} y1={seat - 300 + i * 50} x2={112} y2={seat - 300 + i * 50} stroke={F.chairHi} strokeWidth={2} opacity={0.35} />)}
    <rect x={-120} y={seat - 6} width={240} height={30} rx={14} fill={F.chairHi} />
    <rect x={-10} y={seat + 24} width={20} height={-seat - 40} fill="#1C1F27" />
    {[-1, -0.4, 0.4, 1].map((k) => <g key={k}><line x1={0} y1={-12} x2={k * 120} y2={-4} stroke="#1C1F27" strokeWidth={12} strokeLinecap="round" /><circle cx={k * 120} cy={0} r={9} fill="#14161C" /></g>)}
    {arms && [-1, 1].map((sd) => (
      <g key={sd}>
        <rect x={sd * 150 - 12} y={seat - 70} width={24} height={70} fill="#1C1F27" />
        <rect x={sd * 150 - 48} y={seat - 84} width={96} height={22} rx={10} fill={F.chairHi} />
      </g>
    ))}
  </g>
);

// kursi rotan balkon: sandaran bulat lebar anyaman + dudukan bantal
const RattanChair: React.FC<{seat: number}> = ({seat}) => (
  <g>
    <path d={`M -190 ${seat + 10} C -230 ${seat - 220} -120 ${seat - 380} 0 ${seat - 380} C 120 ${seat - 380} 230 ${seat - 220} 190 ${seat + 10} Z`} fill={F.rattan} />
    <clipPath id="rattanclip"><path d={`M -170 ${seat} C -206 ${seat - 210} -110 ${seat - 360} 0 ${seat - 360} C 110 ${seat - 360} 206 ${seat - 210} 170 ${seat} Z`} /></clipPath>
    <path d={`M -170 ${seat} C -206 ${seat - 210} -110 ${seat - 360} 0 ${seat - 360} C 110 ${seat - 360} 206 ${seat - 210} 170 ${seat} Z`} fill="#9A6838" />
    <g clipPath="url(#rattanclip)" stroke={F.rattanDk} strokeWidth={4} opacity={0.75}>
      {Array.from({length: 16}).map((_, i) => <line key={`a${i}`} x1={-260 + i * 34} y1={seat - 400} x2={-60 + i * 34} y2={seat + 20} />)}
      {Array.from({length: 16}).map((_, i) => <line key={`b${i}`} x1={260 - i * 34} y1={seat - 400} x2={60 - i * 34} y2={seat + 20} />)}
    </g>
    <path d={`M -190 ${seat + 10} C -230 ${seat - 220} -120 ${seat - 380} 0 ${seat - 380} C 120 ${seat - 380} 230 ${seat - 220} 190 ${seat + 10}`} stroke="#C98E52" strokeWidth={10} fill="none" />
    <ellipse cx={0} cy={seat + 6} rx={170} ry={34} fill="#C9B79A" />
    <ellipse cx={0} cy={seat} rx={160} ry={26} fill="#DCCCB0" />
    {[-130, 130].map((x) => <line key={x} x1={x} y1={seat + 30} x2={x * 1.08} y2={0} stroke={F.rattanDk} strokeWidth={12} strokeLinecap="round" />)}
  </g>
);

/* ===================== layer luar BELAKANG (tanpa rim) ===================== */
export const tdOuterBack = (g: TdGeo, liftY: number) => {
  const {cur, t, pelvisY} = g;
  if (g.noProps) return null;
  if (BED_SIT.has(cur)) {
    const top = -pelvisY + 26;
    return (
      <g>
        <rect x={-300} y={top - 140} width={20} height={140} fill={F.woodDk} />
        <path d={`M -290 ${top - 6} L 168 ${top - 6} L 168 ${top + 40} L -290 ${top + 40} Z`} fill={F.duvet} />
        <BedFront x0={-300} x1={170} top={top} face={pelvisY - 60} legs={34} frontOnly />
        <path d={`M -120 ${top - 4} q 60 26 140 -2`} stroke={F.duvetHi} strokeWidth={4} fill="none" opacity={0.6} />
        {cur === 'reaching_for_tissue_box' && (
          <g>
            {/* nakas kayu + lampu tidur kecil + kotak tisu baru */}
            <rect x={180} y={-150} width={190} height={150} rx={8} fill={F.wood} />
            <rect x={174} y={-160} width={202} height={16} rx={6} fill={F.woodHi} />
            <rect x={196} y={-122} width={158} height={50} rx={6} fill={F.woodDk} />
            <circle cx={275} cy={-97} r={6} fill="#C9A06A" />
            <g transform={`translate(${275},${-160})`}><TissueBoxTd t={t} s={0.7} pull={0.25 + 0.05 * Math.sin(t * 0.2)} /></g>
          </g>
        )}
      </g>
    );
  }
  if (cur === 'slumped_on_bed_phone_on_chest') {
    const top = -pelvisY + 14;
    return (
      <g>
        <rect x={-250} y={top - 470} width={500} height={470} rx={26} fill={F.wood} />
        <rect x={-226} y={top - 446} width={452} height={60} rx={14} fill={F.woodHi} opacity={0.7} />
        <Pillow x={-10} y={top - 300} w={300} h={130} rot={-6} dent={0.8} />
        <Pillow x={60} y={top - 200} w={260} h={110} rot={8} dent={0.6} />
        <BedFront x0={-300} x1={300} top={top} face={pelvisY - 40} legs={26} />
      </g>
    );
  }
  if (cur === 'phone_under_blanket') {
    // TAMPAK ATAS: kasur memanjang vertikal, headboard di atas, bantal di bawah kepala
    return (
      <g>
        <rect x={-330} y={-700} width={660} height={60} rx={14} fill={F.wood} />
        <rect x={-300} y={-650} width={600} height={760} rx={30} fill={F.sheet} />
        <rect x={-300} y={-650} width={600} height={760} rx={30} fill="none" stroke={F.sheetSh} strokeWidth={8} />
        <Pillow x={0} y={-500} w={320} h={150} dent={0.9} />
      </g>
    );
  }
  if (LYING_BED.has(cur)) {
    const bodyY = -pelvisY + liftY;
    return (
      <g>
        <rect x={-500} y={bodyY - 230} width={26} height={330} rx={8} fill={F.woodDk} />
        <Pillow x={-370} y={bodyY + 6} w={250} h={84} rot={-4} dent={0.7} />
        <rect x={-490} y={bodyY + 50} width={840} height={42} rx={12} fill={F.sheetSh} />
      </g>
    );
  }
  if (cur === 'exhale_relief_lying') {
    const bodyY = -pelvisY + liftY;
    return (
      <g>
        <rect x={-500} y={bodyY - 220} width={860} height={210} rx={40} fill={F.sofa} />
        {[-300, 0, 260].map((x) => <rect key={x} x={x - 130} y={bodyY - 200} width={250} height={170} rx={30} fill={F.sofaHi} opacity={0.75} />)}
        <rect x={-560} y={bodyY - 120} width={120} height={230} rx={44} fill={F.sofaDk} />
        <rect x={340} y={bodyY - 120} width={110} height={230} rx={44} fill={F.sofaDk} />
        <rect x={-470} y={bodyY + 60} width={830} height={40} rx={14} fill={F.sofaHi} />
      </g>
    );
  }
  if (OFFICE.has(cur)) return <OfficeChair seat={-pelvisY + 10} arms={cur === 'sitting_up_wide_awake'} />;
  if (RATTAN.has(cur)) return <RattanChair seat={-pelvisY + 14} />;
  if (cur === 'nail_hammering') {
    // papan kayu berdiri di kanan, bertulisan POLA, paku tertancap di bawah jari kiri
    const bx = 300, by = -398;
    return (
      <g>
        <line x1={bx - 70} y1={by + 110} x2={bx - 100} y2={0} stroke={F.woodDk} strokeWidth={14} />
        <line x1={bx + 70} y1={by + 110} x2={bx + 100} y2={0} stroke={F.woodDk} strokeWidth={14} />
        <rect x={bx - 140} y={by - 110} width={280} height={220} rx={10} fill="#A8743F" />
        {[0, 1, 2].map((i) => <line key={i} x1={bx - 140} y1={by - 110 + i * 73 + 73} x2={bx + 140} y2={by - 110 + i * 73 + 73} stroke="#7A4F28" strokeWidth={4} />)}
        <text x={bx} y={by + 18} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={64} fill="#3A2412" letterSpacing={4}>POLA</text>
      </g>
    );
  }
  return null;
};

/* ===================== layer luar DEPAN (tanpa rim) ===================== */
export const tdOuterFront = (g: TdGeo, liftY: number) => {
  const {cur, t, pelvisY} = g;
  if (g.noProps) return null;
  if (LYING_BED.has(cur)) {
    const bodyY = -pelvisY + liftY;
    const sink = cur === 'melting_into_mattress' ? ((g.k ?? 0) > 0 ? (g.k as number) : 0.35 + 0.08 * Math.sin(t * 0.05)) : 0;
    return <BedFront x0={-490} x1={350} top={bodyY + 86 - sink * 10} face={78} legs={0} sink={sink} sinkX={[-400, 260]} frontOnly />;
  }
  if (cur === 'exhale_relief_lying') {
    const bodyY = -pelvisY + liftY;
    return (
      <g>
        <rect x={-470} y={bodyY + 84} width={830} height={80} rx={22} fill={F.sofa} />
        <rect x={-470} y={bodyY + 84} width={830} height={12} rx={6} fill={F.sofaHi} />
        <rect x={-570} y={bodyY - 60} width={130} height={230} rx={44} fill={F.sofa} />
      </g>
    );
  }
  if (cur === 'zombie_at_desk_with_coffee') {
    // meja kerja di depan + gelas kopi kertas bertumpuk
    const top = -pelvisY - 40;
    return (
      <g>
        <rect x={-330} y={top} width={660} height={26} rx={6} fill="#4A3A30" />
        <rect x={-320} y={top + 26} width={640} height={-top - 26} fill="#2E241E" />
        <rect x={-300} y={top + 40} width={600} height={6} fill="#4A3A30" opacity={0.6} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${200 + (i % 2) * 24},${top - i * 50}) rotate(${(i - 1) * 5})`}>
            <path d="M -24 0 L -30 -52 L 30 -52 L 24 0 Z" fill={i === 1 ? '#C9A27A' : '#E9E3D8'} />
            <rect x={-32} y={-60} width={64} height={10} rx={4} fill="#5A4A3E" />
            <rect x={-26} y={-34} width={52} height={14} fill="#7A5A3E" opacity={0.6} />
          </g>
        ))}
        <g transform={`translate(-230,${top})`}><path d="M -22 0 L -26 -46 L 26 -46 L 22 0 Z" fill="#E9E3D8" /><rect x={-28} y={-54} width={56} height={10} rx={4} fill="#5A4A3E" /></g>
      </g>
    );
  }
  return null;
};

// ---------- DI BELAKANG kaki (frame badan) ----------
export const tdUnder = (_g: TdGeo) => null;

// ---------- DI BELAKANG torso (frame torso) ----------
export const tdBack = (g: TdGeo) => {
  if (g.noProps) return null;
  return null;
};

// ---------- di atas badan, DI BELAKANG lengan (frame torso): selimut, HP tertelungkup di dada ----------
export const tdMid = (g: TdGeo) => {
  const {cur, t, torsoH, pelvisY} = g;
  if (g.noProps) return null;
  switch (cur) {
    case 'slumped_on_bed_phone_on_chest':
      return (
        <g>
          <Quilt t={t} top={-10} bottom={pelvisY + 30} w={150} />
          <g transform={`translate(6,${-torsoH + 112}) rotate(${84 + Math.sin(t * 0.06) * 2})`}><HandsetTd t={t} w={62} h={124} mode="back" glow={0.45} /></g>
        </g>
      );
    case 'tossing_turning_in_bed': return <Quilt t={t} top={-torsoH * 0.35} bottom={pelvisY + 14} tangled={1} />;
    case 'counting_sheep_fail': return <Quilt t={t} top={-28} bottom={pelvisY + 14} />;
    case 'dozing_off_in_chair':
      // HP jatuh ke pangkuan, layar menghadap atas, masih menyala redup
      return <g transform={`translate(40,${-8 + Math.sin(t * 0.05) * 2}) rotate(76)`}><HandsetTd t={t} w={56} h={110} mode="blur18" glow={0.5} /></g>;
    default: return null;
  }
};

// ---------- DEPAN badan & lengan (frame torso) ----------
export const tdFront = (g: TdGeo) => {
  const {cur, t, AR, AL, torsoH, pelvisY} = g;
  if (g.noProps) return null;
  const mid = {x: (AR.hand.x + AL.hand.x) / 2, y: (AR.hand.y + AL.hand.y) / 2};
  switch (cur) {
    case 'reaching_for_tissue_box': {
      // selembar tisu terjepit di jari kiri, ujung bawahnya masih tersambung ke kotak (di bawah tangan)
      const h = AL.hand, sway = Math.sin(t * 0.22) * 5;
      return <path d={`M ${h.x - 6} ${h.y + 6} C ${h.x - 14 + sway} ${h.y + 40} ${h.x + 12 + sway} ${h.y + 60} ${h.x + 2} ${h.y + 92} L ${h.x + 18} ${h.y + 92} C ${h.x + 26 + sway} ${h.y + 60} ${h.x + 8 + sway} ${h.y + 40} ${h.x + 10} ${h.y + 6} Z`} fill="#F7F5F0" />;
    }
    case 'phone_under_blanket': {
      // selimut sampai dagu + glow pink HP dari balik selimut di dada
      const top = -torsoH - 26, pulse = 0.8 + 0.2 * Math.sin(t * 0.4);
      return (
        <g>
          <path d={`M -170 ${top + 10} Q 0 ${top - 14} 170 ${top + 10} L 190 ${pelvisY + 40} Q 0 ${pelvisY + 64} -190 ${pelvisY + 40} Z`} fill={F.duvet} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M -150 ${top + 80 + i * 70} Q 0 ${top + 66 + i * 70} 150 ${top + 80 + i * 70}`} stroke={F.duvetHi} strokeWidth={3} strokeDasharray="10 8" fill="none" opacity={0.6} />)}
          <path d={`M -170 ${top + 10} Q 0 ${top - 14} 170 ${top + 10} L 170 ${top + 40} Q 0 ${top + 18} -170 ${top + 40} Z`} fill={F.sheet} />
          <ellipse cx={mid.x} cy={mid.y - 10} rx={130} ry={110} fill={PINK} opacity={0.28 * pulse} />
          <ellipse cx={mid.x} cy={mid.y - 10} rx={70} ry={60} fill="#FFB3D0" opacity={0.35 * pulse} />
          <rect x={mid.x - 32} y={mid.y - 66} width={64} height={110} rx={10} fill="#FFD6E6" opacity={0.3 * pulse} />
          <path d={`M -60 ${top + 6} Q 0 ${top - 4} 60 ${top + 6}`} stroke={PINK} strokeWidth={10} opacity={0.5 * pulse} fill="none" strokeLinecap="round" />
        </g>
      );
    }
    case 'sleep_toggle_tapping':
      return <g transform={`translate(${AR.hand.x + 24},${AR.hand.y - 52}) rotate(-6)`}><HandsetTd t={t} w={84} h={164} mode="toggle" k={g.k ?? 0} glow={0.8} /></g>;
    case 'holding_clean_phone_showing_profile':
      return <g transform={`translate(${mid.x},${mid.y - 26}) rotate(${Math.sin(t * 0.05) * 2})`}><HandsetTd t={t} w={100} h={196} mode="profile" glow={1} /></g>;
    case 'counting_sheep_fail': {
      // angka hitungan melayang dari ujung telunjuk (dunia: naik ke atas = lokal +x)
      const h = AL.hand;
      return (
        <g>
          {[0, 1, 2].map((i) => {
            const ph = (t / 45 + i / 3) % 1;
            return <text key={i} x={h.x + 60 + ph * 90} y={h.y + 20} fontFamily="Poppins" fontWeight={800} fontSize={34} fill="#F5F1E6" opacity={Math.sin(ph * Math.PI)}
              transform={`rotate(90,${h.x + 60 + ph * 90},${h.y + 20})`}>{[97, 98, 99][i] + Math.floor(t / 45)}</text>;
          })}
        </g>
      );
    }
    case 'cupping_ear_listening': {
      const h = AL.hand;
      return (
        <g>
          {[0, 1, 2].map((i) => {
            const ph = (t / 36 + i / 3) % 1;
            return <path key={i} d={`M ${h.x + 150 - ph * 110} ${h.y - 60} q 24 50 0 100`} stroke="#9FE8DD" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(ph * Math.PI) * 0.85} />;
          })}
        </g>
      );
    }
    case 'checking_smartwatch': {
      const h = AL.hand, d = dirv(AL.a2), c = {x: h.x - d[0] * 26, y: h.y - d[1] * 26};
      const bpm = (g.k ?? 0) > 0 ? Math.round(72 + 46 * (g.k as number)) : 96;
      const beat = Math.max(0, Math.sin(t * 0.55)) ** 6;
      return (
        <g transform={`translate(${c.x},${c.y}) rotate(${-AL.a2 + 90})`}>
          <rect x={-14} y={-30} width={28} height={60} rx={6} fill="#22262F" />
          <rect x={-30} y={-28} width={60} height={56} rx={14} fill="#15171D" stroke="#5A6170" strokeWidth={3} />
          <rect x={-24} y={-22} width={48} height={44} rx={9} fill="#0B1A16" />
          <path transform={`translate(-11,-8) scale(${0.55 + beat * 0.12})`} d="M 0 14 C -26 -4 -24 -24 -12 -26 C -5 -27 -1 -22 0 -18 C 1 -22 5 -27 12 -26 C 24 -24 26 -4 0 14 Z" fill="#FF5A6A" />
          <text x={8} y={2} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={17} fill="#7CF2D6">{bpm}</text>
          <text x={0} y={17} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={8} fill="#7C8496">BPM</text>
        </g>
      );
    }
    case 'tense_shoulders_rolling':
      return (
        <g>
          {[AR.sh, AL.sh].map((s, i) => {
            const p = 0.75 + 0.25 * Math.sin(t * 0.3 + i);
            return (
              <g key={i} transform={`translate(${s.x + (i ? 10 : -10)},${s.y - 14}) scale(${p})`}>
                <circle r={34} fill="#FF3B4E" opacity={0.25} />
                <path d="M -18 -4 C -8 -22 10 -18 12 -4 C 14 10 -6 16 -10 4 C -14 -6 4 -10 6 0 M -22 10 Q 0 22 22 8" stroke="#FF5A6A" strokeWidth={5} fill="none" strokeLinecap="round" />
              </g>
            );
          })}
        </g>
      );
    case 'nail_hammering': {
      const h = AR.hand, a = -AR.a2;
      const l = AL.hand;
      return (
        <g>
          <g transform={`translate(${l.x + 30},${l.y - 6})`}><rect x={-4} y={-4} width={40} height={8} fill="#C9CED8" /><rect x={-10} y={-11} width={8} height={22} rx={2} fill="#E3E7EE" /></g>
          <g transform={`translate(${h.x},${h.y}) rotate(${a})`}>
            <rect x={-7} y={-10} width={14} height={92} rx={5} fill="#8A5A2E" />
            <rect x={-34} y={72} width={68} height={28} rx={6} fill="#5A6170" />
            <rect x={-34} y={72} width={68} height={8} rx={3} fill="#8A90A0" />
          </g>
        </g>
      );
    }
    case 'sitting_on_balcony_chair_scrolling':
      return <g transform={`translate(${AR.hand.x + 10},${AR.hand.y - 40}) rotate(-10)`}><HandsetTd t={t} w={60} h={118} mode="back" glow={1} /></g>;
    case 'typing_search_fast':
    case 'red_eyes_staring': {
      const big = cur === 'red_eyes_staring';
      return (
        <g transform={`translate(${mid.x},${mid.y - (big ? 12 : 4)}) rotate(${Math.sin(t * 0.7) * 1.2})`}>
          <HandsetTd t={t} w={big ? 72 : 66} h={big ? 140 : 128} mode="back" glow={1} color={big ? '#8FB8FF' : PINK} />
        </g>
      );
    }
    case 'zombie_at_desk_with_coffee': {
      // mug kopi di antara dua tangan + uap tipis
      return (
        <g transform={`translate(${mid.x},${mid.y - 20})`}>
          {[0, 1].map((i) => {
            const ph = (t / 50 + i / 2) % 1;
            return <path key={i} d={`M ${-10 + i * 18} ${-50 - ph * 70} q 12 -16 0 -32 q -12 -16 0 -32`} stroke="#E8ECF4" strokeWidth={4} fill="none" opacity={Math.sin(ph * Math.PI) * 0.5} strokeLinecap="round" />;
          })}
          <rect x={-40} y={-50} width={80} height={92} rx={14} fill="#E8E2D6" />
          <path d="M 40 -30 q 34 0 34 26 q 0 26 -34 26" stroke="#E8E2D6" strokeWidth={10} fill="none" />
          <ellipse cx={0} cy={-48} rx={36} ry={8} fill="#3A2416" />
          <text x={0} y={8} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={18} fill="#8A6A4A">KOPI</text>
        </g>
      );
    }
    default: return null;
  }
};

// ---------- frame KEPALA: z melayang, beban kelopak, mata merah, kantung mata, napas lega ----------
const FACE = 'M 0 -96 C 54 -96 82 -60 82 -8 C 82 44 50 88 0 98 C -50 88 -82 44 -82 -8 C -82 -60 -54 -96 0 -96 Z';
export const tdHead = (g: TdGeo) => {
  const {cur, t, tx, pitchDY, ex} = g;
  if ((g.back ?? 0) > 0.5) return null;
  const out: React.ReactNode[] = [];
  const bags = ex === 'exhausted' || ex === 'zombie' || ex === 'stressed' || cur === 'red_eyes_staring' || cur === 'zombie_at_desk_with_coffee';
  if (ex === 'zombie') out.push(<path key="pale" d={FACE} fill="#9DB8A4" opacity={0.22} />);
  if (bags) out.push(
    <g key="bags" opacity={ex === 'zombie' || cur === 'red_eyes_staring' ? 0.75 : 0.5}>
      {[-1, 1].map((s) => <path key={s} d={`M ${s * 34 + tx - 20} ${pitchDY + 13} Q ${s * 34 + tx} ${pitchDY + 26} ${s * 34 + tx + 20} ${pitchDY + 13}`} stroke="#7A4A6A" strokeWidth={4} fill="none" strokeLinecap="round" />)}
    </g>,
  );
  if (cur === 'red_eyes_staring') out.push(
    <g key="red">
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 34 + tx},${pitchDY})`}>
          <ellipse rx={30} ry={18} fill="#FF3B4E" opacity={0.18 + 0.06 * Math.sin(t * 0.3)} />
          <path d="M -20 0 l 6 -2 l 4 3 M -19 3 l 7 1 M 20 0 l -6 -3 l -3 2 M 19 3 l -7 2" stroke="#E0243C" strokeWidth={1.8} fill="none" strokeLinecap="round" />
        </g>
      ))}
    </g>,
  );
  if (cur === 'eyelids_heavy') {
    // beban kecil tergantung tali dari tiap kelopak (berayun)
    out.push(
      <g key="w">
        {[-1, 1].map((s) => {
          const sw = Math.sin(t * 0.12 + s) * 6;
          const x0 = s * 34 + tx, y0 = pitchDY + 2;
          return (
            <g key={s}>
              <line x1={x0} y1={y0} x2={x0 + sw} y2={y0 + 120} stroke="#D9DCE6" strokeWidth={3} />
              <g transform={`translate(${x0 + sw},${y0 + 120}) scale(1.5)`}>
                <path d="M -14 0 L 14 0 L 20 30 L -20 30 Z" fill="#4A5060" stroke="#8A90A0" strokeWidth={2} />
                <circle cx={0} cy={-4} r={5} fill="none" stroke="#8A90A0" strokeWidth={3} />
                <text y={22} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={12} fill="#E3E7EE">kg</text>
              </g>
            </g>
          );
        })}
      </g>,
    );
  }
  if (cur === 'slumped_on_bed_phone_on_chest' || cur === 'dozing_off_in_chair' || (ex === 'drowsy' && cur === 'eyelids_heavy')) {
    out.push(
      <g key="z">
        {[0, 1, 2].map((i) => {
          const ph = (t / 70 + i / 3) % 1;
          return <text key={i} x={80 + ph * 60} y={-110 - ph * 90} fontFamily="Poppins" fontWeight={800} fontSize={26 + ph * 26} fill="#E8ECF4" opacity={Math.sin(ph * Math.PI) * 0.85}>z</text>;
        })}
      </g>,
    );
  }
  if (cur === 'exhale_relief_lying') {
    const ph = (t / 80) % 1;
    out.push(
      <g key="breath" opacity={Math.sin(ph * Math.PI) * 0.6} transform={`translate(${tx + 40 + ph * 40},${70 + pitchDY - ph * 10})`}>
        <path d="M 0 0 q 16 -14 32 0 q 16 -14 32 0" stroke="#E8ECF4" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M 10 18 q 14 -12 28 0" stroke="#E8ECF4" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>,
    );
  }
  return out.length ? <g>{out}</g> : null;
};
