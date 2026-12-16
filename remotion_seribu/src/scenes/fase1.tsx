// FASE 1 · RESEARCH & KERUSAKAN OTAK (beat 3-9): lapangan parkir kosong malam + papan reklame digital besar (isi layar berganti per beat,
// crossfade 8 frame). Kamera membawa subjek (reklame / karakter / kalender / scan) ke tengah; tiap zoom-in ganti tone (biru kuat → merah scan →
// amber) + kontras naik. Reklame = bagian tempat (tidak kena DOF).
import React from 'react';
import {SectionDef} from './engine';
import {BILLBOARD, PlaceParkir, TONES} from '../places/Places';
import {ResearchPage, ScanPanel, SensorCard, StreamApp, TwoScansPanel} from '../illustrations/sbIll';
import {LedBox, LedCalendar} from '../components/Led';
import {act, man} from '../characterTrack';
import {B, W, glide, pad, prog, screenMix, sm, steps} from './common';

const BB = BILLBOARD;
const LIT = (f: number) => steps(f, [W(6, 'tiga'), W(6, 'kali'), W(6, 'seminggu'), W(7, 'lima'), W(7, 'kali')]);
const YEARS = (f: number) => 20 * sm(prog(f, W(8, 'kurun') - 4, W(8, 'tahunan') + 8));
const WALK = glide(B(8) + 6, B(9) - 6, 300, 860);

type Scr = (f: number) => React.ReactNode;
const SCREENS: Array<[number, Scr]> = [
  [B(3), (f) => <ResearchPage w={BB.w} h={BB.h} t={f} k={prog(f, B(3), B(3) + 26)} />],
  [B(4), (f) => <StreamApp w={BB.w} h={BB.h} t={f} k={prog(f, B(4), B(4) + 30)} />],
  [B(5), (f) => <ScanPanel w={BB.w} h={BB.h} t={f} dmg={sm(prog(f, W(5, 'menyebabkan'), W(5, 'kerusakan') + 10))} crack={prog(f, W(5, 'kerusakan'), W(5, 'otak') + 12)} />],
  [B(6), (f) => <g transform="translate(0,10)"><LedCalendar lit={LIT(f)} w={760} t={f} /></g>],
  [W(6, 'nonton') - 4, (f) => <SensorCard w={700} h={400} t={f} seed={9} glow={0.9} />],
  [W(6, 'minimal'), (f) => <g transform="translate(0,10)"><LedCalendar lit={LIT(f)} w={760} t={f} /></g>],
  [B(8), (f) => <LedBox text={pad(YEARS(f), 2)} h={190} label="TAHUN" glow={1.2} />],
  [B(9), (f) => <TwoScansPanel w={BB.w} h={BB.h} t={f} k={sm(prog(f, B(9) + 4, W(9, 'otak') + 10))} />],
];
const glowAt = (f: number) => (f >= B(6) ? '#FF5A48' : f >= B(5) ? '#FF7A6A' : f >= B(4) ? '#9FC8FF' : '#DCEBFF');

export const F1: SectionDef = {
  id: 'f1', from: B(3), to: B(10), tones: TONES.parkir,
  place: (tone, f) => (
    <PlaceParkir tone={tone} t={f} screenGlow={glowAt(f)}
      screen={<g>{screenMix(f, SCREENS).map(([n, op], i) => <g key={i} opacity={op}>{n(f)}</g>)}</g>} />
  ),
  cams: [
    // B3 match cut: mulai di cahaya reklame (sorot catwalk + pantulan) → tilt naik + pull-out ke karakter yang mendongak
    {f: B(3), x: 540, y: 1000, z: 1.55, tone: 0, c: 1, dur: 1},
    {f: B(3) + 2, x: 600, y: 790, z: 1.0, dur: 28},
    // B4 zoom ke reklame (warna berubah)
    {f: B(4), x: 600, y: 680, z: 1.28, dur: 18},
    // B5 push-in ke scan otak di reklame
    {f: B(5) + 2, x: 560, y: 640, z: 1.5, dur: 20},
    // B6 balik ke karakter → "nonton" sedikit masuk → "tiga" zoom ke kalender
    {f: B(6), x: 640, y: 790, z: 1.0, dur: 18},
    {f: W(6, 'nonton') - 6, x: 580, y: 680, z: 1.2, dur: 18},
    {f: W(6, 'tiga') - 8, x: 600, y: 650, z: 1.42, dur: 14},
    // B7 punch-in kecil, kontras naik
    {f: B(7) + 2, x: 620, y: 660, z: 1.62, dur: 12, c: 1.3},
    // B8 counter tahun di reklame → tilt turun + dolly mengikuti karakter berjalan
    {f: B(8), x: 540, y: 640, z: 1.2, dur: 14},
    {f: B(8) + 18, x: 600, y: 790, z: 1.08, dur: 26, tone: 0},
    {f: B(8) + 46, x: 820, y: 800, z: 1.08, dur: 56, tone: 0},
    // B9 dua scan: lebar → zoom ke scan (warna geser ke merah) → makin dekat di "kokain"
    {f: B(9), x: 540, y: 790, z: 1.0, dur: 16},
    {f: W(9, 'otak') - 8, x: 540, y: 720, z: 1.32, dur: 20, tone: 2, c: 1.15},
    {f: W(9, 'pecandu') - 4, x: 540, y: 690, z: 1.45, dur: 16, tone: 2, c: 1.25},
  ],
  shakes: [[W(5, 'kerusakan') + 2, 8, 4], [W(9, 'kokain'), 10, 6]],
  els: [
    man('f1_m3', B(3), B(4), 700, 'looking_up_at_billboard', [[B(3), 'curious'], [W(3, 'research'), 'focused']],
      {enter: 'none', light: {x: -0.5, y: -0.86}, rim: '#CFE2FF'}),
    man('f1_m4', B(4), B(6), 800, 'leaning_on_parked_car_hood', [[B(4), 'smirk'], [B(5), 'serious'], [W(5, 'kerusakan'), 'worried']],
      {light: {x: -0.55, y: -0.83}, rim: '#CFE2FF', inDur: 10}),
    man('f1_m6', B(6), B(8), 780, 'counting_on_fingers', [[B(6), 'thinking'], [W(6, 'nonton'), 'serious'], [W(6, 'tiga'), 'focused'], [W(7, 'lima'), 'shocked']],
      {k: (f) => Math.max(1, LIT(f)), light: {x: -0.5, y: -0.86}, rim: '#FFB0A0', inDur: 10}),
    man('f1_m8', B(8) + 2, B(9), 0, 'walking_along_long_road', [[B(8), 'worried'], [W(8, 'tahunan'), 'lost']],
      {dx: WALK, light: {x: -0.3, y: -0.95}, rim: '#FFB0A0', inDur: 10}),
    man('f1_m9', B(9), B(10), 540, 'comparing_two_scans_in_hands', [[B(9), 'serious'], [W(9, 'rusaknya'), 'horrified']],
      {light: {x: 0, y: -1}, rim: '#FF8A7A', inDur: 10, k: act(B(9), B(9) + 20)}),
  ],
};
