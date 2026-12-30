// Tipe adegan + bantuan bersama.
import React from 'react';
import {Pal} from './theme';
import {ACT} from './characterTrack';
import {ActorProps, Man} from './components/FlatCharacter';
export type SP = {t: number; d: number; p: Pal};
export type Scene = {Sub: React.FC<SP>; /** di atas subjek tanpa rim (cahaya, benda depan redup) */ Over?: React.FC<SP>; spot?: [number, number, number?]; spotK?: number; noReflect?: boolean; sat?: (t: number) => number};
export const Actor: React.FC<{n: number; t: number; d: number} & Partial<Omit<ActorProps, 't'>>> = ({n, t, d, ...r}) => { const a = ACT[n]; const bl = d < 36 ? [] : d < 60 ? [Math.round(d * 0.74)] : [Math.round(d * 0.24), Math.round(d * 0.8)]; return <Man t={t} blinks={bl} seed={n * 1.7} pose={a.pose(t, d)} expr={typeof a.expr === 'function' ? a.expr(t) : a.expr} {...r} />; };
