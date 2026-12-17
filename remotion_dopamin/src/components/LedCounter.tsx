// LED MERAH BARU video "diguyur dopamin": display 14-SEGMEN MIRING (bisa huruf: MAX, ?, angka) di rumah TRAPESIUM logam dengan
// plat label PUTIH berpaku (bukan kotak 7-segmen video seribu). Segmen mati tetap kelihatan samar (merah tua), segmen nyala = merah + glow.
import React from 'react';
import {useSid} from './Phone';
import {LED} from './Night';

const F = 'Poppins';
// a b c d e f g1 g2 h i j k l m  (h = diag kiri-atas, i = tengah-atas, j = diag kanan-atas, k = diag kiri-bawah, l = tengah-bawah, m = diag kanan-bawah)
const MAP: Record<string, string> = {
  '0': 'abcdef', '1': 'bc', '2': 'abg1g2ed', '3': 'abcdg2', '4': 'fg1g2bc', '5': 'afg1g2cd', '6': 'afg1g2edc', '7': 'abc', '8': 'abcdefg1g2', '9': 'abcdfg1g2',
  M: 'efbchj', A: 'abcefg1g2', X: 'hjkm', '?': 'abg2l', '-': 'g1g2', D: 'abcdil', O: 'abcdef', P: 'abefg1g2', I: 'adil', N: 'efbchm', ' ': '', E: 'adefg1g2', R: 'abefg1g2m',
};
const segs = (c: string) => { const s = MAP[c] ?? ''; const out: string[] = []; for (let i = 0; i < s.length; i++) { if (s[i] === 'g') { out.push(s.slice(i, i + 2)); i++; } else out.push(s[i]); } return out; };

const Digit: React.FC<{c: string; h: number; on: number; off: string}> = ({c, h, on, off}) => {
  const w = h * 0.58, th = h * 0.095, g = th * 0.55, hw = w / 2, hh = h / 2;
  const lit = new Set(segs(c));
  const hor = (x0: number, x1: number, y: number) => `M ${x0 + g} ${y} L ${x0 + g + th / 2} ${y - th / 2} L ${x1 - g - th / 2} ${y - th / 2} L ${x1 - g} ${y} L ${x1 - g - th / 2} ${y + th / 2} L ${x0 + g + th / 2} ${y + th / 2} Z`;
  const ver = (x: number, y0: number, y1: number) => `M ${x} ${y0 + g} L ${x + th / 2} ${y0 + g + th / 2} L ${x + th / 2} ${y1 - g - th / 2} L ${x} ${y1 - g} L ${x - th / 2} ${y1 - g - th / 2} L ${x - th / 2} ${y0 + g + th / 2} Z`;
  const S: Record<string, {d?: string; l?: number[]}> = {
    a: {d: hor(-hw, hw, -hh)}, d: {d: hor(-hw, hw, hh)}, g1: {d: hor(-hw, 0, 0)}, g2: {d: hor(0, hw, 0)},
    f: {d: ver(-hw, -hh, 0)}, b: {d: ver(hw, -hh, 0)}, e: {d: ver(-hw, 0, hh)}, c: {d: ver(hw, 0, hh)},
    i: {d: ver(0, -hh, 0)}, l: {d: ver(0, 0, hh)},
    h: {l: [-hw + th * 1.3, -hh + th * 1.3, -th * 0.9, -th * 1.2]}, j: {l: [hw - th * 1.3, -hh + th * 1.3, th * 0.9, -th * 1.2]},
    k: {l: [-th * 0.9, th * 1.2, -hw + th * 1.3, hh - th * 1.3]}, m: {l: [th * 0.9, th * 1.2, hw - th * 1.3, hh - th * 1.3]},
  };
  const draw = (k: string, isOn: boolean) => {
    const s = S[k];
    const col = isOn ? LED : off, op = isOn ? on : 0.32;
    return s.d ? <path key={k + isOn} d={s.d} fill={col} opacity={op} />
      : <line key={k + isOn} x1={s.l![0]} y1={s.l![1]} x2={s.l![2]} y2={s.l![3]} stroke={col} strokeWidth={th * 0.8} strokeLinecap="round" opacity={op} />;
  };
  const all = Object.keys(S);
  return (
    <g>
      {all.map((k) => draw(k, false))}
      {on > 0.01 && <g style={{filter: `drop-shadow(0 0 ${h * 0.08}px ${LED})`}}>{all.filter((k) => lit.has(k)).map((k) => draw(k, true))}</g>}
    </g>
  );
};

