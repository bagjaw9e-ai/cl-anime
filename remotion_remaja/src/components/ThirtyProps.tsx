// PROPS & FURNITUR 32 POSE BARU video "30 hari v3" (rig pria Character, outfit 'tee30' / 'jacket30' / 'bare30'). Semua props selalu bergerak
// (t = frame). k = propK (progres aksi; pose ber-`fling`: 0..0,4 ancang-ancang, 0,4..0,55 ayunan, >0,55 hasil akhir).
// Layer: thOuterBack (frame luar, asal = tanah: furnitur di belakang badan), thFront (frame torso: barang di tangan, paling depan),
// thHead (frame kepala), thOuterFront (frame luar, paling depan: benda dilempar, toples, ring, kayak, selimut).
// Objek penting MENYALA KUNING (gaya ref-1) + label putih kecil. Konten 18+ HANYA mosaik blur + sensor bar + badge "18+".
import React from 'react';

type Pt = {x: number; y: number};
type Arm = {sh: Pt; el: Pt; hand: Pt; a2: number};
export type ThGeo = {cur: string; t: number; AR: Arm; AL: Arm; torsoH: number; headY: number; tx: number; pitchDY: number; noProps?: boolean;
  pelvisY: number; k?: number; ex?: string; back?: number};

export const TH_POSES = [
  'staring_at_brain_jar', 'tossing_tissue_box_in_bin', 'tapping_uninstall', 'writing_on_mini_whiteboard', 'kicking_off_blanket_sweaty',
  'reading_body_checklist', 'following_worn_footpath', 'lying_watching_ceiling_fan', 'sitting_alone_under_bulb', 'crawling_to_charging_phone',
  'stuffing_phone_in_wardrobe', 'leaning_on_shaking_wardrobe', 'dribbling_basketball', 'reading_tablet_highlighting', 'jumping_dunk', 'landing_casual',
  'slumped_on_laundry_chair', 'staring_at_washer_window', 'pacing_between_washers', 'holding_glowing_card_spotlight', 'replugging_patch_cables',
  'watering_plants', 'flipping_phone_under_pot', 'pressing_big_choice_button', 'stacking_tall_block_tower', 'stepping_out_of_cage',
  'commanding_dog_sit', 'raising_flag', 'walking_barefoot_sand', 'passing_small_flag_running', 'paddling_kayak', 'stripping_bedsheet_calm',
] as const;

const kOf = (g: ThGeo, def: number) => ((g.k ?? 0) > 0 ? (g.k as number) : def);
const F = 'Poppins';
const cl = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const c = cl(x); return c * c * (3 - 2 * c); };
const flight = (k: number) => sm((k - 0.47) / 0.4);
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const YEL = '#FFD23F';
const OUT = '#14161C';

