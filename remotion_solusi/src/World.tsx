// Dunia (tempat + adegan + transisi) = fungsi murni frame, plus overlay yang TIDAK ikut kamera (baterai, subtitle, poin penting).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BatGesture, BatteryMascot} from './components/BatteryMascot';
import {KeySticker} from './components/KeySticker';
import {MinimalVignette} from './components/MinimalVignette';
import {Subtitle} from './components/Subtitle';
import {RadialBurst} from './components/ui';
import {CAM, camAt} from './cameraTrack';
import {SEGS, segAt} from './scenes';
import {clamp, io} from './theme';
import {B, TOTAL_FRAMES, VO_END_F, W} from './timeline';
const SegView: React.FC<{i: number; f: number; punch?: number; dx?: number}> = ({i, f, punch = 0, dx = 0}) => { const s = SEGS[i], {cam, p} = camAt(CAM[s.id], f), C = s.C; return <C f={f} cam={punch || dx ? {...cam, z: cam.z * (1 + punch), x: cam.x + dx} : cam} p={p} />; };
const BLEND = 9, WH = 6;
/** kilat putih di kata kunci (referensi: 1 frame terang lalu luruh ±9 frame) */
const FLASH: [number, number][] = [[W(2, 'malapetaka'), 0.4], [W(10, 'malah'), 0.3], [W(14, 'justru'), 0.36], [W(20, 'pengkhianatan'), 0.34]];
export const World: React.FC<{f: number; vig?: boolean}> = ({f: g}) => {
  const f = Math.min(g, VO_END_F), i = segAt(f), s = SEGS[i], t = f - s.a, nx = SEGS[i + 1], tn = nx ? nx.a - f : 999;
  let white = 0, dark = 0; for (const [q, a] of FLASH) if (f >= q && f < q + 9) white = Math.max(white, a * (1 - (f - q) / 9));
  if (s.tr === 'flash' && t < 11) white = Math.max(white, 0.94 * Math.pow(1 - t / 11, 1.3)); if (s.tr === 'burst' && t < 13) white = Math.max(white, 0.96 * Math.pow(1 - t / 13, 1.2)); if ((nx?.tr === 'burst' || nx?.tr === 'flash') && tn <= 4) white = Math.max(white, (1 - tn / 5) * 0.5);
  if (s.tr === 'dark' && t < 12) dark = 1 - t / 12; if (nx?.tr === 'dark' && tn <= 7) dark = Math.max(dark, 1 - (tn - 1) / 7);
  if (s.tr === 'cut' && t < 5) white = Math.max(white, 0.28 * (1 - t / 5));
  const blend = s.tr === 'blend' && t < BLEND ? io((t + 1) / (BLEND + 1)) : 1, punch = s.tr === 'cut' && t < 9 ? 0.07 * (1 - io(t / 9)) : s.tr === 'blend' && t < 14 ? 0.05 * (1 - io(t / 14)) : 0;
  // whip = kamera menyapu ke kanan: adegan lama keluar cepat, adegan baru masuk melambat + blur horizontal
  const wi = s.tr === 'whip' && t < WH + 4 ? Math.pow(1 - (t + 1) / (WH + 5), 2.4) : 0, wo = nx?.tr === 'whip' && tn <= WH ? Math.pow(1 - (tn - 1) / WH, 2) : 0, wdx = wo * 460 - wi * 460, bl = Math.max(wi, wo) * 26;
  const body = <g opacity={blend < 1 ? blend : undefined}><SegView i={i} f={f} punch={punch} dx={wdx} /></g>;
  return (
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      {bl > 1 ? <filter id="whipb" x="-10%" y="0" width="120%" height="100%"><feGaussianBlur stdDeviation={`${bl.toFixed(1)} 0`} /></filter> : null}
      {blend < 1 ? <SegView i={i - 1} f={f} punch={0.05 * blend} /> : null}
      {bl > 1 ? <g filter="url(#whipb)">{body}</g> : body}
      <MinimalVignette />
      {s.tr === 'burst' && t < 18 ? <g transform="translate(540,840)" opacity={1 - t / 18}><RadialBurst t={t} f={f} c="#FFE9A0" r={1500} hold={0.2} n={18} /></g> : null}
      {dark > 0 ? <rect width={1080} height={1920} fill="#05060B" opacity={clamp(dark)} /> : null}
      {white > 0 ? <rect width={1080} height={1920} fill="#FFFDF4" opacity={clamp(white)} /> : null}
    </svg>
  );
};
/** jadwal maskot baterai: ganti fase = lambai; suami marah, pengkhianatan, betrayal trauma = nutup mata dua tangan; frame akhir = jempol */
export const BAT: [number, BatGesture][] = [[-20, 'idle'], [B(4), 'wave'], [B(4) + 44, 'idle'], [B(7) + 8, 'wave'], [B(7) + 52, 'idle'], [W(10, 'malah'), 'cover'], [B(11) + 12, 'idle'], [B(12), 'wave'], [B(12) + 44, 'idle'], [B(18) + 10, 'wave'], [B(18) + 52, 'idle'], [W(20, 'merasakannya'), 'cover'], [B(21) + 14, 'idle'], [W(22, 'betrayal') - 4, 'cover'], [W(22, 'karena'), 'idle'], [B(24), 'wave'], [B(24) + 44, 'idle'], [VO_END_F - 14, 'thumb']];
export const Overlay: React.FC<{f: number}> = ({f}) => { let i = 0; BAT.forEach(([q], n) => { if (f >= q) i = n; }); return (
  <>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}><BatteryMascot f={f} pct={f / (TOTAL_FRAMES - 1)} g={BAT[i][1]} gPrev={BAT[Math.max(0, i - 1)][1]} gt={f - BAT[i][0]} /></svg>
    <Subtitle f={Math.min(f, VO_END_F)} />
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}><KeySticker f={f} /></svg>
  </>); };
export const Frame: React.FC<{f: number}> = ({f}) => <AbsoluteFill style={{background: '#05060B', overflow: 'hidden'}}><World f={f} /><Overlay f={f} /></AbsoluteFill>;
