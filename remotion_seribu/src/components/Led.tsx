// LED MERAH 7-SEGMEN gaya referensi (jam digital "2:00"): segmen mati tetap terlihat samar merah gelap, segmen nyala merah + glow.
// Dipakai berulang sebagai penanda waktu/angka & penghubung adegan: counter 1000, kalender mingguan, tahun 0→20, counter tiang listrik,
// jam teras 21.00→21.48, "20 TAHUN" di kaca apotek, meteran DOPAMIN.
import React from 'react';
import {useSid} from './Phone';

export const LED_ON = '#FF2A1F';
export const LED_HOT = '#FF6A55';
export const LED_OFF = '#3A0A08';
const F = 'Poppins';

// segmen: a (atas), b (kanan atas), c (kanan bawah), d (bawah), e (kiri bawah), f (kiri atas), g (tengah)
const SEG: Record<string, string> = {
  '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g', ' ': '',
};
const segPath = (s: string, w: number, h: number, th: number) => {
  const m = h / 2, k = th / 2, g = th * 0.18; // g = celah antar segmen
  const H = (x0: number, x1: number, y: number) => `M ${x0 + k + g} ${y} L ${x0 + th + g} ${y - k} L ${x1 - th - g} ${y - k} L ${x1 - k - g} ${y} L ${x1 - th - g} ${y + k} L ${x0 + th + g} ${y + k} Z`;
  const V = (x: number, y0: number, y1: number) => `M ${x} ${y0 + k + g} L ${x + k} ${y0 + th + g} L ${x + k} ${y1 - th - g} L ${x} ${y1 - k - g} L ${x - k} ${y1 - th - g} L ${x - k} ${y0 + th + g} Z`;
  switch (s) {
    case 'a': return H(0, w, k);
    case 'g': return H(0, w, m);
    case 'd': return H(0, w, h - k);
    case 'f': return V(k, 0, m);
    case 'b': return V(w - k, 0, m);
    case 'e': return V(k, m, h);
    case 'c': return V(w - k, m, h);
  }
  return '';
};

