// HOOK (0 – ±3,7 dtk): QUICK CUT 4 TEMPAT berbeda (hard cut tiap ±0,6-1,2 dtk), tiap cut gerak cepat (snap zoom / whip), frame 0 langsung
// bergerak, animasi masuk cepat dengan overshoot.
import React from 'react';
import {SectionDef} from './engine';
import {be, bf, prog, smooth, wf} from './common';
import {charEl} from '../characterTrack';
import {Character} from '../components/Character';
import {PlaceLockNakas, PlaceMorningWindow, PlaceOutletCorner, PlaceSinkMirror, TONES} from '../places/Places';
import {MorningFlare} from '../illustrations/promoIll';

// 1. "Lepas (dari)" — SUDUT KAMAR: cabut charger HP 18+ dari stop kontak, layar HP langsung mati; snap zoom ke colokan
export const H1: SectionDef = {
  id: 'H1', from: 0, to: bf(2), tones: TONES.outlet, spot: '#FF8FBE',
  place: (tone, f) => <PlaceOutletCorner tone={tone} t={f} />,
  cams: [{f: 0, x: 560, y: 960, z: 1.12}, {f: 1, x: 680, y: 1050, z: 2.05, dur: 8, ease: 'snap'}],
  shakes: [[9, 6, 6]],
  els: [charEl({id: 'h1', from: -10, to: bf(2), x: 470, s: 1.1, enter: 'none', exit: 'none', halo: '#FF8FBE', pose: 'unplugging_charger',
    expr: 'determined', propK: (_k, f) => 0.001 + prog(f, 1, 13)})],
};

// 2. "adiksi PMO" — NAKAS: HP dimasukkan ke kotak pengunci berwaktu, tutup dikunci, timer mulai; whip + push ke kotak
export const H2: SectionDef = {
  id: 'H2', from: bf(2), to: bf(3), tones: TONES.nakas, spot: '#FFB648',
  place: (tone, f) => <PlaceLockNakas tone={tone} t={f} />,
  cams: [{f: bf(2), x: 980, y: 960, z: 1.15}, {f: bf(2, 1), x: 580, y: 960, z: 1.15, dur: 8, ease: 'snap'}, {f: bf(2, 10), x: 720, y: 930, z: 1.7, dur: 10}],
  shakes: [[wf(2, 'PMO') + 4, 6, 5]],
  els: [charEl({id: 'h2', from: bf(2) - 2, to: bf(3), x: 430, s: 1.05, enter: 'none', exit: 'none', halo: '#FFB648', pose: 'locking_phone_box', expr: 'determined',
    propK: (_k, f) => 0.001 + smooth(prog(f, bf(2, 2), wf(2, 'PMO') + 4))})],
};

// 3. "dan pulihkan otak" — WASTAFEL: cuci muka lalu mendongak ke cermin, wajah segar; snap zoom ke cermin (embun hilang)
const reflection = <g transform="translate(0,560) scale(-1.1,1.1)"><Character id="mirror" x={0} y={0} pose="washing_face_looking_up" expression="refreshed" outfit="homewear" noProps noShadow /></g>;
export const H3: SectionDef = {
  id: 'H3', from: bf(3), to: bf(4), tones: TONES.sink, spot: '#E8FFFF',
  place: (tone, f) => <PlaceSinkMirror tone={tone} t={f} fog={0.65 * (1 - smooth(prog(f, wf(3, 'pulihkan'), be(3) - 6)))} reflection={reflection} />,
  cams: [{f: bf(3), x: 540, y: 960, z: 1.05}, {f: wf(3, 'pulihkan'), x: 540, y: 600, z: 1.85, dur: 9, ease: 'snap'}],
  els: [charEl({id: 'h3', from: bf(3) - 2, to: bf(4), x: 540, s: 1.0, enter: 'none', exit: 'none', halo: '#9FE8DD', pose: 'washing_face_looking_up',
    expr: [[-100, 'determined'], [wf(3, 'pulihkan'), 'refreshed']]})],
};

// 4. "yang mulai tersakiti." — JENDELA PAGI: tirai dibuka lebar, cahaya pagi masuk; push + light flare
export const H4: SectionDef = {
  id: 'H4', from: bf(4), to: bf(5), tones: TONES.window, spot: '#FFF1C8',
  place: (tone, f) => <PlaceMorningWindow tone={tone} t={f} light={0.4 + 0.6 * prog(f, bf(4), bf(4, 12))} />,
  cams: [{f: bf(4), x: 540, y: 930, z: 1.0}, {f: bf(4, 2), x: 560, y: 860, z: 1.25, dur: 11}],
  els: [
    charEl({id: 'h4', from: bf(4) - 2, to: bf(5), x: 540, s: 0.95, enter: 'none', exit: 'none', halo: '#FFE7A6', pose: 'throwing_curtains_open', expr: 'hopeful',
      propK: (_k, f) => 0.05 + 0.95 * smooth(prog(f, bf(4), bf(4, 12)))}),
    {id: 'flare4', from: bf(4, 3), to: bf(5), x: 700, y: 520, s: 0.75, enter: 'glow', inDur: 10, exit: 'none', layer: 0,
      node: (_t, _k, f) => <MorningFlare t={f} k={smooth(prog(f, bf(4, 3), bf(4, 16)))} />},
  ],
};
export const HOOK_SECTIONS = [H1, H2, H3, H4];
