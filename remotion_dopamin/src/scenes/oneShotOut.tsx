// ONE SHOT · ZOOM OUT (beat 1B, IN_END → beat 2): mulai dari close-up HP yang SAMA (2,5x), zoom 2,5 → 1x. Layar HP jadi hitam memantulkan wajah,
// lampu warung tinggal setengah, kotak tisu di meja, kopi dingin tanpa uap, tanda tanya neon besar berputar pelan di atas kepala.
// Tone merah keunguan → biru dingin. Pose → raising_hands_asking_what. Di akhir kamera mendorong ke bohlam warung (match cut ke bohlam pasar malam).
import React from 'react';
import {CamKey, linPath} from '../cameraTrack';
import {ElDef} from './engine';
import {ill} from '../characterTrack';
import {BULB_W, TABLE_W} from '../places/Places';
import {NeonQuestion, TissueBox} from '../illustrations/dpIll';
import {B, W} from './common';
import {IN_END, PHONE_AT} from './oneShotIn';

export const OUT_END = B(2);
export const QM_F = W(1, 'apa') - 4;
export const OUT_CAMS: CamKey[] = [
  ...linPath(IN_END, OUT_END - 20, [
    [0, PHONE_AT.x, PHONE_AT.y, 2.5, 2, 1.18],   // = key terakhir zoom in (tanpa lompatan)
    [0.35, 440, 900, 1.75, 3, 1.1],
    [1, 520, 780, 1.0, 3, 1.0],
  ]).slice(1),
  {f: OUT_END - 19, x: BULB_W.x, y: BULB_W.y, z: 3.4, dur: 19, ease: 'io', tone: 1, c: 1.12}, // dorong ke bohlam → match cut
];

export const OUT_ELS: ElDef[] = [
  ill('one_tissue', IN_END + 12, 9999, TABLE_W.x0 + 250, TABLE_W.top, 0.85, (t) => <TissueBox t={t} lit={0.4} />, {enter: 'rise', exit: 'none', reflect: false, layer: 3}),
  ill('one_qm', QM_F, 9999, 400, 300, 0.62, (_t, _k, f) => <NeonQuestion t={f} />, {enter: 'pop', exit: 'none', layer: 4}),
];
