// HOOK (beat 1-3, frame 0-134): QUICK CUT ke 3 TEMPAT BEDA (ruang tamu -> carport malam -> sudut kamar gelap), hard cut,
// tiap cut ada snap zoom / whip, frame 0 langsung bergerak (tanpa fade-in), elemen masuk cepat dengan overshoot.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceCarport, PlaceDarkCorner, PlaceLiving, TONES_EM} from '../places/PlacesEm';
import {act, man, wife} from '../characterTrack';

// B1 "Punya suami yang gampang marah" — ruang tamu: remote dilempar ke sofa + garis suara, istri kaget di belakang
export const HOOK1: SectionDef = {
  id: 'hook1', from: 0, to: 44, tones: TONES_EM.living, spot: '#FFC27A',
  place: (tone, f) => <PlaceLiving tone={tone} t={f} />,
  cams: [
    {f: 0, x: 600, y: 900, z: 1.0},
    {f: 1, x: 600, y: 920, z: 1.32, dur: 12, ease: 'snap'},
    {f: 28, x: 590, y: 930, z: 1.42, dur: 14, tone: 1},
  ],
  shakes: [[14, 10, 9]],
  focus: () => [520, 880, 520, 640],
  els: [
    wife('h1w', 0, 44, 900, 'shrinking_against_wall', 'scared', {s: 0.78, y: 1220, enter: 'none', exit: 'none', layer: 0}),
    man('h1m', 0, 44, 580, 'throwing_remote_at_sofa', 'angry', {s: 1.0, k: act(-6, 30, 0.2), enter: 'none', exit: 'none'}),
  ],
};

// B2 "dan emosian" — carport malam: pintu mobil dibanting, lampu mobil berkedip (whip masuk)
export const HOOK2: SectionDef = {
  id: 'hook2', from: 44, to: 65, tones: TONES_EM.carport, spot: '#FFB648',
  place: (tone, f) => <PlaceCarport tone={tone} t={f} />,
  cams: [
    {f: 44, x: 700, y: 880, z: 1.1, r: -5},
    {f: 45, x: 470, y: 900, z: 1.26, r: 0, dur: 12, ease: 'snap'},
  ],
  shakes: [[53, 10, 12]],
  focus: () => [560, 880, 520, 640],
  els: [man('h2m', 44, 65, 360, 'slamming_car_door', 'explosive', {s: 0.98, k: act(38, 60, 0.25), enter: 'none', exit: 'none'})],
};

// B3 "akibat adiksi onani dan pornografi?" — sudut kamar gelap: membungkuk, muka kena glow pink HP 18+ (sensor)
export const HOOK3: SectionDef = {
  id: 'hook3', from: 65, to: 134, tones: TONES_EM.corner, spot: '#FF6FB0',
  place: (tone, f) => <PlaceDarkCorner tone={tone} t={f} />,
  cams: [
    {f: 65, x: 560, y: 980, z: 1.0},
    {f: 66, x: 560, y: 960, z: 1.22, dur: 12, ease: 'snap'},
    {f: 100, x: 590, y: 880, z: 1.75, dur: 12, ease: 'snap'},
  ],
  shakes: [[100, 14, 10], [112, 8, 5]],
  focus: () => [540, 900, 460, 560],
  els: [man('h3m', 65, 134, 560, 'hunched_in_dark_corner_phone', 'sneaky', {s: 1.12, halo: '#FF6FB0', enter: 'none', exit: 'none'})],
};
