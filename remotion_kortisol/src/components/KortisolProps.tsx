// PROPS & FURNITUR 21 POSE BARU video "kortisol & magnesium" (rig pria Character, outfit bomber navy). Semua props selalu bergerak (t = frame).
// k = propK (progres aksi 0..1: kecerahan layar turun, bola kempes, tuas turun, lemari terbuka, cokelat patah, uap dilepas, balon dilepas).
// Layer: ktOuterBack (frame luar, asal = tanah: furnitur di belakang badan), ktFront (frame torso: barang di tangan), ktHead (frame kepala),
// ktOuterFront (frame luar, paling depan). Objek penting MENYALA (glow amber/kuning ala ref-1) + label putih kecil.
// Konten 18+ HANYA blur + sensor bar + badge "18+" (Censor18Kt). Tanpa ketelanjangan/cairan tubuh.
import React from 'react';

type Pt = {x: number; y: number};
type Arm = {sh: Pt; el: Pt; hand: Pt; a2: number};
export type KtGeo = {cur: string; t: number; AR: Arm; AL: Arm; torsoH: number; headY: number; tx: number; pitchDY: number; noProps?: boolean;
  pelvisY: number; k?: number; ex?: string; back?: number};

export const KT_POSES = [
  'brushing_teeth_day_night_montage', 'plugging_earphones_sneaky', 'laptop_on_lap_dimming_screen', 'clutching_neck_tense', 'punching_arcade_bag',
  'playing_claw_machine', 'holding_deflated_prize', 'feeding_coins_repeatedly', 'pulling_big_lever_down', 'opening_pantry_glowing',
  'cracking_chocolate_bar', 'washing_spinach', 'eating_almonds_relaxed', 'sitting_in_taxi_backseat_stressed', 'checking_navigation_phone',
  'venting_steam_from_head', 'squeezing_through_fence_gap', 'sitting_park_bench_bouncing_leg', 'biting_nails_checking_watch',
  'stopping_jog_reading_signboard', 'running_into_sunrise_releasing_balloon',
] as const;

const F = 'Poppins';
const OUT = '#14161C';
export const AMB = '#FFC24A';
const PINK = '#FF5FA8';
const cl = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const c = cl(x); return c * c * (3 - 2 * c); };
const kOf = (g: KtGeo, def: number) => ((g.k ?? 0) > 0 ? (g.k as number) : def);
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// label putih kecil kapital (ala ref-1)
export const KtTag: React.FC<{x: number; y: number; text: string; s?: number; color?: string}> = ({x, y, text, s = 1, color = '#FFFFFF'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <text textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={22} letterSpacing={2.5} fill={color} stroke="#0B0D12" strokeWidth={5} paintOrder="stroke">{text}</text>
  </g>
);
// cahaya objek penting (halo radial berlapis, tanpa filter)
export const KtGlow: React.FC<{r: number; op?: number; color?: string; x?: number; y?: number}> = ({r, op = 0.5, color = AMB, x = 0, y = 0}) => (
  <g>{[1, 0.7, 0.45].map((f, i) => <circle key={i} cx={x} cy={y} r={r * f} fill={color} opacity={op * (0.16 + i * 0.12)} />)}</g>
);
// partikel cahaya naik pelan (ala ref-1)
export const KtMotes: React.FC<{t: number; w: number; h: number; n?: number; color?: string; seed?: number}> = ({t, w, h, n = 6, color = AMB, seed = 1}) => (
  <g>{Array.from({length: n}, (_, i) => { const ph = ((t / (70 + rnd(seed + i) * 40)) + rnd(seed * 3 + i)) % 1; return (
    <circle key={i} cx={(rnd(seed + i * 7) - 0.5) * w + Math.sin(t * 0.05 + i) * 6} cy={-ph * h} r={2.5 + rnd(i + seed) * 2.5} fill={color} opacity={Math.sin(ph * Math.PI) * 0.85} />
  ); })}</g>
);

// 18+ = blur pink + sensor bar + badge (tanpa isi apa pun)
export const Censor18Kt: React.FC<{w: number; h: number; t: number; dim?: number}> = ({w, h, t, dim = 1}) => (
  <g opacity={dim}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(w, h) * 0.06} fill="#C23A7E" />
    {Array.from({length: 4}, (_, i) => Array.from({length: 3}, (_, j) => (
      <rect key={`${i}${j}`} x={-w / 2 + (i * w) / 4} y={-h / 2 + (j * h) / 3} width={w / 4} height={h / 3}
        fill={['#FF7FB8', '#E0488F', '#FFA6CF', '#B8306E'][(i + j + Math.floor(t / 14)) % 4]} opacity={0.55} />
    )))}
    <rect x={-w / 2} y={-h * 0.09} width={w} height={h * 0.18} fill="#0B0D12" />
    <g transform={`translate(${w / 2 - Math.max(22, w * 0.16)},${-h / 2 + Math.max(16, h * 0.13)})`}>
      <rect x={-Math.max(18, w * 0.13)} y={-Math.max(11, h * 0.08)} width={Math.max(36, w * 0.26)} height={Math.max(22, h * 0.16)} rx={6} fill="#E8343E" stroke="#FFFFFF" strokeWidth={2} />
      <text y={Math.max(5, h * 0.04)} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={Math.max(13, w * 0.11)} fill="#FFFFFF">18+</text>
    </g>
  </g>
);

