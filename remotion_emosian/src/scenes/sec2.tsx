// BEAT 8-10 · "STOP PMO · PMO SAVIOR" — ruang tamu pagi cerah hangat (amber-hijau), lantai keramik mengkilap.
// Logo PMO SAVIOR hanya muncul di dalam halaman produk / profil (selalu bareng sampul e-book, thumbnail video, isi profil) — tidak pernah sendirian.
import React from 'react';
import {SectionDef} from './engine';
import {be, bf, prog, wf} from './common';
import {charEl} from '../characterTrack';
import {PlaceSunnyLiving, TONES} from '../places/Places';
import {TOTAL_FRAMES} from '../timeline';
import {ProductMockup, SocialMockup} from '../assets/mockups';

const S0 = bf(8);
const MK = {x: 700, y: 860};
export const SEC2: SectionDef = {
  id: 'S2', from: S0, to: TOTAL_FRAMES, tones: TONES.living, spot: '#FFF4D0',
  place: (tone, f) => <PlaceSunnyLiving tone={tone} t={f} />,
  cams: [
    // 8: whip -> reveal ruang tamu, zoom ke HP (halaman produk)
    {f: S0, x: 520, y: 930, z: 1.0, tone: 0}, {f: wf(8, 'cek') - 2, x: MK.x - 40, y: MK.y + 10, z: 1.25, dur: 10},
    // 9: push ke logo (warna geser ke amber)
    {f: bf(9), x: MK.x, y: MK.y - 190, z: 1.85, dur: 9, tone: 2},
    // 10: tilt kecil ke link di bio lalu diam (tahan sampai akhir)
    {f: bf(10), x: 560, y: 900, z: 1.05, dur: 10, tone: 0}, {f: wf(10, 'link') - 4, x: 600, y: 960, z: 1.15, dur: 10, tone: 1},
  ],
  els: [
    charEl({id: 's8', from: S0 - 2, to: bf(9), x: 300, s: 0.92, enter: 'none', exit: 'none', halo: '#FFB648', pose: 'holding_phone_scrolling_product', expr: 'excited'}),
    {id: 'prod8', from: wf(8, 'cek') - 4, to: be(9), x: MK.x, y: MK.y, s: 0.92, enter: 'slide', inDur: 9, exit: 'slideOut', outDur: 8, layer: 3, glow: '#FFB648', glowR: 380, rise: false,
      node: (_t, _k, f) => <ProductMockup t={f} scroll={f < bf(9) ? 0.15 + 0.6 * prog(f, wf(8, 'cek'), be(8)) : 0.75 * (1 - prog(f, bf(9), bf(9, 8)))} flick={f >= bf(9) ? prog(f, bf(9), be(9) - 4) : -1} />},
    charEl({id: 's9', from: bf(9), to: be(9), x: 300, s: 0.92, enter: 'none', exit: 'none', halo: '#FFB648', pose: 'showing_phone_to_camera', expr: 'proud'}),
    charEl({id: 's10', from: be(9), to: TOTAL_FRAMES + 10, x: 300, s: 0.92, enter: 'none', exit: 'none', halo: '#FFB648', pose: 'tapping_bio_link', expr: 'confident',
      propK: (_k, f) => 0.001 + prog(f, wf(10, 'link'), TOTAL_FRAMES)}),
    {id: 'soc10', from: be(9) - 2, to: TOTAL_FRAMES + 10, x: MK.x, y: MK.y + 20, s: 0.9, enter: 'slide', inDur: 9, exit: 'none', layer: 3, glow: '#FFE7A6', glowR: 380, rise: false,
      node: (_t, _k, f) => <SocialMockup t={f} k={prog(f, wf(10, 'link') - 8, TOTAL_FRAMES)} />},
  ],
};
