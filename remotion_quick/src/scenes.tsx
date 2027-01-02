// Tipe adegan + bantuan bersama.
import React from 'react';
import {Pal} from './theme';
import {ACT} from './characterTrack';
import {ActorProps, Her, Man} from './components/FlatCharacter';
import type {ForeK} from './components/dof';
import {FOOT} from './components/rig';
export type SP = {t: number; d: number; p: Pal};
export type Scene = {/** naikkan shot ini tambahan (px) */ up?: number; Sub: React.FC<SP>; /** di atas subjek tanpa rim (cahaya, benda depan redup) */ Over?: React.FC<SP>; spot?: [number, number, number?]; spotK?: number; spotC?: string; /** y lantai: nyalakan kolam cahaya + pantulan (hanya shot yang lantainya kelihatan dari samping) */ floor?: number; /** pengali blur tempat (1 = DOF normal, < 1 = tempat lebih kebaca) */ blur?: number; /** benda dekat kamera yang blur (null = tidak ada; kosong = otomatis, close-up tanpa) */ fg?: ForeK | null; fgSide?: 1 | -1; lit?: 1 | -1; /** tebal rim */ rw?: number};
export const Actor: React.FC<{n: number; t: number; d: number} & Partial<Omit<ActorProps, 't'>>> = ({n, t, d, ...r}) => { const a = ACT[n], Who = a.who === 'f' ? Her : Man, bl = d < 36 ? [] : d < 60 ? [Math.round(d * (n > 100 ? 0.5 : 0.74))] : [Math.round(d * (n > 100 ? 0.34 : 0.24)), Math.round(d * (n > 100 ? 0.7 : 0.8))]; return <Who t={t} blinks={bl} seed={n * 1.7} mess={a.mess} pose={a.pose(t, d)} expr={typeof a.expr === 'function' ? a.expr(t) : a.expr} {...r} />; };
/** tokoh setengah badan (di kasur/meja): posisi lewat titik pinggul */
export const Up: React.FC<{n: number; t: number; d: number; x: number; hy: number; s?: number} & Partial<Omit<ActorProps, 't' | 'x' | 'y' | 's'>>> = ({hy, s = 1, ...r}) => <Actor y={hy + FOOT * s} s={s} noLegs {...r} />;
