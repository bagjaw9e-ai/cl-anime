// BUKAN PANTI REHAB (beat 33-37, frame 2528-2920): LORONG PANTI REHAB sepi, linoleum mengkilap, neon putih -> cahaya AMBER di ujung
// lorong (ala ref-1) -> lampu padam satu-satu, pintu "3" ungu. Masuk lewat fade gelap; keluar zoom tembus pintu 3.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceRehab, TONES_EM} from '../places/PlacesEm';
import {Door3, RecoveryBar} from '../illustrations/emIll';
import {BioChip} from '../assets/emCards';
import {act, ill, man, wife} from '../characterTrack';
import {rp} from './setDressing';

const A = 2528, Z = 2920;
export const REHAB: SectionDef = {
  id: 'rehab', from: A, to: Z, tones: TONES_EM.rehab, spot: '#F4FFFF',
  place: (tone, f) => <PlaceRehab tone={tone} t={f} amber={rp(f, 2662, 2705) * (1 - rp(f, 2830, 2880))} off={rp(f, 2822, 2880)} />,
  cams: [
    // B33 reveal lorong -> pintu rumah dengan stiker PANTI REHAB dicoret
    {f: A, x: 540, y: 860, z: 0.9, tone: 0},
    {f: 2540, x: 560, y: 900, z: 1.12, dur: 26},
    // B34 formulir dirobek
    {f: 2581, x: 540, y: 900, z: 1.0, dur: 14},
    {f: 2600, x: 540, y: 830, z: 1.4, dur: 16},
    // B35 laptop MULAI PEMULIHAN + chip LINK DI BIO (warna geser ke amber)
    {f: 2656, x: 600, y: 860, z: 1.0, dur: 14, tone: 1},
    {f: 2690, x: 640, y: 780, z: 1.3, dur: 18, tone: 1},
    // B36 bar pemulihan (tilt)
    {f: 2722, x: 560, y: 820, z: 1.15, r: -3, dur: 16, tone: 1},
    {f: 2770, x: 560, y: 800, z: 1.25, r: 2, dur: 30, tone: 1},
    // B37 lampu padam -> dolly ke pintu 3 (zoom tembus)
    {f: 2815, x: 540, y: 820, z: 1.0, r: 0, dur: 16, tone: 2},
    {f: 2846, x: 540, y: 800, z: 2.6, dur: 74, ease: 'lin', tone: 2},
  ],
  els: [
    wife('r_w1', A, 2581, 380, 'standing_with_hand_on_door', 'firm', {s: 0.92, halo: '#F4FFFF', k: act(2550, 2574, 0.01)}),
    man('r_m1', 2581, 2656, 540, 'ripping_recovery_form', 'defensive', {s: 0.98, k: act(2596, 2640)}),
    man('r_m2', 2656, 2815, 360, 'pressing_start_recovery_on_laptop', [[2656, 'determined'], [2745, 'relieved']], {s: 0.95, halo: '#FFB23F'}),
    ill('r_chip', 2698, 2722, 650, 560, 1.15, (t, _k, f) => <BioChip t={t} k={rp(f, 2700, 2712)} />, {enter: 'pop', glow: '#FFB23F', glowR: 220}),
    ill('r_bar', 2726, 2815, 700, 700, 0.75, (t, _k, f) => <RecoveryBar t={t} k={rp(f, 2730, 2808)} />, {enter: 'slide', glow: '#FFB23F', glowR: 300}),
    ill('r_door3', 2822, Z, 540, 800, 0.62, (t, _k, f) => <Door3 t={t} k={rp(f, 2822, 2890)} />, {enter: 'glow', exit: 'none', glow: '#B86AF0', glowR: 340, rise: false}),
  ],
};
