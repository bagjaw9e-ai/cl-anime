// MINGGU 3-4 (beat 30-37): ROOFTOP GARDEN PAGI dengan genangan. Tone hijau-emas -> emas -> hijau segar (bendera PFC = emas).
import React from 'react';
import {SectionDef} from './engine';
import {PlaceRooftop, TONES_TH} from '../places/Stages';
import {HZ} from '../places/Places';
import {act, ill, man} from '../characterTrack';
import {AgendaCard, Notif18Card} from '../assets/thCards';
import {ChoiceButtonsTh, FlagPoleTh, IronCageTh, RedDogTh} from '../illustrations/thIll';
import {StageChip} from '../components/StageChip';
import {B, W, prog, sm} from './common';

const S = B(30), E = B(38);
const J = {outfit: 'jacket30' as const, halo: '#E6D27A'};
export const M34: SectionDef = {
  id: 'm34', from: S, to: E, tones: TONES_TH.rooftop, spot: '#FFE7A6',
  place: (tone, f) => <PlaceRooftop tone={tone} t={f} />,
  cams: [
    // B30 reveal pagi (sapuan cahaya) + siram tanaman
    {f: S, x: 600, y: 860, z: 0.92},
    {f: S + 4, x: 560, y: 880, z: 1.0, dur: 30},
    // B31 notifikasi 18+ -> HP ditelungkupkan, ditutup pot
    {f: B(31), x: 560, y: 850, z: 1.15, dur: 12},
    {f: B(31, 40), x: 620, y: 960, z: 1.3, dur: 20},
    // B32 tombol pilihan -> tekan LARI PAGI
    {f: B(32), x: 540, y: 980, z: 1.0, dur: 10},
    {f: B(32, 2), x: 540, y: 960, z: 1.3, dur: 14},
    {f: W(32, 'otak'), x: 560, y: 900, z: 1.0, dur: 12},
    // B33 kartu agenda + stiker
    {f: B(33), x: 540, y: 860, z: 1.0, dur: 10},
    {f: B(33, 2), x: 540, y: 850, z: 1.18, dur: 14},
    {f: B(33, 50), x: 540, y: 900, z: 1.3, dur: 30},
    // B34 menara balok: tilt naik
    {f: B(34), x: 520, y: 920, z: 1.0, dur: 10},
    {f: B(34, 4), x: 580, y: 780, z: 1.15, dur: 30},
    // B35 kandang terbuka -> melangkah keluar
    {f: B(35), x: 560, y: 900, z: 1.0, dur: 10},
    {f: B(35, 4), x: 600, y: 880, z: 1.18, dur: 16},
    {f: W(35, 'dikendalikan') - 8, x: 700, y: 880, z: 1.3, dur: 24},
    // B36 anjing merah duduk
    {f: B(36), x: 540, y: 900, z: 1.0, dur: 10},
    {f: B(36, 2), x: 560, y: 900, z: 1.12, dur: 12},
    // B37 bendera PFC naik: tilt naik, geser ke emas
    {f: B(37), x: 520, y: 900, z: 1.0, dur: 10},
    {f: B(37, 6), x: 540, y: 700, z: 1.12, dur: 40},
  ],
  els: [
    // B30
    ill('c30', S + 6, B(31), 560, 500, 1.15, (t) => <StageChip x={0} y={0} text="MINGGU KE-3" t={t} dur={B(31) - S - 6} />, {enter: 'none', exit: 'none', reflect: false, layer: 4}),
    man('m30', S, B(31), 380, 'watering_plants', 'peaceful', {...J, inDur: 10}),
    // B31
    ill('n31', B(31), B(31, 44), 560, 600, 0.8, (t, k) => <Notif18Card t={t} k={k * 1.4} />, {enter: 'slide', inDur: 8, exit: 'slideOut', reflect: false}),
    man('m31', B(31), B(32), 380, 'flipping_phone_under_pot', 'determined', {...J, inDur: 8}),
    // B32 tombol SCROLL (redup) vs LARI PAGI (menyala) -> ditekan
    ill('btn32', B(32), W(32, 'otak'), 540, HZ, 1, (t, k) => <ChoiceButtonsTh t={t} k={0.2 + k * 0.42} />, {enter: 'pop', inDur: 8, reflect: true}),
    man('m32', W(32, 'otak'), B(33), 380, 'pressing_big_choice_button', 'confident', {...J, inDur: 6, k: act(W(32, 'otak'), W(32, 'memilih'))}),
    // B33 agenda diisi stiker
    ill('ag33', B(33), B(34), 540, 850, 0.9, (t, k) => <AgendaCard t={t} k={k * 1.15} />, {enter: 'tape', inDur: 9, exit: 'slideOut'}),
    // B34 menara balok tinggi
    man('m34', B(34), B(35), 380, 'stacking_tall_block_tower', 'focused', {...J, inDur: 8}),
    // B35 kandang besi terbuka -> keluar ke cahaya pagi
    ill('cage35', B(35), B(36), 520, HZ, 0.92, (t, _k, f) => <IronCageTh t={t} open={sm(prog(f, B(35, 14), B(35, 40)))} />, {enter: 'glow', inDur: 8, reflect: true, layer: 2}),
    man('m35', B(35), B(36), 470, 'stepping_out_of_cage', 'proud', {...J, inDur: 8, layer: 1, dx: (f) => sm(prog(f, B(35, 40), W(35, 'dikendalikan') + 10)) * 380}),
    // B36 anjing merah "OTAK TENGAH" duduk patuh
    man('m36', B(36), B(37), 340, 'commanding_dog_sit', 'calm', {...J, inDur: 6}),
    ill('dog36', B(36), B(37), 720, HZ, 0.78, (t, _k, f) => <RedDogTh t={t} sit={sm(prog(f, B(36, 8), B(36, 26)))} />, {enter: 'pop', inDur: 7, reflect: true}),
    // B37 bendera emas PFC naik ke puncak
    man('m37', B(37), E, 400, 'raising_flag', 'proud', {...J, inDur: 8}),
    ill('flag37', B(37), E, 400 + 0.95 * 150 - 21, HZ, 0.95, (t, _k, f) => <FlagPoleTh t={t} k={prog(f, B(37, 6), W(37, 'pfc') + 12)} />, {enter: 'glow', inDur: 8, reflect: true, layer: 0}),
  ],
};
