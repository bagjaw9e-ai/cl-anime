// TEKS POIN PENTING 💬 gaya teks besar referensi: huruf tebal EMAS #FFC23D outline ungu tua tebal #2A1B3D di atas PLAT ungu tua rounded
// #3B2A5C berbingkai emas tipis. Maks 3 kata, SATU baris, ±84 px. Layer 2D PALING DEPAN. Masuk: POP (0 → 1,15 → 1, 8 frame)
// + glitch chromatic aberration singkat (5 frame) + sparkle kecil; angka → COUNT. Selama tampil subtitle disembunyikan (subtitles.ts).
import React from 'react';
import {FONT_POP} from '../fonts';
import {FPS_T} from '../timeline';
import {KeyPoint, keyPointAt} from '../subtitles';
import {SparkleBurst} from './SparkleBurst';

const cl = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const INK = '#2A1B3D';
export const KP_SIZE = 84;
const popScale = (lf: number) => lf < 5 ? 1.15 * Math.sin((cl(lf / 5) * Math.PI) / 2) : lf < 8 ? 1.15 - 0.15 * ((lf - 5) / 3) : 1;

export const KeyPointPlate: React.FC<{f: number; y?: number; kp?: KeyPoint}> = ({f, y = 1180, kp}) => {
  const c = kp ?? keyPointAt(f);
  if (!c) return null;
  const f0 = Math.round(c.s * FPS_T), f1 = Math.round(c.e * FPS_T);
  const lf = f - f0, out = cl((f1 - f) / 5);
  let text = c.text;
  if (c.count) {
    const k = cl(lf / 26); const e = 1 - Math.pow(1 - k, 3);
    const v = Math.round(c.count.from + (c.count.to - c.count.from) * e);
    text = c.text.replace(String(c.count.to), String(v));
  }
  const sc = popScale(lf) * (0.85 + 0.15 * out);
  const gl = lf >= 0 && lf < 5; // glitch chromatic aberration
  const jx = gl ? Math.round(Math.sin(lf * 12.9) * 8) : 0, jy = gl ? Math.round(Math.cos(lf * 7.3) * 3) : 0;
  const txt = (color: string, dx: number, dy: number, extra: React.CSSProperties = {}) => (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translate(${dx}px, ${dy}px)`,
      fontFamily: FONT_POP, fontWeight: 800, fontSize: KP_SIZE, lineHeight: 1, whiteSpace: 'nowrap', letterSpacing: 1, color, ...extra}}>{text}</div>
  );
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: out}}>
      <div style={{position: 'absolute', left: 60, width: 960, top: y - 80, height: 160, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        <div style={{position: 'relative', transform: `translate(${jx}px, ${jy}px) scale(${sc})`, padding: '18px 40px 22px', borderRadius: 30,
          background: 'linear-gradient(180deg, #4C3874 0%, #3B2A5C 50%, #2E2049 100%)', border: '4px solid #FFC23D',
          boxShadow: `0 0 0 4px ${INK}, 0 8px 0 2px ${INK}, 0 14px 30px rgba(20,8,40,0.45)`}}>
          <div style={{position: 'absolute', left: 18, right: 18, top: 8, height: 9, borderRadius: 5, background: 'rgba(255,255,255,0.13)'}} />
          <div style={{position: 'relative', fontFamily: FONT_POP, fontWeight: 800, fontSize: KP_SIZE, lineHeight: 1, whiteSpace: 'nowrap', letterSpacing: 1, visibility: 'hidden'}}>{text}</div>
          {gl ? txt('rgba(255,40,90,0.85)', -9, 0, {mixBlendMode: 'screen'}) : null}
          {gl ? txt('rgba(40,230,255,0.85)', 9, 0, {mixBlendMode: 'screen'}) : null}
          {txt('#FFC23D', 0, 0, {WebkitTextStroke: `13px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 6px 0 ${INK}`})}
          {txt('transparent', 0, 0, {backgroundImage: 'linear-gradient(180deg, #FFE9A6 0%, #FFC23D 55%, #F0A21E 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text'})}
        </div>
      </div>
      <SparkleBurst lf={lf} cx={540} cy={y} radius={300} n={9} dur={16} seed={f0 % 7} />
    </div>
  );
};
