// PROPS BARU video "seribu adegan" (pose di Character.tsx bagian SERIBU ADEGAN). Semua aset baru.
// sbFront/sbHead = di dalam badan (ikut filter siluet), sbOuterBack/sbOuterFront = di luar filter (benda bercahaya tetap terang).
// Koordinat sbOuterFront dibungkus ke frame torso (pinggul 0,0) supaya menempel di tangan.
import React from 'react';
import {C} from '../theme';
import {useSid} from './Phone';
import {ScanFilm} from './ScanFilm';

type Pt = {x: number; y: number};
type Arm = {sh: Pt; el: Pt; hand: Pt; a2: number};
export type SbGeo = {cur: string; t: number; AR: Arm; AL: Arm; torsoH: number; headY: number; tx: number; pitchDY: number; noProps?: boolean;
  noFurn?: boolean; pelvisY: number; k?: number; px: number; py: number; lean: number; liftY: number; sil: number};

const F = 'Poppins';
const cl = (x: number) => Math.max(0, Math.min(1, x));

/* ---------- tangan menghitung: telapak menghadap kamera, n jari berdiri (n = 1..5), jari lain terlipat ---------- */
const CountHand: React.FC<{n: number}> = ({n}) => {
  const up = [n >= 1, n >= 2, n >= 3, n >= 4]; // telunjuk, tengah, manis, kelingking
  const thumb = n >= 5;
  const fx = [-14, -4, 6, 15], fh = [40, 46, 42, 32];
  return (
    <g transform="translate(0,-14)">
      {fx.map((x, i) => up[i]
        ? <rect key={i} x={x - 5} y={-fh[i] - 6} width={10} height={fh[i]} rx={5} fill={C.skin} stroke={C.skinShade} strokeWidth={1.5} />
        : <rect key={i} x={x - 5} y={-14} width={10} height={14} rx={5} fill={C.skinShade} />)}
      <rect x={-22} y={-14} width={44} height={36} rx={14} fill={C.skin} />
      {thumb ? <rect x={-38} y={-22} width={11} height={34} rx={5.5} fill={C.skin} transform="rotate(-38,-26,8)" /> : <ellipse cx={-14} cy={6} rx={12} ry={7} fill={C.skinShade} />}
      <path d="M -12 12 Q 0 18 12 12" stroke={C.skinShade} strokeWidth={2} fill="none" />
    </g>
  );
};

/* ---------- mobil sedan gelap tampak depan (kap tempat bersandar), tanpa merek ---------- */
export const CarFrontSb: React.FC<{t: number; w?: number}> = ({t, w = 600}) => {
  const id = useSid('car');
  const hw = w / 2;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#262C3A" />
          <stop offset="1" stopColor="#0C0F16" />
        </linearGradient>
      </defs>
      {/* kaca depan + atap */}
      <path d={`M ${-hw * 0.66} -214 L ${-hw * 0.5} -330 Q 0 -344 ${hw * 0.5} -330 L ${hw * 0.66} -214 Z`} fill="#0E1626" stroke="#2A3346" strokeWidth={4} />
      <path d={`M ${-hw * 0.4} -300 L ${-hw * 0.2} -318 L ${-hw * 0.32} -236 Z`} fill="#6F8FC8" opacity={0.18} />
      {/* bodi + kap */}
      <path d={`M ${-hw} -150 Q ${-hw} -206 ${-hw * 0.8} -214 L ${hw * 0.8} -214 Q ${hw} -206 ${hw} -150 L ${hw} -64 Q ${hw} -50 ${hw - 16} -50 L ${-hw + 16} -50 Q ${-hw} -50 ${-hw} -64 Z`} fill={`url(#${id}b)`} />
      <path d={`M ${-hw * 0.8} -213 L ${hw * 0.8} -213`} stroke="#FF9A4A" strokeWidth={3} opacity={0.7} />
      <path d={`M ${-hw * 0.7} -196 Q 0 -186 ${hw * 0.7} -196`} stroke="#3C475E" strokeWidth={3} fill="none" opacity={0.8} />
      {/* lampu depan mati + gril */}
      {[-1, 1].map((s) => (
        <path key={s} d={`M ${s * hw * 0.92} -170 L ${s * hw * 0.56} -166 L ${s * hw * 0.6} -140 L ${s * hw * 0.92} -146 Z`} fill="#1A2232" stroke="#4A5670" strokeWidth={2.5} />
      ))}
      <rect x={-hw * 0.4} y={-158} width={hw * 0.8} height={44} rx={12} fill="#07090E" stroke="#333C50" strokeWidth={3} />
      {[0, 1, 2].map((i) => <line key={i} x1={-hw * 0.36} x2={hw * 0.36} y1={-148 + i * 12} y2={-148 + i * 12} stroke="#262E40" strokeWidth={3} />)}
      <rect x={-hw * 0.96} y={-96} width={hw * 1.92} height={26} rx={10} fill="#141924" />
      <rect x={-hw * 0.22} y={-92} width={hw * 0.44} height={18} rx={3} fill="#2A3142" />
      {/* roda */}
      {[-1, 1].map((s) => <rect key={s} x={s * hw * 0.78 - 38} y={-60} width={76} height={60} rx={14} fill="#06070A" />)}
      {/* kilap tetes hujan di kap */}
      {Array.from({length: 7}).map((_, i) => (
        <circle key={i} cx={-hw * 0.6 + i * hw * 0.2} cy={-204 + (i % 2) * 5} r={2.2} fill="#FFD8B0" opacity={0.3 + 0.3 * Math.sin(t * 0.07 + i)} />
      ))}
    </g>
  );
};

