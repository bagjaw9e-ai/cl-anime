// PROPERTI BARU yang dipegang/ditempel ke karakter (flat ref-1, outline tinta tebal). Origin = titik pegang / pusat benda.
// Konten dewasa SELALU mosaik buram + bar sensor + lencana 18+, tanpa gambar orang.
import React from 'react';
import {FONT} from '../fonts';
import {C, INK, STK, clamp, io, lerp, popS, rand} from '../theme';
import {S, Txt, useUid} from './base';

/* ---------- mosaik sensor: kotak-kotak buram bergerak + bar hitam + lencana bulat 18+ ---------- */
const MOZ = ['#FF8DB8', '#C45BB8', '#7C4FC0', '#FFB497', '#E8628F', '#5A48A8', '#FFC9B0', '#9A3F8E'];
export const AgeDisc: React.FC<{x?: number; y?: number; s?: number; rot?: number; t?: number}> = ({x = 0, y = 0, s = 1, rot = 0, t = 99}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s * popS(t)})`}><circle r={41} fill="#F2304F" stroke={INK} strokeWidth={7} /><circle r={31} fill="none" stroke="#fff" strokeWidth={4.5} /><Txt y={1} size={31} fill="#fff" w={900}>18+</Txt></g>
);
export const MosaicPane: React.FC<{w: number; h: number; f?: number; seed?: number; bar?: boolean; badge?: boolean; rx?: number; dim?: number}> = ({w, h, f = 0, seed = 0, bar = true, badge = true, rx, dim = 0}) => {
  const id = useUid('mz'), m = Math.min(w, h), cell = Math.max(16, m / 6), nx = Math.ceil(w / cell), ny = Math.ceil(h / cell), bw = w * 0.88, bh = Math.max(22, m * 0.2), q = Math.floor(f / 5), u = (f % 5) / 5;
  const v = (i: number, k: number) => rand(i * 3.7 + seed * 17 + k * 0.61 * (rand(i + 9) > 0.55 ? 1 : 0));
  return (
    <g>
      <clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={rx ?? m * 0.08} /></clipPath>
      <g clipPath={`url(#${id})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#8A3F94" />
        <g style={{filter: `blur(${(cell * 0.17).toFixed(1)}px)`}}>{Array.from({length: nx * ny}, (_, i) => { const a = v(i, q), b = v(i, q + 1); return <rect key={i} x={-w / 2 + (i % nx) * cell - 1} y={-h / 2 + Math.floor(i / nx) * cell - 1} width={cell + 2} height={cell + 2} fill={MOZ[Math.floor((u < 0.5 ? a : b) * MOZ.length)]} opacity={0.6 + 0.4 * lerp(a, b, u)} />; })}</g>
        {dim ? <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#0B0E1C" opacity={dim} /> : null}</g>
      {bar ? <g><rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={4} fill="#08080E" /><Txt size={bh * 0.6} fill="#fff" w={900}>SENSOR</Txt></g> : null}
      {badge ? <AgeDisc y={h * 0.31} s={m / 205} rot={-7} /> : null}
    </g>
  );
};
/* ---------- HP suami: bodi grafit, sudut membulat, cahaya pink ---------- */
export const SensorPhone: React.FC<{w?: number; h?: number; f?: number; seed?: number; on?: number; glow?: string; children?: React.ReactNode; scroll?: number}> = ({w = 150, h = 270, f = 0, seed = 0, on = 1, glow = '#FF6FB0', children, scroll = 0}) => {
  const id = useUid('sp'), sw = w - 20, sh = h - 24, q = scroll - Math.floor(scroll), i = Math.floor(scroll);
  return (
    <g>
      {on > 0 ? <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={w * 0.26} fill={glow} opacity={(0.42 + 0.07 * Math.sin(f * 0.17)) * on} style={{filter: 'blur(17px)'}} /> : null}
      <rect x={-w / 2 - 5} y={-h * 0.24} width={8} height={h * 0.14} rx={3} fill="#3B4054" stroke={INK} strokeWidth={5} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.2} fill="#4A5068" {...S} /><rect x={-w / 2 + 5} y={-h / 2 + 5} width={w - 10} height={h - 10} rx={w * 0.17} fill="#2A2E40" />
      <clipPath id={id}><rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={w * 0.13} /></clipPath><rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={w * 0.13} fill="#0C0D16" />
      <g clipPath={`url(#${id})`} opacity={on}>{children ?? (scroll ? [0, 1].map((n) => <g key={n} transform={`translate(0,${(n - io(q)) * sh})`}><MosaicPane w={sw} h={sh} f={f} seed={seed + i + n} rx={2} /></g>) : <MosaicPane w={sw} h={sh} f={f} seed={seed} rx={2} />)}</g>
      <rect x={-w * 0.13} y={-h / 2 + 18} width={w * 0.26} height={Math.max(7, w * 0.055)} rx={5} fill="#08080E" /><path d={`M${sw / 2 - 12},${-sh / 2 + sh * 0.26} L${sw / 2 - sw * 0.3},${-sh / 2 + 9}`} stroke="#fff" strokeWidth={w * 0.045} strokeLinecap="round" opacity={0.22} />
    </g>
  );
};
/** HP telungkup di meja: punggung HP + cahaya pink bocor di pinggir. leak 0..1 */
export const PhoneFaceDown: React.FC<{w?: number; f?: number; leak?: number; hit?: number}> = ({w = 210, f = 0, leak = 1, hit = 0}) => {
  const g = leak * (0.75 + 0.25 * Math.sin(f * 0.24));
  return (
    <g><ellipse cy={16} rx={w * 0.78} ry={40} fill="#FF5FA8" opacity={0.6 * g} style={{filter: 'blur(14px)'}} /><ellipse cy={12} rx={w * 0.58} ry={20} fill="#FFA6CF" opacity={0.85 * g} style={{filter: 'blur(6px)'}} />
      <path d={`M${-w / 2 + 22},-22 H${w / 2 - 22} L${w / 2},10 Q${w / 2 + 2},20 ${w / 2 - 14},20 H${-w / 2 + 14} Q${-w / 2 - 2},20 ${-w / 2},10Z`} fill="#4A5068" {...S} /><path d={`M${-w / 2 + 30},-14 H${w / 2 - 30} L${w / 2 - 12},8 H${-w / 2 + 12}Z`} fill="#5F6681" /><ellipse cx={-w / 2 + 52} cy={-6} rx={15} ry={6} fill="#22263A" stroke={INK} strokeWidth={4} />
      {hit > 0 ? <g stroke="#FFD84D" strokeWidth={8} strokeLinecap="round" opacity={1 - hit}>{[-1, -0.6, 0.6, 1].map((a) => <path key={a} d={`M${a * w * (0.6 + hit * 0.2)},${-14 - Math.abs(1.2 - Math.abs(a)) * 30} l${a * 26},${-22 + Math.abs(a) * 8}`} />)}</g> : null}</g>
  );
};

