// LED MERAH BARU video "sejak remaja": modul jam digital bezel hitam membulat, segmen panjang meruncing berujung lancip + titik merah kanan atas
// (paling dekat dengan jam di ref.mp4). Dipakai untuk umur/tahun di tiang, papan harga, angka liter, RAM, IQ, waktu chat.
import React from 'react';
import {useSid} from './Phone';

const LED = '#FF2A1F';
const F = 'Poppins';
const MAP: Record<string, string> = {'0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g', ' ': '',
  I: 'ef', Q: 'abcfg', E: 'afged', r: 'eg', L: 'fed'};
export const TubeDigits: React.FC<{text: string; h: number; color?: string; on?: number}> = ({text, h, color = LED, on = 1}) => {
  const w = h * 0.52, th = h * 0.12, gap = h * 0.24, narrow = h * 0.16;
  const cs = text.split(''), W = cs.map((c) => (c === ':' || c === '.' ? narrow : w));
  const tot = W.reduce((a, b) => a + b, 0) + gap * (cs.length - 1);
  let x = -tot / 2;
  const seg = (x0: number, y0: number, x1: number, y1: number) => { // batang lancip di dua ujung
    const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy * th / 2, ny = ux * th / 2, g = th * 0.18, q = th * 0.62;
    const a = [x0 + ux * g, y0 + uy * g], b = [x1 - ux * g, y1 - uy * g];
    return `M ${a[0]} ${a[1]} L ${a[0] + ux * q + nx} ${a[1] + uy * q + ny} L ${b[0] - ux * q + nx} ${b[1] - uy * q + ny} L ${b[0]} ${b[1]} L ${b[0] - ux * q - nx} ${b[1] - uy * q - ny} L ${a[0] + ux * q - nx} ${a[1] + uy * q - ny} Z`;
  };
  const lit: string[] = [], off: string[] = [], dots: Array<[number, number]> = [];
  cs.forEach((c, i) => {
    const X = x; x += W[i] + gap;
    if (c === ':') { dots.push([X + narrow / 2, -h * 0.22], [X + narrow / 2, h * 0.22]); return; }
    if (c === '.') { dots.push([X + narrow / 2, h * 0.46]); return; }
    const S: Record<string, string> = {a: seg(X, -h / 2, X + w, -h / 2), b: seg(X + w, -h / 2, X + w, 0), c: seg(X + w, 0, X + w, h / 2), d: seg(X, h / 2, X + w, h / 2), e: seg(X, 0, X, h / 2), f: seg(X, -h / 2, X, 0), g: seg(X, 0, X + w, 0)};
    const m = MAP[c] ?? '';
    Object.keys(S).forEach((k) => (m.includes(k) ? lit : off).push(S[k]));
  });
  return (
    <g>
      <path d={off.join(' ')} fill="#4A0D0B" opacity={0.42} />
      <g opacity={on}>
        <path d={lit.join(' ')} fill={color} stroke={color} strokeWidth={th * 1.5} strokeLinejoin="round" opacity={0.18} />
        <path d={lit.join(' ')} fill={color} />
        <path d={lit.join(' ')} fill="none" stroke="#FFC0B4" strokeWidth={th * 0.14} opacity={0.6} />
        {dots.map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={th * 0.58} fill={color} />)}
      </g>
    </g>
  );
};
export const tubeWidth = (text: string, h: number) => text.split('').reduce((a, c) => a + (c === ':' || c === '.' ? h * 0.16 : h * 0.52), 0) + h * 0.24 * (text.length - 1);

export const TubeLed: React.FC<{text: string; h?: number; label?: string; on?: number; dot?: boolean; minW?: number; unit?: string}> = ({text, h = 60, label, on = 1, dot = true, minW = 0, unit}) => {
  const id = useSid('tl');
  const W = Math.max(minW, tubeWidth(text, h) + h * 1.05 + (unit ? h * 0.7 : 0)), H = h * 1.72;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24262E" /><stop offset="0.5" stopColor="#0C0D12" /><stop offset="1" stopColor="#050609" /></linearGradient>
        <radialGradient id={`${id}g`}><stop offset="0" stopColor={LED} stopOpacity={0.42} /><stop offset="1" stopColor={LED} stopOpacity={0} /></radialGradient>
      </defs>
      <ellipse rx={W * 0.86} ry={H * 1.05} fill={`url(#${id}g)`} opacity={on} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={h * 0.22} fill={`url(#${id}b)`} stroke="#3A3D49" strokeWidth={h * 0.045} />
      <path d={`M ${-W / 2 + h * 0.2} ${-H / 2 + 1} L ${W / 2 - h * 0.2} ${-H / 2 + 1}`} stroke="#FFB27A" strokeWidth={h * 0.05} strokeLinecap="round" opacity={0.85} />
      <rect x={-W / 2 + h * 0.13} y={-H / 2 + h * 0.13} width={W - h * 0.26} height={H - h * 0.26} rx={h * 0.13} fill="#0A0304" />
      <g transform={`translate(${(dot ? -h * 0.08 : 0) - (unit ? h * 0.35 : 0)},0) skewX(-5)`}><TubeDigits text={text} h={h} on={on} /></g>
      {unit && <text x={W / 2 - h * 0.62} y={h * 0.45} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={h * 0.46} fill={LED}>{unit}</text>}
      {dot && !unit && <circle cx={W / 2 - h * 0.3} cy={-h * 0.42} r={h * 0.07} fill={LED} opacity={on} />}
      {label && (
        <g transform={`translate(0,${-H / 2 - h * 0.34})`}>
          <text textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={h * 0.4} fill="#F3EFE8" letterSpacing={h * 0.03}>{label}</text>
        </g>
      )}
    </g>
  );
};
