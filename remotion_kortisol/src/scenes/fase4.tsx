// FASE 4 · JALAN PINTAS (B25-akhir): JALUR JOGGING TAMAN KOTA, malam biru → subuh emas (lintasan basah memantul).
// B25 papan "5 KM" jalur panjang vs celah pagar ke HP 18+ tergeletak (jalan pintas): karakter menyelinap lewat celah, kamera miring.
// B26 duduk di bangku kaki goyang → gigit kuku cek jam tangan 23.59. B27 SUBUH: lampu taman nyala, berhenti jogging membaca papan
// NEUROPLASTICITY (LINK DI BIO). B28 lari menembus matahari terbit sambil melepas balon KORTISOL; kamera mengikuti (benar-benar berpindah,
// bukan treadmill), tarik mundur lebar dan ditahan sampai frame terakhir BGM.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceParkKt, TONES_KT} from '../places/PlacesKt';
import {HZ} from '../places/Places';
import {act, ill, man} from '../characterTrack';
import {LongTrackKt, NeuroSignboardKt, ParkLampKt, Phone18GroundKt, SunriseKt, WatchCloseKt} from '../illustrations/ktIll';
import {TOTAL_FRAMES} from '../timeline';
import {B, W, prog, sm} from './common';

const OTAK25 = W(25, 'otak'), JALAN = W(25, 'jalan'), HILANG = W(25, 'menghilangkan');
const IYA = W(26, 'diiyakan'), GELISAH = W(26, 'gelisah'), BELUM = W(26, 'belum');
const KONSEP = W(27, 'konsep'), SHARE = W(27, 'share');
const LEPAS = W(28, 'lepas'), PULIH = W(28, 'pulihkan');
// lari B28: karakter benar-benar berpindah ke kanan, kamera mengikuti
const RUN_X0 = 360;
const runDx = (f: number) => 700 * prog(f, B(28), TOTAL_FRAMES);

export const F4: SectionDef = {
  id: 'f4', from: B(25), to: TOTAL_FRAMES, tones: TONES_KT.park,
  place: (tone, f) => <PlaceParkKt tone={tone} t={f} />,
  cams: [
    // B25 papan 5 KM (jalur panjang) → "otak" HP 18+ di balik pagar → "jalan" menyelinap (tilt) → "menghilangkan" push
    {f: B(25), x: 420, y: 860, z: 1.05, tone: 0},
    {f: OTAK25 - 4, x: 1000, y: 960, z: 1.3, dur: 14, tone: 1},
    {f: JALAN - 8, x: 840, y: 860, z: 1.0, r: -3.5, dur: 14, tone: 0},
    {f: HILANG - 6, x: 800, y: 800, z: 1.28, r: -2, dur: 12, tone: 2},
    // B26 bangku: "diiyakan" push, "gelisah" push wajah, "belum" jam tangan
    {f: B(26), x: 560, y: 870, z: 1.0, r: 0, dur: 14, tone: 0},
    {f: IYA - 4, x: 560, y: 830, z: 1.2, dur: 12, tone: 1},
    {f: GELISAH - 6, x: 600, y: 760, z: 1.45, dur: 12, tone: 2},
    {f: BELUM - 4, x: 660, y: 780, z: 1.2, dur: 10, ease: 'snap', tone: 1},
    // B27 SUBUH: tarik lebar, "konsep" push ke papan, "share" tilt naik ke LINK DI BIO
    {f: B(27), x: 560, y: 880, z: 0.95, dur: 18, tone: 3},
    {f: KONSEP - 6, x: 680, y: 905, z: 1.2, dur: 14, tone: 4},
    {f: SHARE - 6, x: 690, y: 910, z: 1.24, r: 2, dur: 12, tone: 4},
    // B28 lari menembus matahari terbit: kamera mengikuti, "lepas" balon lepas, lalu tarik mundur lebar ditahan
    {f: B(28), x: 520, y: 860, z: 1.12, r: 0, dur: 14, tone: 4},
    {f: LEPAS - 6, x: 610, y: 760, z: 1.05, dur: 16, tone: 3},
    {f: PULIH, x: 980, y: 860, z: 0.84, dur: 40, tone: 3},
  ],
  shakes: [[JALAN + 6, 8, 4]],
  els: [
    // B25
    ill('f4tr', B(25), B(26) - 8, 330, HZ, 0.8, (t) => <LongTrackKt t={t} />, {enter: 'glow', inDur: 10, outDur: 8, reflect: true, layer: 0}),
    ill('f4ph', OTAK25 - 4, B(26) - 8, 1100, HZ, 1.2, (t) => <Phone18GroundKt t={t} />, {enter: 'pop', inDur: 8, outDur: 8, reflect: true, layer: 0}),
    man('f4m25', JALAN - 10, B(26), 760, 'squeezing_through_fence_gap', 'tempted', {enter: 'rise', inDur: 10, outDur: 8, halo: '#9FC4FF'}),
    // B26 bangku taman → gigit kuku + jam tangan 23.59
    man('f4m26', B(26), B(27), 520, [[B(26), 'sitting_park_bench_bouncing_leg'], [BELUM - 2, 'biting_nails_checking_watch']], [[B(26), 'restless'], [GELISAH, 'sweaty_restless']],
      {inDur: 10, outDur: 8, halo: '#9FC4FF'}),
    ill('f4wa', BELUM - 2, B(27) - 8, 820, 760, 0.72, (t) => <WatchCloseKt t={t} />, {enter: 'pop', inDur: 8, outDur: 8, layer: 4}),
    // B27 subuh: lampu taman, berhenti jogging, papan NEUROPLASTICITY
    ill('f4lp', B(27), B(28) - 10, 160, HZ, 0.9, (t, _k, f) => <ParkLampKt t={t} on={sm(prog(f, B(27) + 4, B(27) + 20))} />, {enter: 'glow', outDur: 10, reflect: true, layer: 0}),
    man('f4m27', B(27), B(28), 470, 'stopping_jog_reading_signboard', [[B(27), 'curious'], [KONSEP + 6, 'hopeful']], {inDur: 10, outDur: 8, halo: '#FFE2A8'}),
    ill('f4sb', B(27) + 8, B(28) - 10, 820, HZ, 0.7, (t, _k, f) => <NeuroSignboardKt t={t} k={sm(prog(f, KONSEP - 2, KONSEP + 16))} />,
      {enter: 'glow', inDur: 12, outDur: 10, reflect: true, layer: 0, glow: '#FFC24A', glowR: 300}),
    // B28 matahari terbit + lari melepas balon (karakter berpindah ke kanan)
    ill('f4sun', B(28), TOTAL_FRAMES, 1100, 1110, 1.0, (t, _k, f) => <SunriseKt t={t} k={sm(prog(f, B(28), PULIH + 30))} />, {enter: 'glow', inDur: 16, exit: 'none', reflect: false, layer: -1}),
    man('f4m28', B(28), TOTAL_FRAMES, RUN_X0, 'running_into_sunrise_releasing_balloon', [[B(28), 'determined'], [LEPAS + 8, 'confident']],
      {inDur: 10, exit: 'none', halo: '#FFE2A8', k: act(LEPAS - 14, LEPAS + 30, 0.3), dx: runDx}),
  ],
};
