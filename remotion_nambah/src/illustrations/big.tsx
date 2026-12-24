// Ilustrasi & properti besar BARU per kalimat. Kecuali disebut lain, koordinat = ruang lokal karakter (origin pinggul, lantai y=206).
import React from 'react';
import {staticFile} from 'remotion';
import {FONT} from '../fonts';
import {C, INK, OUT, STK, clamp, eo, io, lerp, popS, rand} from '../theme';
import {Badge18, CensorPhone, Mosaic, StickerLabel, TissuePack, Txt, useUid} from './props';

const S = {stroke: INK, strokeWidth: OUT, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
/** pmo_savior.png 1000x1000, tulisan di tengah (391x235) → dibesarkan & dipotong ke kartu */
const LOGO = {w: 690, x: -345, y: -345};

/* ---------- 1. bangku taman ---------- */
export const SlatBench: React.FC<{f: number; tissue?: number}> = ({f, tissue = 0.8}) => (
  <g>
    {[-272, 272].map((x) => <g key={x}><path d={`M${x},204 V-96`} stroke={INK} strokeWidth={36} strokeLinecap="round" /><path d={`M${x},204 V-96`} stroke="#4B5173" strokeWidth={20} strokeLinecap="round" /></g>)}
    {[-92, -36, 20].map((y, i) => <g key={y}><rect x={-338} y={y} width={676} height={42} rx={13} fill="#7C4C31" {...S} /><rect x={-328} y={y + 7} width={656} height={12} rx={5} fill="#A96F47" /><path d={`M${-230 + i * 90},${y + 30} h88 M${70 - i * 60},${y + 30} h120`} stroke="#5E3622" strokeWidth={5} strokeLinecap="round" /></g>)}
    <rect x={-352} y={96} width={704} height={44} rx={14} fill="#8C5A3A" {...S} /><rect x={-340} y={103} width={680} height={13} rx={5} fill="#BD8052" />
    {[-272, 272].map((x) => <g key={x}><path d={`M${x - 26},140 V200 M${x + 26},140 V200`} stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d={`M${x - 26},140 V200 M${x + 26},140 V200`} stroke="#4B5173" strokeWidth={14} strokeLinecap="round" /></g>)}
    <g transform="translate(-262,62)"><TissuePack s={0.8} fill={tissue} f={f} /></g>
    {[[-420, 192, 12], [-388, 204, -20], [398, 200, 30]].map(([x, y, r], i) => <g key={i} transform={`translate(${x},${y}) rotate(${r}) scale(.72)`}><path d="M-34,8 C-44,-18 -20,-36 0,-30 C22,-40 44,-16 34,6 C28,24 -26,26 -34,8Z" fill="#F4F7FF" {...S} /><path d="M-14,-12 q8,8 2,18 M10,-16 q-6,12 4,20" stroke="#B9C4DC" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
  </g>
);

/* ---------- 3. mobil tampak depan (karakter duduk di kap, seat y=96) ---------- */
export const CarFront: React.FC<{f: number; c?: string; hi?: string; lo?: string}> = ({f, c = '#3E8792', hi = '#67B4BC', lo = '#2B626E'}) => (
  <g>
    <ellipse cx={0} cy={330} rx={520} ry={34} fill="#05060C" opacity={0.5} />
    <path d="M-418,322 v-46 h120 v46 q0,16 -16,16 h-88 q-16,0 -16,-16Z M298,322 v-46 h120 v46 q0,16 -16,16 h-88 q-16,0 -16,-16Z" fill="#20222E" {...S} />
    <path d="M-318,92 L-236,-150 Q-222,-186 -184,-190 H184 Q222,-186 236,-150 L318,92Z" fill={lo} {...S} strokeWidth={OUT + 1} /><path d="M-272,82 L-204,-128 Q-196,-150 -172,-152 H172 Q196,-150 204,-128 L272,82Z" fill="#1C3044" {...S} /><path d="M-236,70 L-176,-126 H-92 L-150,70Z M-112,70 L-56,-126 H-34 L-88,70Z" fill="#8FC7E6" opacity={0.34} />
    <path d="M-318,30 l-66,-14 q-22,0 -20,22 l4,20 q4,14 20,14 h66Z M318,30 l66,-14 q22,0 20,22 l-4,20 q-4,14 -20,14 h-66Z" fill={c} {...S} />
    <path d="M-440,302 V178 C-436,120 -340,92 -180,88 H180 C340,92 436,120 440,178 V302 Q440,318 424,318 H-424 Q-440,318 -440,302Z" fill={c} {...S} strokeWidth={OUT + 1} />
    <path d="M-404,150 C-350,112 -250,102 -160,101 H160 C250,102 350,112 404,150" stroke={hi} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-190,106 C-206,140 -206,160 -200,178 M190,106 C206,140 206,160 200,178" stroke={lo} strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M-200,190 H200 L178,250 H-178Z" fill="#17202B" {...S} /><path d="M-176,208 H176 M-168,228 H168" stroke="#5C7685" strokeWidth={7} strokeLinecap="round" />
    {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 326},208)`}><ellipse rx={150} ry={92} fill="#FFE9A8" opacity={0.22 + 0.03 * Math.sin(f * 0.4)} style={{filter: 'blur(22px)'}} /><path d={`M${-74 * s},-34 H${62 * s} q${26 * s},8 ${22 * s},42 q${-4 * s},26 ${-30 * s},26 H${-54 * s} q${-26 * s},0 ${-20 * s},-68Z`} fill="#FFF1BE" {...S} /><circle cx={-8 * s} r={21} fill="#fff" stroke="#E9C766" strokeWidth={6} /></g>)}
    <rect x={-440} y={264} width={880} height={34} rx={14} fill={lo} {...S} /><rect x={-86} y={250} width={172} height={54} rx={9} fill="#F3EFE2" {...S} strokeWidth={6} /><path d="M-58,277 h46 M2,277 h56" stroke="#9AA0B4" strokeWidth={13} strokeLinecap="round" />
  </g>
);
/* ---------- 8. mobil tampak samping (kaca depan miring untuk sandaran, kap di kanan) ---------- */
export const CarSide: React.FC<{f: number; c?: string; hi?: string; lo?: string; tissue?: number}> = ({f, c = '#3E8792', hi = '#67B4BC', lo = '#2B626E', tissue = 0.55}) => {
  const wheel = (x: number) => <g transform={`translate(${x},196)`}><circle r={82} fill="#1D1F2B" {...S} strokeWidth={OUT + 1} /><circle r={48} fill="#AEB7CC" {...S} /><path d="M0,-40 V40 M-40,0 H40 M-28,-28 L28,28 M28,-28 L-28,28" stroke="#5E6684" strokeWidth={9} /><circle r={13} fill="#4A5170" stroke={INK} strokeWidth={5} /></g>;
  return (
    <g>
      <ellipse cx={-40} cy={282} rx={700} ry={30} fill="#05060C" opacity={0.5} />
      <path d="M-820,250 V60 C-816,6 -760,-10 -700,-16 L-560,-190 C-546,-208 -526,-214 -500,-214 H-296 C-266,-214 -250,-208 -234,-188 L-30,92 H300 C410,96 462,124 470,186 V238 Q470,252 454,252 H-804 Q-820,252 -820,250Z" fill={c} {...S} strokeWidth={OUT + 1} />
      <path d="M-268,-168 L-84,86 H-250 V-150 Q-250,-170 -268,-168Z" fill="#1C3044" {...S} /><path d="M-236,-104 L-108,72 M-236,-52 L-150,68" stroke="#8FC7E6" strokeWidth={11} strokeLinecap="round" opacity={0.5} />
      <path d="M-640,-22 L-532,-160 Q-524,-172 -508,-172 H-306 V-22Z" fill="#1C3044" {...S} /><path d="M-590,-40 L-496,-154 M-520,-40 L-430,-150" stroke="#8FC7E6" strokeWidth={11} strokeLinecap="round" opacity={0.4} />
      <path d="M-20,104 H300 C380,108 426,124 442,154" stroke={hi} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-278,-10 V236 M-640,0 V236" stroke={lo} strokeWidth={8} strokeLinecap="round" /><path d="M-350,36 h46 M-712,36 h46" stroke={INK} strokeWidth={17} strokeLinecap="round" /><path d="M-812,170 H462" stroke={lo} strokeWidth={10} opacity={0.7} />
      <path d="M426,144 q38,4 40,40 h-50 q-14,-22 10,-40Z" fill="#FFF1BE" {...S} /><ellipse cx={540} cy={180} rx={150} ry={60} fill="#FFE9A8" opacity={0.25 + 0.03 * Math.sin(f * 0.4)} style={{filter: 'blur(24px)'}} />
      {wheel(-590)}{wheel(256)}
      <g transform="translate(352,68)"><TissuePack s={0.78} fill={tissue} f={f} /></g>
      <g transform="translate(268,88) scale(.5)"><path d="M-34,8 C-44,-18 -20,-36 0,-30 C22,-40 44,-16 34,6 C28,24 -26,26 -34,8Z" fill="#F4F7FF" {...S} /></g>
    </g>
  );
};

/* ---------- 9. daftar thumbnail sensor memanjang di lantai (perspektif gepeng), koordinat dunia ---------- */
export const ThumbRoad: React.FC<{x0: number; x1: number; y?: number; f: number; scroll?: number}> = ({x0, x1, y = 1300, f, scroll = 0}) => {
  const st = 214, id = useUid('tr'), o = [];
  for (let i = Math.floor((x0 + scroll) / st); i * st - scroll < x1; i++) { const x = i * st - scroll; o.push(
    <g key={i} transform={`translate(${x},${y}) skewX(-24)`}><rect x={-93} y={-44} width={186} height={112} rx={14} fill="#fff" {...S} /><g transform="translate(0,10) scale(1,.62)"><Mosaic w={164} h={142} seed={i} id={`${id}${i}`} n={6} badge={false} play={false} bar={false} f={f} /></g><path d="M-12,-6 L20,11 L-12,28Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><g transform="translate(66,-26) scale(1,.7)"><Badge18 r={21} /></g></g>); }
  return <g>{o}</g>;
};

/* ---------- 11. rambu putar balik menyala; panah memutar ke HP ---------- */
export const UTurnSign: React.FC<{f: number; on: number; h?: number}> = ({f, on, h = 760}) => {
  const L = 300, d = (f * 7) % L;
  return ( // origin = kaki tiang
    <g>
      <path d={`M0,0 V${-h}`} stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d={`M0,0 V${-h}`} stroke="#8E94AA" strokeWidth={18} strokeLinecap="round" /><rect x={-54} y={-16} width={108} height={24} rx={10} fill="#5A5F76" {...S} />
      <g transform={`translate(0,${-h})`}>
        <circle r={210} fill={STK.kuning} opacity={0.3 * on} style={{filter: 'blur(30px)'}} />
        <rect x={-132} y={-132} width={264} height={264} rx={34} fill={INK} opacity={0.6} transform="translate(6,10)" /><rect x={-132} y={-132} width={264} height={264} rx={34} fill={on > 0.5 ? '#FFC93C' : '#7A6330'} {...S} strokeWidth={OUT + 2} /><rect x={-114} y={-114} width={228} height={228} rx={22} fill="none" stroke={INK} strokeWidth={6} opacity={0.8} />
        <path d="M50,84 V-14 C50,-82 -50,-82 -50,-14 V34" stroke={INK} strokeWidth={34} fill="none" strokeLinecap="butt" /><path d="M-96,24 H-4 L-50,86Z" fill={INK} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {on > 0.5 ? <path d="M50,84 V-14 C50,-82 -50,-82 -50,-14 V34" stroke="#fff" strokeWidth={10} fill="none" strokeDasharray={`40 ${L}`} strokeDashoffset={-d} strokeLinecap="round" /> : null}
      </g>
    </g>
  );
};
/** panah besar melengkung (stiker) */
export const LoopArrow: React.FC<{k: number; c?: string; w?: number; h?: number}> = ({k, c = STK.kuning, w = 420, h = 260}) => {
  const d = `M0,0 C${w * 0.1},${-h * 1.15} ${w * 0.95},${-h * 1.15} ${w},${-h * 0.12}`; const L = 760;
  return k <= 0 ? null : <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={46} strokeDasharray={L} strokeDashoffset={L * (1 - k)} /><path d={d} stroke={c} strokeWidth={27} strokeDasharray={L} strokeDashoffset={L * (1 - k)} />{k > 0.9 ? <path d={`M${w - 56},${-h * 0.24} L${w + 4},${h * 0.18} L${w + 52},${-h * 0.28}Z`} fill={c} {...S} strokeWidth={10} transform={`scale(${popS((k - 0.9) * 80)})`} style={{transformOrigin: `${w}px ${-h * 0.1}px`}} /> : null}</g>;
};

/* ---------- 15. kartu HP bersih: profil PMO SAVIOR + tombol LINK DI BIO ---------- */
export const SaviorPhone: React.FC<{f: number; t: number; press?: number; w?: number; h?: number}> = ({f, t, press = 0, w = 430, h = 640}) => {
  const k = popS(t, 11), pul = 0.5 + 0.5 * Math.sin(f * 0.22), id = useUid('sp');
  return k <= 0 ? null : (
    <g transform={`scale(${k})`}>
      <rect x={-w / 2 - 26} y={-h / 2 - 26} width={w + 52} height={h + 52} rx={80} fill="#FFD25E" opacity={0.42} style={{filter: 'blur(34px)'}} />
      <rect x={-w / 2 + 7} y={-h / 2 + 12} width={w} height={h} rx={58} fill={INK} opacity={0.6} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={58} fill="#2A2E44" {...S} strokeWidth={OUT + 2} />
      <clipPath id={id}><rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={44} /></clipPath>
      <g clipPath={`url(#${id})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#FFFBF0" /><rect x={-w / 2} y={-h / 2} width={w} height={150} fill="#FFE3A1" /></g>
      <rect x={-46} y={-h / 2 + 28} width={92} height={18} rx={9} fill={INK} />
      {/* foto profil = logo PMO SAVIOR, dibesarkan supaya tulisannya jelas */}
      <g transform={`translate(0,${-h / 2 + 176})`}><rect x={-178} y={-96} width={356} height={192} rx={34} fill="#000" {...S} strokeWidth={OUT + 1} /><clipPath id={`${id}l`}><rect x={-170} y={-88} width={340} height={176} rx={28} /></clipPath><g clipPath={`url(#${id}l)`}><image href={staticFile('pmo_savior.png')} x={LOGO.x} y={LOGO.y} width={LOGO.w} height={LOGO.w} /></g></g>
      <Txt y={-h / 2 + 318} size={50} w={900}>PMO SAVIOR</Txt>
      <g transform={`translate(0,${-h / 2 + 374})`} strokeLinecap="round" stroke="#C9BEA2" strokeWidth={14}><path d="M-118,0 h236 M-84,32 h168" /></g>
      {[-1, 0, 1].map((i) => <g key={i} transform={`translate(${i * 122},${-h / 2 + 458})`}><rect x={-50} y={-26} width={100} height={52} rx={14} fill="#FFEFC9" stroke={INK} strokeWidth={5} /><path d={i ? 'M-22,0 h44' : 'M-14,0 h28'} stroke="#B79A55" strokeWidth={12} strokeLinecap="round" /></g>)}
      <g transform={`translate(0,${h / 2 - 92}) scale(${1 + 0.035 * pul - press * 0.07})`}><rect x={-176} y={-50} width={352} height={100} rx={50} fill={STK.kuning} opacity={0.35 + 0.35 * pul} style={{filter: 'blur(18px)'}} /><rect x={-168} y={-43} width={336} height={86} rx={43} fill="#FFC21A" {...S} strokeWidth={OUT + 1} /><path d="M-130,-26 H96" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} /><Txt y={2} size={44} w={900}>LINK DI BIO</Txt></g>
    </g>
  );
};
/** papan kecil penanda jalur lama: ikon HP 18+ */
export const OldPathMark: React.FC<{f: number}> = ({f}) => <g><path d="M0,0 V-120" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M0,0 V-120" stroke="#6B4A2C" strokeWidth={13} strokeLinecap="round" /><g transform={`translate(0,-190) rotate(${-6 + Math.sin(f * 0.05)})`} opacity={0.94}><CensorPhone w={112} h={196} f={f} on={0.75} glow="#8A5A3A" /></g></g>;

/* ---------- 16. jejak kaki membentuk lingkaran (koordinat dunia, pusat 0,0) ---------- */
export const FootLoop: React.FC<{rx?: number; ry?: number; a0: number; n?: number}> = ({rx = 340, ry = 70, a0, n = 26}) => (
  <g>{Array.from({length: n}, (_, i) => { const a = a0 - (i + 1) * ((Math.PI * 2) / n), s = i % 2 ? 1 : -1, x = Math.cos(a) * (rx + s * 20), y = Math.sin(a) * (ry + s * 9), dep = 0.8 + 0.2 * Math.sin(a), dir = (Math.atan2(Math.cos(a) * ry, -Math.sin(a) * rx) * 180) / Math.PI; return <g key={i} transform={`translate(${x},${y}) scale(${dep},${dep * 0.62}) rotate(${dir})`} opacity={clamp(1.02 - (i / n) * 0.72)}><path d="M-34,-8 C-34,-22 -8,-20 4,-15 C24,-20 38,-10 38,1 C38,13 22,20 4,14 C-10,20 -34,20 -34,-8Z" fill="#0C1C20" opacity={0.72} /><path d="M-30,10 C-20,18 -6,16 4,13 C20,20 36,13 38,2" stroke="#fff" strokeWidth={4} fill="none" opacity={0.35} /></g>; })}</g>
);
/** panah siklus berputar mengelilingi label */
export const CycleRing: React.FC<{f: number; rx?: number; ry?: number; c?: string}> = ({f, rx = 330, ry = 74, c = STK.biru}) => <g fill="none" strokeLinecap="round">{[0, 1].map((k) => { const a = f * 0.06 + k * Math.PI, pt = (q: number) => [Math.cos(q) * rx, Math.sin(q) * ry]; let d = ''; for (let i = 0; i <= 18; i++) { const [x, y] = pt(a + i * 0.125); d += `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`; } const [ex, ey] = pt(a + 2.25), [qx, qy] = pt(a + 2.36), an = (Math.atan2(qy - ey, qx - ex) * 180) / Math.PI; return <g key={k}><path d={d} stroke={INK} strokeWidth={30} /><path d={d} stroke={c} strokeWidth={15} /><path d="M-10,-32 L40,0 L-10,32Z" fill={c} stroke={INK} strokeWidth={9} strokeLinejoin="round" transform={`translate(${ex},${ey}) rotate(${an})`} /></g>; })}</g>;

/* ---------- 18. rambu JALAN KELUAR (origin = kaki tiang) ---------- */
export const ExitSign: React.FC<{f: number; on: number; h?: number}> = ({f, on, h = 640}) => (
  <g>
    <path d={`M-120,8 V${-h + 60} M120,8 V${-h + 60}`} stroke={INK} strokeWidth={32} strokeLinecap="round" /><path d={`M-120,8 V${-h + 60} M120,8 V${-h + 60}`} stroke="#8793A6" strokeWidth={16} strokeLinecap="round" />
    <g transform={`translate(0,${-h})`}>
      <rect x={-270} y={-130} width={540} height={260} rx={40} fill="#3CF08E" opacity={0.42 * on} style={{filter: 'blur(34px)'}} /><rect x={-236} y={-104} width={472} height={208} rx={24} fill={INK} opacity={0.6} transform="translate(6,11)" /><rect x={-236} y={-104} width={472} height={208} rx={24} fill={on > 0.5 ? '#17A35B' : '#1C4635'} {...S} strokeWidth={OUT + 2} /><rect x={-220} y={-88} width={440} height={176} rx={14} fill="none" stroke="#EFFFF5" strokeWidth={6} opacity={0.35 + 0.65 * on} />
      <text x={-198} y={-10} fontFamily={FONT} fontWeight={900} fontSize={64} fill="#EFFFF5" opacity={0.35 + 0.65 * on}>JALAN</text><text x={-198} y={58} fontFamily={FONT} fontWeight={900} fontSize={64} fill="#EFFFF5" opacity={0.35 + 0.65 * on}>KELUAR</text>
      <g transform={`translate(146,${2 + Math.abs(Math.sin(f * 0.16)) * 14 * on})`} opacity={0.35 + 0.65 * on}><path d="M-20,-60 H20 V4 H52 L0,58 L-52,4 H-20Z" fill="#EFFFF5" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
    </g>
  </g>
);
/** HP tergeletak di pasir (gepeng), layar sensor menyala; faceDown = tertelungkup */
export const SandPhone: React.FC<{f: number; faceDown?: boolean; s?: number; glow?: number}> = ({f, faceDown, s = 1, glow = 1}) => (
  <g transform={`scale(${s})`}><ellipse cy={6} rx={210} ry={62} fill={faceDown ? '#9FC4FF' : '#FF8FB1'} opacity={(faceDown ? 0.8 : 0.45) * glow * (0.85 + 0.15 * Math.sin(f * 0.15))} style={{filter: 'blur(22px)'}} />
    <g transform={`scale(1,.46) rotate(${faceDown ? 58 : -62})`}>{faceDown ? <rect x={-100} y={-170} width={200} height={340} rx={40} fill="#CFE4FF" opacity={0.75 + 0.2 * Math.sin(f * 0.15)} style={{filter: 'blur(5px)'}} /> : <g transform="translate(5,16)"><rect x={-88} y={-158} width={176} height={316} rx={30} fill={INK} /></g>}<CensorPhone w={176} h={316} f={f} back={faceDown} on={faceDown ? 0 : 1} /></g></g>
);
/** gelombang tarikan dari HP */
export const PullWaves: React.FC<{f: number; o?: number}> = ({f, o = 1}) => <g fill="none" strokeLinecap="round">{[0, 1, 2].map((i) => { const u = (f * 0.022 + i / 3) % 1, r = lerp(330, 60, u); return <path key={i} d={`M${-r * 0.98},${-r * 0.17} A${r},${r} 0 0 1 ${-r * 0.42},${-r * 0.9}`} stroke="#FF8FBC" strokeWidth={17} opacity={o * Math.sin(u * Math.PI) * 0.8} />; })}</g>;

/** stiker angka penghitung x1..x99 */
export const LoopCounter: React.FC<{n: number; s?: number; t?: number}> = ({n, s = 1, t = 99}) => <g transform={`scale(${s * popS(t)})`}><g transform="rotate(7)"><rect x={-128} y={-82} width={256} height={164} rx={28} fill={INK} opacity={0.6} transform="translate(6,10)" /><rect x={-128} y={-82} width={256} height={164} rx={28} fill={STK.merah} {...S} strokeWidth={OUT + 1} /><path d="M-98,-60 H50" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.5} /><Txt y={4} size={96} w={900} fill="#fff" ink={14}>{`x${n}`}</Txt></g></g>;
/** cincin benturan kecil saat stiker jatuh */
export const Impact: React.FC<{t: number; w?: number}> = ({t, w = 260}) => t < 0 || t > 12 ? null : <g stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={1 - t / 12}>{[-1, 1].flatMap((s) => [0, 1, 2].map((i) => { const a = s * (0.35 + i * 0.42), q = w * 0.5 + eo(t / 10) * 70; return <path key={`${s}${i}`} d={`M${Math.sin(a + s * 0.6) * q},${-Math.cos(a) * 26 + i * 16} l${s * 34},${-16 + i * 14}`} />; }))}</g>;
export const _u = [Mosaic, StickerLabel, C, io, rand] as unknown[];
