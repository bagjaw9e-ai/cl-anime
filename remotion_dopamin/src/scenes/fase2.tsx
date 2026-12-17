// FASE 2 (beat 6-10): dermaga kayu di pinggir danau malam (masuk FADE LEWAT GELAP). Satu lampu tiang = indikator energi yang meredup.
// B6 lemas di bangku + HP mati di sampingnya, lampu turun setengah; B7 "hmm" riak kecil; B8 lampu makin redup + kabut tipis, menguap;
// B9 otak spons kepenuhan (berat, menetes, melorot) + untai lampu sambungan pikiran putus di tengah lalu padam, push-in biru gelap;
// B10 LED kosong berkedip "?" → kamera dorong ke lampu dermaga = MATCH CUT ke lampu jalan buntu.
import React from 'react';
import {SectionDef} from './engine';
import {FLOOR, LAMP_DOCK, PlaceDermaga, TONES} from '../places/Places';
import {ill, man, setPiece} from '../characterTrack';
import {LyingPhone, Ripples, ThoughtLights} from '../illustrations/dpIll';
import {SpongeBrain} from '../components/BrainIllustration';
import {LedCounter} from '../components/LedCounter';
import {WoodBench} from '../components/DopaminProps';
import {B, W, blinkOn, prog, sm, cl} from './common';

const X = 460, S = 1.0;
export const F2_END = B(11);
const lamp = (f: number) => 1 - 0.5 * sm(prog(f, W(6, 'onani') - 10, W(6, 'lemes') + 10)) - 0.2 * sm(prog(f, B(8), W(8, 'tidur'))) + 0.7 * sm(prog(f, F2_END - 14, F2_END));
const BR = W(9, 'otak') - 2;

export const F2: SectionDef = {
  id: 'f2', from: B(6), to: F2_END, tones: TONES.dermaga,
  place: (tone, f) => <PlaceDermaga tone={tone} t={f} lamp={lamp(f)} mist={sm(prog(f, B(8), B(9) + 30))} />,
  cams: [
    {f: B(6), x: 560, y: 760, z: 1.0},
    {f: B(6) + 4, x: 520, y: 840, z: 1.12, dur: 60, tone: 1},                 // dorong pelan ke karakter lemas
    {f: B(7) - 2, x: 360, y: 880, z: 1.22, dur: 12, tone: 3, c: 1.08},          // B7 geser kecil ke riak
    {f: B(8), x: 540, y: 700, z: 1.06, dur: 30},                               // B8 tilt pelan
    {f: BR, x: X, y: 560, z: 1.5, dur: 24, tone: 2, c: 1.2},                   // B9 push-in biru gelap ke otak
    {f: W(9, 'sambungan') - 6, x: X, y: 470, z: 1.7, dur: 20, tone: 2, c: 1.24}, // ke untai lampu yang putus
    {f: B(10), x: 540, y: 790, z: 1.0, dur: 14},                               // B10 lebar: LED "?"
    {f: F2_END - 14, x: LAMP_DOCK.x, y: LAMP_DOCK.y, z: 3.4, dur: 14, tone: 3, c: 1.12}, // dorong ke lampu → match cut
  ],
  bgBlur: (_f, c) => cl((c.z - 1.35) / 1.0) * 5,
  els: [
    setPiece('f2_bench', B(6), F2_END, (_t, _k, f) => (
      <g><g transform={`translate(${X},${FLOOR}) scale(${S})`}><WoodBench w={440} wet /></g>
        <g transform={`translate(${X + 160},${FLOOR - 142})`}><LyingPhone on={0.04 * (Math.sin(f * 0.2) > 0.95 ? 1 : 0)} /></g></g>
    ), 1, true),
    man('f2_m', B(6), F2_END, X,
      [[B(6), 'sitting_slumped_on_wooden_bench'], [B(7) - 4, 'chin_on_fist_listening'], [B(8) - 2, 'yawning_stretching_on_dock'], [BR - 4, 'holding_head_heavy'], [B(10) - 2, 'shrugging_asking_result']],
      [[B(6), 'heavy_limp'], [B(7) - 4, 'focused'], [B(8) - 2, 'sleepy'], [BR - 4, 'heavy_limp'], [B(10) - 2, 'puzzled_what']],
      {s: S, enter: 'none', exit: 'none', noFurn: true, light: {x: 0.6, y: -0.8}}),
    ill('f2_rip', B(7) - 4, B(8) + 20, 250, 935, 1.0, (t) => <Ripples t={t} n={3} w={150} />, {enter: 'glow', exit: 'fade', layer: 0}),
    ill('f2_brain', BR, B(10) + 4, X, 380, 0.44, (_t, _k, f) => (
      <SpongeBrain t={f} wet={1} droop={sm(prog(f, W(9, 'kepenuhan'), W(9, 'lemes') + 4))} drip={1} />
    ), {enter: 'drop', exit: 'fade', layer: 3}),
    ill('f2_lights', W(9, 'lemes') - 4, B(10) + 4, X, 250, 0.7, (_t, _k, f) => (
      <ThoughtLights t={f} brk={prog(f, W(9, 'sambungan') - 2, W(9, 'itu') + 12)} />
    ), {enter: 'glow', exit: 'fade', layer: 3}),
    ill('f2_led', B(10) - 2, F2_END, 750, 860, 0.72, (_t, _k, f) => (
      <LedCounter text="?" h={120} label="HASIL" on={blinkOn(f, B(10) + 6, 12, 0.12)} />
    ), {enter: 'pop', exit: 'none', layer: 3}),
  ],
};
