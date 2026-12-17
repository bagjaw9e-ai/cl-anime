// ONE SHOT · ZOOM IN (beat 1A, frame 0 → IN_END): warung kopi tenda, seruput kopi → HP rendah di bawah meja menyala pink 18+.
// Counter LED "JAM NONTON" di meja samping gelas terus naik. Kamera zoom KONSTAN 1 → 2,5x ke HP, tone kuning hangat → merah keunguan + kontras naik.
import React from 'react';
import {linPath} from '../cameraTrack';
import {ElDef} from './engine';
import {ill, setPiece} from '../characterTrack';
import {FLOOR, TABLE_W} from '../places/Places';
import {LedCounter} from '../components/LedCounter';
import {CoffeeGlass, WoodBench} from '../components/DopaminProps';
import {IN_END_F} from '../timeline';
import {W, pad, prog} from './common';

export const IN_END = IN_END_F;                 // "melakukan" ke-2: frame terakhir zoom in = IN_END-1, zoom out mulai IN_END
export const MAN_X = 400, MAN_S = 1.05;
export const PHONE_AT = {x: 418, y: 988};       // posisi HP rendah di dunia (pose holding_phone_low_under_table)
export const PHONE_F = W(1, 'banyak') + 14;     // seruput -> HP dikeluarkan
export const LED_AT = {x: TABLE_W.x0 + 170, y: TABLE_W.top - 6};
// menit nonton naik makin cepat sepanjang ONE SHOT (format JJ:MM)
export const watchMin = (f: number) => Math.round(Math.pow(prog(f, 10, IN_END + 40), 1.35) * 418);
export const hhmm = (m: number) => `${pad(Math.floor(m / 60), 2)}:${pad(m % 60, 2)}`;

export const IN_CAMS = linPath(0, IN_END, [
  [0, 520, 830, 1.1, 0, 1.0],
  [0.4, 500, 860, 1.45, 1, 1.07],
  [1, PHONE_AT.x, PHONE_AT.y, 2.5, 2, 1.18],
]);

export const IN_ELS: ElDef[] = [
  setPiece('one_bench', 0, 9999, () => <g transform={`translate(${MAN_X},${FLOOR}) scale(${MAN_S})`}><WoodBench w={430} /></g>, 1, true),
  // gelas di meja setelah HP dikeluarkan (uap tipis menghilang saat zoom out = kopi dingin)
  setPiece('one_glass', PHONE_F, 9999, (_t, _k, f) => (
    <g transform={`translate(${TABLE_W.x0 + 70},${TABLE_W.top})`}><CoffeeGlass t={f} s={1.25} cold={f > IN_END + 20} level={0.62} /></g>
  ), 3),
  ill('one_led', 6, 9999, LED_AT.x, LED_AT.y, 0.5, (_t, _k, f) => (
    <g transform="translate(0,-90)"><LedCounter text={hhmm(watchMin(f))} h={110} label="JAM NONTON" /></g>
  ), {enter: 'glow', exit: 'none', inDur: 14}),
];
