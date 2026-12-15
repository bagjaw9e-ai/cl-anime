// ONE SHOT ZOOM OUT (beat 2): CONTINUOUS dari frame terakhir zoom in — mulai close-up ±4,5x pada HP menyala (kini di tangan suami yang rebahan
// di kamar pasangan malam), zoom out PELAN & KONSTAN ±4,5x → 1x, tone merah gelap → ungu-biru malam (tempat tetap). Foto pernikahan di dinding,
// istri tidur membelakangi. KARAKTER OTAK meluk HP muncul di atas kepala suami, amigdala lengket ke HP (retak tipis tumbuh).
import React from 'react';
import {SectionDef} from './engine';
import {PlaceKamarCs, TONES_CS} from '../places/PlacesCs';
import {HZ} from '../places/Places';
import {ill, man, wife} from '../characterTrack';
import * as I from '../illustrations/csIll';
import {B, W, prog, sm} from './common';

export const MX2 = 440;
export const PHONE2 = {x: 234, y: 808}; // HP di tangan suami rebahan (dicek still) = titik awal zoom out
const S0 = B(2), END = B(3), ZE = END - 24; // zoom out selesai 0,8 dtk sebelum pindah fase
const segs = [0, 0.33, 0.66, 1].map((p) => S0 + Math.round(p * (ZE - S0)));
const zs = [4.5, 2.73, 1.65, 1];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const BR = W(2, 'adiksi') - 4;
export const OUT: SectionDef = {
  id: 'out', from: S0, to: END, tones: TONES_CS.kamar,
  place: (tone, f) => <PlaceKamarCs tone={tone} t={f} photo={<I.WeddingPhotoCs t={f} lit={0.8} />} />,
  // keyframe kamera = MULAI bergerak di f dan sampai di nilainya f + dur → key i mulai di awal segmen i-1
  cams: segs.map((_f, i) => ({f: i === 0 ? segs[0] : segs[i - 1], x: lerp(PHONE2.x, 540, 1 - (1 - i / 3) ** 1.3), y: lerp(PHONE2.y, 860, 1 - (1 - i / 3) ** 1.3), z: zs[i], tone: 3 - i,
    ease: 'lin' as const, dur: i === 0 ? 1 : segs[i] - segs[i - 1]})),
  els: [
    man('out_m', S0, END, MX2, 'lying_in_bed_scrolling_one_hand', 'hooked', {noFurn: true, enter: 'none', exit: 'none', layer: 2}),
    wife('out_w', S0, END, 620, 'lying_awake_facing_wall', [[S0, 'sad'], [W(2, 'menempel'), 'hurt']], {noFurn: true, y: HZ + 40, enter: 'none', exit: 'none', layer: 3}),
    ill('out_bh', BR, END, 300, 720, 0.45, (_t, _k, f) => <I.BrainHugPhoneCs t={f} k={0.05 + 0.95 * sm(prog(f, BR, W(2, 'amigdala') + 6))} />,
      {enter: 'pop', inDur: 10, exit: 'none', reflect: false, layer: 4}),
  ],
};
