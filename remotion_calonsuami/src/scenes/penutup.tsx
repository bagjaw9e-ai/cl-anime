// PENUTUP · UNTUK PARA ISTRI (beat 21-22): ruang keluarga malam yang sepi (sofa kiri, rak bingkai KOSONG x 590-1010, lampu berdiri x 1010).
// B21: jendela malam memantulkan suami yang janji + kalender "BESOK" yang terus geser. B22: otak dikerubungi seribu layar → pull-out pelan ke rak,
// istri natap bingkai kosong, lampu berdiri satu-satunya meredup. Setelah VO selesai frame terakhir ditahan (Main.tsx).
import React from 'react';
import {SectionDef} from './engine';
import {PlaceKeluargaCs, SHELF, TONES_CS} from '../places/PlacesCs';
import {HZ} from '../places/Places';
import {ill, man, wife} from '../characterTrack';
import * as I from '../illustrations/csIll';
import {B, W, prog, sm} from './common';
import {TOTAL_FRAMES} from '../timeline';

const GM = W(22, 'gimana');
const LAMP = (f: number) => 1 - 0.65 * sm(prog(f, W(22, 'keluarga'), W(22, 'perjuangkan') + 24));
export const END_S: SectionDef = {
  id: 'end', from: B(21), to: TOTAL_FRAMES, tones: TONES_CS.keluarga,
  place: (tone, f) => <PlaceKeluargaCs tone={tone} t={f} lamp={LAMP(f)} />,
  cams: [
    {f: B(21), x: 520, y: 860, z: 1.0, tone: 0},
    {f: W(21, 'naif') - 10, x: 300, y: 690, z: 1.42, dur: 18, tone: 1},
    {f: W(21, 'berhenti') - 8, x: 620, y: 600, z: 1.42, dur: 18, tone: 1},
    // B22 zoom ke otak seribu layar → pull-out pelan ke wide (rak + istri)
    {f: B(22), x: 540, y: 690, z: 1.5, dur: 16, tone: 2},
    {f: GM - 4, x: 640, y: 880, z: 1.0, dur: 90, tone: 0},
  ],
  els: [
    ill('e_fr', B(21), TOTAL_FRAMES, SHELF.x, SHELF.y, 0.78, (_t, _k, f) => <I.EmptyFramesCs t={f} lit={f > GM ? 0.8 : 0.4} />, {enter: 'none', exit: 'none', reflect: false, layer: 0}),
    ill('e_lamp', B(21), TOTAL_FRAMES, 1010, HZ, 0.85, (_t, _k, f) => <I.FloorLampCs t={f} on={LAMP(f)} />, {enter: 'none', exit: 'none', reflect: true, layer: 0}),
    // B21 jendela pantulan janji + kalender BESOK geser
    ill('e_win', B(21), B(22) + 10, 300, 690, 0.82, (t) => <I.WindowPromiseCs t={t} />, {enter: 'glow', inDur: 10, reflect: false, layer: 0}),
    ill('e_cal', W(21, 'kalau') - 8, B(22) + 10, 620, 560, 0.62, (t) => <I.SlidingCalendarCs t={t + 30} />, {enter: 'pop', reflect: false, layer: 1}),
    wife('e_w21', B(21), B(22), 480, 'standing_at_window_thinking', [[B(21), 'sad'], [W(21, 'naif'), 'resolute']], {enter: 'glow', look: () => ({x: -1, y: -0.3})}),
    // B22 seribu layar → pull-out ke rak keluarga
    ill('e_1000', B(22), GM + 16, 540, 880, 0.74, (_t, _k, f) => <I.ThousandScreensCs t={f} k={sm(prog(f, B(22) + 4, W(22, 'kendalikan') + 6))} />, {enter: 'pop', reflect: false, layer: 3}),
    man('e_m22', GM, TOTAL_FRAMES, 290, 'staring_blank_at_family_shelf', 'absent', {enter: 'glow', inDur: 18, haloAmt: 0.6}),
    wife('e_w22', GM, TOTAL_FRAMES, 640, 'looking_at_empty_frame', 'sad', {enter: 'glow', inDur: 18, halo: '#FFC27A'}),
  ],
};
