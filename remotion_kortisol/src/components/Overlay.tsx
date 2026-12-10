// OVERLAY video "kortisol & magnesium" (TIDAK ikut kamera): teks fase pill (atas tengah y 230-300), baterai progress (y 320-370),
// subtitle (tengah bawah, pusat y 1380), poin penting 💬 badge LIME #B8F35C teks NAVY #0E1A33 (layer paling depan, di tengah subjek).
// Komponen teknis (boleh dipakai ulang menurut brief), tampilan baru sesuai spesifikasi video ini.
import React from 'react';
import {Easing} from 'remotion';
import {FONT, MONO} from '../fonts';
import {FPS_T, TOTAL_FRAMES} from '../timeline';
import {PhaseIcon, phaseLabelAt} from '../phaseLabels';
import {keyPointAt} from '../subtitles';
import {SubtitleView} from './Subtitle';

const cl = (v: number) => Math.max(0, Math.min(1, v));
const EOUT = Easing.out(Easing.cubic), EIN = Easing.in(Easing.cubic);
const NAVY = '#0E1A33', LIME = '#B8F35C';

/* ---------------- ikon kecil teks fase ---------------- */
const Icon: React.FC<{k: PhaseIcon; c: string}> = ({k, c}) => (
  <svg width={40} height={40} viewBox="-20 -20 40 40" style={{flex: 'none'}}>
    <circle r={19} fill={c} />
    {k === 'coin' && <g><circle r={11} fill="none" stroke={NAVY} strokeWidth={3} /><path d="M 0 -6 L 0 6 M -4 -3 Q 0 -7 4 -3 M -4 3 Q 0 7 4 3" stroke={NAVY} strokeWidth={2.6} fill="none" strokeLinecap="round" /></g>}
    {k === 'leaf' && <g><path d="M -10 10 C -12 -6 0 -12 12 -12 C 12 0 6 12 -10 10 Z" fill={NAVY} /><path d="M -10 10 L 4 -4" stroke={c} strokeWidth={2.4} strokeLinecap="round" /></g>}
    {k === 'magnet' && <g><path d="M -10 -11 L -10 2 A 10 10 0 0 0 10 2 L 10 -11" stroke={NAVY} strokeWidth={6} fill="none" /><rect x={-13} y={-13} width={6} height={6} fill="#FFFFFF" /><rect x={7} y={-13} width={6} height={6} fill="#FFFFFF" /></g>}
    {k === 'sign' && <g><rect x={-2} y={-4} width={4} height={16} fill={NAVY} /><path d="M -11 -12 L 8 -12 L 13 -7 L 8 -2 L -11 -2 Z" fill={NAVY} /></g>}
  </svg>
);

/* ---------------- TEKS FASE: pill gelap semi-transparan + border aksen + ikon, slide dari atas ---------------- */
export const PhaseLabelView: React.FC<{f: number}> = ({f}) => {
  const p = phaseLabelAt(f);
  if (!p) return null;
  const ki = EOUT(cl((f - p.from) / 10)), ko = p.to >= TOTAL_FRAMES ? 0 : EIN(cl((f - (p.to - 8)) / 8));
  const dy = (1 - ki) * -150 + ko * -150, op = cl(ki * 1.5) * (1 - ko);
  return (
    <div style={{position: 'absolute', left: 0, top: 232, width: 1080, height: 68, display: 'flex', justifyContent: 'center', transform: `translateY(${dy}px)`, opacity: op}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, height: 68, padding: '0 30px 0 14px', borderRadius: 34, background: 'rgba(10,12,22,0.62)',
        border: `2.5px solid ${p.accent}`, boxShadow: `0 6px 22px rgba(0,0,0,0.35), 0 0 18px ${p.accent}55`}}>
        <Icon k={p.icon} c={p.accent} />
        <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, letterSpacing: 1.2, color: '#FFFFFF', whiteSpace: 'nowrap', textShadow: '0 2px 8px rgba(0,0,0,0.6)'}}>{p.text}</span>
      </div>
    </div>
  );
};

