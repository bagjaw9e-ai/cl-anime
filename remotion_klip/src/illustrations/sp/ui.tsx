// Perangkat visual khas referensi (koordinat dunia, ikut kamera): label kecil properti, counter ala "LIKES 12 -> 1.247",
// panel split atas-bawah ala "YANG PAMER / YANG DIAM", bar meter, jam dinding, thought bubble, HP mati memantulkan wajah.
import React from 'react';
import {rand} from '../../theme';
import {useSid} from '../../components/Phone';
import {HandsetNk} from '../nk/shared';
import {ChainLine} from '../../components/Chain';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const FONT = 'Poppins';
const approxW = (s: string, size: number, ls = 0) => s.length * size * 0.66 + s.length * ls;

/* label kecil ala ref: kapital, spasi huruf lebar, putih di kotak gelap (box) atau teks polos abu-putih. k = muncul (pop) */
export const SmallLabel: React.FC<{x?: number; y?: number; text: string; size?: number; box?: boolean; k?: number; color?: string; bg?: string; anchor?: 'middle' | 'start'}> = ({
  x = 0, y = 0, text, size = 26, box = true, k = 1, color = '#FFFFFF', bg = 'rgba(16,18,24,0.88)', anchor = 'middle',
}) => {
  if (k <= 0) return null;
  const ls = size * 0.14, w = approxW(text, size, ls) + size * 0.9, h = size * 1.6;
  const ox = anchor === 'middle' ? -w / 2 : 0;
  const s = 0.6 + 0.4 * Math.min(1, k * 1.15) - Math.max(0, k * 1.15 - 1) * 0.6;
  return (
    <g transform={`translate(${x},${y}) scale(${Math.max(0.01, s)})`} opacity={clamp(k * 2)}>
      {box && <rect x={ox} y={-h / 2} width={w} height={h} rx={6} fill={bg} stroke="rgba(255,255,255,0.18)" strokeWidth={2} />}
      <text x={ox + w / 2} y={size * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} letterSpacing={ls} fill={color}>{text}</text>
    </g>
  );
};

export const fmtID = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
/* counter ala "LIKES 1.247": label kecil abu di kiri + angka bold besar; kotak panel opsional */
export const Counter: React.FC<{x?: number; y?: number; label: string; value: number; suffix?: string; size?: number; color?: string; box?: boolean; w?: number; bump?: number}> = ({
  x = 0, y = 0, label, value, suffix = '', size = 64, color = '#FFFFFF', box = true, w = 420, bump = 0,
}) => {
  w = Math.max(w, label.length * size * 0.34 * 0.78 + label.length * size * 0.06 + 60);
  return (
  <g transform={`translate(${x},${y})`}>
    {box && <rect x={-w / 2} y={-size * 1.05} width={w} height={size * 2.1} rx={14} fill="rgba(20,22,30,0.9)" stroke="rgba(255,255,255,0.16)" strokeWidth={2.5} />}
    <text x={-w / 2 + 26} y={-size * 0.42} fontFamily={FONT} fontWeight={700} fontSize={size * 0.34} letterSpacing={size * 0.06} fill="#A8AEBA">{label}</text>
    <text x={-w / 2 + 24} y={size * 0.62} fontFamily={FONT} fontWeight={800} fontSize={size * (1 + bump * 0.12)} fill={color}>{fmtID(value) + suffix}</text>
  </g>
  );
};

