// FASE 3 (beat 11-15): ujung jalan buntu, lampu jalan berkedip, aspal basah. Masuk MATCH CUT lampu dermaga → kepala lampu jalan (tilt turun).
// B11 papan "MASA DEPAN" panah berputar tanpa arah + peta kosong di tangan; B12 lampu berkedip sekali ("Oke"); B13 deretan gawang lari,
// lihat lalu balik badan malas (pan, kontras TURUN); B14 loading bohlam tak pernah selesai + sinyal lemot + siput (push-in); B15 "iya iya".
import React from 'react';
import {SectionDef} from './engine';
import {FLOOR, LAMP_BUNTU, PlaceBuntu, TONES, lampFlicker} from '../places/Places';
import {ill, man} from '../characterTrack';
import {BulbLoader, FutureSign, Hurdles, SlowSignal, Snail} from '../illustrations/dpIll';
import {B, W, cl, glide, prog} from './common';

const X = 430, S = 1.02;
export const F3_END = B(16);
const TURN = W(13, 'tantangan-tantangan') - 6;

export const F3: SectionDef = {
  id: 'f3', from: B(11), to: F3_END, tones: TONES.buntu,
  place: (tone, f) => <PlaceBuntu tone={tone} t={f} lamp={lampFlicker(f, [B(12) + 1])} />,
  cams: [
    {f: B(11), x: LAMP_BUNTU.head.x, y: LAMP_BUNTU.head.y + 8, z: 3.4, tone: 1, c: 1.1},     // close-up lampu jalan (match cut)
    {f: B(11) + 2, x: 540, y: 760, z: 1.02, dur: 24, ease: 'out', tone: 0, c: 1},          // tilt turun + pull-out
    {f: W(11, 'rencana') - 4, x: 690, y: 700, z: 1.28, dur: 22, tone: 1, c: 1.1},          // tilt naik ke papan MASA DEPAN
    {f: B(12) - 2, x: 520, y: 700, z: 1.12, dur: 12},                                        // B12 "oke" ke wajah
    {f: B(13), x: 600, y: 820, z: 1.16, dur: 30, tone: 3, c: 0.9},                         // B13 pan ke gawang, kontras turun
    {f: TURN, x: 520, y: 800, z: 1.06, dur: 24},
    {f: W(14, 'lemot') - 8, x: X + 20, y: 500, z: 1.42, dur: 22, tone: 2, c: 1.16},        // B14 push-in ke loading
    {f: B(15), x: X + 20, y: 560, z: 1.3, dur: 14},
  ],
  bgBlur: (_f, c) => cl((c.z - 1.35) / 1.0) * 5,
  els: [
    man('f3_m', B(11) + 8, F3_END, X,
      [[B(11), 'staring_at_blank_map'], [B(12) - 2, 'nodding_quick_ok'], [B(13) + 4, 'turning_away_from_hurdle'], [B(14) + 2, 'scratching_head_slow'], [B(15) - 2, 'nodding_twice_agree']],
      [[B(11), 'confused'], [B(12) - 2, 'agree_soft'], [B(13) + 4, 'bored'], [B(14) + 2, 'slow_loading'], [B(15) - 2, 'agree_soft']],
      {s: S, enter: 'glow', inDur: 14, exit: 'none', light: {x: -0.35, y: -0.92}, k: (f) => (f < TURN ? 0.2 : 0.4 + 0.6 * prog(f, TURN, TURN + 40))}),
    ill('f3_sign', B(11) + 10, B(13) + 6, 800, FLOOR, 1.0, (_t, _k, f) => <FutureSign t={f} spin={0.25 + 0.75 * prog(f, W(11, 'rencana') - 6, W(11, 'masa'))} />,
      {enter: 'rise', exit: 'fade', reflect: true}),
    ill('f3_hurd', B(13) - 2, B(14) + 10, 620, FLOOR - 30, 0.78, () => <Hurdles n={4} />, {enter: 'rise', exit: 'fade', reflect: true}),
    ill('f3_load', W(14, 'generasi-generasi') - 4, F3_END, X + 20, 300, 0.6, (_t, _k, f) => (
      <g><BulbLoader t={f} />
        {f >= W(14, 'berpikirnya') - 4 && <g transform="translate(210,-30) scale(0.6)" opacity={prog(f, W(14, 'berpikirnya') - 4, W(14, 'berpikirnya') + 6)}><SlowSignal t={f} /></g>}</g>
    ), {enter: 'pop', exit: 'none', layer: 3}),
    ill('f3_snail', W(14, 'lemot') - 4, F3_END, 0, FLOOR + 40, 0.7, (_t, _k, f) => (
      <g transform={`translate(${glide(W(14, 'lemot'), F3_END + 200, 190, 250)(f)},0)`}><Snail t={f} /></g>
    ), {enter: 'glow', exit: 'none', layer: 3}),
  ],
};
