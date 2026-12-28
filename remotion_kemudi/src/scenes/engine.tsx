// Mesin adegan. Isi digambar di bidang karakter (kedalaman 1) memakai koordinat sudut 0..1080. Semua fungsi murni frame global f.
import React from 'react';
import {FlatCharacter} from '../components/FlatCharacter';
import {FlatFemale} from '../components/FlatFemale';
import {KIT} from '../components/PoseKit';
import type {HeldFn, Joints, RigSlots} from '../components/rigCore';
import {Act, ISTRI, SUAMI, costume, fnPoses, poseIdx} from '../characterTrack';
import {Cam, FOOT, Lyr, Pal} from '../backgrounds/kit';
import {TONE, popS} from '../theme';
import type {Phase} from '../timeline';
export type SetProps = {f: number; cam: Cam; p: Pal};
type Extra = (j: Joints, f: number, i: number) => RigSlots;
export type ActorProps = {id: string; f: number; x?: number; y?: number; s?: number; flip?: boolean; extra?: Extra; o?: (f: number) => Record<string, number>; look?: (f: number) => [number, number]; shadow?: number; lit?: 1 | -1; noKit?: boolean; glow?: boolean; seed?: number; wind?: number; sock?: boolean; bare?: boolean; still?: boolean; sil?: string; calm?: number};
/** y pinggul supaya telapak tepat di garis lantai */
export const gy = (s: number, foot = FOOT) => foot - 206 * s;
const build = (a: Act, q: ActorProps) => (j: Joints, fr: number): RigSlots => {
  const i = poseIdx(a, fr), n = a.poses[i][1], t = fr - a.poses[i][0], k = a.k(fr, i), base = q.noKit ? {} : KIT[n](j, t, k, q.o?.(fr)), ex = q.extra?.(j, fr, i) ?? {};
  const both = (u?: HeldFn, v?: HeldFn): HeldFn | undefined => u && v ? (z) => <>{u(z)}{v(z)}</> : u ?? v;
  return {...base, ...ex, front: both(base.front, ex.front), behind: both(base.behind, ex.behind), onBody: both(ex.onBody, base.onBody), handsTop: base.handsTop || ex.handsTop};
};
/** gerak badan sekunder: goyang berat badan + napas melar dari telapak kaki (calm < 1 = duduk/rebah/menempel) */
const Breathe: React.FC<{q: ActorProps; y: number; seed: number; children: React.ReactNode}> = ({q, y, seed, children}) => {
  const a = q.calm ?? 1; if (!a) return <>{children}</>; const x = q.x ?? 540, by = y + 206 * (q.s ?? 1), f = q.f + seed * 23, rot = (Math.sin(f * 0.059) * 0.9 + Math.sin(f * 0.143) * 0.4) * a, sy = 1 + 0.011 * a * Math.sin(f * 0.165);
  return <g transform={`translate(${x},${by}) rotate(${rot.toFixed(3)}) scale(${(2 - sy).toFixed(4)},${sy.toFixed(4)}) translate(${-x},${-by})`}>{children}</g>;
};
export const Man: React.FC<ActorProps> = (q) => { const a = SUAMI[q.id], t = TONE[q.id[0] as Phase], s = q.s ?? 1, y = q.y ?? gy(s), sd = q.seed ?? 2; return <Breathe q={q} y={y} seed={sd}><FlatCharacter f={q.f} x={q.x ?? 540} y={y} s={s} flip={q.flip} poses={fnPoses(a)} k={a.k} expr={a.expr} cos={costume(q.f).m} rim={t.rim} glow={q.glow === false ? undefined : t.glow} slots={build(a, q)} look={q.look} shadow={q.shadow ?? 1} lit={q.lit ?? 1} seed={sd} sock={q.sock} sil={q.sil} /></Breathe>; };
export const Wife: React.FC<ActorProps> = (q) => { const a = ISTRI[q.id], t = TONE[q.id[0] as Phase], s = q.s ?? 1, y = q.y ?? gy(s), sd = q.seed ?? 5; return <Breathe q={q} y={y} seed={sd}><FlatFemale f={q.f} x={q.x ?? 540} y={y} s={s} flip={q.flip} poses={fnPoses(a, true)} k={a.k} expr={a.expr} cos={costume(q.f).f} rim={t.rim} glow={q.glow === false ? undefined : t.glow} slots={build(a, q)} look={q.look} shadow={q.shadow ?? 1} lit={q.lit ?? 1} seed={sd} wind={q.wind} bare={q.bare} still={q.still} sil={q.sil} /></Breathe>; };
/** bidang karakter pada sudut z tempat itu */
export const Stage: React.FC<{cam: Cam; z: number; children: React.ReactNode}> = ({cam, z, children}) => <Lyr cam={cam} d={1}><g transform={`translate(${z - 540},0)`}>{children}</g></Lyr>;
/** pop masuk di frame a, keluar mengecil di frame b */
export const Pop: React.FC<{f: number; a: number; b?: number; x?: number; y?: number; s?: number; children: React.ReactNode}> = ({f, a, b = 1e9, x = 0, y = 0, s = 1, children}) => { if (f < a || f > b + 6) return null; const k = popS(f - a + 1, 8) * (f > b ? 1 - (f - b) / 6 : 1); return <g transform={`translate(${x},${y}) scale(${Math.max(0.001, k * s)})`}>{children}</g>; };
/** furnitur dalam koordinat rig (origin pinggul) ditaruh di sudut */
export const Rig0: React.FC<{x: number; s: number; y?: number; children: React.ReactNode}> = ({x, s, y, children}) => <g transform={`translate(${x},${y ?? gy(s)}) scale(${s})`}>{children}</g>;