// label putih kecil kapital ala ref-1
export const PropTag: React.FC<{x: number; y: number; text: string; s?: number}> = ({x, y, text, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <text textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={22} letterSpacing={2.5} fill="#FFFFFF" stroke="#0B0D12" strokeWidth={5} paintOrder="stroke">{text}</text>
  </g>
);
// cahaya kuning objek penting (halo radial ringan, bukan filter)
export const YGlow: React.FC<{r: number; op?: number; color?: string; x?: number; y?: number}> = ({r, op = 0.5, color = YEL, x = 0, y = 0}) => (
  <g>
    {[1, 0.7, 0.45].map((f, i) => <circle key={i} cx={x} cy={y} r={r * f} fill={color} opacity={op * (0.18 + i * 0.12)} />)}
  </g>
);

/* ======================= komponen props (diekspor untuk scene/ilustrasi) ======================= */
// layar 18+ disensor: mosaik pink blur + bar hitam + badge 18+ (TANPA konten apa pun di baliknya)
export const Censor18Th: React.FC<{w: number; h: number; t: number}> = ({w, h, t}) => (
  <g>
    {Array.from({length: 4}).map((_, r) => Array.from({length: 3}).map((__, c) => (
      <rect key={`${r}${c}`} x={-w / 2 + (c * w) / 3} y={-h / 2 + (r * h) / 4} width={w / 3 + 0.5} height={h / 4 + 0.5}
        fill={['#FF7FB6', '#E8559A', '#FF9FC8', '#C9407E'][(r * 3 + c + Math.floor(t / 8)) % 4]} />
    )))}
    <rect x={-w / 2} y={-h * 0.1} width={w} height={h * 0.2} fill="#0B0B10" />
    <rect x={w * 0.08} y={-h / 2 + 6} width={w * 0.38} height={h * 0.16} rx={4} fill="#E8343E" />
    <text x={w * 0.27} y={-h / 2 + 6 + h * 0.12} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={h * 0.11} fill="#FFFFFF">18+</text>
  </g>
);
// HP tipis modern (casing grafit, notch pil); mode: dark | adult | uninstall | charge | down (tertelungkup)
export const PhoneTh: React.FC<{t: number; w?: number; mode?: 'dark' | 'adult' | 'uninstall' | 'charge' | 'down'; glow?: number; press?: number}> = ({t, w = 70, mode = 'dark', glow = 0, press = 0}) => {
  const h = w * 2.05, sw = w - 10, sh = h - 12;
  if (mode === 'down') return (
    <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.16} fill="#2E323C" stroke={OUT} strokeWidth={3} />
      <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w * 0.34} height={w * 0.34} rx={6} fill="#1B1E25" /><circle cx={-w / 2 + 8 + w * 0.17} cy={-h / 2 + 8 + w * 0.17} r={w * 0.09} fill="#0E1015" /></g>
  );
  const scr = mode === 'adult' ? '#FF6FAE' : mode === 'charge' ? YEL : mode === 'uninstall' ? '#EEF1F6' : '#1A1E28';
  return (
    <g>
      {glow > 0 && <YGlow r={w * 1.3} op={0.55 * glow} color={mode === 'adult' ? '#FF5FA2' : mode === 'charge' ? YEL : '#9FC8FF'} />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.16} fill="#1A1C22" stroke={OUT} strokeWidth={3} />
      <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={w * 0.12} fill={scr} />
      {mode === 'adult' && <g transform="translate(0,0)"><Censor18Th w={sw - 6} h={sh - 10} t={t} /></g>}
      {mode === 'charge' && (
        <g>
          <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={w * 0.12} fill="#2A2410" />
          <rect x={-sw * 0.22} y={-sh * 0.2} width={sw * 0.44} height={sh * 0.34} rx={4} fill="none" stroke={YEL} strokeWidth={3} />
          <rect x={-sw * 0.18} y={-sh * 0.16 + sh * 0.26 * (1 - ((t % 60) / 60))} width={sw * 0.36} height={sh * 0.26 * ((t % 60) / 60)} fill={YEL} />
          <path d={`M 2 ${-sh * 0.12} L -6 ${sh * 0.0} L 1 ${sh * 0.0} L -2 ${sh * 0.1} L 7 ${-sh * 0.03} L 0 ${-sh * 0.03} Z`} fill="#2A2410" />
        </g>
      )}
      {mode === 'uninstall' && (
        <g>
          <rect x={-sw * 0.42} y={-sh * 0.16} width={sw * 0.84} height={sh * 0.36} rx={6} fill="#FFFFFF" stroke="#C8CED8" strokeWidth={2} />
          <rect x={-sw * 0.36} y={-sh * 0.1} width={sw * 0.72} height={5} rx={2} fill="#5B6270" />
          <rect x={-sw * 0.36} y={-sh * 0.02} width={sw * 0.5} height={5} rx={2} fill="#9AA1AE" />
          <rect x={-sw * 0.36} y={sh * 0.07} width={sw * 0.72} height={sh * 0.09} rx={4} fill={press > 0.5 ? '#B81F2A' : '#E8343E'} />
        </g>
      )}
      <rect x={-w * 0.14} y={-sh / 2 + 4} width={w * 0.28} height={6} rx={3} fill="#0B0C10" />
    </g>
  );
};
// toples kaca bertutup berisi otak menyala kuning + gelembung naik
export const BrainJarTh: React.FC<{t: number; s?: number; squish?: number}> = ({t, s = 1, squish = 0}) => (
  <g transform={`scale(${s})`}>
    <YGlow r={150} op={0.55} y={-90} />
    <rect x={-74} y={-176} width={148} height={176} rx={30} fill="#BFE6F2" opacity={0.18} stroke="#DDF4FA" strokeWidth={5} />
    <g transform={`translate(0,${-88 + Math.sin(t * 0.08) * 5}) rotate(${Math.sin(t * 0.05) * 4})`}>
      <path d="M -50 8 C -62 -16 -44 -46 -18 -44 C -10 -60 18 -60 26 -44 C 50 -48 64 -20 52 2 C 60 22 40 40 18 34 C 8 46 -16 46 -24 34 C -46 38 -60 24 -50 8 Z" fill="#FFE27A" stroke="#E0A21F" strokeWidth={4} />
      <path d="M -30 -20 Q -16 -30 -4 -18 Q 8 -6 22 -18 M -36 10 Q -20 0 -6 12 Q 10 22 26 8 M 0 -40 Q -4 -26 2 -14" stroke="#E0A21F" strokeWidth={3.5} fill="none" strokeLinecap="round" />
    </g>
    {[0, 1, 2, 3, 4].map((i) => { const ph = ((t / 40) + i / 5) % 1; return <circle key={i} cx={-44 + rnd(i) * 88} cy={-14 - ph * 150} r={3 + rnd(i + 3) * 4} fill="#FFFFFF" opacity={0.5 * (1 - ph)} />; })}
    <rect x={-82} y={-196} width={164} height={26} rx={8} fill="#C9A15A" stroke={OUT} strokeWidth={3} />
    <rect x={-82} y={-196} width={164} height={8} rx={4} fill="#E6C27A" />
    <path d="M -54 -150 Q -60 -90 -54 -30" stroke="#FFFFFF" strokeWidth={8} opacity={0.45} strokeLinecap="round" fill="none" />
    {squish > 0 && <ellipse cx={-70} cy={-110} rx={10 * squish} ry={26 * squish} fill="#FFFFFF" opacity={0.35} />}
  </g>
);
export const DeskTh: React.FC<{w?: number; h?: number}> = ({w = 300, h = 250}) => (
  <g>
    <rect x={-w / 2 + 16} y={-h} width={14} height={h} fill="#5A4130" /><rect x={w / 2 - 30} y={-h} width={14} height={h} fill="#5A4130" />
    <rect x={-w / 2} y={-h - 18} width={w} height={22} rx={5} fill="#8A6446" stroke={OUT} strokeWidth={3} />
    <rect x={-w / 2} y={-h - 18} width={w} height={6} rx={3} fill="#A87E5A" />
  </g>
);
export const TissueBoxTh: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-46} y={-34} width={92} height={60} rx={6} fill="#7FC6E8" stroke={OUT} strokeWidth={3} />
    <path d="M -46 -6 Q 0 10 46 -6" stroke="#5AA6CC" strokeWidth={4} fill="none" />
    <path d="M -12 -34 Q -8 -58 6 -54 Q 14 -50 10 -34 Z" fill="#FFFFFF" stroke="#C9D3DC" strokeWidth={2} />
  </g>
);
export const WasteBinTh: React.FC<{t: number; hit?: number}> = ({t, hit = 0}) => (
  <g transform={`translate(0,0) rotate(${hit > 0 ? Math.sin(hit * 18) * 6 * (1 - hit) : 0},0,0)`}>
    <path d="M -58 -150 L 58 -150 L 46 0 L -46 0 Z" fill="#59606E" stroke={OUT} strokeWidth={4} />
    {[-30, 0, 30].map((x) => <path key={x} d={`M ${x} -130 L ${x * 0.8} -14`} stroke="#3F4552" strokeWidth={5} strokeLinecap="round" />)}
    <rect x={-64} y={-160} width={128} height={16} rx={6} fill="#6E7584" stroke={OUT} strokeWidth={3} />
  </g>
);
// whiteboard mini dengan tulisan "0/30" yang ditulis bertahap (k 0..1)
export const MiniBoardTh: React.FC<{t: number; k: number; w?: number}> = ({t, k, w = 260}) => {
  const h = w * 0.72, L = 420;
  return (
    <g>
      <rect x={-w / 2 - 10} y={-h / 2 - 10} width={w + 20} height={h + 20} rx={10} fill="#B8BEC8" stroke={OUT} strokeWidth={4} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="#F6F8FB" />
      <path d={`M ${-w / 2 + 14} ${-h / 2 + 16} l ${w * 0.4} 0`} stroke="#DCE2EA" strokeWidth={4} strokeLinecap="round" />
      <g transform={`translate(0,${h * 0.06}) scale(${w / 260})`}>
        <path d="M -78 -38 C -104 -38 -104 38 -78 38 C -52 38 -52 -38 -78 -38 Z M -30 44 L 2 -44 M 26 -26 C 30 -46 66 -46 66 -24 C 66 -8 44 -8 44 -8 C 70 -8 72 30 46 34 C 30 36 22 26 22 20 M 104 -38 C 78 -38 78 38 104 38 C 130 38 130 -38 104 -38 Z"
          stroke="#1F6FE0" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L * 2.2} strokeDashoffset={L * 2.2 * (1 - sm(k))} />
      </g>
      <rect x={-w / 2 + 10} y={h / 2 - 4} width={w * 0.5} height={10} rx={4} fill="#9AA1AE" />
      <rect x={w * 0.18 + Math.sin(t * 0.05) * 2} y={h / 2 - 10} width={34} height={12} rx={5} fill="#1F6FE0" />
    </g>
  );
};
export const MarkerTh: React.FC = () => (
  <g><rect x={-7} y={-46} width={14} height={50} rx={4} fill="#EEF1F6" stroke={OUT} strokeWidth={2.5} /><rect x={-7} y={-46} width={14} height={14} rx={4} fill="#1F6FE0" /><path d="M -4 4 L 0 14 L 4 4 Z" fill="#1F6FE0" /></g>
);
// kasur rendah sederhana (furnitur pose rebahan): sprei + bantal, rangka kayu
export const MattressTh: React.FC<{w?: number; sheet?: string}> = ({w = 640, sheet = '#9DB0D8'}) => (
  <g>
    <rect x={-w / 2} y={-150} width={w} height={70} rx={12} fill="#6B4C36" stroke={OUT} strokeWidth={4} />
    <rect x={-w / 2 - 6} y={-226} width={w + 12} height={84} rx={22} fill={sheet} stroke={OUT} strokeWidth={4} />
    <path d={`M ${-w / 2 + 20} -196 Q 0 -186 ${w / 2 - 20} -196`} stroke="#FFFFFF" strokeWidth={4} opacity={0.3} fill="none" />
    <rect x={-w / 2 - 4} y={-300} width={26} height={220} rx={8} fill="#6B4C36" stroke={OUT} strokeWidth={4} />
    <rect x={-w / 2 + 6} y={-268} width={150} height={52} rx={22} fill="#EEF2F8" stroke={OUT} strokeWidth={4} />
    <rect x={-w / 2} y={-80} width={18} height={80} fill="#5A3F2C" /><rect x={w / 2 - 18} y={-80} width={18} height={80} fill="#5A3F2C" />
  </g>
);
// selimut kotak-kotak (off = 0 menutupi, 1 tersingkap terlempar ke kanan)
export const BlanketTh: React.FC<{t: number; off: number; w?: number}> = ({t, off, w = 520}) => {
  const o = sm(off), wave = Math.sin(t * 0.4) * 10 * (1 - o) + Math.sin(t * 0.9) * 18 * o * (1 - o) * 4;
  return (
    <g transform={`translate(${o * 380},${-o * 140}) rotate(${o * 28})`}>
      <path d={`M ${-w / 2} -200 Q 0 ${-236 + wave} ${w / 2} -210 L ${w / 2 + 10} -130 Q 0 ${-110 - wave} ${-w / 2 - 6} -128 Z`} fill="#4E7A62" stroke={OUT} strokeWidth={4} />
      {[-0.3, 0, 0.3].map((p) => <path key={p} d={`M ${w * p} -214 L ${w * p + 6} -120`} stroke="#3B5E4A" strokeWidth={6} opacity={0.8} />)}
      <path d={`M ${-w / 2 + 6} -170 Q 0 ${-186 + wave} ${w / 2 - 4} -172`} stroke="#3B5E4A" strokeWidth={6} fill="none" opacity={0.8} />
    </g>
  );
};
// clipboard cek tubuh: 3 baris dengan centang/silang berkedip bergantian
export const ClipboardTh: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-86} y={-110} width={172} height={220} rx={12} fill="#B88A5A" stroke={OUT} strokeWidth={4} />
    <rect x={-72} y={-92} width={144} height={190} rx={6} fill="#FBFAF6" />
    <rect x={-30} y={-122} width={60} height={26} rx={6} fill="#9AA1AE" stroke={OUT} strokeWidth={3} />
    {['LAPAR', 'HAUS', 'SAKIT'].map((w, i) => {
      const on = (t / 10 - i) % 4 > 0;
      return (
        <g key={w} transform={`translate(0,${-52 + i * 56})`}>
          <text x={-58} y={10} fontFamily={F} fontWeight={800} fontSize={24} fill="#2A2F3A">{w}</text>
          <rect x={30} y={-14} width={30} height={30} rx={5} fill="none" stroke="#2A2F3A" strokeWidth={3} />
          {on && <path d="M 35 -9 L 55 11 M 55 -9 L 35 11" stroke="#E8343E" strokeWidth={5} strokeLinecap="round" />}
        </g>
      );
    })}
  </g>
);
export const BallTh: React.FC<{r?: number; rot?: number; glow?: number}> = ({r = 34, rot = 0, glow = 0}) => (
  <g transform={`rotate(${rot})`}>
    {glow > 0 && <YGlow r={r * 2.4} op={0.45 * glow} color="#FF9A3D" />}
    <circle r={r} fill="#E8702A" stroke={OUT} strokeWidth={3.5} />
    <path d={`M ${-r} 0 H ${r} M 0 ${-r} V ${r} M ${-r * 0.68} ${-r * 0.74} C ${-r * 0.26} ${-r * 0.3} ${-r * 0.26} ${r * 0.3} ${-r * 0.68} ${r * 0.74} M ${r * 0.68} ${-r * 0.74} C ${r * 0.26} ${-r * 0.3} ${r * 0.26} ${r * 0.3} ${r * 0.68} ${r * 0.74}`}
      stroke="#3A1E0E" strokeWidth={3} fill="none" />
  </g>
);
// tablet dengan abstrak jurnal; highlight kuning tumbuh (siklus)
export const TabletTh: React.FC<{t: number; w?: number}> = ({t, w = 190}) => {
  const h = w * 0.7, hk = ((t % 50) / 50);
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill="#20242C" stroke={OUT} strokeWidth={3} />
      <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} rx={6} fill="#F7F8FA" />
      <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w * 0.5} height={8} rx={3} fill="#1F3A68" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-w / 2 + 16} y={-h / 2 + 34 + i * 16} width={(w - 32) * (i === 3 ? 0.6 : 1)} height={6} rx={3} fill="#B6BCC8" />)}
      <rect x={-w / 2 + 14} y={-h / 2 + 46} width={(w - 28) * sm(hk * 1.6)} height={12} rx={3} fill="#FFE600" opacity={0.65} />
    </g>
  );
};
export const HighlighterTh: React.FC = () => (
  <g><rect x={-8} y={-54} width={16} height={58} rx={5} fill="#FFE600" stroke={OUT} strokeWidth={2.5} /><path d="M -6 4 L 0 16 L 6 4 Z" fill="#E0C200" stroke={OUT} strokeWidth={2} /></g>
);
// ring basket + papan (ring menyala saat dunk: hot 0..1)
export const HoopTh: React.FC<{t: number; hot?: number; swish?: number}> = ({t, hot = 0, swish = 0}) => (
  <g>
    {hot > 0 && <YGlow r={160} op={0.6 * hot} color="#FFB03A" />}
    <rect x={30} y={-150} width={170} height={120} rx={6} fill="#EEF1F6" opacity={0.9} stroke={OUT} strokeWidth={4} />
    <rect x={70} y={-112} width={70} height={52} fill="none" stroke="#E8343E" strokeWidth={5} />
    <rect x={20} y={-20} width={34} height={12} fill="#9AA1AE" />
    <ellipse cx={-30} cy={-10} rx={64} ry={12} fill="none" stroke={hot > 0.3 ? '#FFD23F' : '#E8602A'} strokeWidth={8} />
    {Array.from({length: 7}).map((_, i) => {
      const x0 = -88 + i * 19.3, sway = Math.sin(t * 0.3 + i) * 3 + swish * Math.sin(t * 1.2 + i) * 8;
      return <path key={i} d={`M ${x0} -6 L ${x0 + 12 + sway} 70 M ${x0 + 19} -6 L ${x0 + 6 + sway} 70`} stroke="#F2F4F8" strokeWidth={2.5} opacity={0.85} />;
    })}
  </g>
);
// kursi laundry plastik cetak (biru kehijauan) dengan kaki besi
export const LaundryChairTh: React.FC = () => (
  <g>
    <path d="M -90 -150 L 90 -150 L 96 -128 L -96 -128 Z" fill="#2E8C8C" stroke={OUT} strokeWidth={4} />
    <path d="M -84 -150 Q -100 -250 -78 -330 L 78 -330 Q 100 -250 84 -150 Z" fill="#37A3A1" stroke={OUT} strokeWidth={4} />
    <path d="M -50 -300 L 50 -300" stroke="#2E8C8C" strokeWidth={8} strokeLinecap="round" />
    {[-74, 74].map((x) => <path key={x} d={`M ${x} -130 L ${x * 1.1} 0`} stroke="#AEB4BE" strokeWidth={9} strokeLinecap="round" />)}
  </g>
);
// kartu fisik menyala amber "PMO SAVIOR" (sumber cahaya di spotlight CTA)
export const GlowCardTh: React.FC<{t: number; w?: number; glowR?: number}> = ({t, w = 230, glowR = 1.05}) => {
  const h = w * 0.6, p = 0.85 + 0.15 * Math.sin(t * 0.12);
  return (
    <g>
      <YGlow r={w * glowR} op={0.6 * p} color="#FFB23F" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="#2A1A08" stroke="#FFD27A" strokeWidth={5} />
      <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} rx={11} fill="none" stroke="#FFB23F" strokeWidth={2} opacity={0.6} />
      <text y={-h * 0.04} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={w * 0.17} fill="#FFE7A6" letterSpacing={2}>PMO</text>
      <text y={h * 0.26} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={w * 0.15} fill="#FFB23F" letterSpacing={3}>SAVIOR</text>
      <path d={`M ${-w / 2 + 20 + ((t * 4) % (w + 60)) - 40} ${-h / 2 + 4} l 30 0 l -40 ${h - 8} l -30 0 Z`} fill="#FFFFFF" opacity={0.18} />
    </g>
  );
};
// gulungan kabel di tangan + steker menyala amber
export const CableBundleTh: React.FC<{t: number}> = ({t}) => (
  <g>
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M 0 0 C ${-30 + i * 14} ${40 + i * 6} ${-60 + i * 22} ${90 + Math.sin(t * 0.1 + i) * 8} ${-20 + i * 16} ${130 + i * 8}`}
        stroke={['#E8343E', '#3FD0C0', '#FFB23F', '#9F7BFF'][i]} strokeWidth={7} fill="none" strokeLinecap="round" />
    ))}
    <circle r={14} fill="#2A2E36" stroke={OUT} strokeWidth={3} />
  </g>
);
export const PlugTh: React.FC<{t: number; on?: number}> = ({t, on = 1}) => (
  <g>
    {on > 0 && <YGlow r={46} op={0.6 * on} color="#FFB23F" />}
    <rect x={-12} y={-30} width={24} height={34} rx={5} fill="#FFB23F" stroke={OUT} strokeWidth={3} />
    <rect x={-6} y={-44} width={12} height={16} rx={2} fill="#C9CED8" stroke={OUT} strokeWidth={2} />
    <path d={`M 0 4 C 0 40 ${-30 + Math.sin(t * 0.1) * 6} 60 -50 90`} stroke="#FFB23F" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);
// gembor/penyiram + air (tilt 0..1)
export const WateringCanTh: React.FC<{t: number; tilt: number}> = ({t, tilt}) => (
  <g transform={`rotate(${tilt * 32})`}>
    <path d="M -50 -40 L 40 -40 L 46 40 L -56 40 Z" fill="#4FA36A" stroke={OUT} strokeWidth={4} />
    <path d="M 40 -10 L 120 -60 L 128 -50 L 46 10 Z" fill="#4FA36A" stroke={OUT} strokeWidth={4} />
    <ellipse cx={128} cy={-56} rx={12} ry={16} fill="#3B8455" stroke={OUT} strokeWidth={3} transform="rotate(-30,128,-56)" />
    <path d="M -50 -30 C -96 -40 -96 30 -54 26" stroke={OUT} strokeWidth={9} fill="none" />
    <path d="M -46 -30 L 34 -30" stroke="#7CCB8E" strokeWidth={5} />
  </g>
);
export const WaterDropsTh: React.FC<{t: number; n?: number; len?: number}> = ({t, n = 9, len = 170}) => (
  <g>{Array.from({length: n}).map((_, i) => { const ph = ((t / 14) + i / n) % 1; return <ellipse key={i} cx={(rnd(i) - 0.5) * 30 + ph * 26} cy={ph * len} rx={3.5} ry={7} fill="#9FD8FF" opacity={0.9 * (1 - ph * 0.6)} />; })}</g>
);
export const PlantPotTh: React.FC<{t: number; s?: number; leaves?: number}> = ({t, s = 1, leaves = 1}) => (
  <g transform={`scale(${s})`}>
    {Array.from({length: 5}).map((_, i) => {
      const a = -60 + i * 30 + Math.sin(t * 0.06 + i) * 4;
      return <path key={i} d={`M 0 -60 Q ${Math.sin((a * Math.PI) / 180) * 50} ${-100 - leaves * 20} ${Math.sin((a * Math.PI) / 180) * 80} ${-120 - leaves * 30 + Math.abs(a)}`}
        stroke="#3E9A55" strokeWidth={16} strokeLinecap="round" fill="none" />;
    })}
    <path d="M -56 -64 L 56 -64 L 44 0 L -44 0 Z" fill="#C8693E" stroke={OUT} strokeWidth={4} />
    <rect x={-62} y={-74} width={124} height={18} rx={5} fill="#D9794C" stroke={OUT} strokeWidth={3} />
  </g>
);
export const SideTableTh: React.FC<{w?: number; h?: number}> = ({w = 200, h = 200}) => (
  <g>
    <rect x={-8} y={-h} width={16} height={h} fill="#6A6F7A" /><path d={`M -60 0 L 60 0`} stroke="#6A6F7A" strokeWidth={10} strokeLinecap="round" />
    <ellipse cx={0} cy={-h - 4} rx={w / 2} ry={16} fill="#E2D6C2" stroke={OUT} strokeWidth={4} />
  </g>
);
// tombol arcade besar di atas tiang (pressed 0..1)
export const ArcadeButtonTh: React.FC<{t: number; pressed: number; label?: string; lit?: boolean; h?: number}> = ({t, pressed, label = 'LARI PAGI', lit = true, h = 170}) => (
  <g transform={`translate(0,${170 - h})`}>
    <rect x={-46} y={0} width={92} height={h - 170} fill="#2E3440" stroke={OUT} strokeWidth={4} />
    {lit && <YGlow r={130} op={0.5 + 0.1 * Math.sin(t * 0.2)} y={-200} />}
    <rect x={-46} y={-170} width={92} height={170} rx={10} fill="#2E3440" stroke={OUT} strokeWidth={4} />
    <ellipse cx={0} cy={-170} rx={86} ry={26} fill="#3B4250" stroke={OUT} strokeWidth={4} />
    <g transform={`translate(0,${pressed * 14})`}>
      <path d="M -62 -182 L -62 -204 A 62 20 0 0 1 62 -204 L 62 -182 A 62 20 0 0 1 -62 -182 Z" fill={lit ? '#E8B21F' : '#5A606C'} stroke={OUT} strokeWidth={4} />
      <ellipse cx={0} cy={-204} rx={62} ry={20} fill={lit ? YEL : '#767C88'} stroke={OUT} strokeWidth={4} />
    </g>
    <PropTag x={0} y={-108} text={label} s={0.9} />
  </g>
);
// menara balok kayu tinggi (n balok, goyang tipis)
export const BlockTowerTh: React.FC<{t: number; n?: number}> = ({t, n = 9}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const sw = Math.sin(t * 0.07 + i * 0.5) * i * 0.35;
      return <rect key={i} x={-46 + sw + (i % 2 ? 4 : -3)} y={-(i + 1) * 54} width={92} height={52} rx={5}
        fill={['#D9A45F', '#C98E4E', '#E3B676'][i % 3]} stroke={OUT} strokeWidth={3.5} />;
    })}
  </g>
);
export const BlockTh: React.FC = () => <rect x={-46} y={-26} width={92} height={52} rx={5} fill="#E3B676" stroke={OUT} strokeWidth={3.5} />;
// tali tiang bendera (dibentang vertikal di sisi kanan, bergetar saat ditarik)
export const FlagRopeTh: React.FC<{t: number; x: number; top: number}> = ({t, x, top}) => (
  <path d={`M ${x} ${top} Q ${x + Math.sin(t * 0.6) * 8} ${top / 2} ${x + 4} 0`} stroke="#E7DCC6" strokeWidth={5} fill="none" />
);
export const KayakTh: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${Math.sin(t * 0.09) * 2})`}>
    <path d="M -330 -60 Q 0 -110 340 -64 Q 300 10 0 14 Q -300 10 -330 -60 Z" fill="#F2A33A" stroke={OUT} strokeWidth={5} />
    <path d="M -300 -58 Q 0 -96 310 -62" stroke="#FFD27A" strokeWidth={6} fill="none" opacity={0.7} />
    <ellipse cx={0} cy={-80} rx={110} ry={22} fill="#2A1E10" stroke={OUT} strokeWidth={4} />
  </g>
);
export const PaddleTh: React.FC<{len?: number}> = ({len = 420}) => (
  <g>
    <rect x={-len / 2} y={-6} width={len} height={12} rx={6} fill="#3B3F48" stroke={OUT} strokeWidth={2.5} />
    {[-1, 1].map((s) => <path key={s} d={`M ${s * len / 2} 0 L ${s * (len / 2 + 70)} -26 L ${s * (len / 2 + 86)} 0 L ${s * (len / 2 + 70)} 26 Z`} fill="#F2F4F8" stroke={OUT} strokeWidth={3} />)}
  </g>
);
// sprei kusut yang ditarik dari kasur (flap 0..1)
export const SheetPullTh: React.FC<{t: number; from: Pt; to: Pt}> = ({t, from, to}) => {
  const w = Math.sin(t * 0.25) * 18;
  return (
    <path d={`M ${from.x} ${from.y - 20} Q ${(from.x + to.x) / 2} ${(from.y + to.y) / 2 - 60 + w} ${to.x} ${to.y - 30} L ${to.x + 10} ${to.y + 24} Q ${(from.x + to.x) / 2 + 10} ${(from.y + to.y) / 2 + 20 - w} ${from.x + 6} ${from.y + 30} Z`}
      fill="#E8EEF7" stroke={OUT} strokeWidth={4} />
  );
};

