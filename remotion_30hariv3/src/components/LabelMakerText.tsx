// TEKS POIN PENTING BARU "LABEL MAKER" 💬: pita oranye #FF8A3D dengan huruf HITAM #111 timbul (emboss) ala printer label, ujung pita
// terpotong miring, bayangan tipis. Maks 3 kata, 1 baris, ±78-88 px (monospace). Layer paling depan, di tengah subjek, miring ±3°.
// Masuk: pita "tercetak" cepat dari kiri ke kanan (reveal + kepala cetak), lalu skala 1 -> 1,1 -> 1 saat "dipotong". Angka = COUNT.
// Subtitle disembunyikan selama tampil (lihat chunkAt di subtitles.ts).
import React from 'react';
import {MONO} from '../fonts';
import {FPS_T} from '../timeline';
import {KeyPoint} from '../subtitles';

const cl = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const eout = (x: number) => 1 - Math.pow(1 - cl(x), 3);
const TAPE = '#FF8A3D', INK = '#111111';
const SIZE = 84, MIN_SIZE = 70, MAX_W = 900, PAD = 44, H = 124, CUT = 26;
let ctx: CanvasRenderingContext2D | null = null;
const measure = (s: string, size: number) => {
  if (typeof document === 'undefined') return s.length * size * 0.6 + s.length * 4;
  if (!ctx) ctx = document.createElement('canvas').getContext('2d');
  ctx!.font = `800 ${size}px "JetBrains Mono"`;
  return ctx!.measureText(s).width + s.length * 4; // + letterSpacing
};
export const printFrames = (text: string) => Math.round(8 + text.length * 0.35);

export const LabelTape: React.FC<{text: string; k: number; dur?: number; tilt?: number; count?: KeyPoint['count']}> = ({text, k, dur = 999, tilt = -3, count}) => {
  const P = printFrames(text);
  const pr = eout(k / P);                                              // progres cetak 0..1
  const kc = k - P;                                                    // setelah "dipotong"
  const pop = kc < 0 ? 1 : kc < 4 ? 1 + 0.1 * (kc / 4) : kc < 9 ? 1.1 - 0.1 * eout((kc - 4) / 5) : 1;
  const out = cl((dur - k) / 6);
  let shown = text;
  if (count) {
    const v = Math.round(count.from + (count.to - count.from) * eout(k / (P + 16)));
    shown = text.replace(/\d+/, String(v));
  }
  let size = SIZE;
  const tw = measure(text, size);
  if (tw + PAD * 2 > MAX_W) size = Math.max(MIN_SIZE, Math.floor((size * (MAX_W - PAD * 2)) / tw));
  const w = Math.round(measure(text, size) + PAD * 2);
  const clipR = (1 - pr) * 100;
  return (
    <div style={{position: 'relative', width: w, height: H, transform: `rotate(${tilt}deg) scale(${pop}) translateY(${(1 - out) * 14}px)`, opacity: out,
      filter: 'drop-shadow(0 6px 3px rgba(0,0,0,0.45)) drop-shadow(0 14px 18px rgba(0,0,0,0.35))'}}>
      <div style={{position: 'absolute', inset: 0, clipPath: `inset(-20px ${clipR}% -20px -20px)`}}>
        <div style={{position: 'absolute', inset: 0,
          clipPath: `polygon(${CUT}px 0, 100% 0, calc(100% - ${CUT}px) 100%, 0 100%)`,
          background: `linear-gradient(180deg, #FFA466 0%, ${TAPE} 18%, ${TAPE} 70%, #E7742A 100%)`}}>
          {/* tekstur pita: garis halus memanjang + kilap atas */}
          <div style={{position: 'absolute', inset: 0, opacity: 0.18,
            background: 'repeating-linear-gradient(180deg, rgba(0,0,0,0.25) 0px, rgba(0,0,0,0.25) 1px, transparent 1px, transparent 4px)'}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 8, height: 3, background: 'rgba(255,255,255,0.35)'}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 8, height: 2, background: 'rgba(0,0,0,0.18)'}} />
        </div>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 4,
          fontFamily: MONO, fontWeight: 800, fontSize: size, letterSpacing: 4, color: INK, whiteSpace: 'nowrap', lineHeight: 1,
          textShadow: '0 2px 0 rgba(255,220,190,0.55), 0 -1.5px 0 rgba(0,0,0,0.55), 1px 0 0 rgba(0,0,0,0.25)'}}>
          {shown}
        </div>
      </div>
      {/* kepala cetak: garis terang di tepi reveal selama mencetak */}
      {pr < 1 && (
        <div style={{position: 'absolute', top: -10, bottom: -10, left: `${pr * 100}%`, width: 10, marginLeft: -5, borderRadius: 4,
          background: 'linear-gradient(180deg, #2A2E36, #0E1015)', boxShadow: '0 0 0 2px rgba(255,255,255,0.25), 0 0 14px rgba(255,170,90,0.8)'}} />
      )}
    </div>
  );
};

export const LabelMakerText: React.FC<{c: KeyPoint; f: number; cx?: number; cy?: number; tilt?: number}> = ({c, f, cx = 540, cy = 900, tilt}) => {
  const f0 = Math.round(c.s * FPS_T), f1 = Math.round(c.e * FPS_T);
  const t = tilt ?? (c.beat % 2 ? -3 : 3);
  return (
    <div style={{position: 'absolute', left: cx - 540, top: cy - 80, width: 1080, height: 160, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
      <LabelTape text={c.text} k={f - f0} dur={f1 - f0} tilt={t} count={c.count} />
    </div>
  );
};
