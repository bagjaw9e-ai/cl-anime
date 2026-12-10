// FASE 2 · MAGNESIUM (B11-B18): DAPUR APARTEMEN SIANG terang, meja marmer + backsplash hijau. Tata letak dunia: balon KORTISOL x 330,
// kartu tabel periodik x 760, kartu tubuh/pabrik di tengah (DOF blur dapur), lemari dapur x 280 (pose), toples almond di meja x 800,
// kacang dituang x 1120, cokelat → bayam x 1350 (wastafel di kanan), makan almond santai x 640 + balon kempes x 900.
// Tiap zoom-in ganti tone (putih-hijau → hangat → hijau segar kontras), kartu "difoto" (flash) per makanan, ritme cepat B14-B17.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceKitchenKt, TONES_KT} from '../places/PlacesKt';
import {act, ill, man} from '../characterTrack';
import {AlmondJarKt, KortisolBalloonBigKt, PeanutPourKt} from '../illustrations/ktIll';
import {BodyFactoryCardKt, FoodShotKt, PeriodicCardKt, PolaroidKt} from '../assets/ktCards';
import {B, W, cl, prog, sm} from './common';
import {stampK} from './fase1';

const K11 = W(11, 'kortisol'), TUBUH = W(11, 'tubuh'), MG11 = W(11, 'magnesium');
const TIDAK = W(12, 'tidak'), PROD = W(12, 'memproduksi'), MG12 = W(12, 'magnesium');
const MAKAN = W(13, 'makanan'), ALMOND = W(14, 'almond'), MG18 = W(18, 'magnesium'), TURUN = W(18, 'menurunkan');
// polaroid "difoto": kilat putih 6 frame saat muncul
const flashAt = (f: number, a: number) => (f < a ? 0 : 1 - cl((f - a) / 6));

