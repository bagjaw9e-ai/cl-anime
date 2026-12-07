// HARI 1-3 (beat 5-12): KAMAR KOS malam (panggung samping ungu-navy, keramik mengkilap). Tata letak dunia: jendela x≈-250, ranjang x 260,
// nakas x 860, lemari x 1180, kipas di atas ranjang, bohlam gantung x 560. Tiap zoom-in ganti tone (ungu pekat -> navy dingin kontras).
import React from 'react';
import {SectionDef} from './engine';
import {PlaceKosNight, TONES_TH} from '../places/Stages';
import {HZ} from '../places/Places';
import {act, ill, man} from '../characterTrack';
import {BodyCheckCard} from '../assets/thCards';
import {CeilingFanTh, HangingBulbTh, NightstandTh, WardrobeTh, WornPathTh} from '../illustrations/thIll';
import {StageChip} from '../components/StageChip';
import {B, W, prog, sm} from './common';

const chip = (id: string, a: number, b: number, text: string, x: number, y = 500) =>
  ill(id, a, b, x, y, 1.15, (t) => <StageChip x={0} y={0} text={text} t={t} dur={b - a} />, {enter: 'none', exit: 'none', reflect: false, layer: 4});
const S = B(5), E = B(13);
const wardrobe = (f: number) => {
  const sl = W(11, 'dan');
  const open = f < sl ? sm((f - B(11, 4)) / 8) : 1 - sm((f - sl) / 5);
  return {open, slam: f >= sl + 4 && f < sl + 22 ? (f - sl - 4) / 18 : 0};
};

