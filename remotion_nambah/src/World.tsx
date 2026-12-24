// Dunia (tempat + adegan + transisi) sebagai fungsi murni frame f, plus overlay yang TIDAK ikut kamera (baterai, subtitle, poin penting).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BatGesture, BatteryMascot} from './components/BatteryMascot';
import {KeySticker} from './components/KeySticker';
import {Subtitle} from './components/Subtitle';
import {RadialBurst, RewindFx} from './components/ui';
import {CAM, camAt} from './cameraTrack';
import {SEGS, segAt} from './scenes';
import {MinimalVignette} from './places/kit';
import {clamp, io} from './theme';
import {B, TOTAL_FRAMES, VO_END_F, W} from './timeline';

const SegView: React.FC<{i: number; f: number; punch?: number}> = ({i, f, punch = 0}) => { const s = SEGS[i], {cam, p} = camAt(CAM[s.id], f), C = s.C; return <C f={f} cam={punch ? {...cam, z: cam.z * (1 + punch)} : cam} p={p} />; };
const BLEND = 9;
/** kilat putih di kata kunci (referensi: 1 frame ±60% putih lalu luruh ±9 frame) */
const FLASH: [number, number][] = [[W(5, 'dopamin'), 0.5], [W(12, 'pelarian'), 0.28], [W(13, 'tiga'), 0.26], [W(15, 'dilatih'), 0.4]];
export const World: React.FC<{f: number}> = ({f: g}) => {
  const f = Math.min(g, VO_END_F), i = segAt(f), s = SEGS[i], t = f - s.a, nx = SEGS[i + 1], tn = nx ? nx.a - f : 999;
  let white = 0, dark = 0; for (const [q, a] of FLASH) if (f >= q && f < q + 9) white = Math.max(white, a * (1 - (f - q) / 9));
  if (s.tr === 'flash' && t < 11) white = Math.max(white, 0.92 * Math.pow(1 - t / 11, 1.3)); if (s.tr === 'burst' && t < 13) white = Math.max(white, 0.96 * Math.pow(1 - t / 13, 1.2)); if (nx?.tr === 'burst' && tn <= 5) white = Math.max(white, (1 - tn / 6) * 0.6);
  if (s.tr === 'dark' && t < 8) dark = 1 - t / 8; if (nx?.tr === 'dark' && tn <= 6) dark = Math.max(dark, 1 - (tn - 1) / 6);
  if (s.tr === 'cut' && t < 5) white = Math.max(white, 0.3 * (1 - t / 5));
  const blend = s.tr === 'blend' && t < BLEND ? io((t + 1) / (BLEND + 1)) : 1, punch = s.tr === 'cut' && t < 9 ? 0.07 * (1 - io(t / 9)) : s.tr === 'blend' && t < 14 ? 0.05 * (1 - io(t / 14)) : 0;
  const rw = s.id === 'E17' ? clamp(1.15 - Math.max(0, t - 14) / 60) * 0.95 : nx?.tr === 'rewind' && tn <= 4 ? 1 - tn / 5 : 0, jit = s.id === 'E17' && t < 12 ? Math.sin(f * 5) * 16 * (1 - t / 12) : 0;
  return (
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      {blend < 1 ? <SegView i={i - 1} f={f} punch={0.05 * blend} /> : null}
      <g opacity={blend < 1 ? blend : undefined} transform={jit ? `translate(${jit},0)` : undefined}><SegView i={i} f={f} punch={punch} /></g>
      <MinimalVignette />
      {rw > 0 ? <RewindFx f={f} k={rw} /> : null}
      {s.tr === 'burst' && t < 18 ? <g transform="translate(540,840)" opacity={1 - t / 18}><RadialBurst t={t} f={f} c="#FFE9A0" r={1500} hold={0.2} n={18} id="trb" /></g> : null}
      {dark > 0 ? <rect width={1080} height={1920} fill="#05060B" opacity={clamp(dark)} /> : null}
      {white > 0 ? <rect width={1080} height={1920} fill="#FFFDF4" opacity={clamp(white)} /> : null}
    </svg>
  );
};
/** jadwal gestur maskot baterai: ganti fase = lambai, momen berat = tepok jidat, frame akhir = jempol */
export const BAT: [number, BatGesture][] = [[-20, 'idle'], [B(3), 'wave'], [B(3) + 44, 'idle'], [B(10) + 4, 'wave'], [W(10, 'rasa') + 2, 'facepalm'], [B(11) + 10, 'idle'], [W(13, 'tiga'), 'facepalm'], [B(14) + 26, 'idle'], [B(15), 'wave'], [B(15) + 46, 'idle'], [B(16), 'wave'], [B(16) + 44, 'idle'], [W(21, 'rasa'), 'facepalm'], [W(21, 'berani'), 'idle'], [VO_END_F - 4, 'thumb']];
export const Overlay: React.FC<{f: number; battery?: boolean}> = ({f, battery = true}) => {
  let i = 0; BAT.forEach(([q], n) => { if (f >= q) i = n; });
  return (
    <>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{battery ? <BatteryMascot f={f} pct={f / (TOTAL_FRAMES - 1)} g={BAT[i][1]} gPrev={BAT[Math.max(0, i - 1)][1]} gt={f - BAT[i][0]} /> : null}</svg>
      <Subtitle f={Math.min(f, VO_END_F)} />{/* subtitle terakhir ikut ditahan sampai BGM habis */}
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}><KeySticker f={f} /></svg>
    </>
  );
};
export const Frame: React.FC<{f: number}> = ({f}) => <AbsoluteFill style={{background: '#05060B', overflow: 'hidden'}}><World f={f} /><Overlay f={f} /></AbsoluteFill>;