/* ---------------- BATERAI: horizontal, casing tipis rounded, isi halus, petir kecil berdenyut, % di kanan ---------------- */
// 0 → 100 % = f / (N-1): TEPAT 100 % hanya di frame terakhir (floor). Warna: merah 0-33, kuning 34-66, hijau 67-100.
export const batteryPct = (f: number) => Math.floor(cl(f / (TOTAL_FRAMES - 1)) * 100 + 1e-9);
export const BatteryProgress: React.FC<{f: number}> = ({f}) => {
  const p = cl(f / (TOTAL_FRAMES - 1)), pct = batteryPct(f);
  const col = pct <= 33 ? '#FF4B4B' : pct <= 66 ? '#FFD23F' : '#4BE38A';
  const W = 228, H = 44, IN = 5, iw = (W - IN * 2) * p;
  const pulse = 1 + 0.12 * Math.sin((f / FPS_T) * Math.PI * 2 * 1.2);
  const sheen = ((f % 60) / 60) * (W + 80) - 40;
  return (
    <div style={{position: 'absolute', left: 0, top: 324, width: 1080, height: H, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16}}>
      <svg width={W + 10} height={H} style={{overflow: 'visible', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.45))'}}>
        <defs><clipPath id="batIn"><rect x={IN} y={IN} width={W - IN * 2} height={H - IN * 2} rx={7} /></clipPath></defs>
        <rect x={1.5} y={1.5} width={W - 3} height={H - 3} rx={12} fill="rgba(10,12,22,0.5)" stroke="#FFFFFF" strokeOpacity={0.9} strokeWidth={3} />
        <rect x={W + 1} y={H / 2 - 8} width={7} height={16} rx={3} fill="#FFFFFF" fillOpacity={0.9} />
        <g clipPath="url(#batIn)">
          <rect x={IN} y={IN} width={iw} height={H - IN * 2} fill={col} />
          <rect x={IN} y={IN} width={iw} height={(H - IN * 2) * 0.4} fill="#FFFFFF" opacity={0.22} />
          <rect x={sheen} y={IN} width={26} height={H - IN * 2} fill="#FFFFFF" opacity={0.18} transform={`skewX(-20)`} />
        </g>
        <g transform={`translate(${W / 2},${H / 2}) scale(${pulse})`}>
          <path d="M 3 -14 L -9 2 L -1 2 L -4 14 L 9 -3 L 1 -3 Z" fill="#FFFFFF" stroke={NAVY} strokeWidth={2} strokeLinejoin="round" />
        </g>
      </svg>
      <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 34, color: '#FFFFFF', width: 104, textShadow: '0 2px 8px rgba(0,0,0,0.7), 0 0 3px rgba(0,0,0,0.95)'}}>{pct}%</span>
    </div>
  );
};

/* ---------------- POIN PENTING 💬: badge lime, teks navy, border navy tipis, POP 0→1.15→1 (8 frame) atau COUNT ---------------- */
export type KeyPos = {x: number; y: number};
let ctx: CanvasRenderingContext2D | null = null;
const measure = (s: string, size: number) => {
  if (typeof document === 'undefined') return s.length * size * 0.62;
  if (!ctx) ctx = document.createElement('canvas').getContext('2d');
  ctx!.font = `800 ${size}px Poppins`;
  return ctx!.measureText(s).width;
};
export const KeyPointBadge: React.FC<{f: number; pos: (beat: number) => KeyPos}> = ({f, pos}) => {
  const c = keyPointAt(f);
  if (!c) return null;
  const s = Math.round(c.s * FPS_T), e = Math.round(c.e * FPS_T), k = (f - s) / 8;
  const sc = k < 0.6 ? 1.15 * EOUT(cl(k / 0.6)) : k < 1 ? 1.15 - 0.15 * EOUT(cl((k - 0.6) / 0.4)) : 1;
  const out = cl((f - (e - 5)) / 5);
  let text = c.text;
  if (c.count) {
    const v = c.count.from + (c.count.to - c.count.from) * EOUT(cl((f - s) / 22));
    text = c.text.replace(/\d+/, String(Math.round(v)));
  }
  let size = 84;
  while (size > 78 && measure(c.text, size) + 64 > 920) size -= 1;
  const w = measure(c.text, size) + 64;
  const P = pos(c.beat);
  const x = Math.max(80 + w / 2, Math.min(1000 - w / 2, P.x));
  return (
    <div style={{position: 'absolute', left: x - 600, top: P.y - 70, width: 1200, height: 140, display: 'flex', justifyContent: 'center', alignItems: 'center',
      transform: `scale(${sc * (1 - 0.25 * EIN(out))})`, opacity: 1 - out}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1, color: NAVY, background: LIME, border: `3px solid ${NAVY}`, borderRadius: 20,
        padding: '14px 30px 18px', whiteSpace: 'nowrap', boxShadow: '0 12px 30px rgba(0,0,0,0.38), 0 3px 0 rgba(14,26,51,0.35)', fontVariantNumeric: 'tabular-nums'}}>
        {text}
      </div>
    </div>
  );
};

/* ---------------- semua overlay ---------------- */
export const Overlay: React.FC<{f: number; keyPos: (beat: number) => KeyPos}> = ({f, keyPos}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
    <PhaseLabelView f={f} />
    <BatteryProgress f={f} />
    <SubtitleView f={f} />
    <KeyPointBadge f={f} pos={keyPos} />
  </div>
);
