import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {HOME, PAL} from './theme';
import {SHOTS, shotAt} from './shots';
import {FX, FY, camAt} from './cameraTrack';
import {PLACES} from './backgrounds';
import {SCENES} from './illustrations/scenes';
import {FloorReflection, LightPool, MinimalVignette, Motes, RimLight, Spotlight, TopVignette} from './components/light';
import {HookText} from './components/HookText';
import {WordSubtitle} from './components/WordSubtitle';
import './fonts';
/** semua adegan dinaikkan sedikit: teks hook sekarang lebih tinggi, bawahnya jadi lega buat subtitle */
export const LIFT = 60;
/** satu shot pada frame lokal t (kamera di dalam; vignette & teks hook di luar) */
export const ShotView: React.FC<{n: number; t: number; still?: boolean; only?: 'bg' | 'sub'}> = ({n, t, still, only}) => {
  const S = SHOTS[n - 1], p = PAL[S.tone], Bg = PLACES[S.bg], sc = SCENES[n], c = still ? {s: 1, a: 0, x: 0, y: 0} : camAt(n, t), [sx, sy, sr] = sc.spot ?? [540, 1060, 560], id = `z${n}`, fl = sc.floor;
  return (
    <g transform={`translate(${FX + c.x},${FY + c.y - (still ? 0 : LIFT + (sc.up ?? 0))}) rotate(${c.a}) scale(${c.s}) translate(${-FX},${-FY})`}>
      <defs><RimLight id={`${id}r`} color={S.rim} dir={sc.lit ?? S.lit} w={sc.rw} /></defs>
      {only === 'sub' ? null : <g style={{filter: `blur(${sc.blur ?? 2.6}px)`}}><rect x={-400} y={-400} width={1880} height={2720} fill={p.w3} /><Bg p={p} t={t + n * 40} /></g>}
      {only === 'sub' ? null : <Spotlight p={p} x={sx} y={sy} r={sr ?? 560} id={id} k={sc.spotK ?? 1} color={sc.spotC} />}
      {!fl || only ? null : <><LightPool p={p} x={sx} y={fl} id={id} /><FloorReflection href={`#${id}u`} y={fl} id={id} /></>}
      {only === 'bg' ? null : <g filter={`url(#${id}r)`}><g id={`${id}u`}><sc.Sub t={t} d={S.d} p={p} /></g></g>}
      {sc.Over && !only ? <sc.Over t={t} d={S.d} p={p} /> : null}
      {only ? null : <Motes t={t + n * 57} seed={n} color={S.rim} />}
    </g>
  );
};
/** urutan lapisan: adegan → vignette biasa → vignette ATAS → subtitle satu kata → teks hook. Semua ganti shot = HARD CUT. */
export const World: React.FC<{f: number}> = ({f}) => { const i = shotAt(f); return (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position: 'absolute', inset: 0, background: HOME}}>
    <ShotView n={i + 1} t={f - SHOTS[i].start} /><MinimalVignette /><TopVignette /><WordSubtitle f={f} /><HookText f={f} />
  </svg>); };
export const Main: React.FC<{audio?: string}> = ({audio}) => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: HOME}}><World f={f} />{audio ? <Audio src={staticFile(audio)} /> : null}</AbsoluteFill>; };