/* panel split ala referensi: kotak membulat, tone hangat (atas) / dingin (bawah), label kecil pojok kiri atas, isi di-clip */
export const SplitPanel: React.FC<{x: number; y: number; w: number; h: number; label: string; warm?: boolean; k?: number; focus?: number; children?: React.ReactNode}> = ({
  x, y, w, h, label, warm = false, k = 1, focus = 1, children,
}) => {
  const id = useSid('sp');
  if (k <= 0) return null;
  const e = 1 - Math.pow(1 - clamp(k), 3);
  return (
    <g transform={`translate(${x + (1 - e) * 160},${y})`} opacity={e}>
      <defs><clipPath id={id}><rect x={0} y={0} width={w} height={h} rx={16} /></clipPath></defs>
      <rect x={0} y={0} width={w} height={h} rx={16} fill={warm ? '#302A2C' : '#212429'} />
      <g clipPath={`url(#${id})`}>{children}<rect x={0} y={h - 26} width={w} height={26} fill="#000000" opacity={0.18} /></g>
      <rect x={0} y={0} width={w} height={h} rx={16} fill="#05070A" opacity={(1 - focus) * 0.55} />
      <rect x={0} y={0} width={w} height={h} rx={16} fill="none" stroke={focus > 0.5 ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.1)'} strokeWidth={3} />
      <text x={22} y={40} fontFamily={FONT} fontWeight={700} fontSize={24} letterSpacing={4} fill="#C8CCD4">{label}</text>
    </g>
  );
};

/* bar meter vertikal (DOPAMIN / OKSITOSIN / reaksi): label di bawah, isi 0..1, warna; tick skala */
export const MeterBar: React.FC<{x?: number; y?: number; w?: number; h?: number; value: number; label?: string; color?: string; t?: number; horizontal?: boolean}> = ({
  x = 0, y = 0, w = 90, h = 420, value, label, color = '#FFC23F', t = 0, horizontal = false,
}) => {
  const v = clamp(value);
  if (horizontal) {
    return (
      <g transform={`translate(${x},${y})`}>
        <rect x={0} y={-h / 2} width={w} height={h} rx={h / 2} fill="#12141A" stroke="rgba(255,255,255,0.2)" strokeWidth={3} />
        <rect x={4} y={-h / 2 + 4} width={Math.max(0, (w - 8) * v)} height={h - 8} rx={(h - 8) / 2} fill={color} />
        <rect x={4} y={-h / 2 + 4} width={Math.max(0, (w - 8) * v)} height={(h - 8) * 0.35} rx={(h - 8) / 4} fill="#FFFFFF" opacity={0.25} />
        {label && <text x={0} y={h / 2 + 34} fontFamily={FONT} fontWeight={700} fontSize={24} letterSpacing={3} fill="#C8CCD4">{label}</text>}
      </g>
    );
  }
  return (
    <g transform={`translate(${x},${y})`}>
      <ellipse cx={0} cy={-h * v} rx={w * 1.2} ry={w * 0.9} fill={color} opacity={0.12 * v} />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w / 2} fill="#12141A" stroke="rgba(255,255,255,0.22)" strokeWidth={3} />
      {Array.from({length: 5}).map((_, i) => <line key={i} x1={w / 2 + 6} x2={w / 2 + 20} y1={-h * (i + 1) / 5} y2={-h * (i + 1) / 5} stroke="#8A90A0" strokeWidth={3} />)}
      <rect x={-w / 2 + 6} y={-6 - (h - 12) * v} width={w - 12} height={(h - 12) * v} rx={(w - 12) / 2} fill={color} />
      <rect x={-w / 2 + 12} y={-6 - (h - 12) * v} width={(w - 12) * 0.3} height={(h - 12) * v} rx={6} fill="#FFFFFF" opacity={0.22} />
      {v > 0.02 && Array.from({length: 3}).map((_, i) => { const ph = (t * 0.03 + i / 3) % 1; return <circle key={i} cx={-w / 4 + i * w / 4} cy={-6 - (h - 12) * v * (1 - ph)} r={4} fill="#FFFFFF" opacity={0.4 * Math.sin(ph * Math.PI) * v} />; })}
      {label && <SmallLabel x={0} y={52} text={label} size={26} />}
    </g>
  );
};

