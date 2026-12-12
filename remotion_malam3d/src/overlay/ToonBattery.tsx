// IKON BATERAI kartun (tepat di bawah teks fase, tengah, y 322-374): casing ungu tua bingkai EMAS tebal + outline gelap + highlight putih
// di pojok (efek timbul), isi gradasi merah → kuning → hijau sesuai persen, logo petir emas berdenyut + sparkle kecil, angka % di kanan.
// Persen = frame / (total − 1) → tepat 100% di frame terakhir; tampil frame 0 sampai akhir.
import React from 'react';
import {FONT} from '../fonts';
import {TOTAL_FRAMES} from '../timeline';

const INK = '#1A1226', GOLD = '#FFC23D';
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const RED = [255, 75, 75], YEL = [255, 210, 61], GRN = [75, 227, 138];
export const fillColor = (p: number) => {
  const c = p < 0.5 ? mix(RED, YEL, p / 0.5) : mix(YEL, GRN, (p - 0.5) / 0.5);
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};
export const batteryPct = (f: number) => Math.min(1, Math.max(0, f / (TOTAL_FRAMES - 1)));

export const ToonBattery: React.FC<{f: number}> = ({f}) => {
  const p = batteryPct(f), pct = Math.floor(p * 100 + 1e-9);
  const W = 228, H = 54, top = 321, nubW = 14, gap = 18, txtW = 118;
  const total = W + nubW + gap + txtW, x0 = (1080 - total) / 2;
  const t = f / 30;
  const pulse = 1 + 0.09 * Math.sin(t * 5.5);
  const sp = (f % 75) / 18; // sparkle tiap 2,5 dtk
  const innerW = W - 20, fillW = Math.max(0, innerW * p);
  const col = fillColor(p);
  return (
    <div style={{position: 'absolute', left: x0, top, width: total, height: H}}>
      {/* casing */}
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, borderRadius: 14, background: `linear-gradient(180deg, #FFE39A, ${GOLD} 45%, #C8811C)`,
        boxShadow: `0 0 0 3px ${INK}, 0 5px 0 0 ${INK}, 0 8px 14px rgba(20,10,40,0.35)`}}>
        <div style={{position: 'absolute', left: 7, top: 7, width: W - 14, height: H - 14, borderRadius: 9, background: '#3B2A5C', boxShadow: `inset 0 0 0 2.5px ${INK}`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 3, top: 3, height: H - 20, width: fillW, borderRadius: 7,
            background: `linear-gradient(180deg, rgba(255,255,255,0.45) 0%, ${col} 32%, ${col} 70%, rgba(0,0,0,0.25) 100%)`}} />
        </div>
        {/* highlight timbul di pojok kiri atas */}
        <div style={{position: 'absolute', left: 10, top: 4, width: 34, height: 7, borderRadius: 4, background: 'rgba(255,255,255,0.85)'}} />
        <div style={{position: 'absolute', left: 48, top: 4, width: 8, height: 7, borderRadius: 4, background: 'rgba(255,255,255,0.85)'}} />
        {/* petir emas berdenyut */}
        <svg width={44} height={44} viewBox="0 0 40 40" style={{position: 'absolute', left: W / 2 - 22, top: H / 2 - 22, transform: `scale(${pulse})`, overflow: 'visible'}}>
          <path d="M23 3 L9 22 H19 L15 37 L31 16 H21 Z" fill={GOLD} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M21 8 L13 20" stroke="#FFF3C4" strokeWidth={2} strokeLinecap="round" />
          {sp < 1 ? (
            <g transform={`translate(33 6) scale(${Math.sin(sp * Math.PI) * 1.1})`}>
              <path d="M0 -7 L1.6 -1.6 L7 0 L1.6 1.6 L0 7 L-1.6 1.6 L-7 0 L-1.6 -1.6 Z" fill="#FFFFFF" stroke={INK} strokeWidth={1} />
            </g>
          ) : null}
        </svg>
      </div>
      {/* kutub (nub) */}
      <div style={{position: 'absolute', left: W + 1, top: H / 2 - 13, width: nubW, height: 26, borderRadius: '0 7px 7px 0', background: `linear-gradient(180deg, #FFE39A, ${GOLD} 50%, #C8811C)`,
        boxShadow: `0 0 0 3px ${INK}`}} />
      {/* angka persen */}
      <div style={{position: 'absolute', left: W + nubW + gap, top: -4, width: txtW, height: H + 8, display: 'flex', alignItems: 'center', fontFamily: FONT, fontWeight: 800,
        fontSize: 42, color: '#FFFFFF', WebkitTextStroke: `7px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 4px 0 ${INK}`, letterSpacing: 0.5}}>{pct}%</div>
    </div>
  );
};
