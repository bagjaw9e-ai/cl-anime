// BATERAI BARU "LED SEGMENT" (atas tengah, y 205-255): casing outline tipis rounded, 10 segmen terpisah yang menyala satu-satu,
// persen monospace kecil di dalam casing di atas segmen (putih + outline gelap), petir di ujung kanan (StrokeBolt, gambar ulang ±1,5 dtk),
// segmen aktif berkedip lembut, warna segmen gradasi merah -> oranye -> kuning -> hijau menurut persentase yang diwakili segmen.
// 0 -> 100 % mengikuti frame/total: TEPAT 100 % di frame terakhir (TOTAL_FRAMES - 1), tampil sejak frame 0.
import React from 'react';
import {MONO} from '../fonts';
import {TOTAL_FRAMES} from '../timeline';
import {StrokeBolt} from './StrokeBolt';

const cl = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
export const batteryFrac = (f: number) => cl(f / (TOTAL_FRAMES - 1));
export const batteryPct = (f: number) => Math.round(batteryFrac(f) * 100);
// warna per persen: merah 0 -> oranye 33 -> kuning 66 -> hijau 100
const STOPS: Array<[number, [number, number, number]]> = [[0, [255, 59, 59]], [33, [255, 138, 46]], [66, [255, 214, 51]], [100, [61, 220, 116]]];
export const segColor = (p: number) => {
  for (let i = 1; i < STOPS.length; i++) {
    const [p1, c1] = STOPS[i];
    const [p0, c0] = STOPS[i - 1];
    if (p <= p1) { const t = (p - p0) / (p1 - p0); return `rgb(${c0.map((c, j) => Math.round(c + (c1[j] - c) * t)).join(',')})`; }
  }
  return 'rgb(61,220,116)';
};

export const W_CASE = 236, H_CASE = 52, N_SEG = 10;
export const SegmentBattery: React.FC<{f: number; cx?: number; top?: number}> = ({f, cx = 540, top = 204}) => {
  const pct = batteryPct(f);
  const lit = Math.floor(pct / 10);                    // segmen penuh
  const part = (pct % 10) / 10;                         // progres segmen aktif
  const x0 = cx - (W_CASE + 46) / 2;                    // casing + kutub + petir terpusat
  const segW = (W_CASE - 16 - (N_SEG - 1) * 4) / N_SEG, segY = 29, segH = 16;
  return (
    <svg width={1080} height={320} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <g transform={`translate(${x0},${top})`}>
        {/* bayangan lembut di belakang casing supaya terbaca di latar apa pun */}
        <rect x={-10} y={-8} width={W_CASE + 66} height={H_CASE + 16} rx={20} fill="#05070B" opacity={0.42} style={{filter: 'blur(6px)'}} />
        <rect x={0} y={0} width={W_CASE} height={H_CASE} rx={13} fill="#0A0D13" fillOpacity={0.72} stroke="#E9EDF5" strokeWidth={2.4} />
        <rect x={W_CASE + 3} y={H_CASE / 2 - 9} width={6} height={18} rx={2.5} fill="#E9EDF5" />
        {/* persen monospace di atas segmen */}
        <text x={W_CASE / 2} y={21} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={17} letterSpacing={1.5}
          fill="#FFFFFF" stroke="#05070B" strokeWidth={3.2} paintOrder="stroke">{String(pct).padStart(3, ' ')}%</text>
        {/* 10 segmen */}
        {Array.from({length: N_SEG}, (_, i) => {
          const x = 8 + i * (segW + 4);
          const col = segColor(i * 10 + 5);
          const on = i < lit;
          const active = i === lit && pct < 100;
          const blink = active ? 0.28 + 0.5 * (0.5 + 0.5 * Math.sin(f * 0.26)) * (0.4 + 0.6 * part) : 0;
          return (
            <g key={i}>
              <rect x={x} y={segY} width={segW} height={segH} rx={3} fill="#FFFFFF" opacity={0.07} />
              {on && <rect x={x - 1} y={segY - 1} width={segW + 2} height={segH + 2} rx={4} fill={col} opacity={0.35} style={{filter: 'blur(3px)'}} />}
              {(on || active) && <rect x={x} y={segY} width={segW} height={segH} rx={3} fill={col} opacity={on ? 1 : blink} />}
              {on && <rect x={x} y={segY} width={segW} height={segH * 0.38} rx={2} fill="#FFFFFF" opacity={0.28} />}
            </g>
          );
        })}
        <StrokeBolt x={W_CASE + 32} y={H_CASE / 2} s={0.95} f={f} />
      </g>
    </svg>
  );
};
