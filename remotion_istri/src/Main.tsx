// Video utuh: satu kanvas 3D, isi berganti per shot (hard cut), lapisan caption/watermark/label di atasnya.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {Stage} from './three/Stage';
import {setLogo} from './three/props/extra';
import {SHOT_FN} from './shots';
import {COLOR} from './data/script';
import {Cut, CUTS, cutAt, mouth} from './data/shots';
import {Caption, LabelIL, Watermark} from './overlay/Overlay';
// pecah kata jadi tampilan 1-3 kata: ganti di tanda baca, maks 3 kata / ±15 huruf
export const chunk = (words: Cut['words']) => { const out: number[][] = []; let cur: number[] = [], len = 0; words.forEach(([w], i) => { const L = w.length + (cur.length ? 1 : 0); if (cur.length && (cur.length >= 3 || len + L > 16)) { out.push(cur); cur = []; len = 0; } cur.push(i); len += w.length + (cur.length > 1 ? 1 : 0); if (/[.,!?]$/.test(w) && !/^\.\.\.|\.\.\.$/.test(w)) { out.push(cur); cur = []; len = 0; } }); if (cur.length) out.push(cur); return out; };
export const capAt = (c: Cut, f: number) => { const W = c.words; if (!W.length) return null; const G = chunk(W); for (let g = 0; g < G.length; g++) { const a = G[g][0], z = G[g][G[g].length - 1]; const t0 = Math.floor(W[a][1]), nx = g + 1 < G.length ? Math.floor(W[G[g + 1][0]][1]) : 1e9; const t1 = Math.min(nx, Math.ceil(W[z][2]) + 9); if (f >= t0 && f < t1) { let k = 0; G[g].forEach((i, j) => { if (f >= Math.floor(W[i][1])) k = j; }); return {words: G[g].map((i) => W[i][0]), active: k}; } } return null; };
const useLogo = () => { const [ok, set] = useState(false); const [h] = useState(() => delayRender('logo')); useEffect(() => { const i = new Image(); i.onload = () => { setLogo(i); set(true); continueRender(h); }; i.onerror = () => { throw new Error('logo gagal dimuat'); }; i.src = staticFile('img/logo-pmo-savior.png'); }, [h]); return ok; };
export const Movie: React.FC<{frame: number; caption?: boolean}> = ({frame, caption = true}) => {
  const ok = useLogo(); const c = cutAt(frame), f = frame - c.from, s = f / 30, fn = SHOT_FN[c.n]; if (!ok || !fn) return <AbsoluteFill style={{background: '#7A8794'}} />;
  const mid = (c.dur - 1) / 2, c0 = fn({f: mid, t: 20 + (c.from + mid) / 30, s: mid / 30, u: 0.5, d: c.dur / 30, talk: 0, w: (i) => (c.words[Math.min(i, c.words.length - 1)]?.[1] ?? 0) / 30}).cam; // kamera tengah shot: arah cahaya samping tetap sepanjang shot
  const r = fn({f, t: 20 + frame / 30, s, u: c.dur > 1 ? f / (c.dur - 1) : 0, d: c.dur / 30, talk: mouth(c.who, frame), w: (i) => (c.words[Math.min(i, c.words.length - 1)]?.[1] ?? 0) / 30}); const cap = caption ? capAt(c, f) : null;
  return <AbsoluteFill style={{background: '#B3BDBE'}}><Stage cam={r.cam} cam0={c0} t={20 + frame / 30} frame={frame} light={r.light} look={r.look} mirror={r.mirror === undefined ? 0 : r.mirror}><React.Fragment key={c.n}>{r.node}</React.Fragment></Stage><Watermark />{c.il ? <LabelIL /> : null}{cap ? <Caption words={cap.words} active={cap.active} color={COLOR[c.who!]} low={c.low} /> : null}</AbsoluteFill>;
};
export const Main: React.FC = () => <Movie frame={useCurrentFrame()} />;
// animatic: setengah jumlah frame (15 fps) untuk cek gerak cepat; dipakai bersama REMOTION_RES kecil
export const Anim: React.FC = () => <Movie frame={useCurrentFrame() * 2} />;
// lembar cek: frame ke-i = butir ke-i dari REMOTION_CEK ("5@.6,12,…" = shot@posisi)
export const CEK = ((process.env.REMOTION_CEK ?? '') as string).split(',').filter(Boolean).map((q) => { const [n, u] = q.split('@'), c = CUTS.find((x) => x.n === +n)!; return c.from + Math.round((c.dur - 1) * +(u ?? 0.6)); });
export const Cek: React.FC = () => <Movie frame={CEK[useCurrentFrame()] ?? 0} />;
