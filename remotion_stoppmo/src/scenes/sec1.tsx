// BEAT 6-7 · "RAHASIA DIBONGKAR" — ruang kerja/studio kecil gelap (ungu-teal), lantai mengkilap.
import React from 'react';
import {SectionDef} from './engine';
import {be, bf, prog, smooth, wf} from './common';
import {charEl} from '../characterTrack';
import {PlaceDarkStudio, TONES} from '../places/Places';
import {SecretLaptop} from '../illustrations/promoIll';
import {PlayerMockup} from '../assets/mockups';

const S0 = bf(6), S1E = be(7);
const LAP = {x: 430 + 310 * 0.98, y: 1250 - 262 * 0.98 - 75}; // layar laptop pose opening_laptop_reveal (dunia)
export const SEC1: SectionDef = {
  id: 'S1', from: S0, to: S1E, tones: TONES.studio, spot: '#6FE0D0',
  place: (tone, f) => <PlaceDarkStudio tone={tone} t={f} />,
  cams: [
    // 6: pull-out dari grafik (match cut) -> reveal laptop -> zoom ke layar
    {f: S0, x: LAP.x, y: LAP.y, z: 1.9, tone: 2}, {f: S0 + 1, x: 560, y: 930, z: 1.0, dur: 12, tone: 0},
    {f: wf(6, 'rahasianya') + 4, x: LAP.x - 10, y: LAP.y + 10, z: 2.7, dur: 11},
    // 7: kartu pemutar video, punch-in ke tombol SKIP INTRO
    {f: bf(7) - 4, x: 560, y: 880, z: 1.05, dur: 8, tone: 0}, {f: wf(7, 'basa-basi'), x: 740, y: 960, z: 1.45, dur: 8, ease: 'snap'},
  ],
  shakes: [[wf(7, 'basa-basi') + 2, 6, 5]],
  els: [
    charEl({id: 's6', from: S0 - 2, to: bf(7) - 4, x: 430, s: 0.98, enter: 'glow', halo: '#6FE0D0', pose: 'opening_laptop_reveal', expr: 'confident',
      propK: (_k, f) => 0.05 + 0.95 * smooth(prog(f, S0, S0 + 16))}),
    {id: 'lap6', from: wf(6, 'rahasianya') + 8, to: bf(7) - 4, x: LAP.x, y: LAP.y, s: 0.36, enter: 'glow', inDur: 8, layer: 3,
      node: (_t, _k, f) => <SecretLaptop t={f} k={0.22 + 0.78 * prog(f, wf(6, 'udah'), be(6) - 6)} />},
    charEl({id: 's7', from: bf(7) - 4, to: S1E + 12, x: 230, s: 0.85, enter: 'glow', halo: '#6FB4FF', pose: 'tapping_skip', expr: 'smirk', propK: () => 0.6}),
    {id: 'play7', from: bf(7) - 4, to: S1E + 12, x: 600, y: 880, s: 0.95, enter: 'slide', inDur: 8, exit: 'none', layer: 3,
      node: (_t, _k, f) => <PlayerMockup t={f} k={prog(f, bf(7), S1E + 4)} />},
  ],
};
