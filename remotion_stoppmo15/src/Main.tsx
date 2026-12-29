import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {HOME, PAL, clamp, ei, eo} from './theme';
import {SHOTS, shotAt} from './shots';
import {FX, FY, PHASE_TR, camAt} from './cameraTrack';
import {PLACES} from './backgrounds';
import {SCENES} from './illustrations/scenes';
import {FloorReflection, LightPool, MinimalVignette, Motes, RimLight, Spotlight} from './components/light';
import {PhaseBadge} from './components/PhaseBadge';
import {WordSubtitle} from './components/WordSubtitle';
import './fonts';
export const FLOOR = 1404;
/** satu shot pada frame lokal t (kamera di dalam, badge di luar) */
export const ShotView: React.FC<{n: number; t: number; still?: boolean; only?: 'bg' | 'sub'}> = ({n, t, still, only}) => {
  const S = SHOTS[n - 1], p = PAL[S.tone], Bg = PLACES[S.bg], sc = SCENES[n] ?? SCENES[1], c = still ? {s: 1, a: 0, x: 0, y: 0} : camAt(n, t), [sx, sy, sr] = sc.spot ?? [540, 930, 560], id = `z${n}`, sat = sc.sat?.(t) ?? 1;
  return (
    <g transform={`translate(${FX + c.x},${FY + c.y}) rotate(${c.a}) scale(${c.s}) translate(${-FX},${-FY})`}>
      <defs><RimLight id={`${id}r`} color={S.rim} dir={S.lit} /></defs>
      {only === 'sub' ? null : <g style={{filter: `blur(2.6px)${sat < 1 ? ` saturate(${sat})` : ''}`}}><rect x={-400} y={-400} width={1880} height={2720} fill={p.w3} /><Bg p={p} t={t + n * 40} /></g>}
      {only === 'sub' ? null : <Spotlight p={p} x={sx} y={sy} r={sr ?? 560} id={id} k={(sc.spotK ?? 1) * (sat < 1 ? 0.5 + sat * 0.5 : 1)} />}
      {sc.noReflect || only ? null : <><LightPool p={p} x={sx} y={FLOOR} id={id} /><FloorReflection href={`#${id}u`} y={FLOOR} id={id} /></>}
      {only === 'bg' ? null : <g filter={`url(#${id}r)`}><g id={`${id}u`}><sc.Sub t={t} d={S.d} p={p} /></g></g>}
      {sc.Over && !only ? <sc.Over t={t} d={S.d} p={p} /> : null}
      {only ? null : <Motes t={t + n * 57} seed={n} color={S.rim} />}
    </g>
  );
};
export const World: React.FC<{f: number}> = ({f}) => {
  const i = shotAt(f), n = i + 1, S = SHOTS[i], t = f - S.start, inn = PHASE_TR[n], out = PHASE_TR[n + 1], left = S.end - f; // left: 1 = frame terakhir
  let tr = '', blur = '', white = 0;
  if (inn === 'whip' && t < 4) { const k = 1 - eo((t + 1) / 4.4); tr = `translate(${k * 620},0)`; blur = `${k * 85} 0`; }
  if (out === 'whip' && left <= 3) { const k = ei((4 - left) / 3.4) * 0.9 + 0.08; tr = `translate(${-k * 620},0)`; blur = `${k * 85} 0`; }
  if (inn === 'through' && t < 5) { const k = 1 - eo((t + 1) / 5); tr = `translate(540,960) scale(${1 + k * 0.6}) translate(-540,-960)`; blur = `${k * 14} ${k * 14}`; }
  if (out === 'through' && left <= 4) { const k = ei((5 - left) / 4); tr = `translate(660,1230) scale(${1 + k * 1.7}) translate(-660,-1230)`; blur = `${k * 11} ${k * 11}`; }
  if (inn === 'flash' && t < 3) white = [0.92, 0.5, 0.18][t]; if (out === 'flash' && left === 1) white = 0.4;
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position: 'absolute', inset: 0, background: HOME}}>
      {blur ? <defs><filter id="trb" x={0} y={0} width={1080} height={1920} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={blur} edgeMode="duplicate" /></filter></defs> : null}
      <g filter={blur ? 'url(#trb)' : undefined}><g transform={tr || undefined}><ShotView n={n} t={t} /></g></g>
      <MinimalVignette />{white ? <rect width={1080} height={1920} fill="#FFF7E6" opacity={clamp(white)} /> : null}
      <PhaseBadge f={f} />
      <WordSubtitle f={f} />
    </svg>
  );
};
export const Main: React.FC<{audio?: string}> = ({audio}) => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: HOME}}><World f={f} />{audio ? <Audio src={staticFile(audio)} /> : null}</AbsoluteFill>; };
