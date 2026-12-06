// ONE SHOT (beat 5, "Pakai metode ilmiah lewat konsep neuroplasticity."): meja belajar malam, lampu meja hangat. Kamera wide lalu zoom PELAN
// konstan 1x -> 2,5x (3 key linier di jalur log) ke buku catatan grafik progres. Aset muncul satu-satu (papan rencana harian, stopwatch,
// gelas air, buku grafik naik) — maks 3 elemen bareng. Tone kuning hangat -> teal lembut + kontras naik + grain naik. TANPA cut, TANPA otak.
import React from 'react';
import {SectionDef} from './engine';
import {be, bf, prog, smooth, wf} from './common';
import {charEl} from '../characterTrack';
import {PlaceStudyDesk, TONES} from '../places/Places';
import {DayPlanBoard, ProgressNotebook, StopwatchTd, WaterGlass} from '../illustrations/promoIll';

const O0 = bf(5), O1 = be(5), OM = Math.round((O0 + O1) / 2);
// buku catatan grafik progres berdiri di meja kanan (target akhir zoom)
const NB = {x: 800, y: 960};
export const ONESHOT: SectionDef = {
  id: 'ONE', from: O0, to: O1, tones: TONES.study, spot: '#FFD27A',
  place: (tone, f) => <PlaceStudyDesk tone={tone} t={f} />,
  grain: (f) => 0.04 + prog(f, O0, O1) * 0.08,
  cams: [
    {f: O0, x: 560, y: 920, z: 1.0, tone: 0},
    {f: O0 + 1, x: (560 + NB.x) / 2, y: (920 + NB.y) / 2, z: Math.sqrt(2.5), dur: OM - O0, ease: 'lin', tone: 1},
    {f: OM + 1, x: NB.x, y: NB.y, z: 2.5, dur: O1 - OM, ease: 'lin', tone: 2},
  ],
  els: [
    charEl({id: 'o5', from: O0 - 2, to: wf(5, 'neuroplasticity') - 2, x: 520, s: 0.95, enter: 'none', exit: 'fade', halo: '#FFD27A', pose: 'writing_in_notebook', expr: 'focused',
      propK: (_k, f) => 0.2 + 0.7 * prog(f, O0, O1)}),
    {id: 'board5', from: wf(5, 'metode') - 4, to: wf(5, 'lewat') - 6, x: 870, y: 640, s: 0.5, enter: 'tape', exit: 'fade', layer: 0,
      node: (_t, _k, f) => <DayPlanBoard t={f} k={0.2 + 0.6 * prog(f, wf(5, 'metode'), wf(5, 'lewat'))} />},
    {id: 'watch5', from: wf(5, 'ilmiah') - 4, to: wf(5, 'konsep') + 6, x: 900, y: 1010, s: 0.3, enter: 'pop', exit: 'fade', reflect: true, layer: 2, glow: '#FFB648', glowR: 260, rise: false,
      node: (_t, _k, f) => <StopwatchTd t={f} t0={wf(5, 'ilmiah')} />},
    {id: 'glass5', from: wf(5, 'lewat') - 2, to: O1 + 10, x: 660, y: 1020, s: 0.28, enter: 'pop', exit: 'none', reflect: true, layer: 2, node: (_t, _k, f) => <WaterGlass t={f} />},
    {id: 'nb5', from: wf(5, 'konsep') + 8, to: O1 + 10, x: NB.x, y: NB.y, s: 0.42, enter: 'rise', exit: 'none', layer: 3, glow: '#7CF2D6', glowR: 360,
      node: (_t, _k, f) => <ProgressNotebook t={f} k={0.15 + 0.85 * smooth(prog(f, wf(5, 'konsep') + 8, O1 + 6))} />},
  ],
};
