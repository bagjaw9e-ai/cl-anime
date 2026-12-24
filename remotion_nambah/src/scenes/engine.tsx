// Mesin adegan: Set = {tempat + kamera + isi}. Isi digambar di bidang karakter (kedalaman 1). Semua murni fungsi frame global f.
import React from 'react';
import {FlatCharacter, Joints, RigSlots} from '../components/FlatCharacter';
import {KIT} from '../components/PoseKit';
import {ACT, RIM, fnPoses, poseIdx} from '../characterTrack';
import {Cam, Pal} from '../places/kit';
import {popS} from '../theme';

export type SetProps = {f: number; cam: Cam; p: Pal};
type ManProps = {id: string; f: number; x?: number; y: number; s?: number; flip?: boolean; o?: (f: number, i: number) => Record<string, number>; extra?: (j: Joints, f: number, i: number) => RigSlots; look?: (f: number) => [number, number]; shadow?: number; lit?: 1 | -1; xf?: number; seed?: number; noKit?: (f: number, i: number) => boolean};
/** karakter + props tangan otomatis (KIT per pose) + slot tambahan dari adegan */
export const Man: React.FC<ManProps> = ({id, f, x = 540, y, s = 1, flip, o, extra, look, shadow = 1, lit = 1, xf = 10, seed = 3, noKit}) => {
  const a = ACT[id], rm = RIM[id[0]];
  const slots = (j: Joints, fr: number): RigSlots => {
    const i = poseIdx(a, fr), n = a.poses[i][1], t = fr - a.poses[i][0], k = a.k(fr, i), base = noKit?.(fr, i) ? {} : KIT[n](j, t, k, o?.(fr, i)), ex = extra?.(j, fr, i) ?? {};
    const both = (p?: (q: Joints) => React.ReactNode, q?: (q: Joints) => React.ReactNode) => p && q ? (z: Joints) => <>{p(z)}{q(z)}</> : p ?? q;
    const inn = i > 0 && t < 14 ? popS(t - 3, 8) : 1, hold = (n: React.ReactNode) => n && inn !== 1 ? <g transform={`scale(${Math.max(0.001, inn)})`}>{n}</g> : n; // benda baru muncul di tangan setelah tangan hampir sampai
    return {...base, ...ex, heldL: hold(base.heldL), heldR: hold(base.heldR), front: both(base.front, ex.front), behind: both(base.behind, ex.behind), onBody: both(base.onBody, ex.onBody), handsTop: base.handsTop || ex.handsTop};
  };
  return <FlatCharacter f={f} x={x} y={y} s={s} flip={flip} poses={fnPoses(a)} k={a.k} expr={a.expr} rim={rm.rim} glow={rm.glow} slots={slots} look={look} shadow={shadow} lit={lit} xf={xf} seed={seed} />;
};
/** muncul/hilang dengan pop: t masuk, u keluar */
export const Pop: React.FC<{f: number; a: number; b?: number; x?: number; y?: number; s?: number; children: React.ReactNode}> = ({f, a, b = 1e9, x = 0, y = 0, s = 1, children}) => {
  if (f < a || f > b + 7) return null; const t = f - a, inn = t >= 9 ? 1 : t < 5 ? (t / 5) * 1.15 : 1.15 - 0.15 * ((t - 5) / 4), out = f > b ? 1 - (f - b) / 7 : 1;
  return <g transform={`translate(${x},${y}) scale(${Math.max(0.001, inn * out * s)})`}>{children}</g>;
};