/* jam dinding analog + label digital kecil (hh.mm). hour desimal (22.0 = 22.00), spin = blur jarum saat time-lapse */
export const WallClock: React.FC<{x?: number; y?: number; r?: number; hour: number; digital?: boolean; spin?: number}> = ({x = 0, y = 0, r = 70, hour, digital = true, spin = 0}) => {
  const h = ((hour % 24) + 24) % 24, m = (h % 1) * 60;
  const ha = (h % 12) * 30 + m * 0.5, ma = m * 6;
  const hh = Math.floor(h).toString().padStart(2, '0'), mm = Math.floor(m).toString().padStart(2, '0');
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r + 10} fill="#2A2420" />
      <circle r={r} fill="#F4EFE4" />
      {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-r + 8} x2={0} y2={-r + (i % 3 === 0 ? 22 : 14)} stroke="#3A3430" strokeWidth={i % 3 === 0 ? 5 : 3} transform={`rotate(${i * 30})`} />)}
      {spin > 0 && <circle r={r * 0.8} fill="none" stroke="#3A3430" strokeWidth={r * 0.7} opacity={0.08 * spin} strokeDasharray={`${r * 0.5} ${r * 4}`} transform={`rotate(${ma})`} />}
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke="#1E1A18" strokeWidth={8} strokeLinecap="round" transform={`rotate(${ha})`} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke="#1E1A18" strokeWidth={5} strokeLinecap="round" transform={`rotate(${ma})`} />
      <circle r={7} fill="#C83A3A" />
      {digital && <SmallLabel x={0} y={r + 44} text={`${hh}.${mm}`} size={28} />}
    </g>
  );
};

/* thought bubble di atas kepala: awan + 3 bulatan kecil; isi = layar HP 18+ blur; rantai dari bubble ke kepala (head = titik kepala relatif) */
export const ThoughtBubble: React.FC<{t: number; k?: number; chains?: number; head?: {x: number; y: number}; w?: number}> = ({t, k = 1, chains = 0, head = {x: -60, y: 330}, w = 420}) => {
  if (k <= 0) return null;
  const e = 1 - Math.pow(1 - clamp(k), 3), h = w * 0.68;
  const puffs = Array.from({length: 10}).map((_, i) => { const a = (i / 10) * Math.PI * 2; return [Math.cos(a) * w * 0.44, Math.sin(a) * h * 0.42, w * (0.15 + 0.03 * (i % 3))]; });
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const p = clamp(k * 3 - i * 0.5);
        const x = head.x * (1 - (i + 1) / 4), y = h * 0.5 + (head.y - h * 0.5) * (1 - (i + 1) / 4);
        return <circle key={i} cx={x} cy={y} r={(12 + (2 - i) * 4) * p} fill="#F2F4F8" opacity={p} />;
      })}
      <g transform={`scale(${e}) translate(0,${Math.sin(t * 0.08) * 6})`} opacity={e}>
        {puffs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + 6} fill="#C8CCD8" />)}
        {puffs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#F2F4F8" />)}
        <ellipse cx={0} cy={0} rx={w * 0.46} ry={h * 0.44} fill="#F2F4F8" />
        <g transform="rotate(-8)"><HandsetNk t={t} w={w * 0.3} h={w * 0.56} badge={1} /></g>
        {/* blur kabut di atas layar (imajinasi) */}
        <ellipse cx={0} cy={0} rx={w * 0.2} ry={w * 0.3} fill="#FF7BC0" opacity={0.12 + 0.06 * Math.sin(t * 0.2)} />
      </g>
      {chains > 0 && [-1, 1].map((sd) => (
        <ChainLine key={sd} x1={sd * w * 0.22} y1={h * 0.4} x2={head.x + sd * 70} y2={head.y + 20} sag={40 + Math.sin(t * 0.1 + sd) * 8} s={0.8} to={chains} />
      ))}
    </g>
  );
};

