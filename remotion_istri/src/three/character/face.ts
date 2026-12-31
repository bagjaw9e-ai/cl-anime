// Wajah minimal (mata bulat bergaris luar, alis tebal pendek, mulut kecil, tanpa hidung) digambar ulang per frame ke tekstur canvas
// yang membungkus bagian depan bola kepala. Koordinat: derajat azimut (kanan penonton +) & elevasi (atas +).
import * as THREE from 'three';
import {clamp, lerp} from '../geo';

export type ExprP = {by: number; br: number; ba: number; open: number; size: number; happy: number; lid: number; low: number; mc: number; mw: number; mo: number; round: number; blush: number; bs?: number};
// by = tinggi alis, br = kemiringan (+ = ujung dalam TURUN / marah, - = ujung dalam NAIK / cemas), ba = lengkung alis, open = bukaan mata, size = besar mata, happy = mata melengkung,
// lid = kelopak atas (0..1), low = kelopak bawah, mc = lengkung mulut (+ senyum), mw = lebar mulut, mo = bukaan mulut dasar, round = mulut bulat (O)
export const EXPR = {
  netral: {by: 0, br: -3, ba: 2, open: 1, size: 1, happy: 0, lid: 0.04, low: 0, mc: 0.1, mw: 1, mo: 0, round: 0, blush: 0.55},
  senang: {by: 3, br: -10, ba: 3, open: 1, size: 1, happy: 1, lid: 0, low: 0, mc: 1, mw: 1.35, mo: 0.55, round: 0, blush: 1},
  nyengir: {by: 2.5, br: -6, ba: 3, open: 1, size: 1, happy: 1, lid: 0, low: 0, mc: 1, mw: 1.5, mo: 0.18, round: 0, blush: 1},
  cemas: {by: 2.5, br: -26, ba: 2, open: 1, size: 1.02, happy: 0, lid: 0, low: 0, mc: -0.7, mw: 0.85, mo: 0, round: 0.2, blush: 0.75},
  kaget: {by: 7, br: -9, ba: 4, open: 1.1, size: 1.3, happy: 0, lid: 0, low: 0, mc: 0, mw: 0.8, mo: 0.6, round: 1, blush: 0.55},
  marah: {by: -4, br: 27, ba: 0, open: 1, size: 0.98, happy: 0, lid: 0.26, low: 0.06, mc: -0.7, mw: 1.05, mo: 0, round: 0, blush: 0.85},
  lega: {by: 2, br: -8, ba: 3, open: 1, size: 1, happy: 0, lid: 0.5, low: 0, mc: 0.6, mw: 1.05, mo: 0, round: 0, blush: 0.9},
  sedih: {by: 1, br: -24, ba: 1, open: 1, size: 1, happy: 0, lid: 0.3, low: 0, mc: -0.55, mw: 0.8, mo: 0, round: 0.2, blush: 0.6},
  serius: {by: -1.5, br: 5, ba: 1, open: 1, size: 0.98, happy: 0, lid: 0.18, low: 0, mc: -0.12, mw: 0.9, mo: 0, round: 0, blush: 0.5},
  jujur: {by: 1.5, br: -20, ba: 1, open: 1, size: 1, happy: 0, lid: 0.16, low: 0, mc: -0.25, mw: 0.85, mo: 0, round: 0.2, blush: 0.6},
  paksa: {by: 4, br: -18, ba: 3, open: 1, size: 1.06, happy: 0, lid: 0, low: 0.1, mc: 0.9, mw: 1.7, mo: 0.16, round: 0, blush: 0.9},
} satisfies Record<string, ExprP>;
export type Expr = keyof typeof EXPR;
export type FaceState = {e: Expr; e2?: Expr; mix?: number; gaze?: [number, number]; blink?: number; talk?: number};
export type FaceStyle = {brow: string; browW: number; browL: number; lash?: boolean; stubble?: boolean; eyeY?: number; wrinkle?: boolean; scale?: number};