/* ======================= LUAR BELAKANG (furnitur di belakang badan; asal = tanah) ======================= */
export const thOuterBack = (g: ThGeo) => {
  const {cur, t} = g;
  if (g.noProps) return null;
  switch (cur) {
    case 'staring_at_brain_jar': return <g transform="translate(190,0)"><DeskTh w={300} h={232} /></g>;
    case 'writing_on_mini_whiteboard': return <g transform="translate(-300,-470)"><MiniBoardTh t={t} k={kOf(g, 0.75)} /></g>;
    case 'kicking_off_blanket_sweaty':
    case 'lying_watching_ceiling_fan': return <g transform="translate(-20,0)"><MattressTh /></g>;
    case 'slumped_on_laundry_chair': return <g transform="translate(-10,0) scale(1.3,1)"><LaundryChairTh /></g>;
    case 'flipping_phone_under_pot': return <g transform="translate(250,0)"><SideTableTh h={190} /><g transform="translate(10,-206) rotate(90)"><PhoneTh t={t} w={30} mode="down" /></g></g>;
    case 'stripping_bedsheet_calm': return <g transform="translate(330,0) scale(0.7,1)"><MattressTh w={520} sheet="#B9C8E6" /></g>;
    default: return null;
  }
};

/* ======================= TORSO: paling depan (barang di tangan) ======================= */
export const thFront = (g: ThGeo) => {
  const {cur, t, AR, AL} = g;
  if (g.noProps) return null;
  const mid = {x: (AR.hand.x + AL.hand.x) / 2, y: (AR.hand.y + AL.hand.y) / 2};
  switch (cur) {
    case 'tossing_tissue_box_in_bin': {
      const k = kOf(g, 0.3);
      return k < 0.47 ? <g transform={`translate(${mid.x},${mid.y - 24})`}><TissueBoxTh s={0.85} /></g> : null;
    }
    case 'tapping_uninstall':
      return <g transform={`translate(${AL.hand.x - 6},${AL.hand.y - 44}) rotate(-6)`}><PhoneTh t={t} w={62} mode="uninstall" glow={0.6} press={Math.sin(t * 0.5) > 0.3 ? 1 : 0} /></g>;
    case 'writing_on_mini_whiteboard':
      return <g transform={`translate(${AR.hand.x - 6},${AR.hand.y - 8}) rotate(-50)`}><MarkerTh /></g>;
    case 'reading_body_checklist':
      return <g transform={`translate(${mid.x},${mid.y - 30}) rotate(-4)`}><ClipboardTh t={t} s={0.82} /></g>;
    case 'stuffing_phone_in_wardrobe': {
      const k = kOf(g, 0.3);
      return k < 0.47 ? <g transform={`translate(${AL.hand.x + 6},${AL.hand.y - 40}) rotate(${12 + k * 30})`}><PhoneTh t={t} w={60} mode="adult" glow={1} /></g> : null;
    }
    case 'reading_tablet_highlighting':
      return (
        <g>
          <g transform={`translate(${AL.hand.x - 40},${AL.hand.y - 50}) rotate(-8)`}><TabletTh t={t} /></g>
          <g transform={`translate(${AR.hand.x},${AR.hand.y - 6}) rotate(40)`}><HighlighterTh /></g>
        </g>
      );
    case 'jumping_dunk': {
      const k = kOf(g, 0.5);
      return k < 0.62 ? <g transform={`translate(${AL.hand.x + 4},${AL.hand.y - 36})`}><BallTh r={34} rot={t * 6} /></g> : null;
    }
    case 'holding_glowing_card_spotlight':
      return <g transform={`translate(${mid.x},${mid.y - 34}) rotate(${-3 + Math.sin(t * 0.06) * 2})`}><GlowCardTh t={t} w={220} glowR={0.7} /></g>;
    case 'replugging_patch_cables':
      return (
        <g>
          <g transform={`translate(${AR.hand.x},${AR.hand.y - 6})`}><CableBundleTh t={t} /></g>
          <g transform={`translate(${AL.hand.x + 6},${AL.hand.y - 18}) rotate(60)`}><PlugTh t={t} on={0.6 + 0.4 * Math.sin(t * 0.3)} /></g>
        </g>
      );
    case 'watering_plants': {
      const tilt = 0.55 + 0.35 * Math.sin(t * 0.08);
      return <g transform={`translate(${AL.hand.x + 20},${AL.hand.y + 10}) scale(0.8)`}><WateringCanTh t={t} tilt={tilt} /></g>;
    }
    case 'flipping_phone_under_pot':
      return <g transform={`translate(${mid.x},${mid.y + 30})`}><PlantPotTh t={t} s={0.62} /></g>;
    case 'stacking_tall_block_tower':
      return <g transform={`translate(${mid.x},${mid.y - 30}) rotate(${Math.sin(t * 0.1) * 3})`}><BlockTh /></g>;
    case 'raising_flag':
      return null;
    case 'pacing_between_washers':
      return <g transform={`translate(${AL.hand.x - 2},${AL.hand.y - 34})`}><rect x={-14} y={-12} width={28} height={24} rx={6} fill="#20242C" stroke={OUT} strokeWidth={3} /><rect x={-9} y={-7} width={18} height={14} rx={3} fill={YEL} /></g>;
    case 'paddling_kayak': {
      const ang = Math.atan2(AL.hand.y - AR.hand.y, AL.hand.x - AR.hand.x) * 180 / Math.PI;
      return <g transform={`translate(${mid.x},${mid.y - 4}) rotate(${ang})`}><PaddleTh len={300} /></g>;
    }
    case 'pressing_big_choice_button':
      return null;
    default: return null;
  }
};

