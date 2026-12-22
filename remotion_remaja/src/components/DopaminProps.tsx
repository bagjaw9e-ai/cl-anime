// PROPS BARU video "diguyur dopamin" (pose di Character.tsx bagian DIGUYUR DOPAMIN). Semua aset baru (cek preview/used_assets.md).
// dpFront/dpHead = di dalam badan (ikut filter siluet), dpOuterBack/dpOuterFront = di luar filter (benda bercahaya tetap terang).
// Koordinat dpOuterFront dibungkus ke frame torso (pinggul 0,0) supaya menempel di tangan.
import React from 'react';
import {C} from '../theme';
import {useSid} from './Phone';

type Pt = {x: number; y: number};
type Arm = {sh: Pt; el: Pt; hand: Pt; a2: number};
export type DpGeo = {cur: string; t: number; AR: Arm; AL: Arm; torsoH: number; headY: number; tx: number; pitchDY: number; noProps?: boolean;
  noFurn?: boolean; pelvisY: number; k?: number; px: number; py: number; lean: number; liftY: number; sil: number};

const cl = (x: number) => Math.max(0, Math.min(1, x));
const F = 'Poppins';

/* ---------- bangku kayu panjang (warung tenda / dermaga): 2 papan dudukan, kaki X, rim hangat di tepi atas ---------- */
export const WoodBench: React.FC<{w?: number; top?: number; wet?: boolean}> = ({w = 470, top = -142, wet = false}) => {
  const hw = w / 2;
  return (
    <g>
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M ${s * (hw - 40)} ${top + 18} L ${s * (hw - 70)} 0 M ${s * (hw - 70)} ${top + 18} L ${s * (hw - 40)} 0`} stroke="#22170F" strokeWidth={14} strokeLinecap="round" />
          <path d={`M ${s * (hw - 40)} ${top + 18} L ${s * (hw - 70)} 0`} stroke="#5C3E27" strokeWidth={3} opacity={0.6} />
        </g>
      ))}
      <rect x={-hw + 30} y={top + 60} width={w - 60} height={9} rx={4} fill="#1E140D" />
      <rect x={-hw} y={top} width={w} height={14} rx={5} fill="#4A3221" />
      <rect x={-hw + 4} y={top + 15} width={w - 8} height={12} rx={5} fill="#3A271A" />
      <path d={`M ${-hw + 6} ${top + 1.5} L ${hw - 6} ${top + 1.5}`} stroke="#FFB070" strokeWidth={3} opacity={0.75} strokeLinecap="round" />
      {[-0.6, -0.15, 0.3, 0.72].map((k) => <path key={k} d={`M ${k * hw} ${top + 4} q 30 3 60 0`} stroke="#2A1C12" strokeWidth={2} fill="none" opacity={0.6} />)}
      {wet && <path d={`M ${-hw + 40} ${top + 6} L ${-hw + 140} ${top + 6}`} stroke="#FFE2C4" strokeWidth={2} opacity={0.5} strokeLinecap="round" />}
    </g>
  );
};

/* ---------- gelas kopi kaca (kopi hitam, ampas di dasar), uap melingkar naik; cold = tanpa uap ---------- */
export const CoffeeGlass: React.FC<{t: number; s?: number; cold?: boolean; level?: number}> = ({t, s = 1, cold = false, level = 0.78}) => {
  const id = useSid('cg');
  const H = 58, top = -H, ly = -H * level;
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <clipPath id={`${id}c`}><path d={`M -19 ${top} L 19 ${top} L 15 0 L -15 0 Z`} /></clipPath>
        <linearGradient id={`${id}k`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A3420" /><stop offset="1" stopColor="#1A0D07" /></linearGradient>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect x={-22} y={top} width={44} height={H} fill="#C9D2E0" opacity={0.12} />
        <rect x={-22} y={ly} width={44} height={-ly} fill={`url(#${id}k)`} />
        <rect x={-22} y={-9} width={44} height={9} fill="#0C0604" />
        <ellipse cx={0} cy={ly} rx={18} ry={3} fill="#8A5A38" opacity={0.85} />
      </g>
      <path d={`M -19 ${top} L 19 ${top} L 15 0 L -15 0 Z`} fill="none" stroke="#E8EEF8" strokeWidth={2.2} opacity={0.75} />
      <path d={`M -13 ${top + 6} L -10 -6`} stroke="#FFFFFF" strokeWidth={3} opacity={0.55} strokeLinecap="round" />
      <path d={`M -19 ${top} L 19 ${top}`} stroke="#FFD2A0" strokeWidth={2.6} opacity={0.9} />
      {!cold && [0, 1, 2].map((i) => {
        const c = ((t / 70) + i / 3) % 1;
        return <path key={i} d={`M ${-8 + i * 8} ${top - 4 - c * 70} q ${8 * Math.sin(t / 9 + i)} -14 0 -28 q ${-8 * Math.sin(t / 11 + i)} -14 0 -28`} stroke="#F4EDE4"
          strokeWidth={4 - c * 2} fill="none" strokeLinecap="round" opacity={Math.sin(c * Math.PI) * 0.45} />;
      })}
    </g>
  );
};

/* ---------- HP generik bezel tipis. mode: 'adult' = isi blur pink + sensor bar + badge 18+ (tanpa gambar orang);
 * 'folders' = grid folder kecil blur magenta; 'off' = layar hitam memantulkan wajah samar. on = 0..1 (meredup ke off) ---------- */
export const HandPhone: React.FC<{t: number; w?: number; mode?: 'adult' | 'folders'; on?: number; glow?: boolean}> = ({t, w = 70, mode = 'adult', on = 1, glow = true}) => {
  const id = useSid('hp');
  const h = w * 1.95, r = w * 0.16;
  const col = mode === 'adult' ? '#FF4FA3' : '#E04CFF';
  return (
    <g>
      <defs>
        <clipPath id={`${id}s`}><rect x={-w / 2 + 4} y={-h / 2 + 4} width={w - 8} height={h - 8} rx={r * 0.8} /></clipPath>
        <filter id={`${id}b`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={w * 0.07} /></filter>
        <radialGradient id={`${id}g`}><stop offset="0" stopColor={col} stopOpacity={0.55} /><stop offset="1" stopColor={col} stopOpacity={0} /></radialGradient>
      </defs>
      {glow && on > 0.01 && <ellipse cx={0} cy={0} rx={w * 2.6} ry={w * 2.4} fill={`url(#${id}g)`} opacity={on} />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="#0B0C12" stroke="#3A3F52" strokeWidth={2.5} />
      <g clipPath={`url(#${id}s)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#05060A" />
        {/* layar mati: pantulan samar wajah (oval) + kilap diagonal */}
        <ellipse cx={w * 0.04} cy={-h * 0.08} rx={w * 0.26} ry={w * 0.32} fill="#8A93AA" opacity={0.12 * (1 - on)} />
        <path d={`M ${-w / 2} ${-h * 0.1} L ${w / 2} ${-h * 0.42} L ${w / 2} ${-h * 0.3} L ${-w / 2} ${h * 0.02} Z`} fill="#FFFFFF" opacity={0.06 + 0.06 * (1 - on)} />
        <g opacity={on}>
          {mode === 'adult' ? (
            <g>
              <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#3A0F2A" />
              <g filter={`url(#${id}b)`}>
                <ellipse cx={-w * 0.12 + Math.sin(t / 20) * 3} cy={-h * 0.12} rx={w * 0.32} ry={h * 0.2} fill="#FF7AB8" />
                <ellipse cx={w * 0.18} cy={h * 0.14} rx={w * 0.3} ry={h * 0.16} fill="#FFB0D2" />
                <ellipse cx={-w * 0.1} cy={h * 0.3} rx={w * 0.34} ry={h * 0.1} fill="#C2357A" />
              </g>
              <rect x={-w * 0.62} y={-h * 0.08} width={w * 1.24} height={h * 0.13} fill="#050507" transform={`rotate(-12)`} />
              <circle cx={w * 0.25} cy={-h * 0.36} r={w * 0.17} fill="#E8203A" stroke="#FFFFFF" strokeWidth={1.6} />
              <text x={w * 0.25} y={-h * 0.36 + w * 0.06} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={w * 0.16} fill="#FFFFFF">18+</text>
            </g>
          ) : (
            <g>
              <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#22092C" />
              {Array.from({length: 6}).map((_, i) => (
                <g key={i} transform={`translate(${(i % 2 ? 1 : -1) * w * 0.2},${-h * 0.3 + Math.floor(i / 2) * h * 0.26})`}>
                  <path d={`M ${-w * 0.16} ${-w * 0.1} L ${-w * 0.04} ${-w * 0.1} L 0 ${-w * 0.06} L ${w * 0.16} ${-w * 0.06} L ${w * 0.16} ${w * 0.12} L ${-w * 0.16} ${w * 0.12} Z`}
                    fill={i === Math.floor(t / 14) % 6 ? '#FF8AF0' : '#B23CC8'} />
                  <rect x={-w * 0.13} y={-w * 0.03} width={w * 0.26} height={w * 0.12} fill="#F4B6FF" opacity={0.4} filter={`url(#${id}b)`} />
                </g>
              ))}
              <rect x={-w * 0.6} y={-h * 0.02} width={w * 1.2} height={h * 0.08} fill="#050507" transform="rotate(-10)" opacity={0.85} />
            </g>
          )}
        </g>
      </g>
      <rect x={-w * 0.12} y={-h / 2 + 7} width={w * 0.24} height={4} rx={2} fill="#1C1F2A" />
    </g>
  );
};

/* ---------- peta kertas terbuka KOSONG MELOMPONG: 3 panel lipatan (terang-gelap), sobekan kecil di ujung, tanpa gambar jalan ---------- */
export const BlankMap: React.FC<{w?: number; t?: number}> = ({w = 230}) => {
  const h = w * 0.66, pw = w / 3;
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${-w / 2 + i * pw} ${-h / 2 + (i === 1 ? 6 : 0)} L ${-w / 2 + (i + 1) * pw} ${-h / 2 + (i === 0 ? 6 : 0)} L ${-w / 2 + (i + 1) * pw} ${h / 2 - (i === 0 ? 6 : 0)}
          L ${-w / 2 + i * pw} ${h / 2 - (i === 1 ? 6 : 0)} Z`} fill={i === 1 ? '#D9CFB8' : '#EFE7D2'} stroke="#A99C80" strokeWidth={1.6} />
      ))}
      <path d={`M ${-w / 2} ${0} L ${w / 2} ${0}`} stroke="#B8AB8E" strokeWidth={1.4} opacity={0.6} strokeDasharray="3 5" />
      <path d={`M ${w / 2 - 22} ${-h / 2} l 8 10 l 6 -6 l 8 8`} stroke="#A99C80" strokeWidth={1.6} fill="none" />
      <text x={-w / 2 + 10} y={-h / 2 + 18} fontFamily={F} fontWeight={700} fontSize={12} fill="#9A8E74" opacity={0.7}>PETA</text>
    </g>
  );
};

/* ---------- tangan tanda OK (jempol + telunjuk melingkar, 3 jari tegak) ---------- */
const OkHand: React.FC = () => (
  <g>
    {[0, 1, 2].map((i) => <rect key={i} x={-4 + i * 10} y={-50 + i * 3} width={10} height={38} rx={5} fill={C.skin} stroke={C.skinShade} strokeWidth={1.4} />)}
    <rect x={-24} y={-18} width={44} height={36} rx={14} fill={C.skin} />
    <circle cx={-14} cy={-26} r={12} fill="none" stroke={C.skin} strokeWidth={10} />
    <circle cx={-14} cy={-26} r={12} fill="none" stroke={C.skinShade} strokeWidth={1.4} opacity={0.6} />
    <path d="M -16 4 Q 0 10 14 4" stroke={C.skinShade} strokeWidth={2} fill="none" />
  </g>
);

/* ---------- ayunan: dudukan papan karet + 2 rantai ke puncak (SWING_PIVOT) ---------- */
const SwingSeat: React.FC<{pivot: number}> = ({pivot}) => {
  const links = Math.floor((pivot - 150) / 22);
  return (
    <g>
      {[-1, 1].map((s) => (
        <g key={s}>
          {Array.from({length: links}).map((_, i) => (
            <ellipse key={i} cx={s * 92} cy={-150 - i * 22} rx={i % 2 ? 2.5 : 5.5} ry={12} fill="none" stroke={i % 2 ? '#5D6474' : '#8C93A3'} strokeWidth={3} />
          ))}
          <path d={`M ${s * 95} -150 L ${s * 95} ${-pivot}`} stroke="#FFB070" strokeWidth={1.6} opacity={0.35} />
        </g>
      ))}
      <path d="M -110 -150 Q 0 -128 110 -150 L 106 -132 Q 0 -110 -106 -132 Z" fill="#1B1D24" stroke="#3A3F4E" strokeWidth={3} />
      <path d="M -100 -148 Q 0 -127 100 -148" stroke="#FFB070" strokeWidth={2.5} fill="none" opacity={0.6} />
    </g>
  );
};

const TORSO = (g: DpGeo, el: React.ReactNode) => <g transform={`translate(${g.px},${g.py + g.liftY}) rotate(${g.lean})`}>{el}</g>;
const SWING_PIVOT = 720;

export const dpOuterBack = (g: DpGeo) => {
  if (g.noProps) return null;
  switch (g.cur) {
    case 'sipping_coffee_at_stall':
    case 'holding_phone_low_under_table':
    case 'chin_on_fist_listening':
      return g.noFurn ? null : <WoodBench />;
    case 'sitting_slumped_on_wooden_bench':
      return g.noFurn ? null : <WoodBench wet />;
    case 'sitting_on_swing_daydreaming':
      return g.noFurn ? null : <SwingSeat pivot={SWING_PIVOT} />;
    default: return null;
  }
};

export const dpFront = (g: DpGeo) => {
  if (g.noProps) return null;
  switch (g.cur) {
    case 'nodding_quick_ok':
      return <g transform={`translate(${g.AR.hand.x + 2},${g.AR.hand.y - 4}) scale(1.25)`}><OkHand /></g>;
    default: return null;
  }
};

export const dpHead = (_g: DpGeo) => null;

export const dpOuterFront = (g: DpGeo) => {
  if (g.noProps) return null;
  const {AR, AL, t} = g;
  const mid = {x: (AR.hand.x + AL.hand.x) / 2, y: (AR.hand.y + AL.hand.y) / 2};
  const k = g.k ?? 0;
  switch (g.cur) {
    case 'sipping_coffee_at_stall':
      return TORSO(g, <g transform={`translate(${AR.hand.x + 4},${AR.hand.y + 26})`}><CoffeeGlass t={t} s={1} /></g>);
    case 'holding_phone_low_under_table':
      // HP rendah di pangkuan, layar menghadap ke wajah (miring); propK 0 = nyala pink 18+, 1 = mati (hitam memantulkan wajah)
      return TORSO(g, <g transform={`translate(${mid.x},${mid.y - 18}) rotate(-8) scale(1,0.86)`}><HandPhone t={t} w={62} mode="adult" on={1 - cl(k)} /></g>);
    case 'staring_at_blank_map':
      return TORSO(g, <g transform={`translate(${mid.x},${mid.y + 2}) rotate(${Math.sin((t / 30) * 2 * Math.PI * 0.35) * 9})`}><BlankMap w={250} /></g>);
    case 'scrolling_folders_under_streetlight':
      return TORSO(g, <g transform={`translate(${AL.hand.x - 4},${AL.hand.y - 30}) rotate(-6)`}><HandPhone t={t} w={58} mode="folders" /></g>);
    default: return null;
  }
};