// text: karakter per digit (':' = titik dua kecil). blink 0..1 = kecerahan (1 = nyala penuh). label = plat putih (atas / bawah).
export const LedCounter: React.FC<{text: string; h?: number; label?: string; labelPos?: 'top' | 'bottom'; on?: number; glow?: boolean; tilt?: number}> = ({
  text, h = 120, label, labelPos = 'bottom', on = 1, glow = true, tilt = 0,
}) => {
  const id = useSid('led');
  const chars = text.split('');
  const dw = h * 0.58, gap = h * 0.26, cw = h * 0.22;
  const widths = chars.map((c) => (c === ':' ? cw : dw));
  const inner = widths.reduce((a, b) => a + b, 0) + gap * (chars.length - 1);
  const W = inner + h * 0.7, H = h * 1.5;
  let x = -inner / 2;
  const plateW = Math.max(W * 0.7, (label?.length ?? 0) * h * 0.2 + h * 0.5), plateH = h * 0.42;
  const plateY = labelPos === 'bottom' ? H / 2 + h * 0.12 : -H / 2 - h * 0.12 - plateH;
  return (
    <g transform={`rotate(${tilt})`}>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1={-H / 2} x2="0" y2={H / 2} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#3A3C44" /><stop offset="1" stopColor="#141519" /></linearGradient>
      </defs>
      {glow && on > 0.01 && <ellipse cx={0} cy={0} rx={W * 0.8} ry={H * 0.9} fill={LED} opacity={0.12 * on} style={{filter: `blur(${h * 0.3}px)`}} />}
      {/* rumah trapesium: atas lebih lebar, bevel + paku keling */}
      <path d={`M ${-W / 2 - h * 0.12} ${-H / 2} L ${W / 2 + h * 0.12} ${-H / 2} L ${W / 2} ${H / 2} L ${-W / 2} ${H / 2} Z`} fill={`url(#${id}b)`} stroke="#5A5D68" strokeWidth={h * 0.025} />
      <path d={`M ${-W / 2 + h * 0.12} ${-H / 2 + h * 0.16} L ${W / 2 - h * 0.12} ${-H / 2 + h * 0.16} L ${W / 2 - h * 0.18} ${H / 2 - h * 0.14} L ${-W / 2 + h * 0.18} ${H / 2 - h * 0.14} Z`} fill="#080305" />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <circle key={i} cx={sx * (W / 2 - h * 0.02 + (sy < 0 ? h * 0.06 : 0))} cy={sy * (H / 2 - h * 0.08)} r={h * 0.035} fill="#8A8D98" />)}
      <g transform="skewX(-9)">
        {chars.map((c, i) => {
          const cx = x + widths[i] / 2; x += widths[i] + gap;
          if (c === ':') return <g key={i} opacity={on}><circle cx={cx} cy={-h * 0.2} r={h * 0.055} fill={LED} /><circle cx={cx} cy={h * 0.2} r={h * 0.055} fill={LED} /></g>;
          return <g key={i} transform={`translate(${cx},0)`}><Digit c={c.toUpperCase()} h={h} on={on} off="#3A0C0A" />
            {c === '?' && <circle cx={0} cy={h * 0.62} r={h * 0.06} fill={LED} opacity={on} />}</g>;
        })}
      </g>
      {/* kilap kaca */}
      <path d={`M ${-W / 2 + h * 0.14} ${-H / 2 + h * 0.18} L ${-W / 2 + h * 0.6} ${-H / 2 + h * 0.18} L ${-W / 2 + h * 0.3} ${H / 2 - h * 0.16} L ${-W / 2 + h * 0.2} ${H / 2 - h * 0.16} Z`} fill="#FFFFFF" opacity={0.05} />
      {label && (
        <g>
          <rect x={-plateW / 2} y={plateY} width={plateW} height={plateH} rx={h * 0.06} fill="#ECEAE2" stroke="#8A887E" strokeWidth={h * 0.02} />
          <circle cx={-plateW / 2 + h * 0.1} cy={plateY + plateH / 2} r={h * 0.03} fill="#8A887E" /><circle cx={plateW / 2 - h * 0.1} cy={plateY + plateH / 2} r={h * 0.03} fill="#8A887E" />
          <text x={0} y={plateY + plateH * 0.72} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={h * 0.25} fill="#15161A" letterSpacing={h * 0.02}>{label}</text>
        </g>
      )}
    </g>
  );
};