/* ======================= KEPALA ======================= */
export const thHead = (g: ThGeo) => {
  const {cur, t, tx, pitchDY} = g;
  if ((g.back ?? 0) > 0.5) return null;
  switch (cur) {
    case 'kicking_off_blanket_sweaty':
    case 'leaning_on_shaking_wardrobe':
      return <g>{[0, 1, 2].map((i) => { const ph = ((t / 22) + i / 3) % 1; return <path key={i} d={`M ${-96 + i * 92 + tx} ${-70 + ph * 70 + pitchDY} q 8 14 0 20 q -8 -6 0 -20 Z`} fill="#9FD8FF" opacity={1 - ph} />; })}</g>;
    case 'commanding_dog_sit':
      return <g transform={`translate(${150 + tx},${-130})`} opacity={0.6 + 0.4 * Math.sin(t * 0.4)}>{[0, 1, 2].map((i) => <path key={i} d={`M ${i * 16} ${-i * 4} q 10 -12 20 0`} stroke="#FFFFFF" strokeWidth={4} fill="none" strokeLinecap="round" />)}</g>;
    default: return null;
  }
};

/* ======================= LUAR DEPAN (asal = tanah) ======================= */
export const thOuterFront = (g: ThGeo) => {
  const {cur, t, AR, AL, pelvisY} = g;
  if (g.noProps) return null;
  switch (cur) {
    case 'staring_at_brain_jar':
      return <g transform="translate(205,-250)"><BrainJarTh t={t} s={0.9} squish={0.8} /><PropTag x={0} y={-200} text="OTAK" /></g>;
    case 'tossing_tissue_box_in_bin': {
      const k = kOf(g, 0.3), f = flight(k);
      const binX = 360, hit = f > 0.92 ? (f - 0.92) / 0.08 : 0;
      const x0 = (AR.hand.x + AL.hand.x) / 2, y0 = (AR.hand.y + AL.hand.y) / 2 - pelvisY - 30;
      const u = Math.min(1, f / 0.92), x = x0 + (binX - x0) * u, y = y0 + (-170 - y0) * u - Math.sin(u * Math.PI) * 220;
      return (
        <g>
          <g transform={`translate(${binX},0)`}><WasteBinTh t={t} hit={hit} /></g>
          {f > 0 && f < 1 && <g transform={`translate(${x},${y}) rotate(${u * 300})`}><TissueBoxTh s={0.85} /></g>}
          {f > 0.05 && f < 0.9 && [0, 1, 2].map((i) => <path key={i} d={`M ${x - 40 - i * 26} ${y + 10 + i * 12} l -36 ${8 + i * 6}`} stroke="#FFFFFF" strokeWidth={4} opacity={0.5 - i * 0.12} strokeLinecap="round" />)}
        </g>
      );
    }
    case 'kicking_off_blanket_sweaty':
      return <g transform="translate(60,0)"><BlanketTh t={t} off={kOf(g, 0.7)} /></g>;
    case 'crawling_to_charging_phone':
      return <g transform="translate(330,-26) rotate(90)"><PhoneTh t={t} w={44} mode="charge" glow={1} /></g>;
    case 'stuffing_phone_in_wardrobe': {
      const k = kOf(g, 0.3), f = flight(k);
      if (f <= 0 || f >= 1) return null;
      const x0 = AL.hand.x, y0 = AL.hand.y - pelvisY - 40;
      return <g transform={`translate(${x0 + f * 160},${y0 - Math.sin(f * Math.PI) * 30}) rotate(${40 + f * 200})`} opacity={1 - f * 0.6}><PhoneTh t={t} w={56} mode="adult" glow={1} /></g>;
    }
    case 'dribbling_basketball': {
      const c = (t * 2.2 / 30) % 1, b = Math.abs(Math.sin(c * Math.PI));
      const hx = AR.hand.x, hy = AR.hand.y - pelvisY + 40;
      return <g transform={`translate(${hx - 6},${hy + (-34 - hy) * b}) rotate(${t * 9})`}><BallTh r={34} glow={0.4} /></g>;
    }
    case 'jumping_dunk': {
      const k = kOf(g, 0.5), hot = sm((k - 0.55) / 0.1) * (1 - sm((k - 0.95) / 0.05)), drop = sm((k - 0.62) / 0.3);
      return (
        <g>
          <g transform="translate(250,-640)"><HoopTh t={t} hot={hot} swish={hot} /></g>
          {k >= 0.62 && <g transform={`translate(220,${-610 + drop * 580})`}><BallTh r={34} rot={t * 6} /></g>}
        </g>
      );
    }
    case 'landing_casual':
      return <g>{[-1, 1].map((sd) => [0, 1, 2].map((i) => { const ph = ((t / 24) + i / 3) % 1; return <circle key={`${sd}${i}`} cx={sd * (60 + ph * 90)} cy={-8 - ph * 26} r={10 + ph * 12} fill="#C9CED8" opacity={0.4 * (1 - ph)} />; }))}</g>;
    case 'watering_plants':
      return (
        <g>
          <g transform={`translate(${AL.hand.x + 120},${AL.hand.y - pelvisY + 20})`}><WaterDropsTh t={t} len={Math.max(60, -(AL.hand.y - pelvisY + 20) - 150)} /></g>
          <g transform="translate(300,0)"><PlantPotTh t={t} s={0.9} leaves={0.6 + 0.4 * Math.sin(t * 0.05)} /></g>
        </g>
      );
    case 'flipping_phone_under_pot':
      return null;
    case 'pressing_big_choice_button': {
      const k = kOf(g, 0.8), pr = sm((k - 0.5) / 0.08);
      return <g transform="translate(250,0)"><ArcadeButtonTh t={t} pressed={pr} h={250} /></g>;
    }
    case 'stacking_tall_block_tower':
      return <g transform="translate(215,0)"><BlockTowerTh t={t} n={9} /></g>;
    case 'raising_flag':
      return <FlagRopeTh t={t} x={150} top={-720} />;
    case 'paddling_kayak':
      return <g transform="translate(0,-20)"><KayakTh t={t} /></g>;
    case 'stripping_bedsheet_calm': {
      const mid = {x: (AR.hand.x + AL.hand.x) / 2, y: (AR.hand.y + AL.hand.y) / 2 - pelvisY};
      return <SheetPullTh t={t} from={mid} to={{x: 300, y: -200}} />;
    }
    default: return null;
  }
};
