// Komponen UI ala referensi (BARU): widget MODE ON/OFF, cincin putus-putus + segitiga peringatan, toggle, indikator, bubble chat/pikiran,
// timer digital, efek rewind, ledakan sinar, stiker tanda tanya. Semua koordinat lokal, origin = pusat komponen.
import React from 'react';
import {INK, OUT, STK, clamp, eo, io, popS, rand} from '../theme';
import {FONT, MONO, textW} from '../fonts';
import {censor} from '../utils/censor';
import {CensorCard, GearBrain, StickerLabel, Txt} from '../illustrations/props';

const S = {stroke: INK, strokeWidth: OUT, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const RED = '#FF4757', MINT = '#6CF0A4';

export const WarnTri: React.FC<{x?: number; y?: number; s?: number; f?: number; c?: string}> = ({x = 0, y = 0, s = 1, f = 0, c = RED}) => (
  <g transform={`translate(${x},${y}) rotate(${Math.sin(f * 0.13 + x) * 5}) scale(${s * (1 + 0.05 * Math.sin(f * 0.4))})`}><path d="M0,-42 L42,34 H-42Z" fill={INK} stroke={INK} strokeWidth={18} strokeLinejoin="round" /><path d="M0,-42 L42,34 H-42Z" fill={c} stroke={c} strokeWidth={5} strokeLinejoin="round" /><path d="M0,-17 V10" stroke="#fff" strokeWidth={10} strokeLinecap="round" /><circle cy={25} r={5.6} fill="#fff" /></g>
);
/** dua lingkaran putus-putus berputar (referensi MODE SIAGA) + segitiga peringatan */
export const AlarmRing: React.FC<{r?: number; f: number; c?: string; warn?: boolean; t?: number; fill?: number}> = ({r = 330, f, c = RED, warn = true, t = 99, fill = 0.4}) => {
  const k = popS(t, 10);
  return k <= 0 ? null : (
    <g transform={`scale(${k})`}>
      <radialGradient id={`ar${c.slice(1)}`}><stop offset="0" stopColor={c} stopOpacity={fill} /><stop offset="0.75" stopColor={c} stopOpacity={fill * 0.35} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><circle r={r * 1.24} fill={`url(#ar${c.slice(1)})`} />
      <circle r={r} fill="none" stroke={c} strokeWidth={9} strokeDasharray="40 26" strokeLinecap="round" transform={`rotate(${f * 0.8})`} /><circle r={r + 40} fill="none" stroke={c} strokeWidth={5} strokeDasharray="56 40" strokeLinecap="round" opacity={0.65} transform={`rotate(${-f * 0.5})`} />
      {warn ? [-142, -38, 38, 142].map((a) => <WarnTri key={a} x={Math.cos((a * Math.PI) / 180) * (r + 40)} y={Math.sin((a * Math.PI) / 180) * (r + 40)} s={0.86} f={f} c={c} />) : null}
    </g>
  );
};
export const Toggle: React.FC<{on: number; label?: string; s?: number; c?: string}> = ({on, label, s = 1, c = MINT}) => (
  <g transform={`scale(${s})`}>{label ? <Txt y={-62} size={30} fill="#fff" ink={8}>{label}</Txt> : null}<rect x={-72} y={-36} width={144} height={72} rx={36} fill={on > 0.5 ? '#1F6B4B' : '#3A4060'} {...S} /><circle cx={-34 + 68 * io(on)} r={26} fill={on > 0.5 ? c : '#AEB6D2'} stroke={INK} strokeWidth={7} /><path d={`M${-44 + 68 * io(on)},-9 q6,-9 16,-8`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} /></g>
);
/** label "MODE ...: ON" + progress bar */
export const ModeWidget: React.FC<{text: string; c?: string; pct: number; t?: number; size?: number; w?: number; fill?: string; blink?: boolean; f?: number; barLabel?: string; dx?: number}> = ({text, dx = 0, c = RED, pct, t = 99, size = 54, w, fill = '#fff', blink, f = 0, barLabel}) => {
  const W = w ?? textW(censor(text), size, 800) + 76, k = popS(t), bw = W * 0.9;
  return k <= 0 ? null : (
    <g transform={`scale(${k}) rotate(${t < 12 ? Math.sin(t) * 2 * (1 - t / 12) : 0})`}>
      <rect x={-W / 2 + 6} y={-48} width={W} height={106} rx={14} fill={INK} opacity={0.7} /><rect x={-W / 2} y={-58} width={W} height={106} rx={14} fill={c} {...S} strokeWidth={OUT + 1} /><path d={`M${-W / 2 + 22},-42 H${W / 2 - 60}`} stroke="#fff" strokeWidth={6} opacity={0.45} strokeLinecap="round" />
      <Txt x={dx} y={-4} size={size} fill={fill}>{text}</Txt>
      <rect x={-bw / 2} y={66} width={bw} height={38} rx={19} fill="#191B2B" {...S} /><clipPath id={`mw${text.length}${Math.round(W)}`}><rect x={-bw / 2 + 5} y={71} width={bw - 10} height={28} rx={14} /></clipPath>
      <g clipPath={`url(#mw${text.length}${Math.round(W)})`}><rect x={-bw / 2} y={66} width={bw * clamp(pct)} height={38} fill={c} opacity={blink ? 0.65 + 0.35 * Math.sin(f * 0.5) : 1} /><rect x={-bw / 2} y={74} width={bw * clamp(pct)} height={7} fill="#fff" opacity={0.45} /></g>
      {barLabel ? <Txt x={-bw / 2 + 8} y={132} size={32} fill="#fff" anchor="start" ink={9}>{barLabel}</Txt> : null}
      {barLabel ? <Txt x={bw / 2 - 8} y={132} size={32} fill={c} anchor="end" ink={9}>{`${Math.round(clamp(pct) * 100)}%`}</Txt> : null}
    </g>
  );
};
/** kartu indikator (melayang di atas telapak tangan) */
export const StatusCard: React.FC<{title: string; value: string; ok: boolean; f: number; t?: number; dim?: number}> = ({title, value, ok, f, t = 99, dim = 0}) => {
  const c = ok ? MINT : RED, k = popS(t), bl = ok ? 1 : f % 16 < 9 ? 1 : 0.3;
  return k <= 0 ? null : (
    <g transform={`scale(${k * (1 + 0.06 * (1 - dim))}) translate(0,${Math.sin(f * 0.08 + (ok ? 0 : 2)) * 6})`} opacity={1 - dim * 0.25}>
      <rect x={-136 + 6} y={-170 + 10} width={272} height={340} rx={30} fill={INK} opacity={0.65} /><rect x={-136} y={-170} width={272} height={340} rx={30} fill={ok ? '#17483A' : '#5A1624'} {...S} strokeWidth={OUT + 1} /><rect x={-122} y={-156} width={244} height={312} rx={20} fill="none" stroke={c} strokeWidth={4} opacity={0.5} />
      <Txt y={-122} size={38} fill="#fff" w={900}>{title}</Txt>
      <circle cy={-12} r={74} fill={c} opacity={0.2 * bl} /><circle cy={-12} r={76} fill="none" stroke={c} strokeWidth={7} strokeDasharray="24 17" strokeLinecap="round" transform={`rotate(${ok ? 0 : f * 2.4} 0 -12)`} opacity={ok ? 0.7 : 1} />
      {ok ? <g><circle cy={-12} r={50} fill={c} stroke={INK} strokeWidth={7} /><path d="M-24,-12 L-7,7 L25,-29" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g> : <g transform="translate(0,-6)"><GearBrain f={f} s={0.4} run={3} glow={0} mood="wink" /></g>}
      <circle cx={104} cy={-138} r={15} fill={c} opacity={bl} stroke={INK} strokeWidth={6} />
      <g transform="translate(0,118)"><rect x={-118} y={-29} width={236} height={60} rx={14} fill={c} stroke={INK} strokeWidth={6} /><Txt y={1} size={value.length > 8 ? 30 : 36} fill="#111">{value}</Txt></g>
    </g>
  );
};
export const ChatBubble: React.FC<{text: string | string[]; x?: number; y?: number; size?: number; t?: number; side?: 1 | -1; o?: number; c?: string; tail?: boolean; rot?: number}> = ({text, x = 0, y = 0, size = 46, t = 99, side = 1, o = 1, c = '#fff', tail = true, rot = 0}) => {
  const L = Array.isArray(text) ? text : [text], w = Math.max(...L.map((s) => textW(censor(s), size, 800))) + size * 1.5, h = L.length * size * 1.25 + size * 1.0, k = popS(t);
  const d = `M${-w / 2 + 34},${-h / 2} H${w / 2 - 34} Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + 34} V${h / 2 - 34} Q${w / 2},${h / 2} ${w / 2 - 34},${h / 2}` + (tail ? (side > 0 ? ` H${-w * 0.14} L${-w * 0.36},${h / 2 + 46} L${-w * 0.3},${h / 2}` : ` H${w * 0.3} L${w * 0.36},${h / 2 + 46} L${w * 0.14},${h / 2}`) : '') + ` H${-w / 2 + 34} Q${-w / 2},${h / 2} ${-w / 2},${h / 2 - 34} V${-h / 2 + 34} Q${-w / 2},${-h / 2} ${-w / 2 + 34},${-h / 2}Z`;
  return k <= 0 ? null : <g transform={`translate(${x},${y}) scale(${k}) rotate(${rot})`} opacity={o}><path d={d} fill={INK} opacity={0.6} transform="translate(6,10)" /><path d={d} fill={c} {...S} strokeWidth={OUT + 1} />{L.map((s, i) => <Txt key={i} y={(i - (L.length - 1) / 2) * size * 1.25} size={size}>{s}</Txt>)}</g>;
};
/** bubble pikiran berisi kartu berikutnya yang masih blur + tanda tanya */
export const GuessCloud: React.FC<{f: number; t?: number; zoom?: number}> = ({f, t = 99}) => {
  const k = popS(t, 11), bub = 'M-214,70 C-272,58 -276,-26 -222,-46 C-232,-116 -160,-154 -108,-128 C-74,-186 24,-190 62,-140 C122,-176 208,-136 202,-68 C262,-46 260,40 206,58 C196,118 116,142 70,112 C24,156 -58,150 -88,112 C-138,142 -208,122 -214,70Z';
  return k <= 0 ? null : (
    <g><g transform={`scale(${popS(t - 0, 7)})`}><circle cx={-104} cy={216} r={15} fill="#fff" {...S} strokeWidth={7} /><circle cx={-86} cy={168} r={26} fill="#fff" {...S} strokeWidth={7} /></g>
      <g transform={`scale(${k * (1 + 0.012 * Math.sin(f * 0.1))})`}><path d={bub} fill={INK} opacity={0.55} transform="translate(6,11)" /><path d={bub} fill="#fff" {...S} strokeWidth={OUT + 1} />
        <g transform={`translate(-46,-10) rotate(${-7 + Math.sin(f * 0.08) * 2}) scale(.6)`}><CensorCard label="BERIKUTNYA" w={256} h={330} seed={2} color={STK.ungu} newT={-1} f={f} /></g>
        <g transform={`translate(112,-14) rotate(${8 + Math.sin(f * 0.14) * 7}) scale(${1 + 0.06 * Math.sin(f * 0.2)})`}><text y={56} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170} fill={STK.oranye} stroke={INK} strokeWidth={18} paintOrder="stroke fill" strokeLinejoin="round">?</text></g></g></g>
  );
};
export const DigitalTimer: React.FC<{text: string; f: number; t?: number; size?: number; c?: string}> = ({text, f, t = 99, size = 56, c = MINT}) => {
  const w = textW(text, size, 800, 'JetBrains Mono') + 96, k = popS(t);
  return k <= 0 ? null : <g transform={`scale(${k})`}><rect x={-w / 2 + 5} y={-size * 0.8 + 8} width={w} height={size * 1.6} rx={16} fill={INK} opacity={0.6} /><rect x={-w / 2} y={-size * 0.8} width={w} height={size * 1.6} rx={16} fill="#0E1A1C" stroke={INK} strokeWidth={15} /><rect x={-w / 2} y={-size * 0.8} width={w} height={size * 1.6} rx={16} fill="none" stroke={c} strokeWidth={5} /><circle cx={-w / 2 + 32} r={9} fill={c} opacity={f % 12 < 7 ? 1 : 0.25} /><text x={18} y={size * 0.35} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={size} fill={c}>{text}</text></g>;
};
/** stiker tanda tanya besar */
export const BigQuestion: React.FC<{t?: number; f?: number; c?: string; s?: number}> = ({t = 99, f = 0, c = STK.kuning, s = 1}) => { const k = popS(t, 9) * s; return k <= 0 ? null : <g transform={`scale(${k}) rotate(${Math.sin(f * 0.12) * 5 + 4})`}><text x={6} y={92} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={250} fill={INK} stroke={INK} strokeWidth={38} strokeLinejoin="round" opacity={0.75}>?</text><text y={82} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={250} fill={c} stroke={INK} strokeWidth={30} paintOrder="stroke fill" strokeLinejoin="round">?</text><path d="M-44,-62 q16,-30 48,-32" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.75} /></g>; };
/** REWIND: ikon ◀◀ + garis scan + geser RGB (ruang layar) */
export const RewindFx: React.FC<{f: number; k: number}> = ({f, k}) => k <= 0 ? null : (
  <g opacity={k}>
    <rect width={1080} height={1920} fill="#0A1B22" opacity={0.2} /><path d={Array.from({length: 64}, (_, i) => `M0,${i * 30 + ((f * 7) % 30)} H1080`).join('')} stroke="#000" strokeWidth={5} opacity={0.17} />
    {[0, 1, 2, 3, 4].map((i) => { const y = ((rand(i * 7) * 1920 - f * (26 + i * 9)) % 1920 + 1920) % 1920, h = 14 + rand(i) * 44; return <g key={i}><rect y={y} width={1080} height={h} fill="#fff" opacity={0.1} /><rect y={y + h} width={1080} height={4} fill={i % 2 ? '#FF5D8F' : '#5DE8FF'} opacity={0.6} /></g>; })}
  </g>
);
export const RewindIcon: React.FC<{f: number; t?: number; s?: number}> = ({f, t = 99, s = 1}) => { const k = popS(t) * s; return k <= 0 ? null : <g transform={`scale(${k})`}><rect x={-118} y={-66} width={236} height={132} rx={30} fill={INK} opacity={0.55} transform="translate(6,10)" /><rect x={-118} y={-66} width={236} height={132} rx={30} fill="#fff" {...S} strokeWidth={OUT + 1} />{[0, 1].map((i) => <path key={i} d={`M${-8 + i * 74 - Math.abs(Math.sin(f * 0.25)) * 7},-36 V36 L${-66 + i * 74 - Math.abs(Math.sin(f * 0.25)) * 7},0Z`} fill={RED} stroke={INK} strokeWidth={7} strokeLinejoin="round" />)}</g>; };
/** ledakan sinar radial di belakang subjek (sekali letup lalu bertahan tipis) */
export const RadialBurst: React.FC<{t: number; f: number; c?: string; r?: number; hold?: number; n?: number; id: string}> = ({t, f, c = '#FFB3D1', r = 900, hold = 0.35, n = 15, id}) => {
  if (t < 0) return null; const g = eo(t / 9), o = t < 9 ? 0.85 : Math.max(hold, 0.85 - (t - 9) * 0.035); let d = '';
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + f * 0.004, w = (Math.PI / n) * 0.92, R = r * g * (0.86 + 0.14 * rand(i)); d += `M0,0 L${(Math.cos(a - w / 2) * R).toFixed(1)},${(Math.sin(a - w / 2) * R).toFixed(1)} L${(Math.cos(a + w / 2) * R).toFixed(1)},${(Math.sin(a + w / 2) * R).toFixed(1)}Z`; }
  return <g><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={r}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.6" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><path d={d} fill={`url(#${id})`} />{t < 24 ? Array.from({length: 12}, (_, i) => { const a = (i / 12) * 6.283 + 0.3, q = eo(t / 22) * r * 0.62; return <path key={i} d={`M${Math.cos(a) * q},${Math.sin(a) * q} l${Math.cos(a) * 40},${Math.sin(a) * 40}`} stroke={STK.kuning} strokeWidth={11} strokeLinecap="round" opacity={1 - t / 24} />; }) : null}</g>;
};
/** partikel hati/bintang kecil naik */
export const Sparks: React.FC<{f: number; t: number; n?: number; w?: number; h?: number; c?: string[]}> = ({f, t, n = 9, w = 420, h = 420, c = [STK.pink, STK.kuning, '#fff']}) => t < 0 ? null : <g>{Array.from({length: n}, (_, i) => { const u = ((t * 0.018 + rand(i)) % 1), x = (rand(i * 3) - 0.5) * w + Math.sin(f * 0.06 + i) * 16, y = h / 2 - u * h, s = (0.5 + rand(i * 7) * 0.7) * Math.sin(u * Math.PI); return <path key={i} transform={`translate(${x},${y}) scale(${s}) rotate(${f * 2 + i * 40})`} d="M0,-24 L6,-6 L24,0 L6,6 L0,24 L-6,6 L-24,0 L-6,-6Z" fill={c[i % c.length]} stroke={INK} strokeWidth={4} strokeLinejoin="round" />; })}</g>;
export const _st = StickerLabel;
