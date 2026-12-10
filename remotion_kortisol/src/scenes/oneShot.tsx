// HOOK B3 + ONE SHOT B4: kamar tidur malam yang SAMA, satu shot kontinu TANPA cut (B3 = tempat ke-3 quick cut hook = awal one shot).
// B3: laptop di pangkuan (layar 18+ blur + sensor + badge, kecerahan diturunkan), snap push lalu tahan.
// B4: zoom pelan kontinu 1,18x → 2,5x (segmen linear di ruang log), ruangan ungu → magenta → merah + kontras naik bertahap,
// balon merah "KORTISOL" mengembang di atas laptop, pose clutching_neck_tense. TANPA ilustrasi otak.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceBedroomKt, TONES_KT} from '../places/PlacesKt';
import {act, ill, man} from '../characterTrack';
import {KortisolBalloonBigKt} from '../illustrations/ktIll';
import {B, W, prog, sm} from './common';

const K4 = W(4, 'kortisol');
export const ONESHOT: SectionDef = {
  id: 'one', from: B(3), to: B(5), tones: TONES_KT.bed,
  place: (tone, f) => <PlaceBedroomKt tone={tone} t={f} />,
  cams: [
    {f: B(3), x: 540, y: 900, z: 1.0, tone: 0},
    {f: B(3) + 1, x: 545, y: 925, z: 1.18, dur: 10, ease: 'snap', tone: 1},
    // ONE SHOT: zoom lambat kontinu + tone ungu → merah, kontras naik
    {f: B(4), x: 560, y: 912, z: 1.5, dur: 19, ease: 'lin', tone: 2},
    {f: B(4) + 19, x: 585, y: 896, z: 1.95, dur: 19, ease: 'lin', tone: 3},
    {f: B(4) + 38, x: 610, y: 880, z: 2.5, dur: B(5) - B(4) - 38, ease: 'lin', tone: 4},
  ],
  shakes: [[B(5) - 14, 14, 3]],
  els: [
    man('osm', B(3), B(5), 540, [[B(3), 'laptop_on_lap_dimming_screen'], [B(4) + 2, 'clutching_neck_tense']], [[B(3), 'hooked'], [B(4) + 2, 'tense']],
      {enter: 'none', exit: 'none', k: act(B(3) + 4, B(4))}),
    ill('osb', K4 - 6, B(5), 690, 1050, 0.42, (t, _k, f) => <KortisolBalloonBigKt t={t} inflate={sm(prog(f, K4 - 6, B(5) - 4))} string={70 + 40 * sm(prog(f, K4 - 6, B(5) - 10))} />,
      {enter: 'pop', inDur: 6, exit: 'none', reflect: false, layer: 3}),
  ],
};