/* ---------------- props kecil (dipegang) ---------------- */
const Toothbrush: React.FC = () => (
  <g>
    <rect x={-6} y={-4} width={96} height={12} rx={6} fill="#5FC8E8" stroke={OUT} strokeWidth={3} />
    <rect x={70} y={-16} width={26} height={14} rx={4} fill="#FFFFFF" stroke={OUT} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={74 + i * 6} y1={-16} x2={74 + i * 6} y2={-4} stroke="#B8D8E8" strokeWidth={2} />)}
  </g>
);
const RinseCup: React.FC = () => (
  <g>
    <path d="M -24 -40 L 24 -40 L 19 18 L -19 18 Z" fill="#A9E4D8" stroke={OUT} strokeWidth={3.5} />
    <rect x={-22} y={-34} width={44} height={8} fill="#FFFFFF" opacity={0.45} />
  </g>
);
export const PhoneKt: React.FC<{t: number; w?: number; mode?: 'back' | 'notif' | 'map' | 'blur18' | 'dark'; n?: number; glow?: number; route?: number}> = ({
  t, w = 62, mode = 'back', n = 3, glow = 0, route = 0,
}) => {
  const h = w * 2, sw = w - 8, sh = h - 14;
  return (
    <g>
      {glow > 0 && <KtGlow r={w * 1.6} op={glow * 0.6} color={mode === 'blur18' ? PINK : '#9FD3FF'} />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.16} fill={mode === 'back' ? '#2C3346' : '#151821'} stroke={OUT} strokeWidth={3.5} />
      {mode === 'back' && <g><rect x={-w / 2 + 7} y={-h / 2 + 7} width={w * 0.34} height={w * 0.34} rx={6} fill="#151821" /><circle cx={-w / 2 + 7 + w * 0.17} cy={-h / 2 + 7 + w * 0.17} r={w * 0.09} fill="#3D4660" /></g>}
      {mode === 'blur18' && <Censor18Kt w={sw} h={sh} t={t} />}
      {mode === 'dark' && <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={w * 0.1} fill="#0B0D12" />}
      {mode === 'notif' && (
        <g>
          <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={w * 0.1} fill="#1E2433" />
          {Array.from({length: Math.min(n, 6)}, (_, i) => (
            <g key={i} transform={`translate(0,${-sh / 2 + 16 + i * (sh / 6.4)})`}>
              <rect x={-sw / 2 + 4} y={-8} width={sw - 8} height={sh / 7.6} rx={5} fill="#F3F5FA" opacity={0.95} />
              <circle cx={-sw / 2 + 12} cy={-8 + sh / 15.2} r={4} fill={i % 2 ? '#FF6B3D' : '#4E8BFF'} />
              <rect x={-sw / 2 + 20} y={-8 + sh / 15.2 - 3} width={(sw - 30) * (0.5 + 0.4 * rnd(i))} height={5} rx={2} fill="#9AA3B5" />
            </g>
          ))}
          {n > 0 && <g transform={`translate(${w / 2 - 4},${-h / 2 + 4})`}><circle r={13} fill="#FF3B3B" stroke="#FFFFFF" strokeWidth={2.5} /><text y={5} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={14} fill="#FFFFFF">{n > 9 ? '9+' : n}</text></g>}
        </g>
      )}
      {mode === 'map' && (
        <g>
          <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={w * 0.1} fill="#DDE6D2" />
          <path d={`M ${-sw / 2} ${-sh * 0.1} L ${sw / 2} ${-sh * 0.3} M ${-sw * 0.2} ${-sh / 2} L ${sw * 0.1} ${sh / 2} M ${-sw / 2} ${sh * 0.25} L ${sw / 2} ${sh * 0.15}`} stroke="#FFFFFF" strokeWidth={6} />
          <path d={`M ${-sw * 0.25} ${sh * 0.38} L ${-sw * 0.1} ${sh * 0.05} L ${sw * 0.2} ${-sh * 0.05} L ${sw * 0.15} ${-sh * 0.32}`} stroke="#2F7BFF" strokeWidth={5}
            fill="none" strokeLinecap="round" strokeDasharray="200" strokeDashoffset={200 * (1 - (route || (0.5 + 0.5 * Math.sin(t * 0.05))))} />
          <circle cx={sw * 0.15} cy={-sh * 0.32} r={7} fill="#E8343E" stroke="#FFFFFF" strokeWidth={2} />
          <circle cx={-sw * 0.25} cy={sh * 0.38} r={6} fill="#2F7BFF" stroke="#FFFFFF" strokeWidth={2} />
        </g>
      )}
    </g>
  );
};
const LaptopLap: React.FC<{t: number; bright: number; tap: number}> = ({t, bright, tap}) => (
  <g>
    <KtGlow r={150} y={-90} op={0.25 + 0.45 * bright} color={PINK} />
    {/* layar (miring 3/4 supaya terlihat penonton) */}
    <g transform="translate(0,-8) skewX(-10)">
      <rect x={-104} y={-150} width={208} height={142} rx={10} fill="#22262F" stroke={OUT} strokeWidth={4} />
      <g transform="translate(0,-79)"><Censor18Kt w={188} h={122} t={t} dim={0.35 + 0.65 * bright} /></g>
      <rect x={-94} y={-140} width={188} height={122} fill="#000" opacity={(1 - bright) * 0.55} />
      {/* OSD kecerahan */}
      <g transform="translate(-60,-34)" opacity={0.95}>
        <rect x={-6} y={-9} width={132} height={18} rx={9} fill="#0B0D12" opacity={0.8} />
        <circle cx={4} cy={0} r={5} fill="#FFE58A" />
        <rect x={16} y={-3} width={98} height={6} rx={3} fill="#4A4F5C" />
        <rect x={16} y={-3} width={98 * bright} height={6} rx={3} fill="#FFFFFF" />
      </g>
    </g>
    {/* alas keyboard */}
    <path d="M -118 -8 L 112 -8 L 128 18 L -102 18 Z" fill="#3A404D" stroke={OUT} strokeWidth={4} />
    {[0, 1, 2].map((i) => <rect key={i} x={-80 + i * 40} y={-2} width={30} height={8} rx={2} fill={i === 1 && tap ? '#FFE58A' : '#1E222B'} />)}
  </g>
);
const PrizeBall: React.FC<{t: number; k: number}> = ({t, k}) => {
  const d = sm(k), r = 52, sy = 1 - d * 0.55, sx = 1 + d * 0.25;
  return (
    <g>
      <KtGlow r={110 * (1 - d * 0.7)} op={0.55} color={PINK} />
      <g transform={`scale(${sx},${sy}) translate(0,${d * 30})`}>
        <path d={`M ${-r} 0 C ${-r} ${-r * 1.3} ${r} ${-r * 1.3} ${r} 0 C ${r} ${r * (1 - d * 0.6)} ${-r} ${r * (1 - d * 0.6)} ${-r} 0 Z`} fill="#FF7FB8" stroke={OUT} strokeWidth={4} />
        {d > 0.2 && <path d={`M ${-r * 0.7} ${-r * 0.2} q ${r * 0.35} ${r * 0.3} ${r * 0.7} 0 q ${r * 0.35} ${-r * 0.3} ${r * 0.7} 0`} stroke="#C2407E" strokeWidth={3} fill="none" opacity={d} />}
        <ellipse cx={-r * 0.35} cy={-r * 0.5} rx={r * 0.22} ry={r * 0.12} fill="#FFFFFF" opacity={0.5 * (1 - d)} />
        <text y={-r * 0.05} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={17} fill="#FFFFFF" stroke="#8E1F55" strokeWidth={3} paintOrder="stroke">DOPAMIN</text>
      </g>
      {d > 0.05 && d < 0.95 && [0, 1, 2].map((i) => <path key={i} d={`M ${60 + i * 10} ${-30 - i * 14} q 14 -4 22 6`} stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={0.6 * Math.sin(t * 0.6 + i)} strokeLinecap="round" />)}
    </g>
  );
};
const Coin: React.FC<{s?: number; rot?: number}> = ({s = 1, rot = 0}) => (
  <g transform={`scale(${s}) rotate(${rot})`}>
    <ellipse rx={16} ry={16} fill="#FFC93C" stroke={OUT} strokeWidth={3} />
    <ellipse rx={10} ry={10} fill="none" stroke="#C98A10" strokeWidth={2.5} />
    <text y={5} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={13} fill="#C98A10">T</text>
  </g>
);
const CoinCup: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M -34 -30 L 34 -30 L 28 30 L -28 30 Z" fill="#8E5BFF" stroke={OUT} strokeWidth={3.5} />
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={-18 + i * 12} cy={-32 - (i % 2) * 6} rx={12} ry={5} fill="#FFC93C" stroke={OUT} strokeWidth={2} />)}
    <text y={8} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={13} fill="#FFFFFF">TOKEN</text>
    <circle cx={22} cy={-40} r={3} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(t * 0.4)} />
  </g>
);
const ChocolateBar: React.FC<{k: number}> = ({k}) => {
  const b = sm((k - 0.45) / 0.15), half = (sd: 1 | -1) => (
    <g transform={`translate(${sd * b * 18},${-b * 6}) rotate(${sd * b * 14})`}>
      <rect x={sd > 0 ? 0 : -78} y={-26} width={78} height={52} rx={4} fill="#6B3A22" stroke={OUT} strokeWidth={3.5} />
      {[0, 1, 2].map((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={(sd > 0 ? 4 : -74) + i * 25} y={-22 + j * 24} width={21} height={20} rx={3} fill="#7E4A2C" stroke="#4A2614" strokeWidth={1.5} />))}
      <rect x={sd > 0 ? 40 : -78} y={-28} width={38} height={56} fill="#C8102E" stroke={OUT} strokeWidth={3} />
      <rect x={sd > 0 ? 40 : -78} y={-28} width={38} height={8} fill="#FFD23F" />
    </g>
  );
  return (
    <g>
      <KtGlow r={90} op={0.4} />
      {half(-1)}{half(1)}
      {b > 0.05 && [0, 1, 2, 3].map((i) => <rect key={i} x={-6 + rnd(i) * 12} y={10 + b * (20 + i * 14)} width={6} height={6} fill="#6B3A22" opacity={1 - b * 0.6} transform={`rotate(${i * 30})`} />)}
      {b > 0.05 && b < 0.95 && <path d="M -6 -40 l 6 -14 l 6 14" stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={1 - b} />}
    </g>
  );
};
const Spinach: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${Math.sin(t * 0.5) * 8})`}>
    <rect x={-6} y={-4} width={12} height={40} rx={4} fill="#9BC97A" stroke={OUT} strokeWidth={2.5} />
    {[-1, 0, 1].map((i) => (
      <path key={i} d={`M ${i * 10} 0 C ${i * 40 - 30} -40 ${i * 40 - 20} -90 ${i * 22} -100 C ${i * 40 + 24} -86 ${i * 40 + 30} -40 ${i * 10} 0 Z`}
        fill={['#2E9E4F', '#3CB960', '#2A8C45'][i + 1]} stroke={OUT} strokeWidth={3} />
    ))}
    {[0, 1, 2, 3].map((i) => { const ph = ((t / 9) + i / 4) % 1; return <circle key={i} cx={-30 + i * 20} cy={-60 + ph * 90} r={4} fill="#BFE8FF" opacity={1 - ph} />; })}
  </g>
);
const AlmondBowl: React.FC<{t: number}> = ({t}) => (
  <g>
    <KtGlow r={80} op={0.45} y={-14} />
    <path d="M -54 -16 Q 0 -26 54 -16 Q 48 30 0 34 Q -48 30 -54 -16 Z" fill="#F3EDE2" stroke={OUT} strokeWidth={3.5} />
    {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={-34 + i * 13} cy={-20 - (i % 2) * 6} rx={10} ry={6} transform={`rotate(${-20 + i * 14},${-34 + i * 13},${-20 - (i % 2) * 6})`} fill="#B8773E" stroke="#6A3D17" strokeWidth={2} />)}
    <KtTag x={0} y={60} text="ALMOND" s={0.8} />
    <circle cx={30} cy={-36} r={2.5} fill={AMB} opacity={0.5 + 0.5 * Math.sin(t * 0.3)} />
  </g>
);
const Almond: React.FC = () => <ellipse rx={10} ry={6} fill="#B8773E" stroke="#6A3D17" strokeWidth={2} transform="rotate(-30)" />;
const Wristwatch: React.FC<{t: number}> = ({t}) => (
  <g>
    <KtGlow r={44} op={0.5} color="#9FD3FF" />
    <rect x={-10} y={-30} width={20} height={60} rx={6} fill="#2A2E38" />
    <rect x={-24} y={-20} width={48} height={40} rx={9} fill="#14161C" stroke="#C9CED8" strokeWidth={3} />
    <text y={7} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={800} fontSize={17} fill="#7FE8FF">{Math.floor(t / 15) % 2 ? '23.59' : '23:59'}</text>
  </g>
);
const Seatbelt: React.FC<{torsoH: number}> = ({torsoH}) => (
  <g>
    <path d={`M ${-58} ${-torsoH + 18} L ${54} ${-18}`} stroke="#2A2D35" strokeWidth={18} strokeLinecap="round" />
    <path d={`M ${-58} ${-torsoH + 18} L ${54} ${-18}`} stroke="#3D414C" strokeWidth={10} strokeLinecap="round" />
    <rect x={44} y={-30} width={22} height={18} rx={3} fill="#9AA0AC" stroke={OUT} strokeWidth={2} />
  </g>
);

/* ---------------- furnitur / props besar (layer luar) ---------------- */
const OfficeChair: React.FC = () => (
  <g>
    <rect x={-80} y={-470} width={160} height={260} rx={30} fill="#262B36" stroke={OUT} strokeWidth={4} />
    <rect x={-90} y={-176} width={180} height={34} rx={12} fill="#2F3542" stroke={OUT} strokeWidth={4} />
    <rect x={-8} y={-142} width={16} height={92} fill="#4A505E" />
    <path d="M -80 -24 L 80 -24 M 0 -50 L 0 -24" stroke="#4A505E" strokeWidth={10} strokeLinecap="round" />
    {[-80, 0, 80].map((x) => <circle key={x} cx={x} cy={-12} r={11} fill="#1A1D24" />)}
  </g>
);
export const BedFrontKt: React.FC<{w?: number; sheet?: string}> = ({w = 560, sheet = '#6F78A8'}) => (
  <g>
    <rect x={-w / 2} y={-470} width={w} height={300} rx={26} fill="#3A2C3E" stroke={OUT} strokeWidth={4} />
    <rect x={-w / 2 + 24} y={-440} width={w * 0.3} height={80} rx={30} fill="#D9DCE8" stroke={OUT} strokeWidth={3} />
    <rect x={w / 2 - 24 - w * 0.3} y={-440} width={w * 0.3} height={80} rx={30} fill="#D9DCE8" stroke={OUT} strokeWidth={3} />
    <rect x={-w / 2 - 10} y={-196} width={w + 20} height={120} rx={22} fill={sheet} stroke={OUT} strokeWidth={4} />
    <path d={`M ${-w / 2} -150 Q 0 -128 ${w / 2} -150`} stroke="#FFFFFF" strokeWidth={4} opacity={0.25} fill="none" />
    <rect x={-w / 2} y={-76} width={w} height={60} rx={8} fill="#2A2030" stroke={OUT} strokeWidth={4} />
    <rect x={-w / 2 + 10} y={-16} width={22} height={16} fill="#1A141E" /><rect x={w / 2 - 32} y={-16} width={22} height={16} fill="#1A141E" />
  </g>
);
const ArcadeLever: React.FC<{t: number; hx: number; hy: number; k: number}> = ({t, hx, hy, k}) => {
  const px = 200, py = -60; // pivot (frame tanah)
  return (
    <g>
      <rect x={px - 70} y={py - 30} width={140} height={90} rx={12} fill="#3B2A63" stroke={OUT} strokeWidth={4} />
      <rect x={px - 56} y={py - 10} width={112} height={30} rx={6} fill="#0B0D12" />
      <text x={px} y={py + 12} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={18} fill={k > 0.8 ? '#7CF7A0' : '#FF5A5A'}>KORTISOL</text>
      <line x1={px} y1={py - 26} x2={hx} y2={hy} stroke="#BFC5D2" strokeWidth={16} strokeLinecap="round" />
      <line x1={px} y1={py - 26} x2={hx} y2={hy} stroke="#E8ECF4" strokeWidth={6} strokeLinecap="round" />
      <circle cx={px} cy={py - 26} r={18} fill="#2A2E38" stroke={OUT} strokeWidth={4} />
      <KtGlow r={70} x={hx} y={hy} op={0.6} color="#FF4B5C" />
      <circle cx={hx} cy={hy} r={30} fill="#FF3B4E" stroke={OUT} strokeWidth={4} />
      <ellipse cx={hx - 9} cy={hy - 10} rx={9} ry={6} fill="#FFFFFF" opacity={0.6} />
      {[0, 1, 2].map((i) => <circle key={i} cx={px - 40 + i * 40} cy={py + 48} r={6} fill={i < Math.round((1 - k) * 3) ? '#FF5A5A' : '#3A3F4C'} opacity={0.6 + 0.4 * Math.sin(t * 0.3 + i)} />)}
    </g>
  );
};
export const PantryKt: React.FC<{t: number; k: number; w?: number}> = ({t, k, w = 300}) => {
  const o = sm(k), h = 380, dw = w / 2;
  return (
    <g>
      <rect x={-w / 2 - 14} y={-h - 14} width={w + 28} height={h + 28} rx={10} fill="#E9E4DA" stroke={OUT} strokeWidth={4} />
      <rect x={-w / 2} y={-h} width={w} height={h} fill="#2A2420" />
      <g opacity={0.15 + 0.85 * o}>
        <KtGlow r={w * 0.75} y={-h / 2} op={0.75 * o} />
        {[0, 1, 2].map((r) => (
          <g key={r} transform={`translate(0,${-h + 40 + r * 120})`}>
            <rect x={-w / 2 + 8} y={74} width={w - 16} height={8} fill="#C9B89A" />
            {[0, 1, 2, 3].map((c) => {
              const on = sm((o - 0.25 - (r * 4 + c) * 0.045) / 0.12);
              return (
                <g key={c} transform={`translate(${-w / 2 + 40 + c * ((w - 80) / 3)},${40})`}>
                  <rect x={-24} y={-36} width={48} height={70} rx={8} fill={['#F2D9A0', '#B8773E', '#6B3A22', '#3CB960'][(c + r) % 4]} stroke={OUT} strokeWidth={3} opacity={0.6 + 0.4 * on} />
                  <rect x={-26} y={-44} width={52} height={12} rx={4} fill="#8A6B4A" stroke={OUT} strokeWidth={2.5} />
                  <circle cx={0} cy={0} r={30} fill="#FFE7A6" opacity={0.35 * on} />
                </g>
              );
            })}
          </g>
        ))}
        <KtMotes t={t} w={w * 0.8} h={h * 0.8} n={7} />
      </g>
      {/* 2 pintu berengsel di tepi luar, membuka ke luar (skala x) */}
      <g transform={`translate(${-w / 2},0) scale(${1 - o * 0.82},1)`}>
        <rect x={0} y={-h} width={dw} height={h} fill="#D8CDB9" stroke={OUT} strokeWidth={4} />
        <rect x={14} y={-h + 16} width={dw - 28} height={h - 32} rx={6} fill="none" stroke="#B9AC94" strokeWidth={3} />
        <rect x={dw - 22} y={-h / 2 - 22} width={8} height={44} rx={4} fill="#6B6255" />
      </g>
      <g transform={`translate(${w / 2},0) scale(${-(1 - o * 0.82)},1)`}>
        <rect x={0} y={-h} width={dw} height={h} fill="#D8CDB9" stroke={OUT} strokeWidth={4} />
        <rect x={14} y={-h + 16} width={dw - 28} height={h - 32} rx={6} fill="none" stroke="#B9AC94" strokeWidth={3} />
        <rect x={dw - 22} y={-h / 2 - 22} width={8} height={44} rx={4} fill="#6B6255" />
      </g>
    </g>
  );
};
const SinkCounter: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-160} y={-300} width={320} height={300} fill="#F4F1EA" stroke={OUT} strokeWidth={4} />
    <rect x={-176} y={-318} width={352} height={30} rx={6} fill="#E7EEF2" stroke={OUT} strokeWidth={4} />
    <path d="M -176 -312 L 176 -312" stroke="#FFFFFF" strokeWidth={4} opacity={0.8} />
    <path d="M -110 -300 L 110 -300 L 96 -250 L -96 -250 Z" fill="#B9C6CF" stroke={OUT} strokeWidth={3} />
    {/* keran */}
    <path d="M 70 -318 L 70 -400 Q 70 -430 40 -430 L 0 -430 L 0 -410" fill="none" stroke="#C9CED8" strokeWidth={14} strokeLinecap="round" />
    <path d="M 70 -318 L 70 -400 Q 70 -430 40 -430 L 0 -430 L 0 -410" fill="none" stroke={OUT} strokeWidth={3} opacity={0.4} />
    <rect x={-6} y={-408} width={12} height={110} fill="#BFE8FF" opacity={0.7 + 0.2 * Math.sin(t * 0.9)} />
    {[0, 1, 2, 3, 4].map((i) => { const ph = ((t / 11) + i / 5) % 1; return <circle key={i} cx={(i - 2) * 18 * ph * 2} cy={-300 - Math.sin(ph * Math.PI) * 30} r={4} fill="#BFE8FF" opacity={1 - ph} />; })}
    {[0, 1].map((i) => <rect key={i} x={-140 + i * 150} y={-260} width={130} height={240} rx={6} fill="none" stroke="#D6D1C6" strokeWidth={3} />)}
  </g>
);
const CarSeat: React.FC = () => (
  <g>
    <rect x={-110} y={-560} width={220} height={130} rx={40} fill="#3A3E4A" stroke={OUT} strokeWidth={4} />
    <rect x={-150} y={-470} width={300} height={330} rx={44} fill="#30343F" stroke={OUT} strokeWidth={4} />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 100} -440 L ${sd * 100} -170`} stroke="#262A33" strokeWidth={6} />)}
    <rect x={-160} y={-176} width={320} height={80} rx={26} fill="#383C48" stroke={OUT} strokeWidth={4} />
  </g>
);
export const ParkBenchKt: React.FC = () => (
  <g>
    {[0, 1, 2].map((i) => <rect key={i} x={-230} y={-420 + i * 44} width={460} height={30} rx={8} fill="#8A5A34" stroke={OUT} strokeWidth={3.5} />)}
    <rect x={-240} y={-176} width={480} height={30} rx={8} fill="#9C6A40" stroke={OUT} strokeWidth={3.5} />
    {[-1, 1].map((sd) => (
      <g key={sd}>
        <path d={`M ${sd * 200} -440 L ${sd * 200} 0 M ${sd * 200} -150 L ${sd * 240} -150`} stroke="#2A2E38" strokeWidth={14} strokeLinecap="round" />
        <path d={`M ${sd * 200} -146 Q ${sd * 250} -180 ${sd * 246} -250`} stroke="#2A2E38" strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>
    ))}
  </g>
);
const FenceMesh: React.FC<{t: number}> = ({t}) => {
  const lines: React.ReactNode[] = [];
  for (let i = -14; i < 14; i++) {
    lines.push(<line key={`a${i}`} x1={i * 44} y1={-760} x2={i * 44 + 760} y2={0} stroke="#9AA3B0" strokeWidth={3} />);
    lines.push(<line key={`b${i}`} x1={i * 44 + 760} y1={-760} x2={i * 44} y2={0} stroke="#9AA3B0" strokeWidth={3} />);
  }
  return (
    <g>
      <defs>
        <mask id="ktFenceHole">
          <rect x={-400} y={-800} width={1100} height={820} fill="#FFFFFF" />
          <path d="M -80 -30 C -110 -280 -40 -580 120 -610 C 280 -590 340 -300 310 -30 Z" fill="#000000" />
        </mask>
      </defs>
      <g mask="url(#ktFenceHole)" opacity={0.85}>{lines}</g>
      <path d="M -80 -30 C -110 -280 -40 -580 120 -610 C 280 -590 340 -300 310 -30" fill="none" stroke="#C9CED8" strokeWidth={5} strokeDasharray="10 8" />
      {[-300, 600].map((x) => <rect key={x} x={x - 9} y={-780} width={18} height={780} fill="#5A6170" stroke={OUT} strokeWidth={3} />)}
      <rect x={-300} y={-790} width={900} height={14} fill="#6A7180" />
      <circle cx={120} cy={-610} r={4} fill="#FFFFFF" opacity={0.6 + 0.4 * Math.sin(t * 0.4)} />
    </g>
  );
};
const KortisolBalloon: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`scale(${s}) rotate(${Math.sin(t * 0.06) * 5})`}>
    <KtGlow r={110} op={0.45} color="#FF4B4B" />
    <path d="M 0 70 C -78 40 -84 -80 0 -92 C 84 -80 78 40 0 70 Z" fill="#E8343E" stroke={OUT} strokeWidth={4} />
    <path d="M -6 70 L 6 70 L 0 80 Z" fill="#B8202B" stroke={OUT} strokeWidth={2.5} />
    <ellipse cx={-26} cy={-46} rx={14} ry={22} fill="#FFFFFF" opacity={0.35} transform="rotate(20,-26,-46)" />
    <text y={4} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={19} fill="#FFFFFF" stroke="#7A0E16" strokeWidth={3} paintOrder="stroke">KORTISOL</text>
  </g>
);
const Steam: React.FC<{t: number; k: number}> = ({t, k}) => {
  const burst = sm((k - 0.72) / 0.1);
  return (
    <g>
      {Array.from({length: 7}, (_, i) => {
        const ph = ((t / (burst > 0.5 ? 10 : 22)) + i / 7) % 1;
        const r = (10 + ph * 26) * (0.5 + burst * 1.2);
        return <circle key={i} cx={Math.sin(i * 2.1 + t * 0.05) * (8 + ph * 30)} cy={-ph * (60 + burst * 160)} r={r} fill="#F2F4F8" opacity={(1 - ph) * (0.35 + burst * 0.55)} />;
      })}
    </g>
  );
};
// katup panci presto di ubun-ubun: bobot bergetar makin cepat saat tekanan naik, lepas "PSST" saat k > 0,72
const ValveHead: React.FC<{t: number; k: number}> = ({t, k}) => {
  const p = Math.min(1, k / 0.72), rel = sm((k - 0.72) / 0.1);
  const jig = (1 - rel) * Math.sin(t * (1.2 + p * 2.6)) * (2 + p * 6);
  return (
    <g>
      <rect x={-30} y={-26} width={60} height={26} rx={6} fill="#B9C0CC" stroke={OUT} strokeWidth={3.5} />
      <g transform={`translate(0,${-26 - rel * 14}) rotate(${jig})`}>
        <rect x={-6} y={-34} width={12} height={34} fill="#8A919E" stroke={OUT} strokeWidth={3} />
        <rect x={-20} y={-52} width={40} height={22} rx={8} fill="#2A2E38" stroke={OUT} strokeWidth={3} />
      </g>
      {/* gauge tekanan */}
      <g transform="translate(58,-30)">
        <circle r={22} fill="#F4F1EA" stroke={OUT} strokeWidth={3} />
        <path d="M -16 6 A 17 17 0 0 1 16 6" stroke="#E8343E" strokeWidth={4} fill="none" />
        <line x1={0} y1={0} x2={Math.cos(Math.PI + (p * (1 - rel) + 0.05) * Math.PI) * 16} y2={Math.sin(Math.PI + (p * (1 - rel) + 0.05) * Math.PI) * 16} stroke={OUT} strokeWidth={3} strokeLinecap="round" />
      </g>
      <g transform={`translate(0,${-60 - rel * 14})`}><Steam t={t} k={k} /></g>
      {rel > 0.05 && rel < 0.98 && <text x={70} y={-120} fontFamily={F} fontWeight={900} fontSize={34} fill="#FFFFFF" stroke="#0B0D12" strokeWidth={5} paintOrder="stroke" opacity={Math.sin(rel * Math.PI)}>PSST</text>}
    </g>
  );
};

