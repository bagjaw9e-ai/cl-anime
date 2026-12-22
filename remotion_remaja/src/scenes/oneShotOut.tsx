// ONE SHOT · ZOOM OUT (beat 2, IN_END → beat 3) KONTINU tanpa transisi: frame pertama = close-up otak retak (2,5x) → 1x.
// Pantulannya di cermin cembung rapi & otaknya utuh, padahal otak di tangan sudah retak. LED tahun 2015 → 2025. Merah keunguan → biru dingin.
import React from 'react';
import {linPath} from '../cameraTrack';
import {ElDef} from './engine';
import {setPiece} from '../characterTrack';
import {LED_G} from '../places/Places';
import {TubeLed} from '../components/TubeLed';
import {B, W, lerp, prog} from './common';
import {BRAIN_AT, IN_END} from './oneShotIn';

export const OUT_END = B(3);
export const MIRROR_F = IN_END + 10; // mulai menatap cermin
export const OUT_CAMS = linPath(IN_END, OUT_END, [
  [0, BRAIN_AT.x, BRAIN_AT.y, 2.5, 1, 1.2], [0.5, 608, 784, 1.58, 2, 1.12], [1, 540, 800, 1, 2, 1.04],
]).slice(1);
const year = (f: number) => String(Math.round(lerp(2015, 2025, prog(f, W(2, 'kelihatan'), W(2, 'kemudian')))));
export const OUT_ELS: ElDef[] = [
  setPiece('one_year', IN_END, 9999, (_t, _k, f) => <g transform={`translate(${LED_G.x},${LED_G.y}) scale(0.74)`}><TubeLed text={year(f)} h={62} label="TAHUN" /></g>, 1),
];
