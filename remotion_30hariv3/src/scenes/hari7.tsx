// HARI 7 (beat 13-17): LAPANGAN BASKET OUTDOOR MALAM, lampu sorot, lapangan basah memantul. Tone biru-oranye -> oranye hangat -> biru tajam.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceCourt, TONES_TH} from '../places/Stages';
import {act, ill, man} from '../characterTrack';
import {ZhejiangTablet} from '../assets/thCards';
import {FloodlightRowTh, ShotClockTh} from '../illustrations/thIll';
import {B, W, prog, sm} from './common';

const S = B(13), E = B(18);
const J = {outfit: 'jacket30' as const, halo: '#FFB066'};
const clockVal = (f: number) => f < B(17) ? 100 + 45 * sm(prog(f, W(16, '145'), W(16, '145') + 30)) : 145 - 45 * sm(prog(f, B(17, 4), B(17, 26)));

export const H7: SectionDef = {
  id: 'h7', from: S, to: E, tones: TONES_TH.court, spot: '#FFB066',
  place: (tone, f) => <PlaceCourt tone={tone} t={f} />,
  cams: [
    // B13 lampu sorot menyala satu-satu, reveal
    {f: S, x: 540, y: 720, z: 1.1},
    {f: S + 1, x: 520, y: 860, z: 0.95, dur: 26},
    // B14 tablet jurnal Zhejiang
    {f: B(14), x: 540, y: 880, z: 1.0, dur: 10},
    {f: B(14, 4), x: 560, y: 840, z: 1.28, dur: 12},
    {f: W(14, 'zhejiang'), x: 560, y: 820, z: 1.38, dur: 30},
    // B15 dunk: tilt naik ke ring
    {f: B(15), x: 620, y: 900, z: 1.0, dur: 10},
    {f: B(15, 10), x: 700, y: 760, z: 1.18, dur: 14},
    // B16 shot clock 100 -> 145 (zoom, warna berubah)
    {f: B(16), x: 540, y: 860, z: 1.0, dur: 10},
    {f: B(16, 6), x: 540, y: 800, z: 1.3, dur: 12},
    // B17 balik ke 100, mendarat santai: tilt turun
    {f: B(17), x: 560, y: 840, z: 1.0, dur: 10},
    {f: B(17, 6), x: 520, y: 920, z: 1.06, dur: 16},
  ],
  shakes: [[B(15, 34), 10, 10]],
  els: [
    ill('fl', S, E, 540, 560, 0.85, (t, _k, f) => <FloodlightRowTh t={t} k={sm(prog(f, S + 2, S + 30))} />, {enter: 'none', exit: 'none', reflect: false, layer: 0}),
    // B13 dribble
    man('m13', S, B(14), 420, 'dribbling_basketball', 'excited', {...J, enter: 'none'}),
    // B14 baca tablet + stabilo
    man('m14', B(14), B(15), 230, 'reading_tablet_highlighting', 'curious', {...J, inDur: 8}),
    ill('tab14', B(14), B(15), 600, 830, 0.8, (t, k) => <ZhejiangTablet t={t} k={k * 1.6 - 0.25} />, {enter: 'slide', inDur: 9, exit: 'slideOut'}),
    // B15 dunk, ring menyala
    man('m15', B(15), B(16), 600, 'jumping_dunk', 'excited', {...J, enter: 'none', k: act(B(15, 4), B(15, 56), 0.02)}),
    // B16-17 shot clock + pendaratan
    ill('clk16', B(16), B(17), 540, 800, 1, (t, _k, f) => <ShotClockTh t={t} val={clockVal(f)} />, {enter: 'pop', inDur: 8, exit: 'none'}),
    ill('clk17', B(17), E, 770, 690, 0.62, (t, _k, f) => <ShotClockTh t={t} val={clockVal(f)} hot={0.6} />, {enter: 'none', reflect: false}),
    man('m17', B(17), E, 380, 'landing_casual', 'calm', {...J, inDur: 8}),
  ],
};
