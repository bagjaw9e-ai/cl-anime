// TRACK KARAKTER video "sejak remaja": HANYA pria (rig Character, outfit 'rollshirt' kemeja navy #1F2747 lengan digulung, SILUET TERSOROT + rim oranye via SilMan).
// Tiap segmen = satu elemen scene dengan pose/ekspresi (string atau keyframe [[frame, nilai], ...] frame GLOBAL), propK = progres aksi (fungsi frame),
// arah cahaya (light) per tempat, geser posisi (dx) dan cermin (flip). Karakter selalu hidup dari rig (napas, kedip, lirikan, weight shift).
import React from 'react';
import {Expression, KF, PoseName} from './components/Character';
import {SIL_LIT, SilMan} from './components/Night';
import {ElDef, Enter, Exit} from './scenes/engine';
import {FLOOR} from './places/Places';

export type ManOpts = {s?: number; y?: number; k?: (f: number) => number; enter?: Enter; exit?: Exit; inDur?: number; outDur?: number;
  noProps?: boolean; noFurn?: boolean; reflect?: boolean; layer?: number; flip?: boolean; dx?: (f: number) => number; dy?: (f: number) => number;
  look?: (f: number) => {x: number; y: number}; blink?: number; light?: {x: number; y: number}; rim?: string; cold?: string; sil?: number; lit?: number;
  op?: (f: number) => number; silF?: (f: number) => number; rimF?: (f: number) => string};

// progres aksi: k0 (ancang-ancang) -> 1 di antara frame a..b
export const act = (a: number, b: number, k0 = 0.001) => (f: number) => k0 + (1 - k0) * Math.max(0, Math.min(1, (f - a) / Math.max(1, b - a)));

// propK terakhir pose sebelumnya selama crossfade antar pose (nilai k tepat sebelum keyframe pose sekarang) → gerak khas pose lama tidak meloncat
const prevK = (pose: unknown, k: ((f: number) => number) | undefined, f: number) => {
  if (!k || !Array.isArray(pose)) return undefined;
  const at = (pose as Array<[number, string]>).reduce((m, [a]) => (a <= f ? a : m), -1);
  return at > 0 && f - at < 12 ? k(at - 1) : undefined;
};
export const man = (id: string, from: number, to: number, x: number, pose: KF<PoseName>, expr: KF<Expression>, o: ManOpts = {}): ElDef => ({
  id, from, to, x, y: o.y ?? FLOOR, s: o.s ?? 1, enter: o.enter ?? 'glow', exit: o.exit ?? 'fade', reflect: o.reflect ?? true,
  layer: o.layer ?? 2, inDur: o.inDur ?? 12, outDur: o.outDur ?? 10,
  node: (_t, _k, f) => {
    const dx = o.dx ? o.dx(f) : 0, dy = o.dy ? o.dy(f) : 0, op = o.op ? o.op(f) : 1;
    return (
      <g opacity={op} transform={`translate(${dx},${dy})${o.flip ? ' scale(-1,1)' : ''}`}>
        <SilMan id={id} x={0} y={0} scale={1} pose={pose} expression={expr} propK={o.k ? o.k(f) : 0} propKPrev={prevK(pose, o.k, f)} noProps={o.noProps} noFurn={o.noFurn}
          lookAt={o.look ? o.look(f) : undefined} blinkSeed={o.blink ?? 3} light={o.light ?? {x: 0.2, y: -0.98}} silRim={o.rimF ? o.rimF(f) : o.rim ?? '#FF9A4A'}
          silCold={o.cold ?? '#7FB2FF'} sil={o.silF ? o.silF(f) : o.sil ?? SIL_LIT} silLit={o.lit ?? 1} phoneColor="#20232E" />
      </g>
    );
  },
});

// ilustrasi / objek (node menerima t lokal, k progres segmen, f global)
export const ill = (id: string, from: number, to: number, x: number, y: number, s: number, node: ElDef['node'],
  o: {enter?: Enter; exit?: Exit; reflect?: boolean; layer?: number; rot?: number; inDur?: number; outDur?: number; count?: boolean} = {}): ElDef => ({
  id, from, to, x, y, s, node, enter: o.enter ?? 'glow', exit: o.exit ?? 'fade', reflect: o.reflect ?? false, layer: o.layer ?? 3,
  rot: o.rot, inDur: o.inDur, outDur: o.outDur, count: o.count,
});

// set dressing yang menempel di tempat tapi harus di depan/belakang karakter: tanpa animasi masuk/keluar, tidak dihitung elemen
export const setPiece = (id: string, from: number, to: number, node: ElDef['node'], layer = 1, reflect = false): ElDef => ({
  id, from, to, x: 0, y: 0, s: 1, enter: 'none', exit: 'none', layer, reflect, node, count: false,
});