export const AZ = 84, EL = 64; // cakupan patch (± derajat)
export const drawFace = (c: CanvasRenderingContext2D, W: number, H: number, s: FaceState, st: FaceStyle) => {
  const A = EXPR[s.e] as ExprP, B = EXPR[s.e2 ?? s.e] as ExprP, m = s.mix ?? 0;
  const P = {} as ExprP; (Object.keys(A) as Array<keyof ExprP>).forEach((k) => { P[k] = lerp(A[k] as number, B[k] as number, m); });
  const d = W / (AZ * 2), S = d * (st.scale ?? 1);
  const X = (az: number) => W / 2 + az * d, Y = (el: number) => H / 2 - el * d;
  c.clearRect(0, 0, W, H); c.lineCap = 'round'; c.lineJoin = 'round';
  const ink = '#17161C', ey = st.eyeY ?? -2, ex = 20;
  // pipi
  [-1, 1].forEach((k) => {
    c.save(); c.translate(X(k * 36), Y(ey - 13)); c.scale(1, 0.62);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 10.6 * S); const a = 0.8 * P.blush;
    g.addColorStop(0, `rgba(238,150,132,${a})`); g.addColorStop(0.78, `rgba(238,150,132,${a * 0.92})`); g.addColorStop(1, 'rgba(238,150,132,0)');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, 10.6 * S, 0, 7); c.fill(); c.restore();
  });
  // jenggot tipis (guratan pendek di rahang + dagu)
  if (st.stubble) {
    const R = (i: number) => { const x = Math.sin(i * 91.7 + 13.1) * 43758.5453; return x - Math.floor(x); };
    for (let i = 0; i < 1500; i++) {
      const az = (R(i) * 2 - 1) * 74, t = Math.abs(az) / 74;
      const top = lerp(-34, -4, Math.pow(t, 1.7)), bot = lerp(-60, -30, Math.pow(t, 1.4));
      const el = lerp(top, bot, R(i * 3 + 7)); if (Math.abs(az) < 13 && el > -37.5) continue;
      const edge = Math.min(1, Math.abs(el - top) / 7, Math.abs(el - bot) / 9);
      c.strokeStyle = `rgba(38,30,30,${(0.3 + 0.4 * R(i * 5)) * edge})`; c.lineWidth = 0.42 * S;
      c.beginPath(); c.moveTo(X(az), Y(el)); c.lineTo(X(az + (R(i * 7) - 0.5) * 1.2), Y(el - 2.3)); c.stroke();
    }
  }
  // mata
  const blink = clamp(s.blink ?? 0), gx = s.gaze?.[0] ?? 0, gy = s.gaze?.[1] ?? 0;
  [-1, 1].forEach((k) => {
    const cx = X(k * ex), cy = Y(ey), rx = 6.1 * S * P.size, ry = 8.5 * S * P.size * P.open;
    if (P.happy > 0.5) { // mata melengkung
      c.strokeStyle = ink; c.lineWidth = 2.3 * S; c.beginPath(); c.moveTo(cx - 5.6 * S, cy + 2.0 * S); c.bezierCurveTo(cx - 3.6 * S, cy - 3.8 * S, cx + 3.6 * S, cy - 3.8 * S, cx + 5.6 * S, cy + 2.0 * S); c.stroke();
      return;
    }
    if (blink > 0.72) { c.strokeStyle = ink; c.lineWidth = 1.8 * S; c.beginPath(); c.moveTo(cx - rx, cy + 1.4 * S); c.quadraticCurveTo(cx, cy + 4.2 * S, cx + rx, cy + 1.4 * S); c.stroke(); return; }
    c.save(); c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 7); c.fillStyle = '#FBF7EE'; c.fill(); c.clip();
    const pr = 4.15 * S * lerp(P.size, 1, 0.55), px = cx + gx * (rx - pr * 0.7), py = cy - gy * (ry - pr * 0.95);
    c.fillStyle = '#3A2B24'; c.beginPath(); c.ellipse(px, py, pr * 1.16, pr * 1.5, 0, 0, 7); c.fill();
    c.fillStyle = '#0E0D12'; c.beginPath(); c.ellipse(px, py, pr * 0.95, pr * 1.27, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.96)'; c.beginPath(); c.ellipse(px + pr * 0.28, py - pr * 0.62, pr * 0.3, pr * 0.38, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.arc(px - pr * 0.3, py + pr * 0.6, pr * 0.18, 0, 7); c.fill();
    // kelopak
    const lid = clamp(P.lid + blink * 0.9), low = P.low; const sl = P.br * 0.012 * k; // kemiringan kelopak ikut alis
    if (lid > 0.02) {
      const y0 = cy - ry + lid * ry * 1.7;
      c.fillStyle = '#EBDCC9'; c.beginPath(); c.moveTo(cx - rx * 1.3, cy - ry * 1.4); c.lineTo(cx + rx * 1.3, cy - ry * 1.4); c.lineTo(cx + rx * 1.3, y0 - sl * rx * 1.6); c.lineTo(cx - rx * 1.3, y0 + sl * rx * 1.6); c.fill();
      if (lid > 0.1) { c.strokeStyle = ink; c.lineWidth = 1.7 * S; c.beginPath(); c.moveTo(cx - rx * 1.3, y0 + sl * rx * 1.6); c.lineTo(cx + rx * 1.3, y0 - sl * rx * 1.6); c.stroke(); }
    }
    if (low > 0.02) { const y1 = cy + ry - low * ry * 1.4; c.fillStyle = '#EBDCC9'; c.fillRect(cx - rx * 1.3, y1, rx * 2.6, ry); c.strokeStyle = ink; c.lineWidth = 1.2 * S; c.beginPath(); c.moveTo(cx - rx * 1.3, y1); c.lineTo(cx + rx * 1.3, y1); c.stroke(); }
    c.restore();
    c.strokeStyle = ink; c.lineWidth = 1.25 * S; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 7); c.stroke();
    if (st.lash) { c.lineWidth = 1.15 * S; [0.55, 0.95].forEach((q, i) => { const a = -q; const x0 = cx + k * Math.cos(a) * rx, y0 = cy + Math.sin(a) * ry; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + k * (2.4 - i * 0.7) * S, y0 - (0.9 + i * 0.9) * S); c.stroke(); }); }
  });
  // alis
  [-1, 1].forEach((k) => {
    c.save(); c.translate(X(k * (ex + 1)), Y(ey + 18.5 + P.by)); c.rotate((k * P.br * Math.PI) / -180 );
    c.strokeStyle = st.brow; c.lineWidth = st.browW * S; const L = st.browL * S;
    c.beginPath(); c.moveTo(-L, P.ba * 0.25 * S); c.quadraticCurveTo(0, -P.ba * S * 0.75, L, P.ba * 0.25 * S); c.stroke();
    c.restore();
  });
  if (st.wrinkle) { c.strokeStyle = 'rgba(150,110,86,0.55)'; c.lineWidth = 0.7 * S; [-1, 1].forEach((k) => [0, 1].forEach((q) => { c.beginPath(); c.moveTo(X(k * (ex + 9.5)), Y(ey - 1 - q * 3)); c.lineTo(X(k * (ex + 13.5)), Y(ey + 1.4 - q * 5)); c.stroke(); })); }
  // mulut
  const o = clamp(P.mo + (s.talk ?? 0) * 0.95), mx = X(0), my = Y(ey - 23.5), mw = 8.0 * S * P.mw, cv = P.mc * 5 * S;
  if (o < 0.1) { c.strokeStyle = ink; c.lineWidth = 1.9 * S; c.beginPath(); c.moveTo(mx - mw * 0.8, my - cv * 0.45); c.quadraticCurveTo(mx, my + cv * 0.75, mx + mw * 0.8, my - cv * 0.45); c.stroke(); }
  else {
    const h = (2.4 + o * 11) * S, w = mw * lerp(lerp(1, 0.86, o), 0.62 + o * 0.12, P.round);
    c.save(); c.beginPath();
    if (P.round > 0.5) c.ellipse(mx, my + h * 0.1, w, h * 0.62, 0, 0, 7);
    else { const up = -cv * 0.45 - (P.mc < 0 ? h * 0.32 : 0); c.moveTo(mx - w, my + up * 0.8); c.quadraticCurveTo(mx, my + up * 0.8 + cv * 0.55 - (P.mc < 0.3 ? h * 0.3 : 0), mx + w, my + up * 0.8); c.bezierCurveTo(mx + w * 0.92, my + up + h * 1.18, mx - w * 0.92, my + up + h * 1.18, mx - w, my + up * 0.8); }
    c.closePath(); c.fillStyle = '#1B0F14'; c.fill(); c.clip();
    c.fillStyle = '#C4505A'; c.beginPath(); c.ellipse(mx, my + h * (P.round > 0.5 ? 0.62 : 0.78), w * 0.62, h * 0.3, 0, 0, 7); c.fill();
    if (P.mc > 0.5 && P.round < 0.5) { c.fillStyle = '#F6F1E8'; c.beginPath(); c.rect(mx - w, my - cv * 0.55, w * 2, Math.min(h * 0.24, 2.6 * S) + cv * 0.35); c.fill(); }
    c.restore(); c.strokeStyle = ink; c.lineWidth = 1.0 * S;
  }
};
export const makeFaceTex = (w = 1344) => {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = Math.round((w * EL) / AZ);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return {cv, ctx: cv.getContext('2d')!, t, key: ''};
};