export const H13: SectionDef = {
  id: 'h13', from: S, to: E, tones: TONES_TH.kosNight, spot: '#B9A8FF',
  place: (tone, f) => <PlaceKosNight tone={tone} t={f} />,
  cams: [
    // B5 pull-out dari whiteboard -> kamar kos terungkap; mikro-beat push ke wajah berkeringat
    {f: S, x: 320, y: 980, z: 1.7},
    {f: S + 1, x: 440, y: 900, z: 0.95, dur: 24},
    {f: W(5, 'paling'), x: 300, y: 940, z: 1.2, dur: 14},
    // B6 kartu CEK TUBUH
    {f: B(6), x: 540, y: 880, z: 1.0, dur: 10},
    {f: B(6, 4), x: 660, y: 860, z: 1.25, dur: 12},
    // B7 jejak aus ke nakas: tilt turun ke lantai
    {f: B(7), x: 560, y: 900, z: 1.0, dur: 10},
    {f: B(7, 6), x: 620, y: 1010, z: 1.2, dur: 16},
    {f: B(7, 40), x: 760, y: 980, z: 1.3, dur: 30},
    // B8 "Bosen": zoom ke kipas
    {f: B(8), x: 300, y: 860, z: 1.0, dur: 10},
    {f: B(8, 2), x: 300, y: 660, z: 1.35, dur: 12},
    // B9 "sendirian": pull-out pelan di bawah satu bohlam
    {f: B(9), x: 560, y: 820, z: 1.3, dur: 10},
    {f: B(9, 2), x: 560, y: 860, z: 1.0, dur: 18},
    // B10 "pegang HP": pan horizontal ngikutin merangkak
    {f: B(10), x: 520, y: 1000, z: 1.15, dur: 10},
    {f: B(10, 1), x: 760, y: 1010, z: 1.2, dur: 14, ease: 'lin'},
    // B11 whip ke lemari
    {f: B(11), x: 1020, y: 900, z: 1.0, dur: 10, ease: 'snap'},
    {f: W(11, 'dan'), x: 1060, y: 880, z: 1.12, dur: 10},
    // B12 lemari bergetar: shake + push, kontras naik
    {f: B(12), x: 1060, y: 900, z: 1.0, dur: 10},
    {f: B(12, 6), x: 1060, y: 880, z: 1.3, dur: 20},
    {f: W(12, 'withdrawal'), x: 1040, y: 860, z: 1.5, dur: 30},
  ],
  shakes: [[W(11, 'dan') + 2, 10, 14], [B(12, 4), 100, 5]],
  focus: (f) => (f >= B(9) && f < B(10) ? [560, 860, 360, 520] : [540, 880, 520, 660]),
  els: [
    // B5
    chip('c5', S + 6, B(6), 'MALAM KE-1', 440),
    ill('fan5', S, B(6), 280, 440, 0.8, (t) => <CeilingFanTh t={t} rod={80} speed={1.4} />, {enter: 'none', reflect: false, layer: 0}),
    man('m5', S, B(6), 280, 'kicking_off_blanket_sweaty', 'sweaty_restless', {enter: 'none', k: act(S + 8, W(5, 'paling'))}),
    // B6 kartu CEK TUBUH (Lapar/Haus/Sakit ✗ -> AMAN)
    man('m6', B(6), B(7), 240, 'reading_body_checklist', 'relieved', {inDur: 8}),
    ill('card6', B(6), B(7), 700, 840, 0.78, (t, k) => <BodyCheckCard t={t} k={0.1 + k * 0.95} />, {enter: 'tape', inDur: 8}),
    // B7 jejak kaki aus ranjang -> nakas (HP menyala)
    ill('path7', B(7), B(8), 300, HZ + 40, 0.86, (t, k) => <WornPathTh t={t} k={k * 1.2} />, {enter: 'glow', reflect: false, layer: 0}),
    ill('ns7', B(7), B(11), 860, HZ, 0.9, (t) => <NightstandTh t={t} />, {enter: 'glow', reflect: true, layer: 0}),
    man('m7', B(7), B(8), 360, 'following_worn_footpath', 'tempted', {inDur: 8, dx: (f) => sm(prog(f, B(7, 6), B(8))) * 300}),
    // B8 "Bosen" rebahan lihat kipas + chip jam
    chip('c8', B(8), B(9), 'JAM 23.47', 300, 470),
    ill('fan8', B(8), B(9), 280, 440, 0.8, (t) => <CeilingFanTh t={t} rod={80} speed={0.5} />, {enter: 'none', reflect: false, layer: 0}),
    man('m8', B(8), B(9), 280, 'lying_watching_ceiling_fan', 'bored', {enter: 'none'}),
    // B9 "sendirian": semua gelap kecuali satu bohlam
    ill('dark9', B(9), B(10), 0, 0, 1, () => <rect x={-900} y={-400} width={2880} height={2800} fill="#05040C" opacity={0.6} />, {enter: 'glow', inDur: 4, outDur: 4, reflect: false, layer: -1}),
    ill('bulb9', B(9), B(10), 560, 440, 1, (t) => <HangingBulbTh t={t} on={1} len={240} />, {enter: 'none', reflect: false, layer: 0}),
    man('m9', B(9), B(10), 560, 'sitting_alone_under_bulb', 'lonely', {enter: 'none', halo: '#FFD23F'}),
    // B10 merangkak cepat ke HP charging
    man('m10', B(10), B(11), 420, 'crawling_to_charging_phone', 'tempted', {enter: 'none', dx: (f) => prog(f, B(10), B(11)) * 120}),
    // B11 HP 18+ -> dijejalkan ke lemari, pintu dibanting
    ill('wd11', B(11), E, 1180, HZ, 0.95, (t, _k, f) => { const w = wardrobe(f); return <WardrobeTh t={t} open={f < B(12) ? w.open : 0} slam={w.slam}
      shake={f >= B(12) ? 1 : 0} leak={f >= B(12) ? sm((f - B(12)) / 10) : 0} />; }, {enter: 'none', reflect: true, layer: 0}),
    man('m11', B(11), B(12), 900, 'stuffing_phone_in_wardrobe', 'panicked', {enter: 'none', k: act(B(11, 6), W(11, 'dan'))}),
    // B12 menahan lemari bergetar, keringat dingin
    man('m12', B(12), E, 920, 'leaning_on_shaking_wardrobe', 'sweaty_restless', {enter: 'none'}),
  ],
};