/* ---------------- hook layer ---------------- */
export const ktOuterBack = (g: KtGeo) => {
  const {cur, t} = g;
  if (g.noProps) return null;
  switch (cur) {
    case 'plugging_earphones_sneaky': return <OfficeChair />;
    case 'laptop_on_lap_dimming_screen':
    case 'clutching_neck_tense': return <BedFrontKt />;
    case 'opening_pantry_glowing': return <g transform="translate(330,-250)"><PantryKt t={t} k={kOf(g, 0.8)} /><KtTag x={0} y={-410} text="LEMARI DAPUR" s={0.9} /></g>;
    case 'washing_spinach': return <g transform="translate(250,0)"><SinkCounter t={t} /></g>;
    case 'sitting_in_taxi_backseat_stressed':
    case 'checking_navigation_phone':
    case 'venting_steam_from_head': return <CarSeat />;
    case 'sitting_park_bench_bouncing_leg':
    case 'biting_nails_checking_watch': return <ParkBenchKt />;
    default: return null;
  }
};
export const ktFront = (g: KtGeo) => {
  const {cur, t, AR, AL, torsoH} = g;
  if (g.noProps) return null;
  const mid = {x: (AR.hand.x + AL.hand.x) / 2, y: (AR.hand.y + AL.hand.y) / 2};
  switch (cur) {
    case 'brushing_teeth_day_night_montage':
      return (
        <g>
          <g transform={`translate(${AR.hand.x + 4},${AR.hand.y - 4}) rotate(-12)`}><Toothbrush /></g>
          <g transform={`translate(${AL.hand.x + 4},${AL.hand.y - 26})`}><RinseCup /></g>
        </g>
      );
    case 'plugging_earphones_sneaky': {
      const px = AL.hand.x - 4, py = AL.hand.y - 52;
      return (
        <g>
          <g transform={`translate(${px},${py}) rotate(-8)`}><PhoneKt t={t} w={58} mode="back" /></g>
          {/* kabel earphone: dari colokan di bawah HP (tangan kanan) naik ke 2 telinga */}
          <path d={`M ${AR.hand.x} ${AR.hand.y - 10} C ${AR.hand.x - 30} ${AR.hand.y - 90} -70 ${-torsoH - 40} -78 ${-torsoH - 110}`} stroke="#F4F4F6" strokeWidth={4} fill="none" />
          <path d={`M ${AR.hand.x} ${AR.hand.y - 10} C ${AR.hand.x + 40} ${AR.hand.y - 90} 70 ${-torsoH - 40} 78 ${-torsoH - 110}`} stroke="#F4F4F6" strokeWidth={4} fill="none" />
          <g transform={`translate(${AR.hand.x},${AR.hand.y - 8})`}><rect x={-5} y={-18} width={10} height={20} rx={3} fill="#F4F4F6" stroke={OUT} strokeWidth={2} /></g>
        </g>
      );
    }
    case 'laptop_on_lap_dimming_screen':
    case 'clutching_neck_tense': {
      const k = cur === 'laptop_on_lap_dimming_screen' ? kOf(g, 0.3) : 1;
      const bright = cur === 'laptop_on_lap_dimming_screen' ? 1 - 0.7 * sm(k) : 0.32;
      return <g transform="translate(30,-30)"><LaptopLap t={t} bright={bright} tap={cur === 'laptop_on_lap_dimming_screen' && Math.sin(t * 0.5) > 0.3 ? 1 : 0} /></g>;
    }
    case 'holding_deflated_prize':
      return <g transform={`translate(${mid.x},${mid.y - 50})`}><PrizeBall t={t} k={kOf(g, 0.6)} /></g>;
    case 'feeding_coins_repeatedly':
      return (
        <g>
          <g transform={`translate(${AL.hand.x + 4},${AL.hand.y - 30})`}><CoinCup t={t} /></g>
          <g transform={`translate(${AR.hand.x + 8},${AR.hand.y - 18})`}><Coin s={0.9} rot={70} /></g>
        </g>
      );
    case 'cracking_chocolate_bar':
      return <g transform={`translate(${mid.x},${mid.y - 18})`}><ChocolateBar k={kOf(g, 0.7)} /></g>;
    case 'washing_spinach':
      return <g transform={`translate(${mid.x},${mid.y - 20})`}><Spinach t={t} /></g>;
    case 'eating_almonds_relaxed':
      return (
        <g>
          <g transform={`translate(${AL.hand.x + 6},${AL.hand.y - 20})`}><AlmondBowl t={t} /></g>
          <g transform={`translate(${AR.hand.x + 2},${AR.hand.y - 14})`}><Almond /></g>
        </g>
      );
    case 'sitting_in_taxi_backseat_stressed':
      return (
        <g>
          <Seatbelt torsoH={torsoH} />
          <g transform={`translate(${AL.hand.x - 2},${AL.hand.y - 54}) rotate(6)`}><PhoneKt t={t} w={56} mode="notif" n={2 + Math.floor(kOf(g, 0.6) * 10)} glow={0.5} /></g>
        </g>
      );
    case 'checking_navigation_phone':
      return (
        <g>
          <Seatbelt torsoH={torsoH} />
          <g transform={`translate(${mid.x},${mid.y - 30})`}><PhoneKt t={t} w={58} mode="map" glow={0.7} route={kOf(g, 0.7)} /></g>
        </g>
      );
    case 'venting_steam_from_head':
      return <Seatbelt torsoH={torsoH} />;
    case 'biting_nails_checking_watch':
      return <g transform={`translate(${AL.hand.x - 4},${AL.hand.y + 8}) rotate(-20)`}><Wristwatch t={t} /></g>;
    default: return null;
  }
};
export const ktHead = (g: KtGeo) => {
  const {cur, t, tx, pitchDY} = g;
  if ((g.back ?? 0) > 0.5) return null;
  switch (cur) {
    case 'brushing_teeth_day_night_montage':
      return <g>{[0, 1, 2].map((i) => <circle key={i} cx={-6 + i * 10 + tx} cy={62 + pitchDY + Math.sin(t * 0.9 + i) * 2} r={4 + (i % 2) * 2} fill="#FFFFFF" opacity={0.85} />)}</g>;
    case 'plugging_earphones_sneaky':
      return <g>{[-1, 1].map((sd) => <circle key={sd} cx={sd * 82 + tx * 0.3} cy={14 + pitchDY * 0.5} r={11} fill="#F4F4F6" stroke={OUT} strokeWidth={2.5} />)}</g>;
    case 'laptop_on_lap_dimming_screen':
    case 'clutching_neck_tense':
      return <ellipse cx={tx} cy={40 + pitchDY} rx={90} ry={76} fill={PINK} opacity={0.12 + 0.05 * Math.sin(t * 0.7)} />;
    case 'venting_steam_from_head':
      return <g transform={`translate(${tx * 0.4},-104)`}><ValveHead t={t} k={kOf(g, 0.5)} /></g>;
    default: return null;
  }
};
export const ktOuterFront = (g: KtGeo) => {
  const {cur, t, AR, AL, pelvisY} = g;
  if (g.noProps) return null;
  switch (cur) {
    case 'pulling_big_lever_down': {
      const hx = (AR.hand.x + AL.hand.x) / 2 + 6, hy = (AR.hand.y + AL.hand.y) / 2 - pelvisY - 6;
      return <ArcadeLever t={t} hx={hx} hy={hy} k={kOf(g, 0.8)} />;
    }
    case 'squeezing_through_fence_gap':
      return <g transform="translate(-95,0)"><FenceMesh t={t} /></g>;
    case 'running_into_sunrise_releasing_balloon': {
      const k = kOf(g, 0.3), rel = sm((k - 0.45) / 0.5), hx = AL.hand.x, hy = AL.hand.y - pelvisY;
      const bx = hx + 40 + rel * 260, by = hy - 230 - rel * 520;
      return (
        <g opacity={1 - sm((rel - 0.8) / 0.2)}>
          <path d={`M ${bx} ${by + 80} C ${bx - 20} ${by + 150} ${rel > 0.05 ? bx - 40 : hx + 30} ${rel > 0.05 ? by + 210 : hy - 60} ${rel > 0.05 ? bx - 10 : hx} ${rel > 0.05 ? by + 260 : hy - 6}`} stroke="#F4F4F6" strokeWidth={3} fill="none" />
          <g transform={`translate(${bx},${by})`}><KortisolBalloon t={t} s={0.85 - rel * 0.35} /></g>
        </g>
      );
    }
    default: return null;
  }
};