/* ---------- anak tangga teras beton (tempat duduk) ---------- */
export const PorchStepSb: React.FC = () => (
  <g>
    <rect x={-210} y={-100} width={460} height={52} rx={4} fill="#2B2622" />
    <rect x={-210} y={-102} width={460} height={8} rx={3} fill="#4A3F36" />
    <rect x={-250} y={-48} width={540} height={48} rx={4} fill="#221E1B" />
    <rect x={-250} y={-50} width={540} height={7} rx={3} fill="#3E352E" />
  </g>
);

/* ---------- laptop di pangkuan: layar KOSONG + kursor kedip (layar menghadap 3/4 ke kamera) ---------- */
export const LaptopSb: React.FC<{t: number; s?: number}> = ({t, s = 1}) => {
  const blink = Math.floor(t / 16) % 2 === 0;
  return (
    <g transform={`scale(${s})`}>
      {[1.8, 1.4, 1.1].map((k, i) => <ellipse key={i} cx={30} cy={-110} rx={110 * k} ry={80 * k} fill="#BFD8FF" opacity={0.05 + i * 0.03} />)}
      {/* layar */}
      <path d="M -66 -40 L -46 -176 L 128 -160 L 112 -30 Z" fill="#1A1F2A" stroke="#3A4256" strokeWidth={4} strokeLinejoin="round" />
      <path d="M -56 -48 L -38 -166 L 118 -152 L 104 -38 Z" fill="#DCE8FA" />
      <path d="M -56 -48 L -38 -166 L 118 -152 L 104 -38 Z" fill="#8FB6F0" opacity={0.25} />
      {blink && <rect x={-24} y={-148} width={4} height={18} fill="#1A2A44" transform="skewX(-8)" />}
      {/* alas + keyboard */}
      <path d="M -80 -36 L 116 -24 L 132 -6 L -90 -18 Z" fill="#2A303E" stroke="#151A24" strokeWidth={3} strokeLinejoin="round" />
      <path d="M -64 -30 L 104 -20" stroke="#4A5266" strokeWidth={3} strokeDasharray="6 4" />
    </g>
  );
};

/* ---------- HP mengetik komentar marah: layar putih-biru + bubble komentar, teks "!!!" merah ---------- */
export const CommentPhoneSb: React.FC<{t: number; w?: number}> = ({t, w = 66}) => {
  const h = w * 1.95;
  const n = 1 + (Math.floor(t / 4) % 4);
  return (
    <g>
      {[1.9, 1.4].map((k, i) => <ellipse key={i} cx={0} cy={-h * 0.1} rx={w * k} ry={h * 0.7 * k} fill="#A9CBFF" opacity={0.07 + i * 0.04} />)}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.16} fill="#10131B" stroke="#2C3344" strokeWidth={3} />
      <rect x={-w / 2 + 5} y={-h / 2 + 8} width={w - 10} height={h - 16} rx={w * 0.1} fill="#E6EEFA" />
      <rect x={-w / 2 + 10} y={-h / 2 + 16} width={w * 0.62} height={h * 0.16} rx={6} fill="#C4D4EC" />
      <rect x={-w / 2 + 10} y={-h / 2 + 22 + h * 0.16} width={w * 0.5} height={h * 0.12} rx={6} fill="#C4D4EC" />
      <rect x={-w / 2 + 10} y={h * 0.08} width={w - 20} height={h * 0.2} rx={6} fill="#FFFFFF" stroke="#FF3B3B" strokeWidth={2} />
      {Array.from({length: n}).map((_, i) => <rect key={i} x={-w / 2 + 15 + i * 9} y={h * 0.13} width={6} height={h * 0.1} rx={2} fill="#FF3B3B" />)}
    </g>
  );
};

