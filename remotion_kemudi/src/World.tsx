// Dunia (tempat + adegan + transisi) = fungsi murni frame, plus overlay yang TIDAK ikut kamera (baterai, subtitle, kotak seleksi).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BatGesture, BatteryMascot} from './components/BatteryMascot';
import {RadialBurst} from './components/ChatBubble';
import {MinimalVignette} from './components/MinimalVignette';
import {KeyBox} from './components/SelectionBoxText';
import {Subtitle} from './components/Subtitle';
import {CAM, camAt} from './cameraTrack';
import {EV, pulse} from './characterTrack';
import {SEGS, segAt} from './scenes';
import {clamp, io} from './theme';
import {B, TOTAL_FRAMES, VO_END_F, W} from './timeline';
/** guncangan kecil: ledakan emosi (8), HP dibanting (13), kesetrum (15), kertas sobek (22) */
const SHAKE: [number, number, number][] = [[EV.rage, 16, 9], [EV.slam, 16, 11], [EV.jolt, 12, 7], [EV.tear, 10, 6]];
const FLASH: [number, number][] = [[W(1, 'dikendalikan'), 0.3], [EV.rage, 0.42], [EV.slam, 0.4], [EV.jolt, 0.28], [EV.tear, 0.3], [EV.caught, 0.26]];
const SegView: React.FC<{i: number; f: number; punch?: number; dx?: number; dy?: number}> = ({i, f, punch = 0, dx = 0, dy = 0}) => { const s = SEGS[i], {cam, p} = camAt(CAM[s.id], f), C = s.C; let sx = 0, sy = 0; for (const [q, d, a] of SHAKE) if (f >= q && f < q + d) { const u = 1 - (f - q) / d; sx += Math.sin(f * 2.7) * a * u; sy += Math.cos(f * 3.3) * a * u; } return <C f={f} cam={{...cam, z: cam.z * (1 + punch), x: cam.x + dx + sx, y: cam.y + dy + sy}} p={p} />; };
const BLEND = 9, WH = 6, DF = 8, SM = 7;
export const World: React.FC<{f: number}> = ({f: g}) => {
  const f = Math.min(g, TOTAL_FRAMES - 1), i = segAt(f), s = SEGS[i], t = f - s.a, nx = SEGS[i + 1], tn = nx ? nx.a - f : 999; let white = 0, dark = 0;
  for (const [q, a] of FLASH) if (f >= q && f < q + 8) white = Math.max(white, a * (1 - (f - q) / 8));
  if (s.tr === 'flash' && t < 11) white = Math.max(white, 0.95 * Math.pow(1 - t / 11, 1.3)); if (s.tr === 'burst' && t < 13) white = Math.max(white, 0.96 * Math.pow(1 - t / 13, 1.2)); if ((nx?.tr === 'burst' || nx?.tr === 'flash') && tn <= 4) white = Math.max(white, (1 - tn / 5) * 0.5);
  if (s.tr === 'dark' && t < 12) dark = 1 - t / 12; if (nx?.tr === 'dark' && tn <= 7) dark = Math.max(dark, 1 - (tn - 1) / 7); if (s.tr === 'cut' && t < 5) white = Math.max(white, 0.26 * (1 - t / 5));
  const cross = s.tr === 'blend' ? BLEND : s.tr === 'defocus' ? DF : 0, blend = cross && t < cross ? io((t + 1) / (cross + 1)) : 1, punch = s.tr === 'cut' && t < 9 ? 0.07 * (1 - io(t / 9)) : cross && t < 14 ? 0.05 * (1 - io(t / 14)) : 0;
  // whip = menyapu samping; smear = menyapu vertikal; keduanya dengan blur searah. defocus = blur besar → fokus
  const wi = s.tr === 'whip' && t < WH + 4 ? Math.pow(1 - (t + 1) / (WH + 5), 2.4) : 0, wo = nx?.tr === 'whip' && tn <= WH ? Math.pow(1 - (tn - 1) / WH, 2) : 0, vi = s.tr === 'smear' && t < SM + 5 ? Math.pow(1 - (t + 1) / (SM + 6), 2.2) : 0, vo = nx?.tr === 'smear' && tn <= SM ? Math.pow(1 - (tn - 1) / SM, 2) : 0;
  const df = s.tr === 'defocus' && t < DF + 6 ? 26 * Math.pow(1 - t / (DF + 6), 1.5) : 0, dfo = nx?.tr === 'defocus' && tn <= 8 ? 20 * Math.pow(1 - (tn - 1) / 8, 1.5) : 0, bx = Math.max(wi, wo) * 30 + Math.max(df, dfo), by = Math.max(vi, vo) * 58 + Math.max(df, dfo), blur = bx + by > 1;
  const dx = wo * 460 - wi * 460, dy = vo * 700 - vi * 700, body = <g opacity={blend < 1 ? blend : undefined}><SegView i={i} f={f} punch={punch} dx={dx} dy={dy} /></g>;
  return (
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      {blur ? <filter id="trb" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={`${bx.toFixed(1)} ${by.toFixed(1)}`} /></filter> : null}
      <g filter={blur ? 'url(#trb)' : undefined}>{blend < 1 ? <SegView i={i - 1} f={f} punch={0.05 * blend} /> : null}{body}</g><MinimalVignette />
      {s.tr === 'burst' && t < 16 ? <g transform="translate(540,820)" opacity={1 - t / 16}><RadialBurst t={t} f={f} r={1500} hold={0.2} n={20} /></g> : null}
      {dark > 0 ? <rect width={1080} height={1920} fill="#04050A" opacity={clamp(dark)} /> : null}{white > 0 ? <rect width={1080} height={1920} fill="#FFFDF4" opacity={clamp(white)} /> : null}
    </svg>
  );
};
/** maskot baterai: ganti fase = lambai; kalimat 7, 8, 13, 22 = tutup mata dua tangan; detik terakhir = telapak STOP */
export const BAT: [number, BatGesture][] = [[-20, 'idle'], [B(4), 'wave'], [B(4) + 44, 'idle'], [B(7) + 26, 'cover'], [B(8) - 14, 'idle'], [EV.rage, 'cover'], [W(8, 'amigdala') + 10, 'idle'], [B(9), 'wave'], [B(9) + 44, 'idle'], [B(12), 'wave'], [B(12) + 42, 'idle'], [EV.slam, 'cover'], [B(14) + 6, 'idle'], [B(18), 'wave'], [B(18) + 44, 'idle'], [EV.tear, 'cover'], [EV.rebuild, 'idle'], [B(23), 'wave'], [B(23) + 44, 'idle'], [VO_END_F - 46, 'stop']];
export const Overlay: React.FC<{f: number}> = ({f}) => { let i = 0; BAT.forEach(([q], n) => { if (f >= q) i = n; }); return (
  <><svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}><BatteryMascot f={f} pct={(0.5 * f) / (TOTAL_FRAMES - 1)} g={BAT[i][1]} gPrev={BAT[Math.max(0, i - 1)][1]} gt={f - BAT[i][0]} /></svg>
    <Subtitle f={f} /><svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}><KeyBox f={f} /></svg></>); };
export const Frame: React.FC<{f: number}> = ({f}) => <AbsoluteFill style={{background: '#04050A', overflow: 'hidden'}}><World f={f} /><Overlay f={f} /></AbsoluteFill>;
export const usePulse = pulse;
