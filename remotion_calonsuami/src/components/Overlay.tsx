// OVERLAY video "calon suami pecandu PMO" (TIDAK ikut kamera/zoom/tilt):
//  - TEKS FASE = CHIP LABEL TIER ala ref_2 (y 226-296): kotak warna kecil berisi nomor fase + pill gelap semi-transparan berisi judul putih tebal 38 px.
//    Ganti fase: chip slide turun + pop kecil. Tidak tampil di ONE SHOT IN/OUT.
//  - BATERAI (y 324-368, tepat di bawah teks fase): horizontal 228x44, casing rounded outline putih tipis, isi halus, petir kecil berdenyut, % di kanan.
//    0 → 100 % = f / (N-1) (tepat 100 % di frame terakhir). Merah 0-33, kuning 34-66, hijau 67-100.
//  - SUBTITLE (components/Subtitle.tsx, pusat y 1380) disembunyikan selama POIN PENTING tampil.
//  - POIN PENTING 💬 = kotak rounded CORAL #FF6B6B, teks hitam #111111 bold 84 px, border gelap tipis, bayangan lembut, layer paling depan di pusat subjek.
//    QUICK POP 0 → 1.2 → 1 dalam 6 frame + wobble kecil; keluar scale → 0 dalam 5 frame.
import React from 'react';
import {Easing} from 'remotion';
import {FONT, MONO} from '../fonts';
import {FPS_T, TOTAL_FRAMES} from '../timeline';
import {PHASE_LABELS, PhaseLabel, phaseLabelAt} from '../phaseLabels';
import {KeyPoint, keyPointAt} from '../subtitles';
import {SubtitleView} from './Subtitle';

const cl = (v: number) => Math.max(0, Math.min(1, v));
const EOUT = Easing.out(Easing.cubic), EIN = Easing.in(Easing.cubic);
const back = (x: number) => { const c = 2.2; x = cl(x) - 1; return 1 + (c + 1) * x * x * x + c * x * x; };

/* ---------------- TEKS FASE: chip tier ---------------- */
export const PhaseChip: React.FC<{p: PhaseLabel; f: number; from?: number}> = ({p, f, from}) => {
  const t0 = from ?? p.from;
  const ki = cl((f - t0) / 12);
  const dy = (1 - EOUT(ki)) * -90;
  const pop = back(cl((f - t0 - 6) / 10)); // pop kecil setelah mendarat
  const sc = 0.9 + 0.1 * pop;
  const boxPop = 1 + 0.12 * Math.sin(cl((f - t0 - 8) / 10) * Math.PI);
  return (
    <div style={{position: 'absolute', left: 0, top: 226, width: 1080, height: 70, display: 'flex', justifyContent: 'center',
      transform: `translateY(${dy}px) scale(${sc})`, opacity: cl(ki * 2)}}>
      <div style={{display: 'flex', alignItems: 'center', height: 70, borderRadius: 18, background: 'rgba(12,12,20,0.66)', padding: '0 28px 0 8px', gap: 18,
        boxShadow: '0 8px 24px rgba(0,0,0,0.38)', border: '2px solid rgba(255,255,255,0.14)'}}>
        <div style={{width: 54, height: 54, borderRadius: 12, background: p.box, display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: `scale(${boxPop})`, boxShadow: `0 0 16px ${p.box}88, inset 0 -4px 0 rgba(0,0,0,0.18)`}}>
          <span style={{fontFamily: FONT, fontWeight: 900, fontSize: 36, color: '#111111', lineHeight: 1}}>{p.n}</span>
        </div>
        <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, letterSpacing: 1, color: '#FFFFFF', whiteSpace: 'nowrap', textShadow: '0 2px 8px rgba(0,0,0,0.6)'}}>{p.text}</span>
      </div>
    </div>
  );
};
export const PhaseChipView: React.FC<{f: number}> = ({f}) => {
  const p = phaseLabelAt(f);
  return p ? <PhaseChip p={p} f={f} /> : null;
};

/* ---------------- BATERAI ---------------- */
export const batteryPct = (f: number) => Math.floor(cl(f / (TOTAL_FRAMES - 1)) * 100 + 1e-9);
export const BatteryProgress: React.FC<{f: number; pctOverride?: number}> = ({f, pctOverride}) => {
  const p = pctOverride !== undefined ? pctOverride / 100 : cl(f / (TOTAL_FRAMES - 1));
  const pct = pctOverride ?? batteryPct(f);
  const col = pct <= 33 ? '#FF4B4B' : pct <= 66 ? '#FFD23F' : '#4BE38A';
  const W = 228, H = 44, IN = 5, iw = (W - IN * 2) * p;
  const pulse = 1 + 0.14 * Math.sin((f / FPS_T) * Math.PI * 2 * 1.2);
  const sheen = ((f % 60) / 60) * (W + 80) - 40;
  return (
    <div style={{position: 'absolute', left: 0, top: 324, width: 1080, height: H, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16}}>
      <div style={{width: 104}} />
      <svg width={W + 10} height={H} style={{overflow: 'visible', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.45))'}}>
        <defs><clipPath id="batIn"><rect x={IN} y={IN} width={W - IN * 2} height={H - IN * 2} rx={7} /></clipPath></defs>
        <rect x={1.5} y={1.5} width={W - 3} height={H - 3} rx={12} fill="rgba(10,12,22,0.5)" stroke="#FFFFFF" strokeOpacity={0.92} strokeWidth={3} />
        <rect x={W + 1} y={H / 2 - 8} width={7} height={16} rx={3} fill="#FFFFFF" fillOpacity={0.92} />
        <g clipPath="url(#batIn)">
          <rect x={IN} y={IN} width={iw} height={H - IN * 2} fill={col} />
          <rect x={IN} y={IN} width={iw} height={(H - IN * 2) * 0.4} fill="#FFFFFF" opacity={0.22} />
          <rect x={sheen} y={IN} width={26} height={H - IN * 2} fill="#FFFFFF" opacity={0.18} transform="skewX(-20)" />
        </g>
        <g transform={`translate(${W / 2},${H / 2}) scale(${pulse})`}>
          <path d="M 3 -14 L -9 2 L -1 2 L -4 14 L 9 -3 L 1 -3 Z" fill="#FFFFFF" stroke="#111111" strokeWidth={2} strokeLinejoin="round" />
        </g>
      </svg>
      <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 34, color: '#FFFFFF', width: 104, textShadow: '0 2px 8px rgba(0,0,0,0.7), 0 0 3px rgba(0,0,0,0.95)'}}>{pct}%</span>
    </div>
  );
};

