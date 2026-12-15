// FASE 2 · EMPATI MATI & ABUSIVE (beat 9-15): ruang makan + dapur malam ala ruangan ref_2. Tata letak dunia: jendela kota x -380..40,
// lampu kubah meja makan x 420, dapur x 600-1460 (meja + rak piring + lemari atas), pintu kamar mandi x 1480-1760 (beat 14 panggung terbagi).
// Tone oranye hangat → merah saat ngamuk (tone 2), kuning hangat saat pemulihan (tone 4), redup ungu saat jam muncul (tone 3).
import React from 'react';
import {interpolate} from 'remotion';
import {SectionDef} from './engine';
import {PlaceDapurCs, TONES_CS} from '../places/PlacesCs';
import {HZ} from '../places/Places';
import {act, ill, man, setPiece, wife} from '../characterTrack';
import * as I from '../illustrations/csIll';
import {B, W, prog, sm} from './common';

const pw = (f: number, xs: number[], ys: number[]) => interpolate(f, xs, ys, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const SLAM = B(10) + 12;
const BULB_K = (f: number) => pw(f, [W(9, 'empatinya') - 6, W(9, 'mati'), W(9, 'mati') + 12], [0.1, 0.72, 1]);
const MID_K = (f: number) => sm(prog(f, B(12) + 6, W(12, 'reproduksi') + 6));
const PLATE_K = (f: number) => pw(f, [B(13) + 10, W(13, 'biasa'), W(13, 'puas'), W(13, 'baru'), W(13, 'barbar') + 6], [0, 0.35, 0.5, 0.62, 0.95]);
const HEAL_K = (f: number) => pw(f, [B(15) + 12, W(15, 'dipulihkan'), W(15, 'link'), W(15, 'savior')], [0, 0.45, 0.8, 1]);
const DIM = (f: number) => 0.5 * sm(prog(f, W(15, 'tapi'), W(15, 'tapi') + 30));

export const F2: SectionDef = {
  id: 'f2', from: B(9), to: B(16), tones: TONES_CS.dapur,
  place: (tone, f) => <PlaceDapurCs tone={tone} t={f} bathLight={f >= B(14) && f < B(15) ? 0.25 : 0.6} />,
  cams: [
    // B9 reveal ruang makan → zoom lampu EMPATI → cermin
    {f: B(9), x: 640, y: 860, z: 1.0, tone: 0},
    {f: W(9, 'empatinya') - 10, x: 560, y: 880, z: 1.7, dur: 18, tone: 1},
    {f: W(9, 'sifat') - 8, x: 700, y: 820, z: 1.2, dur: 18, tone: 1},
    // B10 punch-in gebrak meja (warna geser ke merah) + shake
    {f: B(10), x: 500, y: 900, z: 1.0, dur: 12, tone: 0},
    {f: SLAM - 3, x: 440, y: 960, z: 1.3, dur: 12, ease: 'snap', tone: 2},
    {f: W(10, 'menjadi'), x: 520, y: 900, z: 1.18, dur: 16, tone: 2},
    // B11 otak denial → zoom PFC retak
    {f: B(11), x: 560, y: 860, z: 1.0, dur: 14, tone: 0},
    {f: W(11, 'PFC') - 10, x: 700, y: 620, z: 1.6, dur: 18, tone: 2},
    {f: W(11, 'logika'), x: 640, y: 760, z: 1.2, dur: 18, tone: 3},
    // B12 tilt naik ngikutin otak tengah membesar (kontras naik)
    {f: B(12), x: 720, y: 1120, z: 1.3, dur: 14, tone: 1},
    {f: W(12, 'tengah') - 4, x: 720, y: 1010, z: 1.3, dur: 40, tone: 2},
    {f: W(12, 'primitif'), x: 720, y: 960, z: 1.36, dur: 30, tone: 3},
    // B13 pan ngikutin deretan piring
    {f: B(13), x: 700, y: 960, z: 1.0, dur: 16, tone: 0},
    {f: W(13, 'reseptor'), x: 760, y: 960, z: 1.18, dur: 30, tone: 1},
    {f: W(13, 'baru') - 8, x: 900, y: 940, z: 1.34, dur: 18, tone: 2},
    // B14 istri di dapur → pull-out panggung terbagi
    {f: B(14), x: 1000, y: 880, z: 1.25, dur: 14, tone: 1},
    {f: W(14, 'main') - 6, x: 1300, y: 860, z: 0.8, dur: 22, tone: 0},
    // B15 cahaya kuning hangat → zoom ke otak (kuning) → redup + tilt ke jam
    {f: B(15), x: 780, y: 860, z: 1.0, dur: 16, tone: 0},
    {f: W(15, 'kerusakan'), x: 770, y: 860, z: 1.34, dur: 24, tone: 4},
    {f: W(15, 'tapi'), x: 1080, y: 520, z: 1.3, dur: 30, tone: 3},
  ],
  shakes: [[SLAM, 12, 12], [W(12, 'primitif'), 8, 4]],
  els: [
    // B9 lampu EMPATI di dada padam, cermin dapur pantulkan wajah galak
    man('f2_m9', B(9), B(10), 560, 'flinching_from_mirror', [[B(9), 'absent'], [W(9, 'sadari'), 'shocked']], {noProps: true, enter: 'none', look: () => ({x: 1, y: 0})}),
    ill('f2_bulb', B(9) + 6, B(10), 560, 880, 0.9, (_t, _k, f) => <I.EmpathyBulbCs t={f} k={BULB_K(f)} />, {enter: 'pop', reflect: false, layer: 3}),
    ill('f2_mir', B(9), B(10), 830, 780, 0.9, (_t, _k, f) => <I.AngryMirrorCs t={f} k={sm(prog(f, W(9, 'sifat') - 12, W(9, 'sifat') + 10))} />,
      {enter: 'none', reflect: false, layer: 0}),
    // B10 gebrak meja: sendok loncat, istri kaget mundur
    man('f2_m10', B(10), B(11), 260, [[B(10), 'fist_on_dining_table'], [W(10, 'marah'), 'glaring_at_wife_over_plate']], [[B(10), 'irritated'], [SLAM - 4, 'angry']],
      {k: act(B(10), SLAM + 12), enter: 'glow', inDur: 8}),
    wife('f2_w10a', B(10), SLAM, 780, 'setting_down_plate_carefully', 'patient', {noFurn: true, enter: 'glow', inDur: 8, exit: 'none'}),
    wife('f2_w10b', SLAM, B(11), 800, 'flinching_at_dining_table', 'scared', {enter: 'none', look: () => ({x: -1, y: 0})}),
    ill('f2_imp', SLAM - 1, SLAM + 26, 400, 1000, 0.55, (_t, _k, f) => <I.ImpactBurstCs t={f} k={prog(f, SLAM - 1, SLAM + 22)} />, {enter: 'none', reflect: false, layer: 4}),
    // B11 denial: otak PFC retak diperban tutup kuping, suami angkat dua tangan
    man('f2_m11', B(11), B(12), 380, 'denying_with_both_hands_up', 'denial', {enter: 'glow'}),
    ill('f2_den', B(11) + 8, B(12), 760, 860, 0.72, (t) => <I.BrainDenialCs t={t} />, {enter: 'pop', reflect: false, layer: 2}),
    // B12 otak tengah membesar angkat barbel 18+
    ill('f2_mid', B(12), B(13), 720, HZ, 0.85, (_t, _k, f) => <I.MidbrainGrowCs t={f} k={MID_K(f)} />, {enter: 'pop', reflect: true, layer: 2}),
    // B13 piring BIASA ditolak → tudung BARBAR ngiler
    ill('f2_pl', B(13), B(14), 820, HZ, 1.2, (_t, _k, f) => <I.PlateTasteCs t={f} k={PLATE_K(f)} />, {enter: 'pop', reflect: true, layer: 2}),
    // B14 panggung terbagi: istri nunggu (terang) | suami pojok kamar mandi (gelap)
    setPiece('f2_dark', B(14), B(15), (_t, _k, f) => <rect x={1330} y={-800} width={900} height={2200} fill="#05040A" opacity={0.5 * sm(prog(f, B(14), B(14) + 14))} />, 0, false),
    wife('f2_w14', B(14), B(15), 1000, 'waiting_in_kitchen_smiling', [[B(14), 'patient'], [W(14, 'istri') - 6, 'sad']], {enter: 'glow', halo: '#FFE2B0'}),
    man('f2_m14', B(14), B(15), 1620, 'sitting_alone_in_bathroom_corner_phone', 'hooked', {enter: 'glow', haloAmt: 0.5}),
    ill('f2_drip', B(14), B(15), 1720, 880, 0.8, (t) => <I.FaucetDripCs t={t} />, {enter: 'glow', reflect: false, layer: 3}),
    // B15 perban dibuka + chip PMO SAVIOR · LINK DI BIO → redup → jam dinding tanda seru
    ill('f2_heal', B(15) + 4, B(16), 770, HZ - 70, 0.85, (_t, _k, f) => <I.BrainHealCs t={f} k={HEAL_K(f)} />, {enter: 'glow', glow: '#FFC93C', glowR: 380, reflect: true, layer: 2}),
    setPiece('f2_dim', W(15, 'tapi'), B(16), (_t, _k, f) => <rect x={-900} y={-800} width={2900} height={3600} fill="#06040C" opacity={DIM(f)} />, 3, false),
    ill('f2_clock', W(15, 'tapi') + 10, B(16), 1100, 470, 1.0, (_t, _k, f) => <I.WallClockAlertCs t={f} k={sm(prog(f, W(15, 'tapi') + 10, W(15, 'tapi') + 30))} />,
      {enter: 'pop', reflect: false, layer: 4}),
  ],
};
