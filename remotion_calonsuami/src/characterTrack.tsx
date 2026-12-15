// TRACK KARAKTER video "calon suami pecandu PMO": SUAMI (rig Character via LitCharacter, BAJU SELALU NAVY: 'batik' di lamaran, 'henley' di rumah),
// ISTRI (rig WifeCharacter via LitWifeCs, 'kebaya' di lamaran, 'home' di rumah), ilustrasi (karakter otak/amigdala/otak tengah & objek) dan set piece.
// Tiap segmen = satu elemen scene (masuk/keluar lewat engine) dengan pose/ekspresi (string atau keyframe [[frame, nilai], ...] frame GLOBAL),
// propK = progres aksi (fungsi frame global), lookAt dinamis, geser posisi (dx) dan cermin (flip). Karakter selalu hidup dari rig (napas, kedip, lirikan).
import React from 'react';
import {LitCharacter} from './components/Lit';
import {Expression, KF, Outfit, PoseName} from './components/Character';
import {LitWifeCs, WExpr, WOutfit, WPose} from './components/WifeCharacter';
import {ElDef, Enter, Exit} from './scenes/engine';
import {HZ} from './places/Places';

type Common = {s?: number; y?: number; halo?: string; haloAmt?: number; k?: (f: number) => number; enter?: Enter; exit?: Exit; inDur?: number; outDur?: number;
  noProps?: boolean; noFurn?: boolean; reflect?: boolean; layer?: number; flip?: boolean; dx?: (f: number) => number; dy?: (f: number) => number;
  look?: (f: number) => {x: number; y: number}; blink?: number; rim?: string; op?: (f: number) => number};

const wrap = (o: Common, f: number, node: React.ReactNode) => {
  const dx = o.dx ? o.dx(f) : 0, dy = o.dy ? o.dy(f) : 0, op = o.op ? o.op(f) : 1;
  return <g opacity={op} transform={`translate(${dx},${dy})${o.flip ? ' scale(-1,1)' : ''}`}>{node}</g>;
};
const base = (id: string, from: number, to: number, x: number, o: Common) => ({
  id, from, to, x, y: o.y ?? HZ, s: o.s ?? 0.95, enter: o.enter ?? ('glow' as Enter), exit: o.exit ?? ('fade' as Exit), reflect: o.reflect ?? true,
  layer: o.layer ?? 1, inDur: o.inDur ?? 12, outDur: o.outDur ?? 10,
});

// progres aksi: 0.001 (ancang-ancang, bukan default pose) -> 1 di antara frame a..b
export const act = (a: number, b: number, k0 = 0.001) => (f: number) => k0 + (1 - k0) * Math.max(0, Math.min(1, (f - a) / Math.max(1, b - a)));

export const man = (id: string, from: number, to: number, x: number, pose: KF<PoseName>, expr: KF<Expression>, o: Common & {outfit?: Outfit} = {}): ElDef => ({
  ...base(id, from, to, x, o),
  node: (_t, _k, f) => wrap(o, f,
    <LitCharacter id={id} x={0} y={0} scale={1} pose={pose} expression={expr} outfit={o.outfit ?? 'henley'} haloColor={o.halo ?? '#AFC4F0'} halo={o.haloAmt ?? 1}
      rimColor2={o.rim} propK={o.k ? o.k(f) : 0} noProps={o.noProps} noFurn={o.noFurn} phoneColor="#2A2436" lookAt={o.look ? o.look(f) : undefined} blinkSeed={o.blink ?? 3} />),
});

export const wife = (id: string, from: number, to: number, x: number, pose: KF<WPose>, expr: KF<WExpr>, o: Common & {outfit?: WOutfit} = {}): ElDef => ({
  ...base(id, from, to, x, o),
  node: (_t, _k, f) => wrap(o, f,
    <LitWifeCs id={id} x={0} y={0} scale={1} pose={pose} expression={expr} outfit={o.outfit ?? 'home'} haloColor={o.halo ?? '#FFC9A8'} halo={o.haloAmt ?? 1}
      rimColor2={o.rim} propK={o.k ? o.k(f) : 0} noProps={o.noProps} noFurn={o.noFurn} lookAt={o.look ? o.look(f) : undefined} blinkSeed={o.blink ?? 7} />),
});

// ilustrasi / objek (node menerima t lokal, k progres segmen, f global)
export const ill = (id: string, from: number, to: number, x: number, y: number, s: number, node: ElDef['node'],
  o: {enter?: Enter; exit?: Exit; glow?: string; glowR?: number; rise?: boolean; reflect?: boolean; layer?: number; rot?: number; inDur?: number; outDur?: number} = {}): ElDef => ({
  id, from, to, x, y, s, node, enter: o.enter ?? 'pop', exit: o.exit ?? 'fade', glow: o.glow, glowR: o.glowR, rise: o.rise, reflect: o.reflect, layer: o.layer ?? 2,
  rot: o.rot, inDur: o.inDur, outDur: o.outDur,
});

// set dressing yang menempel di tempat (meja dll.) tapi harus di DEPAN/BELAKANG karakter: tanpa animasi masuk/keluar
export const setPiece = (id: string, from: number, to: number, node: ElDef['node'], layer = 3, reflect = true): ElDef => ({
  id, from, to, x: 0, y: 0, s: 1, enter: 'none', exit: 'none', layer, reflect, node,
});