/* ---------------- POIN PENTING 💬 coral ---------------- */
export type KeyPos = {x: number; y: number};
let ctx: CanvasRenderingContext2D | null = null;
const measure = (s: string, size: number) => {
  if (typeof document === 'undefined') return s.length * size * 0.62;
  if (!ctx) ctx = document.createElement('canvas').getContext('2d');
  ctx!.font = `800 ${size}px Poppins`;
  return ctx!.measureText(s).width;
};
// skala QUICK POP: 0 → 1.2 (frame 0-4) → 1 (frame 6), wobble kecil teredam; keluar 1 → 0 dalam 5 frame
export const keyPopScale = (f: number, s: number, e: number) => {
  const k = f - s;
  const sIn = k < 4 ? 1.2 * EOUT(cl(k / 4)) : k < 6 ? 1.2 - 0.2 * EOUT(cl((k - 4) / 2)) : 1;
  const wob = k >= 6 ? Math.sin((k - 6) * 0.9) * 0.03 * Math.exp(-(k - 6) / 8) : 0;
  const out = cl((f - (e - 5)) / 5);
  return {sc: (sIn + wob) * (1 - EIN(out)), rot: k >= 6 ? Math.sin((k - 6) * 0.7) * 2.2 * Math.exp(-(k - 6) / 10) : 0};
};
export const KeyPointBox: React.FC<{text: string; x: number; y: number; sc?: number; rot?: number}> = ({text, x, y, sc = 1, rot = 0}) => {
  const size = 84;
  // terlalu lebar untuk zona aman (80 px kiri/kanan) → 2 baris seimbang, font TIDAK dikecilkan
  const words = text.split(' ');
  let lines = [text];
  if (measure(text, size) + 64 > 900 && words.length > 1) {
    let best = 1, bd = 1e9;
    for (let i = 1; i < words.length; i++) { const d = Math.abs(measure(words.slice(0, i).join(' '), size) - measure(words.slice(i).join(' '), size)); if (d < bd) { bd = d; best = i; } }
    lines = [words.slice(0, best).join(' '), words.slice(best).join(' ')];
  }
  const w = Math.max(...lines.map((l) => measure(l, size))) + 64;
  const cx = Math.max(80 + w / 2, Math.min(1000 - w / 2, x));
  if (sc <= 0.001) return null;
  return (
    <div style={{position: 'absolute', left: cx - 600, top: y - 70 - (lines.length - 1) * 46, width: 1200, height: 140 + (lines.length - 1) * 92, display: 'flex', justifyContent: 'center', alignItems: 'center',
      transform: `scale(${sc}) rotate(${rot}deg)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1, color: '#111111', background: '#FF6B6B', border: '3px solid #2A1012', borderRadius: 22,
        padding: '14px 30px 18px', whiteSpace: 'nowrap', textAlign: 'center', boxShadow: '0 12px 30px rgba(0,0,0,0.38), 0 3px 0 rgba(42,16,18,0.45)'}}>
        {lines.map((l, i) => <div key={i} style={{marginTop: i ? 8 : 0}}>{l}</div>)}
      </div>
    </div>
  );
};
export const KeyPointPop: React.FC<{f: number; pos: (beat: number) => KeyPos}> = ({f, pos}) => {
  const c: KeyPoint | undefined = keyPointAt(f);
  if (!c) return null;
  const s = Math.round(c.s * FPS_T), e = Math.round(c.e * FPS_T);
  const {sc, rot} = keyPopScale(f, s, e);
  const P = pos(c.beat);
  return <KeyPointBox text={c.text} x={P.x} y={P.y} sc={sc} rot={rot} />;
};

/* ---------------- semua overlay ---------------- */
export const Overlay: React.FC<{f: number; keyPos: (beat: number) => KeyPos}> = ({f, keyPos}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
    <PhaseChipView f={f} />
    <BatteryProgress f={f} />
    <SubtitleView f={f} />
    <KeyPointPop f={f} pos={keyPos} />
  </div>
);
export {PHASE_LABELS, TOTAL_FRAMES};
