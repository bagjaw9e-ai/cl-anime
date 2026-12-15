// FASE 3 · AMIGDALA NAGIH (B19-B24): DI DALAM TAKSI ONLINE, MACET + HUJAN MALAM (merah-oranye, kaca basah, lampu rem di luar).
// B19-B20 kartu otak tampak samping DITEMPEL (taksi DOF blur): stiker 18+ nempel di amigdala, dikelupas gagal, lalu amigdala menyala senang.
// B21-B24 satu karakter di jok belakang (stres → cek navigasi → kepala "presto" berdesis → lega), notifikasi numpuk, klakson macet saat "stres",
// kartu peta RUTE TERCEPAT ke tujuan 18+ (sensor). Balon KORTISOL mengembang lagi lalu kempes saat "plong".
import React from 'react';
import {SectionDef} from './engine';
import {PlaceTaxiKt, TONES_KT} from '../places/PlacesKt';
import {ill, man} from '../characterTrack';
import {KortisolBalloonBigKt} from '../illustrations/ktIll';
import {BrainAmygdalaCardKt, NavMapCardKt, NotifStackKt} from '../assets/ktCards';
import {B, W, prog, sm} from './common';

const BOKEP = W(19, 'bokep'), NEMPEL = W(19, 'menempel'), AMIG = W(19, 'amigdala');
const OTAK20 = W(20, 'otak'), SENANG = W(20, 'senang');
const STRES = W(21, 'stres'), K21 = W(21, 'kortisol');
const CARA = W(22, 'cara'), BUKA = W(22, 'buka'), ONANI = W(22, 'onani');
const PLONG = W(24, 'plong');
// klakson macet: aktif dari "stres" sampai beat 22
const honkAt = (f: number) => (f >= STRES - 2 && f < B(22) ? 1 : 0);
// katup kepala: B23 tekanan naik 0 → 0,7, B24 0,7 → 1 (PSST)
const valveK = (f: number) => (f < B(24) ? 0.001 + 0.7 * sm(prog(f, B(23) + 2, B(24) - 4)) : 0.7 + 0.3 * sm(prog(f, B(24), PLONG)));

export const F3: SectionDef = {
  id: 'f3', from: B(19), to: B(25), tones: TONES_KT.taxi,
  place: (tone, f) => <PlaceTaxiKt tone={tone} t={f} honk={honkAt(f)} />,
  bgBlur: (f) => 8 * sm(prog(f, B(19), B(19) + 10)) * (1 - sm(prog(f, B(21) - 4, B(21) + 8))),
  cams: [
    // B19 kartu otak ditempel; "bokep" stiker nempel; "menempel" push + kelupas gagal; "amigdala" push ke amigdala
    {f: B(19), x: 540, y: 850, z: 1.0, tone: 0},
    {f: NEMPEL - 6, x: 560, y: 870, z: 1.28, dur: 12, tone: 1},
    {f: AMIG - 6, x: 570, y: 905, z: 1.6, dur: 12, tone: 2},
    // B20 tarik balik, "senang" amigdala menyala → push
    {f: B(20), x: 545, y: 860, z: 1.08, dur: 12, tone: 0},
    {f: SENANG - 6, x: 560, y: 880, z: 1.4, dur: 12, tone: 1},
    // B21 jok belakang taksi; "stres" klakson → push; "kortisol" balon
    {f: B(21), x: 560, y: 860, z: 1.0, dur: 14, tone: 0},
    {f: STRES - 4, x: 500, y: 800, z: 1.2, dur: 10, ease: 'snap', tone: 1},
    {f: K21 - 2, x: 470, y: 860, z: 1.1, dur: 12, tone: 2},
    // B22 cek navigasi → kartu peta; "buka" push ke tujuan (sensor); "onani" tarik balik
    {f: B(22), x: 600, y: 860, z: 1.12, dur: 12, tone: 0},
    {f: CARA + 2, x: 700, y: 840, z: 1.0, dur: 14, tone: 0},
    {f: BUKA - 6, x: 950, y: 640, z: 1.5, dur: 12, tone: 1},
    {f: ONANI - 4, x: 690, y: 850, z: 1.05, dur: 12, tone: 0},
    // B23 kepala presto: push ke kepala, guncangan ringan
    {f: B(23), x: 575, y: 720, z: 1.38, dur: 14, tone: 2},
    // B24 PSST → tarik mundur (lega)
    {f: B(24) + 2, x: 560, y: 860, z: 1.02, dur: 18, tone: 0},
  ],
  shakes: [[STRES, 10, 6], [B(23) + 20, 24, 4], [B(24), 8, 7]],
  els: [
    // B19-B20 kartu otak
    ill('f3br', B(19), B(21), 540, 840, 1.0, (t, _k, f) => (
      <BrainAmygdalaCardKt t={t} stick={sm(prog(f, BOKEP - 3, BOKEP + 7))} peel={prog(f, NEMPEL + 2, NEMPEL + 34)} glow={sm(prog(f, OTAK20, SENANG))} />
    ), {enter: 'tape', inDur: 10, exit: 'slideOut', outDur: 10, layer: 3}),
    // B21-B24 satu karakter di jok belakang
    man('f3m', B(21), B(25), 600, [[B(21), 'sitting_in_taxi_backseat_stressed'], [B(22), 'checking_navigation_phone'], [B(23), 'venting_steam_from_head']],
      [[B(21), 'stressed'], [B(22), 'tempted'], [B(23), 'frustrated'], [B(24) + 4, 'relieved']],
      {inDur: 10, exit: 'none', halo: '#FFB08A', haloAmt: 0.9,
        k: (f) => (f < B(22) ? 0.001 + sm(prog(f, STRES - 4, B(22) - 6)) : f < B(23) ? 0.001 + sm(prog(f, B(22) + 4, BUKA)) : valveK(f))}),
    ill('f3nt', STRES - 6, B(22), 340, 500, 0.62, (t, _k, f) => <NotifStackKt t={t} n={1 + 3 * sm(prog(f, STRES - 6, K21 + 8))} />, {enter: 'none', exit: 'fade', outDur: 8, layer: 4}),
    ill('f3bl', K21 - 4, B(25), 400, 1190, 0.55, (t, _k, f) => (
      <KortisolBalloonBigKt t={t} inflate={0.3 + 0.7 * sm(prog(f, K21 - 4, B(22) + 10))} limp={sm(prog(f, PLONG - 8, PLONG + 14))} string={200} />
    ), {enter: 'pop', inDur: 8, exit: 'none', reflect: false, layer: 2}),
    // B22 kartu peta RUTE TERCEPAT (rute jalan, tujuan disensor)
    ill('f3nav', CARA - 4, B(23), 880, 780, 0.85, (t, _k, f) => <NavMapCardKt t={t} route={sm(prog(f, CARA, BUKA))} />, {enter: 'slide', inDur: 10, exit: 'slideOut', outDur: 8, layer: 3}),
  ],
};