// Satu baris angka 7-segmen. text boleh berisi 0-9, '-', ' ', ':' (kolon), '.' (titik). Miring sedikit ala jam digital.
export const LedDigits: React.FC<{text: string; h?: number; color?: string; off?: string; glow?: number; colonOn?: boolean; skew?: number; gap?: number}> = ({
  text, h = 100, color = LED_ON, off = LED_OFF, glow = 1, colonOn = true, skew = -6, gap,
}) => {
  const w = h * 0.52, th = h * 0.13, gp = gap ?? h * 0.16;
  const items: Array<{c: string; x: number}> = [];
  let x = 0;
  for (const c of text) {
    if (c === ':' || c === '.') { items.push({c, x}); x += h * 0.22; continue; }
    items.push({c, x}); x += w + gp;
  }
  const total = x - gp;
  const on = (c: string) => SEG[c] ?? '';
  return (
    <g transform={`translate(${-total / 2},${-h / 2}) skewX(${skew})`}>
      {items.map(({c, x: xx}, i) => {
        if (c === ':' || c === '.') {
          const dots = c === ':' ? [h * 0.3, h * 0.7] : [h - th / 2];
          return (
            <g key={i}>
              {dots.map((dy, j) => (
                <g key={j}>
                  {colonOn && glow > 0 && <circle cx={xx + h * 0.08} cy={dy} r={th * 1.3} fill={color} opacity={0.3 * glow} />}
                  <circle cx={xx + h * 0.08} cy={dy} r={th * 0.62} fill={colonOn ? color : off} />
                </g>
              ))}
            </g>
          );
        }
        return (
          <g key={i} transform={`translate(${xx},0)`}>
            {'abcdefg'.split('').map((s) => {
              const lit = on(c).includes(s);
              const d = segPath(s, w, h, th);
              return (
                <g key={s}>
                  {lit && glow > 0 && <path d={d} fill="none" stroke={color} strokeWidth={th * 1.1} opacity={0.22 * glow} strokeLinejoin="round" />}
                  <path d={d} fill={lit ? color : off} opacity={lit ? 1 : 0.55} />
                  {lit && <path d={d} fill={LED_HOT} opacity={0.35} transform={`translate(${th * 0.06},${-th * 0.06})`} />}
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

// Kotak LED: casing hitam membulat + bezel tipis + kaca gelap + angka 7-segmen (+ label kecil merah opsional)
export const LedBox: React.FC<{text: string; h?: number; w?: number; label?: string; labelPos?: 'right' | 'below'; colonOn?: boolean; glow?: number; pad?: number}> = ({
  text, h = 100, w, label, labelPos = 'right', colonOn = true, glow = 1, pad,
}) => {
  const id = useSid('lb');
  const nDig = text.replace(/[:.]/g, '').length, nCol = text.length - nDig;
  const dw = nDig * h * 0.68 + nCol * h * 0.22;
  const lw = label && labelPos === 'right' ? label.length * h * 0.24 + h * 0.3 : 0;
  const P = pad ?? h * 0.32;
  const W = w ?? dw + lw + P * 2;
  const Hh = h + P * 1.6 + (label && labelPos === 'below' ? h * 0.42 : 0);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C1A1E" /><stop offset="1" stopColor="#09080A" /></linearGradient>
      </defs>
      {glow > 0 && <rect x={-W / 2 - h * 0.5} y={-Hh / 2 - h * 0.4} width={W + h} height={Hh + h * 0.8} rx={h * 0.5} fill={LED_ON} opacity={0.07 * glow} />}
      <rect x={-W / 2} y={-Hh / 2} width={W} height={Hh} rx={h * 0.16} fill={`url(#${id}g)`} stroke="#3A363C" strokeWidth={Math.max(2, h * 0.03)} />
      <rect x={-W / 2 + h * 0.08} y={-Hh / 2 + h * 0.08} width={W - h * 0.16} height={h * 0.05} rx={h * 0.03} fill="#FFFFFF" opacity={0.08} />
      <g transform={`translate(${-lw / 2},${label && labelPos === 'below' ? -h * 0.2 : 0})`}>
        <LedDigits text={text} h={h} colonOn={colonOn} glow={glow} />
      </g>
      {label && labelPos === 'right' && (
        <text x={W / 2 - P - lw / 2 + h * 0.1} y={h * 0.32} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={h * 0.32} fill={LED_ON} letterSpacing={2}>{label}</text>
      )}
      {label && labelPos === 'below' && (
        <text x={0} y={Hh / 2 - P * 0.55} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={h * 0.3} fill={LED_ON} letterSpacing={h * 0.04}>{label}</text>
      )}
    </g>
  );
};

// Kalender mingguan LED: 7 kotak hari, `lit` kotak menyala (pecahan → kotak terakhir sedang menyala), label hari kecil
const DAYS = ['SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB', 'MIN'];
const ORDER5 = [0, 2, 4, 1, 3]; // urutan hari menyala: 3x = SEN RAB JUM, 5x = + SEL KAM
export const LedCalendar: React.FC<{lit: number; w?: number; t?: number; title?: string}> = ({lit, w = 760, t = 0, title = 'SEMINGGU'}) => {
  const id = useSid('lc');
  const bw = (w - 80) / 7, bh = bw * 1.05, H = bh + 150;
  return (
    <g>
      <defs><linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A181C" /><stop offset="1" stopColor="#080709" /></linearGradient></defs>
      <rect x={-w / 2 - 30} y={-H / 2 - 30} width={w + 60} height={H + 60} rx={40} fill={LED_ON} opacity={0.06} />
      <rect x={-w / 2} y={-H / 2} width={w} height={H} rx={24} fill={`url(#${id}g)`} stroke="#3A363C" strokeWidth={4} />
      <text x={0} y={-H / 2 + 50} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} letterSpacing={8} fill={LED_ON} opacity={0.9}>{title}</text>
      {DAYS.map((d, i) => {
        const rank = ORDER5.indexOf(i);
        const v = rank < 0 ? 0 : Math.max(0, Math.min(1, lit - rank));
        const x = -w / 2 + 40 + i * bw + bw * 0.08, y = -H / 2 + 76;
        const fl = v > 0 && v < 1 ? 0.6 + 0.4 * Math.sin(t * 0.9) : 1;
        return (
          <g key={d}>
            {v > 0 && <rect x={x - 8} y={y - 8} width={bw * 0.84 + 16} height={bh + 16} rx={14} fill={LED_ON} opacity={0.25 * v} />}
            <rect x={x} y={y} width={bw * 0.84} height={bh} rx={10} fill={v > 0 ? LED_ON : LED_OFF} opacity={v > 0 ? 0.35 + 0.65 * v * fl : 0.6} />
            <rect x={x + 8} y={y + 8} width={bw * 0.84 - 16} height={bh * 0.18} rx={5} fill="#FFFFFF" opacity={v > 0 ? 0.18 * v : 0.04} />
            <text x={x + bw * 0.42} y={y + bh + 44} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} fill={v > 0 ? LED_HOT : '#6A2420'}>{d}</text>
          </g>
        );
      })}
    </g>
  );
};

// Meteran LED "DOPAMIN": busur bar segmen + jarum; value 0..1 (bar menyala sampai value)
export const LedMeter: React.FC<{value: number; r?: number; label?: string; t?: number}> = ({value, r = 160, label = 'DOPAMIN', t = 0}) => {
  const n = 18, a0 = -200, a1 = 20;
  const ang = a0 + (a1 - a0) * Math.max(0, Math.min(1, value));
  const rad = (a: number) => (a * Math.PI) / 180;
  return (
    <g>
      <rect x={-r - 40} y={-r - 50} width={2 * r + 80} height={r * 1.62 + 60} rx={30} fill="#0C0B0E" stroke="#3A363C" strokeWidth={4} />
      <rect x={-r - 70} y={-r - 80} width={2 * r + 140} height={r * 1.62 + 120} rx={50} fill={LED_ON} opacity={0.05} />
      {Array.from({length: n}).map((_, i) => {
        const a = a0 + ((a1 - a0) * (i + 0.5)) / n, lit = (i + 0.5) / n <= value;
        const hot = i >= n * 0.7;
        const c = hot ? '#FF2A1F' : i >= n * 0.4 ? '#FF6A2A' : '#FF9A3A';
        return (
          <line key={i} x1={Math.cos(rad(a)) * r * 0.72} y1={Math.sin(rad(a)) * r * 0.72} x2={Math.cos(rad(a)) * r} y2={Math.sin(rad(a)) * r}
            stroke={lit ? c : LED_OFF} strokeWidth={r * 0.09} strokeLinecap="round" opacity={lit ? 1 : 0.6} />
        );
      })}
      <line x1={0} y1={0} x2={Math.cos(rad(ang)) * r * 0.8} y2={Math.sin(rad(ang)) * r * 0.8} stroke="#FFE6DA" strokeWidth={r * 0.05} strokeLinecap="round" />
      <circle r={r * 0.09} fill="#FFE6DA" />
      <circle r={r * 0.2} fill={LED_ON} opacity={0.12 + 0.06 * Math.sin(t * 0.5)} />
      <text y={r * 0.5} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={r * 0.22} letterSpacing={r * 0.03} fill={LED_ON}>{label}</text>
    </g>
  );
};
