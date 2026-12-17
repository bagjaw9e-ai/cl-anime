// FASE 4 (beat 16-19): taman bermain kosong malam (masuk FADE LEWAT GELAP → reveal). Lampu taman = sumber cahaya.
// B16 scroll HP di bawah lampu, folder KOREA / JEPANG / AMERIKA muncul satu per satu di kata (isi blur + sensor + 18+, tanpa orang), zoom ke folder
// (magenta); B17 close-up ekstrem mata kosong + lampu terpantul di pupil (push-in, kontras naik); B18 ayunan kosong di sebelah bergoyang angin
// (pull-out kecil); B19 duduk di ayunan melamun, sisa tetesan pink jatuh pelan dari rambut (callback B4), pull-out pelan ke lebar → ditahan.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceTaman, TONES} from '../places/Places';
import {ill, man} from '../characterTrack';
import {EyesCloseUp, NationFolder, PinkDrops} from '../illustrations/dpIll';
import {B, W, cl, prog, sm} from './common';
import {TOTAL_FRAMES, VO_END_F} from '../timeline';

export const SW_X = 480;                     // karakter = posisi ayunan miliknya (SWING_PIVOT 720 @ skala 1)
const FACE = {x: SW_X + 4, y: 1200 - 528};   // pusat mata (pose gazing_far_empty_eyes)
const EYE_F = W(17, 'matanya') - 2;
const FOLD = [['KOREA', W(16, 'korea'), 790, 470], ['JEPANG', W(16, 'jepang'), 865, 700], ['AMERIKA', W(16, 'amerika'), 785, 930]] as const;

export const F4: SectionDef = {
  id: 'f4', from: B(16), to: TOTAL_FRAMES, tones: TONES.taman,
  place: (tone, f) => <PlaceTaman tone={tone} t={f} swingX={SW_X} ownSwing={f < B(19) - 2}
    swing2={0.25 + 0.75 * sm(prog(f, B(18) - 10, B(18) + 20))} />,
  cams: [
    {f: B(16), x: 560, y: 760, z: 0.96},
    {f: B(16) + 8, x: 500, y: 820, z: 1.12, dur: 60, tone: 3, c: 1.06},          // reveal → dorong pelan ke HP
    {f: W(16, 'bagaimana', 2) - 4, x: 700, y: 700, z: 1.32, dur: 22, tone: 1, c: 1.14}, // zoom ke folder, magenta
    {f: W(16, 'gitu') - 2, x: 560, y: 780, z: 1.04, dur: 14},
    {f: B(17) + 6, x: FACE.x, y: FACE.y + 40, z: 1.6, dur: 30, tone: 2, c: 1.16},  // B17 push-in ke wajah
    {f: EYE_F - 6, x: FACE.x, y: FACE.y + 10, z: 3.2, dur: 18, tone: 2, c: 1.28},      // close-up ekstrem mata, kontras naik
    {f: B(18) - 4, x: 640, y: 760, z: 1.18, dur: 16},                               // B18 pull-out kecil: ayunan kosong
    {f: B(19) + 4, x: SW_X, y: 700, z: 1.3, dur: 18, tone: 3, c: 1.08},
    {f: W(19, 'karena'), x: 540, y: 790, z: 0.94, dur: VO_END_F - W(19, 'karena') - 10}, // pull-out pelan ke lebar → ditahan
  ],
  bgBlur: (_f, c) => cl((c.z - 1.35) / 1.0) * 5,
  els: [
    man('f4_m', B(16), TOTAL_FRAMES, SW_X,
      [[B(16), 'scrolling_folders_under_streetlight'], [B(17) - 2, 'gazing_far_empty_eyes'], [B(19) - 2, 'sitting_on_swing_daydreaming']],
      [[B(16), 'hooked'], [B(17) - 2, 'far_gaze']],
      {s: 1, enter: 'none', exit: 'none', light: {x: -0.75, y: -0.66}}),
    ill('f4_fold', FOLD[0][1] - 4, B(17) + 4, 0, 0, 1, (_t, _k, f) => (
      <g>{FOLD.map(([lb, at, x, y]) => f >= at - 4 && (
        <g key={lb} transform={`translate(${x},${y}) scale(${0.62 * (0.6 + 0.4 * sm(prog(f, at - 4, at + 6)))})`} opacity={prog(f, at - 4, at + 4)}><NationFolder label={lb} t={f} /></g>
      ))}</g>
    ), {enter: 'none', exit: 'fade', layer: 3}),
    ill('f4_eyes', EYE_F + 4, B(18) - 2, FACE.x, FACE.y, 0.36, (t) => <EyesCloseUp t={t} lamp="#FFF0C8" tall={0.85} />, {enter: 'glow', inDur: 10, exit: 'fade', outDur: 8, layer: 5}),
    ill('f4_drops', W(19, 'terdiguyur') - 6, TOTAL_FRAMES, SW_X, 470, 1.2, (_t, _k, f) => <PinkDrops t={f} n={7} spread={60} fallH={360} />,
      {enter: 'glow', inDur: 20, exit: 'none', layer: 4}),
  ],
};
