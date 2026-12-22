// ONE SHOT · ZOOM IN (beat 1, frame 0 → IN_END): tikungan gang, satu lampu. Dia menatap foto lama masa remajanya (HP pink 18+ di foto) dan otak bercahaya
// yang makin retak. LED umur di tiang 15 → 16 → 17. Kamera zoom KONSTAN 1 → 2,5x ke otak; oranye hangat → merah keunguan + kontras naik.
import React from 'react';
import {CamState, linPath} from '../cameraTrack';
import {ElDef} from './engine';
import {setPiece} from '../characterTrack';
import {LED_G} from '../places/Places';
import {TubeLed} from '../components/TubeLed';
import {Glow} from '../components/Night';
import {IN_END_F} from '../timeline';
import {W, prog, sm} from './common';

export const IN_END = IN_END_F;
export const MAN_X = 580, MAN_S = 1.04;
export const BRAIN_AT = {x: 676, y: 768};  // otak di telapak kiri (dunia)
export const LOOK_F = W(1, 'onani') - 4;   // foto turun → menatap otak
export const crackIn = (f: number) => 0.001 + 0.999 * sm(prog(f, 26, IN_END - 6));
export const IN_CAMS = linPath(0, IN_END, [
  [0, 540, 800, 1, 0, 1], [0.5, 608, 784, 1.58, 0, 1.06], [1, BRAIN_AT.x, BRAIN_AT.y, 2.5, 1, 1.2],
]);
const age = (f: number) => (f < 42 ? '15' : f < 88 ? '16' : '17');
export const IN_ELS: ElDef[] = [
  setPiece('one_age', 0, IN_END, (_t, _k, f) => <g transform={`translate(${LED_G.x},${LED_G.y}) scale(0.9)`}><TubeLed text={age(f)} h={62} label="UMUR" on={[42, 88].some((a) => f >= a && f < a + 3) ? 0.25 : 1} /></g>, 1),
];
// latar depan blur saat wide (tepi genangan + daun gelap), hilang saat kamera maju
export const fgIn = (f: number, _c: CamState) => { const o = 1 - prog(f, 8, 70), d = prog(f, 0, 70) * 160; return o <= 0 ? null : (
  <g opacity={o}><Glow x={250 - d} y={1760 + d} rx={560} ry={170} color="#C97A3A" op={0.55} /><Glow x={860 + d} y={1840 + d} rx={420} ry={120} color="#FFB45E" op={0.4} /><Glow x={-20 - d} y={1240 + d * 0.4} rx={150} ry={430} color="#020306" op={0.95} /><Glow x={1110 + d} y={1300 + d * 0.4} rx={140} ry={460} color="#020306" op={0.95} /></g>); };