/* ---------- kertas resep "DISFUNGSI EREKSI" (lembar resep apotek generik) ---------- */
export const PrescriptionSb: React.FC<{w?: number; t?: number}> = ({w = 150, t = 0}) => {
  const h = w * 1.3, u = w / 150;
  return (
    <g transform={`rotate(${Math.sin(t * 0.05) * 1.2})`}>
      {[1.4, 1.15].map((k, i) => <rect key={i} x={(-w / 2) * k} y={(-h / 2) * k} width={w * k} height={h * k} rx={12} fill="#E9FFE9" opacity={0.06 + i * 0.05} />)}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill="#F4F2EA" />
      <rect x={-w / 2} y={-h / 2} width={w} height={26 * u} rx={4} fill="#2FBF6A" />
      <text x={0} y={-h / 2 + 18 * u} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={13 * u} letterSpacing={2} fill="#FFFFFF">RESEP</text>
      <text x={-w / 2 + 12 * u} y={-h / 2 + 52 * u} fontFamily={F} fontWeight={800} fontSize={20 * u} fill="#1B2B22">R/</text>
      <text x={0} y={-h / 2 + 84 * u} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={17 * u} fill="#111111">DISFUNGSI</text>
      <text x={0} y={-h / 2 + 106 * u} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={17 * u} fill="#111111">EREKSI</text>
      {[0, 1, 2, 3].map((i) => <line key={i} x1={-w / 2 + 14 * u} x2={w / 2 - (14 + (i % 2) * 30) * u} y1={-h / 2 + (126 + i * 14) * u} y2={-h / 2 + (126 + i * 14) * u} stroke="#B9BDB2" strokeWidth={3 * u} />)}
      <path d={`M ${w / 2 - 56 * u} ${h / 2 - 16 * u} q 12 -14 22 0 q 10 12 22 -4`} stroke="#3A4AA0" strokeWidth={2.4 * u} fill="none" />
    </g>
  );
};

const TORSO = (g: SbGeo, el: React.ReactNode) => <g transform={`translate(${g.px},${g.py + g.liftY}) rotate(${g.lean})`}>{el}</g>;

export const sbOuterBack = (g: SbGeo) => {
  if (g.noProps || g.noFurn) return null;
  switch (g.cur) {
    case 'leaning_on_parked_car_hood': return <g transform="translate(0,-4)"><CarFrontSb t={g.t} /></g>;
    case 'sitting_on_porch_laptop_frozen': return <PorchStepSb />;
    default: return null;
  }
};

export const sbFront = (g: SbGeo) => {
  if (g.noProps) return null;
  switch (g.cur) {
    case 'counting_on_fingers': {
      const n = Math.max(1, Math.min(5, Math.round(g.k && g.k > 0 ? g.k : 3)));
      return <g transform={`translate(${g.AL.hand.x},${g.AL.hand.y}) scale(1.35)`}><CountHand n={n} /></g>;
    }
    default: return null;
  }
};

export const sbHead = (_g: SbGeo) => null;

export const sbOuterFront = (g: SbGeo) => {
  if (g.noProps) return null;
  const {AR, AL, t} = g;
  const mid = {x: (AR.hand.x + AL.hand.x) / 2, y: (AR.hand.y + AL.hand.y) / 2};
  switch (g.cur) {
    case 'comparing_two_scans_in_hands':
      return TORSO(g, <g>
        <g transform={`translate(${AR.hand.x - 14},${AR.hand.y - 66}) rotate(-6)`}><ScanFilm w={132} h={160} label="PMO" dmg={0.85} t={t} /></g>
        <g transform={`translate(${AL.hand.x + 14},${AL.hand.y - 66}) rotate(6)`}><ScanFilm w={132} h={160} label="KOKAIN" dmg={0.85} t={t} /></g>
      </g>);
    case 'typing_angry_comment':
      return TORSO(g, <g transform={`translate(${mid.x},${mid.y + 4}) rotate(-4)`}><CommentPhoneSb t={t} w={60} /></g>);
    case 'sitting_on_porch_laptop_frozen':
      return TORSO(g, <g transform={`translate(${mid.x + 30},${mid.y + 30})`}><LaptopSb t={t} s={0.74} /></g>);
    case 'standing_hesitant_at_pharmacy_door':
      return TORSO(g, <g transform={`translate(${AR.hand.x - 6},${AR.hand.y + 30}) rotate(-8)`}><PrescriptionSb w={104} t={t} /></g>);
    case 'holding_prescription_paper':
      return TORSO(g, <g transform={`translate(${mid.x},${mid.y + 36})`}><PrescriptionSb w={128} t={t} /></g>);
    case 'standing_at_gate_yelling': {
      // garis teriakan: 3 busur memancar dari mulut ke kanan, berdenyut
      const c = (t / 34.5) % 1;
      return TORSO(g, <g transform={`translate(${70 + g.tx},${g.headY + 40})`}>
        {[0, 1, 2].map((i) => {
          const ph = (c + i / 3) % 1;
          return <path key={i} d={`M ${30 + ph * 120} ${-30 - ph * 30} Q ${50 + ph * 140} 0 ${30 + ph * 120} ${30 + ph * 30}`} stroke="#FFE0C2" strokeWidth={6 - ph * 3}
            fill="none" strokeLinecap="round" opacity={cl(1 - ph) * 0.9} />;
        })}
      </g>);
    }
    default: return null;
  }
};