/* ---------- KEMUDI KAPAL (hanya kalimat 1 & 23): kayu tua, 8 jari-jari, poros emas, papan nama ---------- */
export const HelmWheel: React.FC<{s?: number; rot?: number; plate?: boolean}> = ({s = 1, rot = 0, plate = true}) => {
  const W = '#A9683A', WL = '#7A4527', WH = '#CE8E57';
  return (
    <g transform={`scale(${s})`}>
      <g transform={`rotate(${rot})`}>
        {Array.from({length: 8}, (_, i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M0,-20 V-150" stroke={INK} strokeWidth={28} strokeLinecap="round" /><path d="M0,-20 V-150" stroke={W} strokeWidth={13} /><path d="M0,-126 C-15,-138 -14,-160 0,-172 C14,-160 15,-138 0,-126Z" fill={WH} stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>)}
        <circle r={104} fill="none" stroke={INK} strokeWidth={44} /><circle r={104} fill="none" stroke={W} strokeWidth={28} /><circle r={112} fill="none" stroke={WH} strokeWidth={6} opacity={0.9} /><circle r={94} fill="none" stroke={WL} strokeWidth={7} />
        {Array.from({length: 8}, (_, i) => <circle key={i} cx={Math.cos((i + 0.5) * Math.PI / 4) * 104} cy={Math.sin((i + 0.5) * Math.PI / 4) * 104} r={7} fill={C.gold} stroke={INK} strokeWidth={4} />)}
        <circle r={33} fill={C.goldLo} stroke={INK} strokeWidth={8} /><circle r={22} fill={C.gold} /><path d="M0,-15 L4,-4 L15,0 L4,4 L0,15 L-4,4 L-15,0 L-4,-4Z" fill={C.goldHi} />
      </g>
      {plate ? <g transform="translate(0,66)"><rect x={-164 + 5} y={-28 + 8} width={328} height={62} rx={12} fill={INK} opacity={0.7} /><rect x={-164} y={-28} width={328} height={60} rx={12} fill="#FFF1CC" stroke={INK} strokeWidth={8} /><rect x={-154} y={-18} width={308} height={40} rx={6} fill="none" stroke={C.goldLo} strokeWidth={3.5} /><Txt y={2} size={24.5} fill="#3A2115" w={900}>KEMUDI RUMAH TANGGA</Txt></g> : null}
    </g>
  );
};

/* ---------- gambar krayon "MASA DEPAN" dalam bingkai (rumah + keluarga orang-orangan garis) ---------- */
const cr = (d: string, c: string, w = 9) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={c} strokeWidth={w} opacity={0.75} /><path d={d} stroke={c} strokeWidth={w * 0.55} strokeDasharray="5 6" transform="translate(1.6,-1.4)" /></g>;
export const CrayonFrame: React.FC<{s?: number; f?: number; draw?: number}> = ({s = 1, f = 0, draw = 1}) => {
  const j = Math.floor(f / 9) % 3, o = (n: number) => clamp(draw * 5 - n), fig = (x: number, y: number, k: number, c: string, sk?: boolean) => <g transform={`translate(${x},${y}) scale(${k})`}>{cr('M0,-40 m-13,0 a13,13 0 1 0 26,0 a13,13 0 1 0 -26,0', c, 8)}{cr(sk ? 'M0,-26 L-20,16 H20Z M-8,16 V38 M8,16 V38 M-24,-6 L0,-14 L24,-6' : 'M0,-26 V12 L-14,38 M0,12 L14,38 M-24,-8 L0,-14 L24,-8', c, 8)}</g>;
  return (
    <g transform={`scale(${s})`}>
      <rect x={-172 + 6} y={-132 + 10} width={344} height={264} rx={12} fill={INK} opacity={0.6} /><rect x={-172} y={-132} width={344} height={264} rx={12} fill="#C98B4E" {...S} /><rect x={-162} y={-122} width={324} height={244} rx={7} fill="none" stroke="#EDB97C" strokeWidth={6} />
      <rect x={-146} y={-108} width={292} height={196} fill="#FFFBEF" stroke={INK} strokeWidth={6} />
      <g transform={`translate(${(j - 1) * 0.8},${j === 1 ? 0.8 : 0})`}>
        <g opacity={o(0)}>{cr('M-140,70 C-90,60 -40,74 10,66 S100,74 140,64 M-132,80 C-60,72 40,84 134,76', '#4FAE5B', 11)}</g><g opacity={o(1)}>{cr('M-110,62 V-8 H-22 V62 M-124,-6 L-66,-62 L-8,-6 M-80,62 V24 H-54 V62 M-46,10 h12 v14 h-12Z', '#E2574C', 9)}</g>
        <g opacity={o(2)}>{cr('M104,-70 m-18,0 a18,18 0 1 0 36,0 a18,18 0 1 0 -36,0 M104,-100 v-6 M74,-70 h-7 M82,-92 l-6,-6 M82,-48 l-6,7 M104,-40 v8', '#F5A623', 8)}</g>
        <g opacity={o(3)}>{fig(30, 30, 0.92, '#3B6FD4')}{fig(78, 32, 0.86, '#D64B8A', true)}{fig(116, 44, 0.56, '#8A55C8')}</g><g opacity={o(4)}>{cr('M54,-28 c-10,-14 -26,0 0,18 c26,-18 10,-32 0,-18', '#F0506E', 7)}</g>
      </g>
      <g transform="translate(0,112)"><rect x={-96} y={-22} width={192} height={44} rx={8} fill={C.goldHi} stroke={INK} strokeWidth={6} /><Txt size={26} fill="#4A2A12" w={900}>MASA DEPAN</Txt></g>
    </g>
  );
};

/* ---------- mug teh hangat: uap mengepul, rip = riak & cipratan ---------- */
export const SteamMug: React.FC<{s?: number; f?: number; rip?: number; steam?: number}> = ({s = 1, f = 0, rip = 0, steam = 1}) => {
  const id = useUid('mg'), w = Math.sin(f * 0.9) * 7 * rip;
  return (
    <g transform={`scale(${s})`}>
      {steam > 0 ? <g fill="none" stroke="#FFFFFF" strokeLinecap="round" style={{filter: 'blur(2px)'}}>{[-22, 4, 28].map((x, i) => { const u = ((f * 0.9 + i * 27) % 80) / 80; return <path key={i} d={`M${x},${-66 - u * 40} q${12 * Math.sin(f * 0.06 + i)},-18 0,-34 t0,-32`} strokeWidth={9 - u * 3} opacity={Math.sin(u * Math.PI) * 0.62 * steam} />; })}</g> : null}
      <path d="M48,-26 C92,-34 92,34 46,28" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M48,-26 C92,-34 92,34 46,28" fill="none" stroke="#F6E7D2" strokeWidth={14} strokeLinecap="round" />
      <path d="M-56,-48 H56 L48,44 Q46,58 30,58 H-30 Q-46,58 -48,44Z" fill="#F6E7D2" {...S} /><path d="M22,-44 H52 L44,42 Q42,53 28,53 H8 Q24,20 22,-44Z" fill="#D9C2A2" /><path d="M0,30 C-24,12 -18,-14 -4,-8 C-2,-7 0,-4 0,-1 C0,-4 2,-7 4,-8 C18,-14 24,12 0,30Z" fill="#E8646C" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <clipPath id={id}><ellipse cy={-48} rx={52} ry={13} /></clipPath><ellipse cy={-48} rx={56} ry={16} fill="#8A4B22" {...S} /><g clipPath={`url(#${id})`}><path d={`M-60,${-50 + w} Q-30,${-60 - w} 0,${-50 + w} T60,${-50 - w} V-20 H-60Z`} fill="#C97B34" />{rip > 0 ? [0, 1].map((i) => { const u = ((f * 0.05 + i * 0.5) % 1); return <ellipse key={i} cy={-47} rx={u * 50} ry={u * 12} fill="none" stroke="#FFD9A0" strokeWidth={4} opacity={(1 - u) * rip} />; }) : <ellipse cx={-16} cy={-52} rx={14} ry={3} fill="#EBA75E" />}</g>
      {rip > 0 ? [[-40, 0], [-14, 1], [18, 2], [44, 3]].map(([x, i]) => { const u = ((f * 0.045 + i * 0.27) % 1); return <path key={i} transform={`translate(${x * (1 + u * 0.7)},${-62 - Math.sin(u * Math.PI) * 48}) scale(${0.8})`} opacity={rip * (u > 0.85 ? 0 : 1)} d="M0,-13 C9,0 10,6 6,11 C3,14 -3,14 -6,11 C-10,6 -9,0 0,-13Z" fill="#C97B34" stroke={INK} strokeWidth={5} />; }) : null}
    </g>
  );
};
/* ---------- bantal dipeluk ---------- */
export const HugPillow: React.FC<{s?: number; c?: string; lo?: string}> = ({s = 1, c = '#F3C6DA', lo = '#CF93B4'}) => (
  <g transform={`scale(${s})`}><path d="M-122,-84 C-60,-70 60,-70 122,-84 C112,-30 112,30 124,86 C60,72 -60,72 -124,86 C-112,30 -112,-30 -122,-84Z" fill={lo} {...S} strokeLinejoin="round" /><path d="M-110,-72 C-56,-60 50,-60 104,-72 C96,-26 96,20 102,62 C50,50 -50,52 -108,68 C-98,26 -100,-26 -110,-72Z" fill={c} />
    <path d="M-104,-64 q24,16 42,14 M96,-62 q-16,16 -34,14 M-100,58 q22,-16 40,-14 M94,52 q-14,-12 -30,-10 M-36,-20 q36,-14 72,2" stroke={lo} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
);
/* ---------- catatan tempel kulkas ---------- */
export const StickyNote: React.FC<{s?: number; text?: string[]; zap?: number; f?: number; rot?: number}> = ({s = 1, text = ['TEKANAN', 'KECIL'], zap = 0, f = 0, rot = 4}) => (
  <g transform={`rotate(${rot}) scale(${s})`}><path d="M-84,-80 H84 V54 L54,84 H-84Z" fill={INK} opacity={0.5} transform="translate(6,9)" /><path d="M-84,-80 H84 V54 L54,84 H-84Z" fill="#FFE36B" {...S} /><path d="M84,54 L54,84 V54Z" fill="#D9B23A" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M-78,-68 H78" stroke="#FFF3B8" strokeWidth={11} />
    <circle cy={-78} r={13} fill="#3FA7D6" stroke={INK} strokeWidth={6} />{text.map((l, i) => <Txt key={l} y={(i - (text.length - 1) / 2) * 38 + 2} size={text[0].length > 7 ? 25 : 30} fill="#3A2C10" w={900}>{l}</Txt>)}
    {zap > 0 ? <g opacity={zap} fill="none" strokeLinecap="round" strokeLinejoin="round">{[[-150, -40], [-140, 50], [-60, -140], [40, -146]].map(([x, y], i) => { const q = 1 + 0.25 * Math.sin(f * 1.4 + i * 2); const d = `M${x * 0.62},${y * 0.62} l${x * 0.16 * q - y * 0.06},${y * 0.16 * q + x * 0.06} l${y * 0.1},${-x * 0.1} l${x * 0.2 * q},${y * 0.2 * q}`; return <g key={i}><path d={d} stroke={INK} strokeWidth={17} /><path d={d} stroke="#FFF46B" strokeWidth={8} /></g>; })}</g> : null}</g>
);
/* ---------- stiker MINTA MAAF: c 0 = mulus, 1 = gumpalan kertas ---------- */
export const ApologySticker: React.FC<{c?: number; s?: number}> = ({c = 0, s = 1}) => {
  const n = 18, pt = (i: number): [number, number] => { const a = (i / n) * Math.PI * 2, co = Math.cos(a), si = Math.sin(a), rx = 156, ry = 56, m = Math.max(Math.abs(co) / rx, Math.abs(si) / ry); const p: [number, number] = [co / m, si / m]; const r = 48 * (0.84 + rand(i * 7.3) * 0.32); return [lerp(p[0], co * r, c), lerp(p[1], si * r, c)]; };
  const d = `M${Array.from({length: n}, (_, i) => pt(i).map((v) => v.toFixed(1)).join(',')).join('L')}Z`;
  return <g transform={`scale(${s})`}><path d={d} fill={INK} opacity={0.6} transform="translate(5,9)" /><path d={d} fill={STK.hijau} {...S} />{c < 0.55 ? <g opacity={1 - c * 1.7} transform={`scale(${1 - c * 0.6},${1 - c * 0.4}) skewX(${c * 18})`}><Txt size={36} w={900}>MINTA MAAF</Txt></g> : null}{c > 0.2 ? <path d="M-26,-18 L-4,-4 L-16,18 M-4,-4 L22,-20 M-4,-4 L26,14 M4,22 L12,8" stroke="#2C9455" strokeWidth={5.5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={(c - 0.2) / 0.8} /> : null}</g>;
};
/* ---------- kertas JANJI BERHENTI: part 'full' | 'L' | 'R' (sobek dua) ---------- */
const TEAR = 'L8,-112 L-10,-84 L12,-58 L-12,-30 L10,-2 L-8,26 L14,52 L-6,80 L6,112';
export const VowNote: React.FC<{s?: number; part?: 'full' | 'L' | 'R'; pin?: boolean; pinX?: number}> = ({s = 1, part = 'full', pin = true, pinX}) => {
  const id = useUid('vn'), d = part === 'full' ? 'M-150,-112 H150 V112 H-150Z' : part === 'L' ? `M-150,-112 ${TEAR} H-150Z` : `M150,-112 ${TEAR} H150Z`;
  return (
    <g transform={`scale(${s})`}><clipPath id={id}><path d={d} /></clipPath><path d={d} fill="#000" opacity={0.42} transform="translate(5,12)" style={{filter: 'blur(5px)'}} /><path d={d} fill="#FFF9E6" stroke={part === 'full' ? '#D8CBA4' : '#FFFFFF'} strokeWidth={part === 'full' ? 3 : 7} strokeLinejoin="round" />
      <g clipPath={`url(#${id})`}>{[-60, -24, 12, 48, 84].map((y) => <path key={y} d={`M-150,${y} H150`} stroke="#9CC4E8" strokeWidth={2.6} opacity={0.8} />)}<path d="M-118,-112 V112" stroke="#F09AA5" strokeWidth={2.6} />
        <Txt x={12} y={-24} size={56} fill="#24304A" w={900}>JANJI</Txt><Txt x={12} y={34} size={46} fill="#24304A" w={900}>BERHENTI</Txt><path d="M-92,68 C-40,80 40,58 108,72" stroke="#F0404E" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
      {pin && part !== 'R' ? <RedPin x={pinX ?? (part === 'L' ? -76 : 0)} y={-100} /> : null}</g>
  );
};
export const RedPin: React.FC<{x?: number; y?: number; s?: number}> = ({x = 0, y = 0, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cx={7} cy={14} rx={15} ry={7} fill="#000" opacity={0.35} /><circle r={15} fill="#C41F33" /><circle cx={-1} cy={-3} r={13} fill="#F0404E" /><circle cx={-5} cy={-8} r={4.5} fill="#FFC2C8" /></g>;
/* ---------- spanduk kecil berisi sesuatu yang diremas/terlepas dipakai adegan lain: huruf tempel ---------- */
export const TagStrip: React.FC<{text: string; w?: number; h?: number; bg?: string; fg?: string; size?: number}> = ({text, w = 260, h = 70, bg = '#FFE9F2', fg = '#7A2148', size = 38}) => <g><rect x={-w / 2 + 5} y={-h / 2 + 8} width={w} height={h} rx={12} fill={INK} opacity={0.6} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill={bg} {...S} /><text y={size * 0.35} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} fill={fg}>{text}</text></g>;
/* ---------- gumpalan DORONGAN LIAR di atas kepala: awan pikiran bengkak penuh keping mosaik + 18+. fill 0..1, b = pantulan ---------- */
export const UrgeCloud: React.FC<{f?: number; fill?: number; w?: number}> = ({f = 0, fill = 1, w = 1}) => {
  const p = (x: number, y: number, r: number, i: number) => <circle key={i} cx={x * w} cy={y} r={r + Math.sin(f * 0.22 + i) * 4} />, bl: [number, number, number][] = [[-230, 18, 74], [-164, -78, 96], [-40, -124, 112], [96, -112, 104], [196, -48, 88], [240, 34, 66], [0, -10, 126], [-110, 4, 104], [120, 6, 104]];
  const tiles: [number, number, number, number][] = [[-196, -20, 112, 0], [-96, -100, 124, 1], [40, -120, 128, 2], [158, -66, 116, 3], [-60, 26, 112, 4], [70, 14, 118, 5], [204, 28, 88, 6], [-206, 62, 74, 7]];
  const n = Math.round(clamp(fill) * tiles.length);
  return (
    <g><g fill={INK} transform="translate(6,10)" opacity={0.5}>{bl.map(([x, y, r], i) => p(x, y, r + 8, i))}</g><g fill={INK}>{bl.map(([x, y, r], i) => p(x, y, r + 9, i))}</g><g fill="#FBE4F0">{bl.map(([x, y, r], i) => p(x, y, r, i))}</g>
      {tiles.slice(0, n).map(([x, y, s, i]) => <g key={i} transform={`translate(${x * w},${y + Math.sin(f * 0.18 + i * 2) * 5}) rotate(${(rand(i + 2) - 0.5) * 30 + Math.sin(f * 0.12 + i) * 4})`}><rect x={-s / 2 - 6} y={-s * 0.4 - 6} width={s + 12} height={s * 0.8 + 12} rx={14} fill="#fff" stroke={INK} strokeWidth={6} /><MosaicPane w={s} h={s * 0.8} f={f} seed={i} rx={8} badge={i % 2 === 0} bar={i % 2 === 1} /></g>)}</g>
  );
};
/* ---------- selimut rajut membungkus badan duduk (dipasang di onBody) ---------- */
export const KnitWrap: React.FC<{f?: number}> = ({f = 0}) => { const b = Math.sin(f * 0.057) * 3, id = useUid('kw'), d = `M-40,${-232 - b} C-96,-234 -128,-196 -134,-140 C-148,-60 -164,-10 -160,58 C-110,88 110,88 160,58 C164,-10 148,-60 134,-140 C128,-196 96,-234 40,${-232 - b} C30,-190 14,-168 0,-150 C-14,-168 -30,-190 -40,${-232 - b}Z`; return (
  <g><path d={d} fill="#B95C4E" {...S} /><clipPath id={id}><path d={d} /></clipPath><g clipPath={`url(#${id})`}><path d={`M-26,${-236 - b} C-80,-230 -112,-196 -118,-140 C-130,-60 -146,-10 -142,44 C-100,70 92,70 134,40 C140,-10 128,-60 118,-140 C112,-196 80,-230 26,${-236 - b} C20,-190 10,-160 0,-140Z`} fill="#DE7F68" />
    {[-180, -130, -80, -30, 20].map((y) => <path key={y} d={`M-170,${y} ${Array.from({length: 17}, () => 'l10,12 l10,-12').join(' ')}`} stroke="#F6B49B" strokeWidth={5} fill="none" strokeLinejoin="round" opacity={0.75} />)}</g>
    <path d="M0,-150 C-10,-90 -16,-20 -8,78" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${-150 + i * 25},${64 + Math.sin((i / 12) * Math.PI) * 16} l${Math.sin(f * 0.05 + i) * 2},20`} stroke={INK} strokeWidth={10} strokeLinecap="round" />)}{Array.from({length: 13}, (_, i) => <path key={i} d={`M${-150 + i * 25},${64 + Math.sin((i / 12) * Math.PI) * 16} l${Math.sin(f * 0.05 + i) * 2},19`} stroke="#F6B49B" strokeWidth={4.5} strokeLinecap="round" />)}</g>); };
