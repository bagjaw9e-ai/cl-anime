// TRANSISI: HOOK = hard cut + snap/whip + glitch singkat; ONE SHOT tanpa cut; transisi BESAR hanya di pergantian fase
// (fly-through, top-down, fly-up + sparkle) dengan motion blur + CA glitch; efek di dalam beat (glitch hologram, glitch emas RESET).
import {B, W} from './scenes/common';

export type TrKind = 'cut' | 'fly' | 'topdown' | 'flyup' | 'glitch' | 'gold';
export type Tr = {f: number; kind: TrKind; exit?: number; enter?: number};
export const TRANS: Tr[] = [
  {f: B(2), kind: 'cut'}, {f: B(3), kind: 'cut'},
  {f: B(5), kind: 'fly', exit: 8, enter: 16},
  {f: B(13), kind: 'topdown', exit: 8, enter: 18},
  {f: B(21), kind: 'fly', exit: 8, enter: 14},
  {f: B(29), kind: 'topdown', exit: 8, enter: 20},
  {f: B(34), kind: 'fly', exit: 8, enter: 16},
  {f: B(39), kind: 'flyup', exit: 8, enter: 24},
  {f: W(24, 'ilusi'), kind: 'glitch'},
  {f: B(40, 6), kind: 'gold'},
];

export type Fx = {blur: number; ca: number; glitch: number; flash: number; tint: string; sparkle: number};
export const fxAt = (f: number): Fx => {
  const out: Fx = {blur: 0, ca: 0, glitch: -1, flash: 0, tint: '#FFFFFF', sparkle: -1};
  for (const t of TRANS) {
    const d = f - t.f;
    if (t.kind === 'cut') {
      if (d >= -1 && d < 3) out.blur = Math.max(out.blur, 7 * (1 - Math.abs(d) / 3));
      if (d >= 0 && d < 4) { out.ca = Math.max(out.ca, 1 - d / 4); out.glitch = d; }
    } else if (t.kind === 'glitch' || t.kind === 'gold') {
      if (d >= 0 && d < 6) { out.ca = Math.max(out.ca, 1 - d / 6); out.glitch = d; }
      if (t.kind === 'gold' && d >= 0 && d < 10) { out.flash = Math.max(out.flash, 0.6 * (1 - d / 10)); out.tint = '#FFD36B'; }
    } else {
      const ex = t.exit ?? 8, en = t.enter ?? 14;
      if (d >= -ex && d < 0) out.blur = Math.max(out.blur, 16 * Math.pow((d + ex) / ex, 2));
      if (d >= 0 && d < en) out.blur = Math.max(out.blur, 16 * Math.pow(1 - d / en, 2));
      if (d >= -2 && d < 6) out.ca = Math.max(out.ca, 1 - Math.abs(d) / 6);
      if (d >= 0 && d < 4) out.glitch = d;
      if (t.kind === 'flyup' && d >= 0 && d < 12) out.flash = Math.max(out.flash, 0.9 * (1 - d / 12));
      if (t.kind === 'flyup' && d >= 6 && d < 30) out.sparkle = d - 6;
    }
  }
  return out;
};
