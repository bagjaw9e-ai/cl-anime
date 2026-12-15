// HOOK (B1-B2): QUICK CUT 2 tempat pertama — wastafel kamar mandi (montase jendela siang↔malam, snap zoom, 0,9 dtk) lalu meja kerja kamar
// (earphone diam-diam + tong kecil penuh tisu di bawah meja, whip bolak-balik). Tempat ke-3 (kasur malam, B3) = AWAL ONE SHOT (scenes/oneShot.tsx):
// frame terakhir hook = frame pertama one shot, tanpa transisi.
import React from 'react';
import {SectionDef} from './engine';
import {PlaceBathKt, PlaceDeskRoomKt, TONES_KT} from '../places/PlacesKt';
import {HZ} from '../places/Places';
import {ill, man} from '../characterTrack';
import {DayNightWindowKt, StudyDeskKt, TissueBinKt} from '../illustrations/ktIll';
import {B, W, cl} from './common';

// montase siang/malam: tiap ±7 frame jendela & ruangan berganti (2 frame peralihan)
const night = (f: number) => {
  const seg = Math.floor(f / 7), ph = (f % 7) / 2;
  const cur = seg % 2, prev = (seg + 1) % 2;
  return seg === 0 ? 0 : prev + (cur - prev) * cl(ph);
};

export const HK1: SectionDef = {
  id: 'hk1', from: 0, to: B(2), tones: TONES_KT.sink,
  place: (tone, f) => <PlaceBathKt tone={tone} t={f} />,
  cams: [
    {f: 0, x: 520, y: 880, z: 1.0, tone: 0},
    {f: 1, x: 460, y: 830, z: 1.32, dur: 12, ease: 'snap', tone: 2},
  ],
  els: [
    ill('h1nt', 0, B(2), 0, 0, 1, (_t, _k, f) => <rect x={-900} y={-800} width={2880} height={3600} fill="#0B1236" opacity={0.55 * night(f)} />,
      {enter: 'none', exit: 'none', reflect: false, layer: -1}),
    ill('h1w', 0, B(2), 170, 640, 0.66, (t, _k, f) => <DayNightWindowKt t={t} night={night(f)} />, {enter: 'none', exit: 'none', reflect: false, layer: 0}),
    man('h1m', 0, B(2), 420, 'brushing_teeth_day_night_montage', 'routine_blank', {enter: 'none', exit: 'none', halo: '#FFFFFF', haloAmt: 0.6}),
  ],
};

export const HK2: SectionDef = {
  id: 'hk2', from: B(2), to: B(3), tones: TONES_KT.desk,
  place: (tone, f) => <PlaceDeskRoomKt tone={tone} t={f} />,
  cams: [
    {f: B(2), x: 430, y: 900, z: 1.08, tone: 0},
    {f: B(2) + 1, x: 400, y: 860, z: 1.28, dur: 10, ease: 'snap', tone: 1},
    // "air mani": whip ke tong kecil penuh tisu di bawah meja
    {f: W(2, 'air') - 2, x: 870, y: 1110, z: 1.5, dur: 9, ease: 'snap', tone: 2},
    // "onani": whip balik ke wajah yang melirik diam-diam
    {f: W(2, 'onani') - 3, x: 420, y: 820, z: 1.32, dur: 9, ease: 'snap', tone: 0},
  ],
  els: [
    ill('h2d', B(2), B(3), 780, HZ, 0.9, (t) => <StudyDeskKt t={t} />, {enter: 'none', exit: 'none', reflect: true, layer: 0}),
    man('h2m', B(2), B(3), 380, 'plugging_earphones_sneaky', 'sneaky', {enter: 'none', exit: 'none',
      look: (f) => (f > W(2, 'onani') - 3 ? {x: -0.9, y: 0} : {x: 0.4, y: 0.1})}),
    ill('h2b', B(2), B(3), 880, HZ, 0.9, (t) => <TissueBinKt t={t} />, {enter: 'none', exit: 'none', reflect: true, layer: 2}),
  ],
};
