// FASE 1 · DOPAMIN PALSU (B5-B10): ARCADE MALAM neon ungu, lantai mengkilap. Tata letak dunia: mesin tinju x 760, mesin capit x 1500,
// kabinet 18+ x -380, tuas KORTISOL (props pose) x ±480. Kamera pan/whip/zoom membawa tiap subjek ke tengah;
// setiap zoom-in ganti tone (ungu → magenta → biru-ungu kontras), tuas ditarik = tone padam (3) + tilt turun.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceArcadeKt, TONES_KT} from '../places/PlacesKt';
import {HZ} from '../places/Places';
import {act, ill, man} from '../characterTrack';
import {ClawMachineKt, PunchMachineKt, RubberStampKt, TokenCabinetKt} from '../illustrations/ktIll';
import {KEYPOINTS} from '../subtitles';
import {B, W, cl, prog, sm} from './common';

// layar STRES sinkron dengan poin penting COUNT (120 → 999, ease-out 22 frame mulai saat badge muncul)
const KS5 = Math.round((KEYPOINTS.find((c) => c.beat === 5)?.s ?? 7) * 30);
const stresVal = (f: number) => (f < KS5 ? 120 * sm(prog(f, B(5) + 4, KS5)) : 120 + 879 * (1 - Math.pow(1 - cl((f - KS5) / 22), 3)));

// pukulan rig: siklus 0,8 dtk, tangan lurus di fase 0,6-0,72 → bantalan mesin terayun sesudahnya
const hitAt = (f: number) => { const c = ((f / 30) / 0.8) % 1; return c < 0.55 ? 0 : (c - 0.55) / 0.45; };
const punchFrames = (a: number, b: number) => { const out: number[] = []; for (let f = a; f < b; f++) if (hitAt(f) > 0 && hitAt(f - 1) === 0) out.push(f + 3); return out; };
// stempel: hentakan (k 0,35) tepat di frame `slam`
export const stampK = (f: number, slam: number) => cl((f - (slam - 12)) / 34);

const TINGGI = W(5, 'tinggi'), PUAS = W(7, 'puas'), RUSAK = W(9, 'rusak'), TURUN = W(10, 'diturunkan');
export const F1: SectionDef = {
  id: 'f1', from: B(5), to: B(11), tones: TONES_KT.arcade,
  place: (tone, f) => <PlaceArcadeKt tone={tone} t={f} />,
  cams: [
    // B5 mesin tinju: masuk, push ke layar STRES saat "tinggi"
    {f: B(5), x: 560, y: 880, z: 0.95, tone: 0},
    {f: B(5) + 2, x: 570, y: 905, z: 1.12, dur: 14, tone: 1},
    {f: TINGGI - 4, x: 600, y: 870, z: 1.28, dur: 12, tone: 2},
    // B6 pan kanan ke mesin capit, push ke bola DOPAMIN
    {f: B(6), x: 1360, y: 890, z: 1.0, dur: 14, tone: 0},
    {f: W(6, 'dopamin') - 6, x: 1420, y: 920, z: 1.12, dur: 12, tone: 1},
    // B7 bola kempes + stempel PALSU
    {f: B(7), x: 1290, y: 880, z: 1.0, dur: 10, tone: 0},
    {f: PUAS - 8, x: 1220, y: 915, z: 1.12, dur: 10, ease: 'snap', tone: 2},
    // B8 whip kiri ke kabinet 18+, koin terus masuk
    {f: B(8), x: -470, y: 880, z: 1.0, dur: 10, ease: 'snap', tone: 0},
    {f: W(8, 'PMO') - 6, x: -450, y: 900, z: 1.15, dur: 12, tone: 1},
    // B9 zoom-in ke lubang koin RESEPTOR
    {f: B(9), x: -380, y: 1020, z: 1.4, dur: 14, tone: 2},
    // B10 pull-out: tuas KORTISOL; "kadar kortisol" push ke pelat; "diturunkan" tuas turun, lampu padam, tilt turun
    {f: B(10), x: 430, y: 880, z: 1.0, dur: 16, tone: 0},
    {f: W(10, 'kadar') - 4, x: 470, y: 960, z: 1.3, dur: 12, tone: 1},
    {f: TURUN - 2, x: 450, y: 930, z: 1.18, r: 3, dur: 18, tone: 3},
  ],
  shakes: [...punchFrames(B(5) + 4, B(6)).map((f) => [f, 6, 6] as [number, number, number]), [PUAS, 8, 8], [RUSAK, 12, 10], [TURUN + 6, 10, 7]],
  els: [
    // B5
    man('f1m5', B(5), B(6), 400, 'punching_arcade_bag', 'stressed', {inDur: 8, outDur: 6}),
    ill('f1pm', B(5), B(6), 690, HZ, 0.75, (t, _k, f) => <PunchMachineKt t={t} hit={hitAt(f)} val={stresVal(f)} />,
      {enter: 'glow', inDur: 8, outDur: 6, reflect: true, layer: 0}),
    // B6-B7 mesin capit
    // B6-B7 satu karakter: main mesin capit → pegang bola hadiah kempes (pose blend, tanpa ganti elemen)
    man('f1m6', B(6) + 6, B(8), 1180, [[B(6), 'playing_claw_machine'], [B(7), 'holding_deflated_prize']], [[B(6), 'tempted'], [B(7), 'disappointed']],
      {inDur: 8, exit: 'none', k: (f) => (f < B(7) ? 0 : act(B(7) + 2, PUAS + 6)(f))}),
    ill('f1cm', B(6) + 6, B(8), 1500, HZ, 0.75, (t, _k, f) => <ClawMachineKt t={t} claw={0.8 * prog(f, B(6) + 4, B(7) - 2)} />, {enter: 'glow', inDur: 8, exit: 'none', reflect: true, layer: 0}),
    ill('f1st', PUAS - 12, B(8), 1180, 890, 0.62, (t, _k, f) => <RubberStampKt t={t} k={stampK(f, PUAS)} text="PALSU" side={1} />, {enter: 'none', exit: 'none', reflect: false, layer: 4}),
    // B8-B9 kabinet 18+ + lubang koin RESEPTOR
    man('f1m8', B(8), B(9) + 2, -700, 'feeding_coins_repeatedly', [[B(8), 'hooked'], [RUSAK, 'frustrated']], {inDur: 8, outDur: 6}),
    ill('f1tc', B(8), B(10), -380, HZ, 0.75, (t, _k, f) => <TokenCabinetKt t={t} n={1 + 49 * sm(prog(f, B(8) + 4, B(9) + 10))} dent={sm(prog(f, RUSAK - 4, RUSAK + 4))} feed={f < RUSAK} />,
      {enter: 'glow', inDur: 8, outDur: 6, reflect: true, layer: 0}),
    // B10 tuas KORTISOL ditarik turun → lampu arcade padam (tone 3)
    man('f1m10', B(10), B(11), 360, 'pulling_big_lever_down', 'determined', {inDur: 8, k: act(TURUN - 6, TURUN + 12)}),
  ],
};