export const F2: SectionDef = {
  id: 'f2', from: B(11), to: B(19), tones: TONES_KT.kitchen,
  place: (tone, f) => <PlaceKitchenKt tone={tone} t={f} />,
  // DOF: dapur blur saat kartu tubuh jadi fokus
  bgBlur: (f) => 7 * sm(prog(f, B(12), B(12) + 10)) * (1 - sm(prog(f, B(13) - 6, B(13) + 4))),
  cams: [
    // B11 balon KORTISOL → "tubuh" geser ke kanan → "magnesium" push ke kartu Mg
    {f: B(11), x: 480, y: 880, z: 1.0, tone: 0},
    {f: K11 - 4, x: 420, y: 880, z: 1.22, dur: 12, tone: 1},
    {f: TUBUH - 4, x: 560, y: 860, z: 1.0, dur: 14, tone: 0},
    {f: MG11 - 6, x: 700, y: 810, z: 1.25, dur: 12, tone: 2},
    // B12 kartu tubuh di tengah; "tidak" push ke pabrik Mg (pintu gulung tutup), "magnesium" cap
    {f: B(12), x: 540, y: 845, z: 1.0, dur: 12, tone: 0},
    {f: TIDAK - 6, x: 540, y: 870, z: 1.25, dur: 14, tone: 1},
    // B13 lemari dapur menyala
    {f: B(13), x: 470, y: 880, z: 1.0, dur: 14, tone: 0},
    {f: MAKAN - 4, x: 540, y: 926, z: 1.25, dur: 12, tone: 2},
    // B14-B17 ritme cepat: snap pan per makanan
    {f: B(14), x: 860, y: 900, z: 1.12, dur: 10, ease: 'snap', tone: 1},
    {f: B(15), x: 1236, y: 880, z: 1.15, dur: 8, ease: 'snap', tone: 2},
    {f: B(16), x: 1250, y: 905, z: 1.1, dur: 8, ease: 'snap', tone: 1},
    {f: B(17), x: 1290, y: 913, z: 1.12, dur: 8, ease: 'snap', tone: 2},
    // B18 makan almond santai; "magnesium" push; "menurunkan" pull-out lebar, balon kempes
    {f: B(18), x: 720, y: 890, z: 1.05, dur: 16, tone: 0},
    {f: MG18 - 6, x: 720, y: 913, z: 1.2, dur: 12, tone: 1},
    {f: TURUN - 4, x: 740, y: 880, z: 0.98, dur: 18, tone: 2},
  ],
  els: [
    // B11
    ill('f2b', B(11), MG11 - 2, 380, 1170, 0.95, (t, _k, f) => <KortisolBalloonBigKt t={t} inflate={0.85 + 0.15 * Math.sin(f * 0.12)} string={220} />,
      {enter: 'pop', inDur: 10, exit: 'fade', outDur: 8, reflect: true, layer: 1}),
    ill('f2pc', TUBUH, B(12), 720, 800, 0.9, (t, _k, f) => <PeriodicCardKt t={t} sweep={prog(f, MG11 - 2, MG11 + 14)} />, {enter: 'slide', exit: 'slideOut', outDur: 8, layer: 3}),
    // B12 kartu tubuh berpakaian + pabrik Mg (tutup) + cap NGGAK PRODUKSI
    ill('f2bf', B(12), B(13), 540, 840, 0.9, (t, _k, f) => <BodyFactoryCardKt t={t} close={sm(prog(f, TIDAK, PROD))} stamp={stampK(f, MG12)} />,
      {enter: 'tape', inDur: 10, exit: 'slideOut', outDur: 8, layer: 3}),
    // B13 lemari dapur menyala
    man('f2m13', B(13), B(14) + 4, 280, 'opening_pantry_glowing', [[B(13), 'curious'], [MAKAN, 'excited']], {inDur: 8, outDur: 6, k: act(B(13) + 4, MAKAN + 4)}),
    // B14 toples almond menggelinding di meja + polaroid ALMOND
    ill('f2aj', B(14), B(15), 700, 958, 1.2, (t, _k, f) => <g transform={`translate(${-60 + 80 * sm(prog(f, B(14), ALMOND + 6))},0)`}><AlmondJarKt t={t} roll={prog(f, B(14), ALMOND + 6) * 0.9} /></g>,
      {enter: 'pop', inDur: 8, exit: 'none', reflect: false, layer: 2}),
    ill('f2p1', ALMOND - 2, B(15), 1060, 690, 1.05, (t, _k, f) => <PolaroidKt t={t} caption="ALMOND" bg="#3A2A1E" flash={flashAt(f, ALMOND - 2)} rot={5}><FoodShotKt t={t} kind="almond" /></PolaroidKt>,
      {enter: 'flash', inDur: 6, exit: 'none', layer: 4}),
    // B15 kacang dituang + polaroid KACANG
    ill('f2pp', B(15), B(16), 1120, 958, 0.85, (t, _k, f) => <PeanutPourKt t={t} k={prog(f, B(15) - 2, B(16) + 4)} />, {enter: 'pop', inDur: 6, exit: 'none', reflect: false, layer: 2}),
    ill('f2p2', B(15) + 2, B(16), 1400, 720, 1.05, (t, _k, f) => <PolaroidKt t={t} caption="KACANG" bg="#3A2A1E" flash={flashAt(f, B(15) + 2)} rot={-5}><FoodShotKt t={t} kind="kacang" /></PolaroidKt>,
      {enter: 'flash', inDur: 6, exit: 'none', layer: 4}),
    // B16-B17 satu karakter: patah cokelat → cuci bayam (wastafel di kanan)
    man('f2m16', B(16), B(18), 1300, [[B(16), 'cracking_chocolate_bar'], [B(17), 'washing_spinach']], [[B(16), 'excited'], [B(17), 'curious']],
      {enter: 'pop', inDur: 6, exit: 'none', k: act(B(16), B(17) - 2)}),
    ill('f2p3', B(16) + 2, B(17), 1040, 720, 0.8, (t, _k, f) => <PolaroidKt t={t} caption="COKELAT" bg="#2A1A14" flash={flashAt(f, B(16) + 2)} rot={4}><FoodShotKt t={t} kind="cokelat" /></PolaroidKt>,
      {enter: 'flash', inDur: 6, exit: 'none', layer: 4}),
    ill('f2p4', B(17) + 2, B(18), 1050, 720, 0.8, (t, _k, f) => <PolaroidKt t={t} caption="BAYAM" bg="#1E3A26" flash={flashAt(f, B(17) + 2)} rot={-4}><FoodShotKt t={t} kind="bayam" /></PolaroidKt>,
      {enter: 'flash', inDur: 6, exit: 'none', layer: 4}),
    // B18 makan almond santai + balon KORTISOL mengempis saat "menurunkan"
    man('f2m18', B(18), B(19), 560, 'eating_almonds_relaxed', [[B(18), 'calm'], [TURUN + 6, 'relieved']], {inDur: 10, exit: 'none'}),
    ill('f2b2', B(18) + 6, B(19), 930, 1180, 0.65, (t, _k, f) => <KortisolBalloonBigKt t={t} inflate={1} limp={sm(prog(f, TURUN - 2, TURUN + 26))} string={220 - 90 * sm(prog(f, TURUN, TURUN + 30))} />,
      {enter: 'pop', inDur: 10, exit: 'none', reflect: true, layer: 1}),
  ],
};
