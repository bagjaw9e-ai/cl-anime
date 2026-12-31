// Still gaya: satu frame per shot (props n = nomor shot) dengan caption & elemen tetap.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Stage} from './three/Stage';
import {SHOT_FN} from './shots';
import {COLOR, SHOTS} from './data/script';
import {Caption, LabelIL, Watermark} from './overlay/Overlay';
// frame = nomor shot; s = detik di dalam shot, cap = [kata…], kata aktif
const STILL: Record<number, {s: number; cap?: string[]; a?: number; talk?: number}> = {
  5: {s: 0.75, cap: ['Tembok', 'juga', 'aman,'], a: 2, talk: 0.45}, 8: {s: 1.62, cap: ['masih', 'nyambung'], a: 1, talk: 0.5}, 17: {s: 1.4, cap: ['Hujan', 'makin', 'deres.'], a: 2}, 28: {s: 1.75, cap: ['Nisa', 'dibohongin,'], a: 1}, 42: {s: 1.3, cap: ['Catnya', 'baru,'], a: 1, talk: 0.5}, 63: {s: 2.6, cap: ['kita', 'beresin', 'bareng.'], a: 1, talk: 0.35},
};
export const Still: React.FC = () => {
  const n = useCurrentFrame(); const q = STILL[n] ?? {s: 0.5}, S = SHOTS[n - 1], fn = SHOT_FN[n]; if (!fn) return <AbsoluteFill />;
  const r = fn({f: Math.round(q.s * 30), t: 20 + n + q.s, s: q.s, u: q.s / S.d, d: S.d, w: () => 0, talk: q.talk ?? 0});
  return <AbsoluteFill style={{background: '#B3BDBE'}}><Stage cam={r.cam} light={r.light} look={r.look} mirror={r.mirror === undefined ? 0 : r.mirror}>{r.node}</Stage><Watermark />{S.il ? <LabelIL /> : null}{q.cap ? <Caption words={q.cap} active={q.a ?? 0} color={COLOR[S.who!]} low={S.low} /> : null}</AbsoluteFill>;
};
// Uji gerak satu shot: --props='{"n":63}'
export const ShotTest: React.FC<{n: number}> = ({n}) => {
  const f = useCurrentFrame(), S = SHOTS[n - 1], fn = SHOT_FN[n], s = f / 30; if (!fn) return <AbsoluteFill />; const r = fn({f, t: 20 + n + s, s, u: Math.min(1, s / S.d), d: S.d, w: () => 0, talk: 0});
  return <AbsoluteFill style={{background: '#B3BDBE'}}><Stage cam={r.cam} light={r.light} look={r.look} mirror={r.mirror === undefined ? 0 : r.mirror}>{r.node}</Stage><Watermark /></AbsoluteFill>;
};