/* HP besar layar MATI: off 0..1 (pink 18+ -> hitam), memantulkan wajah kosong (garis abu samar) + kilau kaca */
export const PhoneBlack: React.FC<{t: number; off?: number; w?: number; h?: number}> = ({t, off = 1, w = 300, h = 560}) => {
  const id = useSid('pb');
  const r = w * 0.14, sw = w * 0.88, sh = h * 0.9;
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="#14151B" stroke="#4A4E5C" strokeWidth={5} />
      <defs><clipPath id={id}><rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={r * 0.7} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        {off < 1 && <g opacity={1 - off}><HandsetNk t={t} w={w} h={h} badge={0} /></g>}
        <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#050608" opacity={off} />
        {/* pantulan wajah kosong (samar) */}
        <g opacity={0.32 * off} stroke="#B8C0CC" strokeWidth={4} fill="none" strokeLinecap="round">
          <path d={`M 0 ${-sh * 0.26} C ${sw * 0.3} ${-sh * 0.26} ${sw * 0.34} ${-sh * 0.02} ${sw * 0.3} ${sh * 0.06} C ${sw * 0.24} ${sh * 0.2} ${-sw * 0.24} ${sh * 0.2} ${-sw * 0.3} ${sh * 0.06} C ${-sw * 0.34} ${-sh * 0.02} ${-sw * 0.3} ${-sh * 0.26} 0 ${-sh * 0.26} Z`} />
          <path d={`M ${-sw * 0.3} ${-sh * 0.12} C ${-sw * 0.3} ${-sh * 0.36} ${sw * 0.3} ${-sh * 0.36} ${sw * 0.32} ${-sh * 0.1}`} strokeWidth={10} opacity={0.6} />
          <circle cx={-sw * 0.11} cy={-sh * 0.04} r={5} fill="#B8C0CC" /><circle cx={sw * 0.11} cy={-sh * 0.04} r={5} fill="#B8C0CC" />
          <line x1={-sw * 0.06} y1={sh * 0.09} x2={sw * 0.06} y2={sh * 0.09} />
          <path d={`M ${-sw * 0.5} ${sh * 0.5} Q 0 ${sh * 0.26} ${sw * 0.5} ${sh * 0.5}`} strokeWidth={6} />
        </g>
        {/* kilau kaca */}
        <path d={`M ${-sw * 0.5} ${-sh * 0.2} L ${-sw * 0.1} ${-sh * 0.5} L ${sw * 0.05} ${-sh * 0.5} L ${-sw * 0.5} ${-sh * 0.05} Z`} fill="#FFFFFF" opacity={0.06 + 0.04 * off} />
      </g>
      <rect x={-w * 0.12} y={-h / 2 + h * 0.03} width={w * 0.24} height={h * 0.025} rx={h * 0.012} fill="#0A0A0E" />
    </g>
  );
};

/* garis putus-putus penunjuk kecil (label -> objek) */
export const DashLine: React.FC<{x1: number; y1: number; x2: number; y2: number; k?: number}> = ({x1, y1, x2, y2, k = 1}) => (
  <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * clamp(k)} y2={y1 + (y2 - y1) * clamp(k)} stroke="#E8ECF4" strokeWidth={3} strokeDasharray="8 8" opacity={0.7} />
);

/* partikel debu/kilau kecil naik (fokus lighting) */
export const Sparks: React.FC<{t: number; n?: number; w?: number; h?: number; color?: string; seed?: number}> = ({t, n = 8, w = 200, h = 240, color = '#FFE6A0', seed = 1}) => (
  <g>{Array.from({length: n}).map((_, i) => { const per = 50 + rand(seed + i) * 30, ph = ((t + rand(seed * 3 + i) * per) % per) / per; return <circle key={i} cx={(rand(seed + i * 5) - 0.5) * w} cy={-ph * h} r={2 + rand(i + seed) * 3} fill={color} opacity={Math.sin(ph * Math.PI) * 0.9} />; })}</g>
);
