// Mesin adegan. Isi digambar di bidang karakter (kedalaman 1) memakai koordinat sudut 0..1080. Semua fungsi murni frame global f.
import React from 'react';
import {FlatCharacter} from '../components/FlatCharacter';
import {FlatFemale} from '../components/FlatFemale';
import {KIT} from '../components/PoseKit';
import {HeldFn, Joints, RigSlots} from '../components/rigCore';
import {Act, ISTRI, SUAMI, costume, fnPoses, poseIdx} from '../characterTrack';
import {Cam, Lyr, Pal} from '../backgrounds/kit';
import {TONE} from '../theme';
import {Phase} from '../timeline';
export type SetProps = {f: number; cam: Cam; p: Pal};
type Extra = (j: Joints, f: number, i: number) => RigSlots;
export type ActorProps = {id: string; f: number; x?: number; y: number; s?: number; flip?: boolean; extra?: Extra; o?: (f: number) => Record<string, number>; look?: (f: number) => [number, number]; shadow?: number; lit?: 1 | -1; layer?: 'under' | 'over'; noKit?: boolean; glow?: boolean; seed?: number; wind?: number; kitR?: React.ReactNode};
const build = (a: Act, pr: ActorProps) => (j: Joints, fr: number): RigSlots => {
  const i = poseIdx(a, fr), n = a.poses[i][1], t = fr - a.poses[i][0], k = a.k(fr, i), base = pr.noKit ? {} : KIT[n](j, t, k, pr.o?.(fr)), ex = pr.extra?.(j, fr, i) ?? {};
  const both = (p?: HeldFn, q?: HeldFn): HeldFn | undefined => p && q ? (z) => <>{p(z)}{q(z)}</> : p ?? q;
  return {...base, ...ex, front: both(base.front, ex.front), behind: both(base.behind, ex.behind), onBody: both(base.onBody, ex.onBody), handsTop: base.handsTop || ex.handsTop};
};
/** gerak badan sekunder: goyang berat badan + napas melar dari telapak kaki (duduk = separuh, di kasur = napas rig saja) */
const SIT = ['B4', 'C7', 'C9', 'D12', 'D15'], HOLD = ['A1', 'A2'];
const Alive: React.FC<{q: ActorProps; seed: number; children: React.ReactNode}> = ({q, seed, children}) => {
  if (q.layer) return <>{children}</>; const amp = SIT.includes(q.id) || HOLD.includes(q.id) ? 0.45 : 1, x = q.x ?? 540, y = q.y + 206 * (q.s ?? 1), f = q.f + seed * 23;
  const rot = (Math.sin(f * 0.062) * 0.95 + Math.sin(f * 0.147) * 0.4) * amp, sy = 1 + 0.011 * amp * Math.sin(f * 0.17);
  return <g transform={`translate(${x},${y}) rotate(${rot.toFixed(3)}) scale(${(2 - sy).toFixed(4)},${sy.toFixed(4)}) translate(${-x},${-y})`}>{children}</g>;
};
export const Man: React.FC<ActorProps> = (q) => { const a = SUAMI[q.id], t = TONE[q.id[0] as Phase]; return <Alive q={q} seed={q.seed ?? 2}><FlatCharacter f={q.f} x={q.x ?? 540} y={q.y} s={q.s ?? 1} flip={q.flip} poses={fnPoses(a)} k={a.k} expr={a.expr} cos={costume(q.f).m} rim={t.rim} glow={q.glow === false || q.layer ? undefined : t.glow} slots={build(a, q)} look={q.look} shadow={q.shadow ?? 1} lit={q.lit ?? 1} layer={q.layer} seed={q.seed ?? 2} /></Alive>; };
export const Wife: React.FC<ActorProps> = (q) => { const a = ISTRI[q.id], t = TONE[q.id[0] as Phase]; return <Alive q={q} seed={q.seed ?? 5}><FlatFemale f={q.f} x={q.x ?? 540} y={q.y} s={q.s ?? 1} flip={q.flip} poses={fnPoses(a, true)} k={a.k} expr={a.expr} cos={costume(q.f).f} rim={t.rim} glow={q.glow === false || q.layer ? undefined : t.glow} slots={build(a, q)} look={q.look} shadow={q.shadow ?? 1} lit={q.lit ?? 1} layer={q.layer} seed={q.seed ?? 5} wind={q.wind} /></Alive>; };
/** bidang karakter pada sudut z tempat itu */
export const Stage: React.FC<{cam: Cam; z: number; children: React.ReactNode}> = ({cam, z, children}) => <Lyr cam={cam} d={1}><g transform={`translate(${z - 540},0)`}>{children}</g></Lyr>;
/** muncul/hilang dengan pop: a masuk, b mulai keluar (6 frame) */
export const Pop: React.FC<{f: number; a: number; b?: number; x?: number; y?: number; s?: number; children: React.ReactNode}> = ({f, a, b = 1e9, x = 0, y = 0, s = 1, children}) => {
  if (f < a || f > b + 6) return null; const t = f - a, inn = t >= 9 ? 1 : t < 5 ? ((t + 1) / 5) * 1.15 : 1.15 - 0.15 * ((t - 4) / 5), out = f > b ? 1 - (f - b) / 6 : 1;
  return <g transform={`translate(${x},${y}) scale(${Math.max(0.001, inn * out * s)})`}>{children}</g>;
};
