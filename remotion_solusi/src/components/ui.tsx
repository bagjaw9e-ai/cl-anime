// WIDGET & perangkat visual (gambar BARU, gaya referensi): panel MODE + toggle + bar bersegmen, cincin putus-putus, segitiga peringatan, bubble chat, bubble bergerigi, awan pikiran,
// tanda tanya stiker, ledakan sinar, tumpukan stiker di kepala. Origin = pusat komponen.
import React from 'react';
import {INK, OUT, STK, clamp, eo, io, lerp, popS, rand} from '../theme';
import {FONT, textW} from '../fonts';
import {censor} from '../utils/censor';
import {S, StickerLabel, Txt, useUid} from '../illustrations/base';
import {Joints} from './rigCore';
export const RED = '#FF4A5C', MINT = '#63EBA0', GREY = '#8D96B4';

export const WarnTri: React.FC<{x?: number; y?: number; s?: number; f?: number; c?: string; t?: number}> = ({x = 0, y = 0, s = 1, f = 0, c = RED, t = 99}) => { const k = popS(t) * s * (1 + 0.06 * Math.sin(f * 0.42 + x)); return k <= 0 ? null : (
  <g transform={`translate(${x},${y}) scale(${k}) rotate(${Math.sin(f * 0.16 + y) * 5})`}><path d="M-8,-46 Q0,-58 8,-46 L52,30 Q58,44 42,44 H-42 Q-58,44 -52,30Z" fill={INK} opacity={0.6} transform="translate(5,9)" /><path d="M-8,-46 Q0,-58 8,-46 L52,30 Q58,44 42,44 H-42 Q-58,44 -52,30Z" fill={c} {...S} strokeWidth={9} /><path d="M-6,-30 L-34,18" stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" /><path d="M-6,-20 H6 L4,14 H-4Z" fill="#fff" stroke="#fff" strokeWidth={5} strokeLinejoin="round" /><circle cy={30} r={6.5} fill="#fff" /></g>); };
/** cincin putus-putus ganda berputar berlawanan */
export const DashRing: React.FC<{r?: number; f: number; c?: string; t?: number; fill?: number; tri?: number}> = ({r = 320, f, c = RED, t = 99, fill = 0.34, tri = 0}) => { const id = useUid('dr'), k = eo(t / 12); return k <= 0 ? null : (
  <g transform={`scale(${k})`} opacity={clamp(t / 5)}><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={fill} /><stop offset="0.72" stopColor={c} stopOpacity={fill * 0.4} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><circle r={r * 1.22} fill={`url(#${id})`} />
    <circle r={r} fill="none" stroke={c} strokeWidth={10} strokeDasharray="52 30 12 30" strokeLinecap="round" transform={`rotate(${f * 0.9})`} /><circle r={r + 44} fill="none" stroke={c} strokeWidth={5} strokeDasharray="18 24" strokeLinecap="round" opacity={0.7} transform={`rotate(${-f * 0.6})`} />
    {tri ? [-150, -30, 30, 150].map((a, i) => <WarnTri key={a} x={Math.cos((a * Math.PI) / 180) * (r + 30)} y={Math.sin((a * Math.PI) / 180) * (r + 30)} s={0.86} f={f} c={c} t={t - 4 - i * 3} />) : null}</g>); };
export const Toggle: React.FC<{on: number; c?: string; s?: number}> = ({on, c = MINT, s = 1}) => { const u = io(on), x = lerp(-32, 32, u); return (
  <g transform={`scale(${s})`}><rect x={-70} y={-35} width={140} height={70} rx={35} fill={on > 0.5 ? c : '#3B4160'} {...S} /><path d="M-40,-20 H34" stroke="#fff" strokeWidth={6} opacity={0.3} strokeLinecap="round" /><circle cx={x} r={25} fill="#FBF7EE" stroke={INK} strokeWidth={7} /><path d={`M${x - 11},-6 q5,-8 13,-8`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g>); };
type Ico = 'rumah' | 'gembok' | 'hati' | 'tanya' | 'seru';
const Icon: React.FC<{k: Ico; c: string; f: number}> = ({k, c, f}) => (
  <g><rect x={-52} y={-52} width={104} height={104} rx={24} fill={c} stroke={INK} strokeWidth={7} />
    {k === 'rumah' ? <g transform={`rotate(${Math.sin(f * 0.5) * 2})`}><path d="M-34,2 L0,-32 L34,2 V32 H-34Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M-9,32 V10 H9 V32" fill={c} stroke={INK} strokeWidth={5} /><path d="M20,-14 L6,2 L18,12 L8,26" stroke={INK} strokeWidth={5} fill="none" strokeLinejoin="round" /></g> : null}
    {k === 'gembok' ? <g><path d="M-17,-4 V-16 a17,17 0 0 1 34,0 V-4" fill="none" stroke={INK} strokeWidth={9} /><rect x={-27} y={-5} width={54} height={40} rx={9} fill="#fff" stroke={INK} strokeWidth={6} /><path d="M0,9 v12" stroke={INK} strokeWidth={8} strokeLinecap="round" /></g> : null}
    {k === 'hati' ? <path d="M0,30 C-44,2 -34,-34 -12,-28 C-5,-26 0,-19 0,-14 C0,-19 5,-26 12,-28 C34,-34 44,2 0,30Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" /> : null}
    {k === 'tanya' || k === 'seru' ? <Txt y={1} size={74} w={900} fill="#fff" ink={12}>{k === 'seru' ? '!' : '?'}</Txt> : null}</g>
);
/** panel MODE: ikon + judul kecil + status besar + toggle + bar 12 segmen */
export const ModePanel: React.FC<{title: string; state: string; c: string; ico: Ico; pct?: number; on?: number; f: number; t?: number; w?: number; strike?: number; blink?: boolean; noBar?: boolean}> = ({title, state, c, ico, pct = 1, on, f, t = 99, w = 700, strike = 0, blink, noBar}) => {
  const k = popS(t, 9), h = noBar ? 158 : 214, L = -w / 2, n = 12, bw = (w - 56) / n, lit = pct * n, al = blink ? 0.86 + 0.14 * Math.sin(f * 0.55) : 1, avail = w - 170 - (on === undefined ? 30 : 180), size = Math.min(66, (avail / textW(censor(state), 60, 900)) * 60);
  return k <= 0 ? null : (
    <g transform={`scale(${k}) rotate(${t < 14 ? Math.sin(t * 1.1) * 2.4 * (1 - t / 14) : 0})`}>
      {blink ? <rect x={L - 18} y={-h / 2 - 18} width={w + 36} height={h + 36} rx={46} fill={c} opacity={0.34 * al} style={{filter: 'blur(20px)'}} /> : null}
      <rect x={L + 7} y={-h / 2 + 12} width={w} height={h} rx={32} fill={INK} opacity={0.6} /><rect x={L} y={-h / 2} width={w} height={h} rx={32} fill="#1B2038" {...S} strokeWidth={OUT + 1} /><rect x={L + 11} y={-h / 2 + 11} width={w - 22} height={h - 22} rx={23} fill="none" stroke={c} strokeWidth={5} opacity={0.55 * al} />
      <g transform={`translate(${L + 86},${-h / 2 + 80})`}><Icon k={ico} c={c} f={f} /></g>
      <Txt x={L + 158} y={-h / 2 + 46} size={33} fill="#C9D2EE" anchor="start">{title}</Txt><g opacity={al}><Txt x={L + 156} y={-h / 2 + 104} size={size} w={900} fill={c} anchor="start">{state}</Txt></g>
      {on === undefined ? null : <g transform={`translate(${w / 2 - 98},${-h / 2 + 80})`}><Toggle on={on} c={c} s={0.94} /></g>}
      {noBar ? null : Array.from({length: n}, (_, i) => { const q = clamp(lit - i); return <g key={i} transform={`translate(${L + 28 + i * bw + 4},${h / 2 - 62})`}><rect width={bw - 8} height={34} rx={9} fill="#0E1122" stroke={INK} strokeWidth={5} />{q > 0 ? <g opacity={al}><rect width={(bw - 8) * q} height={34} rx={9} fill={c} stroke={INK} strokeWidth={5} /><path d={`M9,9 H${Math.max(9, (bw - 22) * q)}`} stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" /></g> : null}</g>; })}
      {strike > 0 ? <g fill="none" strokeLinecap="round">{[[-1, 1], [1, -1]].map(([a], i) => { const q = clamp(strike * 2 - i), x0 = -w * 0.42, y0 = a * h * 0.4; return q <= 0 ? null : <g key={i}><path d={`M${x0},${y0} L${x0 + w * 0.84 * q},${y0 - 2 * y0 * q}`} stroke={INK} strokeWidth={28} /><path d={`M${x0},${y0} L${x0 + w * 0.84 * q},${y0 - 2 * y0 * q}`} stroke={RED} strokeWidth={14} /></g>; })}</g> : null}
    </g>
  );
};
export const ChatBubble: React.FC<{text: string[]; x?: number; y?: number; size?: number; t?: number; side?: 1 | -1; tail?: number; icon?: React.ReactNode; iw?: number; f?: number}> = ({text, x = 0, y = 0, size = 46, t = 99, side = 1, tail = 0.26, icon, iw = 0, f = 0}) => {
  const w = Math.max(...text.map((s) => textW(censor(s), size, 800))) + size * 1.5 + iw, h = text.length * size * 1.22 + size * 1.05, k = popS(t), r = 38, tx = side * w * tail;
  const d = `M${-w / 2 + r},${-h / 2} H${w / 2 - r} Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + r} V${h / 2 - r} Q${w / 2},${h / 2} ${w / 2 - r},${h / 2} H${tx + 38} L${tx + side * 40},${h / 2 + 62} L${tx - 38},${h / 2} H${-w / 2 + r} Q${-w / 2},${h / 2} ${-w / 2},${h / 2 - r} V${-h / 2 + r} Q${-w / 2},${-h / 2} ${-w / 2 + r},${-h / 2}Z`;
  return k <= 0 ? null : <g transform={`translate(${x},${y + Math.sin(f * 0.07) * 4}) scale(${k}) rotate(${side * -1.6})`}><path d={d} fill={INK} opacity={0.6} transform="translate(6,11)" /><path d={d} fill="#fff" {...S} strokeWidth={OUT + 1} />{icon ? <g transform={`translate(${-w / 2 + iw / 2 + 26},0)`}>{icon}</g> : null}{text.map((s, i) => <Txt key={i} x={iw / 2} y={(i - (text.length - 1) / 2) * size * 1.22} size={size}>{s}</Txt>)}</g>;
};
/** bubble bentakan bergerigi */
export const JagBubble: React.FC<{text: string[]; x?: number; y?: number; size?: number; t?: number; f?: number; side?: 1 | -1; c?: string}> = ({text, x = 0, y = 0, size = 62, t = 99, f = 0, side = 1, c = RED}) => {
  const w = Math.max(...text.map((s) => textW(s, size, 900))) * 0.5 + size * 1.15, h = text.length * size * 0.62 + size * 0.75, k = popS(t), n = 18; let d = '';
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * 6.283 - 1.2, q = i % 2 ? 0.86 : 1.13 + (rand(i * 2.3 + Math.floor(f / 5) * 0.4) - 0.5) * 0.16; d += `${i ? 'L' : 'M'}${(Math.cos(a) * w * q).toFixed(1)},${(Math.sin(a) * h * q).toFixed(1)}`; }
  const tl = `M${side * w * 0.3},${h * 0.6} L${side * w * 0.86},${h * 1.5} L${side * w * 0.02},${h * 0.84}Z`;
  return k <= 0 ? null : <g transform={`translate(${x + Math.sin(f * 2.1) * 3},${y}) scale(${k}) rotate(${-3 * side})`}><path d={d + 'Z ' + tl} fill={INK} opacity={0.6} transform="translate(7,12)" /><path d={tl} fill={c} {...S} strokeWidth={OUT + 1} /><path d={d + 'Z'} fill={c} {...S} strokeWidth={OUT + 1} /><path d={tl} fill={c} transform="translate(0,-9) scale(.985)" />{text.map((s, i) => <Txt key={i} y={(i - (text.length - 1) / 2) * size * 1.12} size={size} w={900} fill="#fff" ink={14}>{s}</Txt>)}</g>;
};
/** awan pikiran; tail = vektor ke kepala pemikir */
export const ThoughtCloud: React.FC<{x?: number; y?: number; s?: number; t?: number; f: number; tail?: [number, number]; children?: React.ReactNode; c?: string}> = ({x = 0, y = 0, s = 1, t = 99, f, tail = [-90, 220], children, c = '#FFFFFF'}) => {
  const k = popS(t, 10) * s, b = 'M-196,92 C-268,92 -296,10 -238,-28 C-262,-104 -178,-150 -122,-118 C-92,-182 20,-190 56,-134 C108,-178 214,-146 206,-68 C276,-46 282,54 212,76 C200,140 106,152 66,118 C28,162 -66,158 -92,116 C-128,146 -186,132 -196,92Z', br = 1 + 0.014 * Math.sin(f * 0.1);
  return k <= 0 ? null : <g transform={`translate(${x},${y}) scale(${k})`}>{[0.72, 0.93].map((u, i) => <circle key={u} cx={tail[0] * u} cy={tail[1] * u + 34 + Math.sin(f * 0.09 + i) * 4} r={i ? 15 : 25} fill={c} {...S} strokeWidth={8} />)}<g transform={`scale(${br})`}><path d={b} fill={INK} opacity={0.5} transform="translate(7,12)" /><path d={b} fill={c} {...S} strokeWidth={OUT + 1} /><path d="M-214,-22 C-232,-74 -184,-106 -146,-96" stroke="#DDE4F6" strokeWidth={10} fill="none" strokeLinecap="round" />{children}</g></g>;
};
/** tanda tanya / tanda seru stiker besar */
export const MarkSticker: React.FC<{x?: number; y?: number; ch?: string; s?: number; t?: number; f?: number; c?: string}> = ({x = 0, y = 0, ch = '?', s = 1, t = 99, f = 0, c = STK.kuning}) => { const k = popS(t, 9) * s; return k <= 0 ? null : (
  <g transform={`translate(${x},${y}) rotate(${7 + Math.sin(f * 0.1) * 6 + (t < 14 ? Math.sin(t) * 8 * (1 - t / 14) : 0)}) scale(${k})`} fontFamily={FONT} fontWeight={900} fontSize={230} textAnchor="middle" strokeLinejoin="round"><text y={92} x={7} fill={INK} stroke={INK} strokeWidth={52} opacity={0.6}>{ch}</text><text y={80} fill="#fff" stroke={INK} strokeWidth={56}>{ch}</text><text y={80} fill={c} stroke="#fff" strokeWidth={30} paintOrder="stroke fill">{ch}</text></g>); };
/** ledakan sinar radial dari belakang subjek */
export const RadialBurst: React.FC<{t: number; f: number; c?: string; r?: number; hold?: number; n?: number; slow?: number}> = ({t, f, c = '#FFD9E4', r = 900, hold = 0.42, n = 14, slow = 10}) => {
  const id = useUid('rb'); if (t < 0) return null; const g = eo(t / slow), o = t < slow ? 0.8 : Math.max(hold, 0.8 - (t - slow) * 0.02); let d = '';
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + f * 0.005, w = (Math.PI / n) * (0.8 + 0.3 * rand(i)), R = r * g * (0.84 + 0.16 * rand(i * 3)); d += `M0,0 L${(Math.cos(a - w / 2) * R).toFixed(1)},${(Math.sin(a - w / 2) * R).toFixed(1)} L${(Math.cos(a + w / 2) * R).toFixed(1)},${(Math.sin(a + w / 2) * R).toFixed(1)}Z`; }
  return <g><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={r}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><path d={d} fill={`url(#${id})`} /></g>;
};
/** bintang kecil referensi */
export const Stars4: React.FC<{f: number; t: number; n?: number; w?: number; h?: number; c?: string[]}> = ({f, t, n = 8, w = 700, h = 600, c = [STK.kuning, '#fff', STK.pink]}) => t < 0 ? null : <g>{Array.from({length: n}, (_, i) => { const u = (t * 0.014 + rand(i)) % 1, s = (0.5 + rand(i * 7) * 0.8) * Math.sin(u * Math.PI) * clamp(t / 8); return <path key={i} transform={`translate(${(rand(i * 3) - 0.5) * w},${h / 2 - u * h}) scale(${s}) rotate(${f + i * 40})`} d="M0,-26 Q4,-4 26,0 Q4,4 0,26 Q-4,4 -26,0 Q-4,-4 0,-26Z" fill={c[i % c.length]} stroke={INK} strokeWidth={4} strokeLinejoin="round" />; })}</g>;
/** stiker numpuk di atas kepala, ikut miring/goyang kepala. items dari bawah ke atas */
export const HeadStack: React.FC<{j: Joints; items: {text: string; color: string; t: number; rot?: number; strike?: number}[]; size?: number; top?: number; f: number}> = ({j, items, size = 54, top = 324, f}) => (
  <g transform={`translate(${j.head[0]},${j.head[1]}) rotate(${j.ha * 0.8})`}>{items.map((it, i) => { if (it.t < 0) return null; const fall = clamp(it.t / 6), y = -top - i * size * 1.62, hit = it.t > 5 && it.t < 14 ? Math.sin(((it.t - 5) / 9) * Math.PI) : 0, sw = Math.sin(f * 0.07 + i) * (i + 1) * 1.1; return <g key={it.text + i} transform={`translate(${sw * 2},${lerp(y - 420, y, fall * fall)}) scale(${1 + hit * 0.08},${1 - hit * 0.14}) rotate(${sw})`} opacity={clamp(it.t / 2)}><StickerLabel text={it.text} size={size} color={it.color} rot={it.rot ?? (i % 2 ? 3 : -3)} strike={it.strike ?? 0} /></g>; })}</g>
);
export const Zzz: React.FC<{x: number; y: number; f: number; s?: number}> = ({x, y, f, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>{[0, 1, 2].map((i) => { const u = ((f + i * 24) % 72) / 72; return <g key={i} transform={`translate(${u * 60 + Math.sin(u * 7) * 8},${-u * 110}) scale(${0.5 + u * 0.7}) rotate(${-8 + u * 14})`} opacity={Math.sin(u * Math.PI)}><Txt size={54} w={900} fill="#BFE0FF" ink={12}>z</Txt></g>; })}</g>;
