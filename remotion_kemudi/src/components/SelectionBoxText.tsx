// TEKS POIN PENTING = KOTAK SELEKSI ala ref-2: isi teal gelap, garis teal terang 3 px, titik kotak di empat sudut, glow teal, teks mint kapital. SATU baris, lapis paling depan, tidak ikut kamera.
import React from 'react';
import {NARROW, textW} from '../fonts';
import {TEAL, clamp, eo, popS} from '../theme';
import {KEYS} from '../subtitles';
import {censor} from '../utils/censor';
export const KEY_SIZE = 86;
export const SelectionBoxText: React.FC<{text: string; x?: number; y?: number; t?: number; out?: number; size?: number}> = ({text, x = 540, y = 820, t = 99, out = 99, size: sz}) => {
  const s = censor(text).toUpperCase(), size = sz ?? Math.max(78, Math.min(KEY_SIZE, Math.floor(860 / textW(s, 1, 800, 'Barlow Condensed')))), w = textW(s, size, 800, 'Barlow Condensed') + size * 0.72, h = size * 1.34, k = popS(t, 8) * (out < 5 ? eo(out / 5) : 1), wob = t < 13 ? Math.sin(t * 1.15) * 2.6 * (1 - t / 13) : 0, d = 17;
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) rotate(${wob}) scale(${k})`}>
      <rect x={-w / 2 - 6} y={-h / 2 + 6} width={w + 12} height={h + 14} rx={18} fill="#01060A" opacity={0.62} style={{filter: 'blur(13px)'}} />
      <rect x={-w / 2 - 3} y={-h / 2 - 3} width={w + 6} height={h + 6} rx={14} fill="none" stroke={TEAL.line} strokeWidth={9} opacity={0.42} style={{filter: 'blur(8px)'}} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill={TEAL.fill} fillOpacity={0.95} stroke={TEAL.line} strokeWidth={3} />
      <text y={size * 0.345} textAnchor="middle" fontFamily={NARROW} fontWeight={800} fontSize={size} fill={TEAL.text} style={{filter: 'drop-shadow(0 0 9px rgba(52,226,195,.55))'}}>{s}</text>
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => { const q = popS(t - 6 - i, 5); return q <= 0 ? null : <rect key={i} x={a * w / 2 - (d * q) / 2} y={b * h / 2 - (d * q) / 2} width={d * q} height={d * q} rx={3} fill="#F2FFFC" stroke={TEAL.line} strokeWidth={4} />; })}
    </g>
  );
};
/** posisi per kalimat (default pusat subjek); y dipilih supaya wajah tidak tertutup */
export const KEY_POS: Record<number, [number, number]> = {1: [540, 1392], 2: [540, 1130], 7: [540, 1130], 8: [540, 1130], 10: [540, 1190], 16: [540, 1335], 17: [540, 1326], 6: [540, 1392]};
export const KeyBox: React.FC<{f: number}> = ({f}) => { const k = KEYS.find((q) => f >= q.f0 && f < q.f1); if (!k) return null; const [x, y] = KEY_POS[k.beat] ?? [540, 1300]; return <SelectionBoxText text={k.text} x={x} y={y} t={f - k.f0 + 1} out={k.f1 - f} />; };
export const c01 = clamp;
