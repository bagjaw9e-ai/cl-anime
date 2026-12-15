// FASE 1 · HUBUNGAN INTIM RUSAK (beat 3-8): kamar pasangan dari samping ala panggung ref-1 (lemari kiri, jendela bulan, kasur tengah 250-760,
// pintu kamar mandi kanan x 900-1080 + saklar). Lampu gantung (elemen) di (540, 0) — nyala/padam/berayun mengikuti aksi.
// Kamera membawa tiap subjek ke tengah; tiap zoom-in ganti tone (ungu → kontras → magenta-merah → gelap → biru).
import React from 'react';
import {interpolate} from 'remotion';
import {SectionDef} from './engine';
import {DOOR_X, PlaceStageCs, SWITCH_POS, TONES_CS} from '../places/PlacesCs';
import {HZ} from '../places/Places';
import {act, ill, man, wife} from '../characterTrack';
import * as I from '../illustrations/csIll';
import {B, W, glide, prog, sm} from './common';

const pw = (f: number, xs: number[], ys: number[]) => interpolate(f, xs, ys, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// B5 istri jalan bawa teh lalu label OBJEK
const WX5 = glide(B(5) + 4, W(5, 'objek') - 8, 980, 720);
const OBJ_K = (f: number) => pw(f, [B(5) + 12, W(5, 'objek'), W(5, 'pemuas') + 8, W(5, 'insan'), W(5, 'disayang') + 4], [0, 0.36, 0.62, 0.85, 1]);
// B6 saklar & istri keluar
const FLICK = W(6, 'gaya');
const LEAVE = W(6, 'sesuai');
const WX6 = glide(LEAVE + 6, W(6, 'pasangan'), 0, 520);
// B8 suami ngendap ke pintu kamar mandi
const ARRIVE = W(8, 'cari');
const MX8 = glide(B(8) + 10, ARRIVE, 480, 975);
const DOOR = (f: number) => pw(f, [ARRIVE - 14, ARRIVE, W(8, 'balik'), W(8, 'balik') + 10], [0, 0.85, 0.85, 0]);
const LAMP_ON = (f: number) => (f < B(6) ? 1 : f < FLICK + 2 ? 0.12 : 1);
const LAMP_SW = (f: number) => (f < FLICK ? 0.25 : 0.25 + 1.6 * Math.exp(-(f - FLICK) / 40));

export const F1: SectionDef = {
  id: 'f1', from: B(3), to: B(9), tones: TONES_CS.stage,
  place: (tone, f) => <PlaceStageCs tone={tone} t={f} doorOpen={DOOR(f)} doorLight={f >= B(8) ? 0.9 : 0.5} />,
  cams: [
    // B3 reveal panggung + zoom kecil ke pasangan
    {f: B(3), x: 540, y: 860, z: 1.0, tone: 0},
    {f: B(3) + 16, x: 525, y: 900, z: 1.12, dur: 20, tone: 1},
    // B4 zoom ke karakter otak (lampu → merah), tahan merah sampai akhir kalimat
    {f: B(4) + 4, x: 500, y: 820, z: 1.0, dur: 16, tone: 1},
    {f: W(4, 'dopamin') - 10, x: 480, y: 640, z: 1.42, dur: 18, tone: 2},
    {f: W(4, 'berakibat'), x: 560, y: 760, z: 1.18, dur: 20, tone: 2},
    // B5 push ke istri
    {f: B(5), x: 640, y: 860, z: 1.0, dur: 16, tone: 0},
    {f: W(5, 'istri') - 6, x: 700, y: 800, z: 1.3, dur: 18, tone: 1},
    // B6 lampu padam (gelap) → saklar → nyala; tilt ngikutin istri keluar
    {f: B(6), x: 540, y: 880, z: 1.0, dur: 16, tone: 3},
    {f: FLICK, x: 600, y: 880, z: 1.0, dur: 12, tone: 0},
    {f: LEAVE + 4, x: 760, y: 860, z: 1.14, dur: 30, tone: 4},
    {f: W(6, 'tanpa'), x: 900, y: 860, z: 1.14, dur: 26, tone: 4},
    // B7 zoom ke suami uring-uringan (kontras naik)
    {f: B(7), x: 500, y: 1000, z: 1.0, dur: 14, tone: 0},
    {f: B(7) + 16, x: 400, y: 1000, z: 1.3, dur: 16, tone: 2},
    // B8 pan ngikutin suami ke kamar mandi, zoom ke papan RUTINITAS LAMA
    {f: B(8), x: 560, y: 760, z: 1.0, dur: 16, tone: 0},
    {f: W(8, 'lampiaskan'), x: 800, y: 800, z: 1.0, dur: 30, tone: 0},
    {f: W(8, 'rutinitas') - 4, x: 960, y: 760, z: 1.3, dur: 16, tone: 1},
  ],
  shakes: [[W(7, 'iyakan'), 10, 5], [W(8, 'balik') + 4, 6, 4]],
  els: [
    ill('f1_lamp', B(3), B(9), 540, 0, 1, (_t, _k, f) => <I.PendantLampCs t={f} on={LAMP_ON(f)} swing={LAMP_SW(f)} len={150} />,
      {enter: 'none', exit: 'none', reflect: false, layer: 0}),
    // B3-B4 pasangan duduk di tepi kasur
    man('f1_m3', B(3), B(5), 430, 'laughing_on_bed_edge_with_wife', [[B(3), 'laughing'], [B(4) + 6, 'hooked']], {noFurn: true, enter: 'none'}),
    wife('f1_w3', B(3), B(5), 620, 'laughing_with_husband_on_bed', [[B(3), 'laughing'], [B(4) + 10, 'neutral'], [W(4, 'fatal'), 'uncomfortable']], {noFurn: true, enter: 'none'}),
    ill('f1_mt1', B(3) + 10, B(4) + 20, 820, 560, 0.9, (t) => <I.MonthTagCs t={t} n={1} />, {enter: 'pop', reflect: false, layer: 3}),
    ill('f1_mt6', W(4, 'fatal') - 10, B(5), 820, 560, 0.9, (t) => <I.MonthTagCs t={t} n={6} />, {enter: 'pop', reflect: false, layer: 3}),
    ill('f1_dop', B(4) + 8, B(5), 470, 790, 0.68, (_t, _k, f) => <I.DopamineFeedCs t={f} k={sm(prog(f, W(4, 'dopamin') - 12, W(4, 'tinggi') + 10))} />,
      {enter: 'rise', inDur: 16, reflect: false, layer: 0}),
    // B5 suami dingin, istri lewat bawa teh → label OBJEK ditolak → hati retak
    man('f1_m5', B(5), B(6), 400, 'sitting_on_bed_watching_cold', 'cold', {noFurn: true, enter: 'none', look: () => ({x: 1, y: 0})}),
    wife('f1_w5', B(5), B(6), 0, [[B(5), 'walking_with_tea_tray'], [W(5, 'pemuas'), 'crossing_arms_refusing_label'], [W(5, 'insan'), 'standing']],
      [[B(5), 'uncomfortable'], [W(5, 'pemuas'), 'resolute'], [W(5, 'insan'), 'hurt']], {dx: WX5, enter: 'none', inDur: 1}),
    ill('f1_obj', B(5) + 10, B(6), 0, HZ - 551, 1.23, (_t, _k, f) => <g transform={`translate(${WX5(f) / 1.23},0)`}><I.ObjectLabelCs t={f} k={OBJ_K(f)} chestDY={250} /></g>,
      {enter: 'none', reflect: false, layer: 3}),
    // B6 suami nunjuk HP 18+, istri nyalain lampu → ambil bantal → keluar
    man('f1_m6', B(6), B(7), 400, 'pointing_phone_demanding_on_bed', 'irritated', {noFurn: true, enter: 'none', look: (f) => ({x: f < LEAVE ? 1 : 0.6, y: 0})}),
    wife('f1_w6', B(6), B(7), SWITCH_POS.x - 180, [[B(6), 'flicking_light_switch'], [LEAVE, 'standing_up_taking_pillow_leaving']], [[B(6), 'frustrated'], [FLICK + 10, 'resolute']],
      {noFurn: true, dx: WX6, k: act(FLICK - 8, FLICK + 4), op: (f) => 1 - prog(f, W(6, 'kenyamanan'), W(6, 'pasangan') + 4), enter: 'none'}),
    // B7 uring-uringan di kasur
    man('f1_m7', B(7), B(8), 465, [[B(7), 'kicking_blanket_angry'], [W(7, 'bakal'), 'turning_away_on_bed_sulking']], [[B(7), 'angry'], [W(7, 'bakal'), 'sulking']],
      {enter: 'glow', inDur: 8}),
    ill('f1_huff', B(7) + 6, B(8), 300, 900, 1, (t) => <I.HuffPuffsCs t={t} dir={-1} />, {enter: 'pop', reflect: false, layer: 4}),
    // B8 gelembung khayalan → ngendap ke kamar mandi
    man('f1_m8', B(8), W(8, 'sesuai') + 6, 0, 'sneaking_to_bathroom_with_phone', 'sneaky',
      {dx: MX8, op: (f) => 1 - prog(f, ARRIVE + 6, W(8, 'sesuai')), enter: 'glow', inDur: 10, exit: 'none'}),
    ill('f1_bub', B(8) + 4, ARRIVE + 4, 0, HZ - 392, 1.28, (_t, _k, f) => <g transform={`translate(${MX8(f) / 1.28},0)`}><I.FantasyBubbleCs t={f} k={sm(prog(f, B(8) + 4, W(8, 'lampiaskan')))} ceil={620} /></g>,
      {enter: 'none', exit: 'fade', outDur: 10, reflect: false, layer: 3}),
    ill('f1_sign', W(8, 'rutinitas') - 6, B(9), DOOR_X + 90, 500, 1, (t) => <I.BlinkSignCs t={t} />, {enter: 'pop', reflect: false, layer: 3}),
  ],
};
