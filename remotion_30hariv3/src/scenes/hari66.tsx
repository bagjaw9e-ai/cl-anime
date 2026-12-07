// 66 HARI (beat 38-43): PANTAI PAGI (pasir basah mengkilap) -> match cut laut -> jendela -> KAMAR KOS YANG SAMA, kini pagi, rapi & terang.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceBeach, PlaceKos, TONES_TH} from '../places/Stages';
import {HZ} from '../places/Places';
import {ill, man} from '../characterTrack';
import {NormalCard, OrganikGlassCard, PaksaanCard} from '../assets/thCards';
import {SandFlag30Th, SandFootprintsTh} from '../illustrations/thIll';
import {TOTAL_FRAMES} from '../timeline';
import {B, W, prog, sm} from './common';

const S = B(38), M = B(41), E = TOTAL_FRAMES;
const BF = {outfit: 'bare30' as const, halo: '#FFE7A6'};
export const H66A: SectionDef = {
  id: 'h66a', from: S, to: M, tones: TONES_TH.beach, spot: '#FFE7A6', dim: 0.35,
  place: (tone, f) => <PlaceBeach tone={tone} t={f} />,
  cams: [
    // B38 pan horizontal mengikuti jejak 1 -> 66
    {f: S, x: 330, y: 930, z: 1.0},
    {f: S + 1, x: 760, y: 930, z: 1.02, dur: 120, ease: 'lin'},
    // B39 tracking lari melewati bendera 30
    {f: B(39), x: 480, y: 920, z: 1.0, dur: 10},
    {f: B(39, 10), x: 820, y: 920, z: 1.08, dur: 66, ease: 'lin'},
    // B40 dorong kayak -> pull-out ke laut
    {f: B(40), x: 640, y: 1000, z: 1.3, dur: 10},
    {f: B(40, 4), x: 640, y: 900, z: 0.88, dur: 46},
  ],
  els: [
    ill('fp38', S, B(39), 560, HZ + 56, 0.62, (t, _k, f) => <SandFootprintsTh t={t} k={prog(f, S + 6, W(38, '66') + 14)} />, {enter: 'none', reflect: false, layer: 0}),
    man('m38', S, B(39), 220, 'walking_barefoot_sand', 'determined', {...BF, enter: 'none', dx: (f) => prog(f, S, B(39)) * 560}),
    ill('flag39', B(39), B(40), 640, HZ + 10, 1.1, (t) => <SandFlag30Th t={t} />, {enter: 'pop', inDur: 7, reflect: true, layer: 0}),
    man('m39', B(39), B(40), 300, 'passing_small_flag_running', 'confident', {...BF, inDur: 6, layer: 2, dx: (f) => prog(f, B(39), B(40)) * 760}),
    man('m40', B(40), M + 14, 640, 'paddling_kayak', 'confident', {...BF, inDur: 8, y: HZ - 150, s: 0.68, reflect: false}),
  ],
};
export const H66B: SectionDef = {
  id: 'h66b', from: M, to: E, tones: TONES_TH.kosMorning, spot: '#FFE7A6', dim: 0.3,
  place: (tone, f) => <PlaceKos tone={tone} t={f} morning bed={f >= W(43, 'paksaan') + 30} />,
  cams: [
    // B41 match cut laut -> jendela pagi -> pull-out ke kamar rapi
    {f: M, x: -250, y: 760, z: 1.5},
    {f: M + 4, x: 420, y: 880, z: 1.0, dur: 28},
    {f: W(41, 'normal') - 6, x: 520, y: 860, z: 1.12, dur: 14},
    // B42 infografis gelas ORGANIK
    {f: B(42), x: 540, y: 870, z: 1.0, dur: 10},
    {f: B(42, 2), x: 540, y: 860, z: 1.18, dur: 14},
    // B43 punch-in ke stempel PAKSAAN, lalu pull-out lebar kamar rapi terang, tahan sampai BGM habis
    {f: B(43), x: 540, y: 860, z: 1.05, dur: 10},
    {f: W(43, 'paksaan'), x: 560, y: 870, z: 1.45, dur: 8, ease: 'snap'},
    {f: W(43, 'paksaan') + 30, x: 360, y: 880, z: 0.86, dur: 40},
  ],
  shakes: [[W(43, 'paksaan') + 2, 10, 10]],
  els: [
    man('m41', M, B(42), 100, 'stripping_bedsheet_calm', 'calm', {halo: '#FFE7A6', inDur: 10}),
    ill('nc41', W(41, 'hal') - 20, B(42), 740, 800, 0.66, (t, k) => <NormalCard t={t} k={k * 1.4} />, {enter: 'flash', inDur: 6, exit: 'slideOut'}),
    ill('org42', B(42), B(43), 540, 850, 0.92, (t, k) => <OrganikGlassCard t={t} k={k * 1.1} />, {enter: 'slide', inDur: 9, exit: 'slideOut'}),
    ill('pk43', B(43), W(43, 'paksaan') + 30, 540, 850, 0.92, (t, _k, f) => <PaksaanCard t={t} k={prog(f, W(43, 'paksaan') - 2, W(43, 'paksaan') + 12)} />,
      {enter: 'tape', inDur: 9, exit: 'slideOut', outDur: 12}),
  ],
};
void sm;
