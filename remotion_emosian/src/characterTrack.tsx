// TRACK KARAKTER PRIA (satu-satunya karakter di video): tiap segmen = pose BARU + ekspresi (string atau keyframe per kata),
// dibungkus jadi elemen scene. Karakter selalu hidup (napas, weight shift, kedip, lirikan, gerak sekunder pose) dari rig.
import React from 'react';
import {LitCharacter} from './components/Lit';
import {Expression, KF, PoseName} from './components/Character';
import {ElDef, Enter, Exit} from './scenes/engine';
import {HZ} from './places/Places';

export type CharSeg = {id: string; from: number; to: number; x: number; pose: KF<PoseName>; expr: KF<Expression>; s?: number; y?: number; halo?: string;
  propK?: (k: number, f: number) => number; enter?: Enter; exit?: Exit; noProps?: boolean; reflect?: boolean; layer?: number; phone?: string};

export const charEl = (c: CharSeg): ElDef => ({
  id: c.id, from: c.from, to: c.to, x: c.x, y: c.y ?? HZ, s: c.s ?? 0.95, enter: c.enter ?? 'glow', exit: c.exit ?? 'fade', reflect: c.reflect ?? true, layer: c.layer ?? 1,
  inDur: 12, outDur: 10,
  node: (_t, k, f) => (
    <LitCharacter id={c.id} x={0} y={0} scale={1} pose={c.pose} expression={c.expr} outfit="homewear" haloColor={c.halo ?? '#9FB4E0'}
      propK={c.propK ? c.propK(k, f) : 0} noProps={c.noProps} phoneColor={c.phone ?? '#FF5FA2'} />
  ),
});
