// FASE 3 · COOLIDGE EFFECT — balkon apartemen malam habis hujan (lantai basah memantulkan lampu kota) → menjelang subuh (abu pucat).
// Beat 38-49; tahan frame terakhir (pull-out pelan ke wide) sampai BGM habis.
import React from 'react';
import {SectionDef} from './engine';
import {bf, be, prog, smooth, wf} from './common';
import {charEl} from '../characterTrack';
import {PlaceBalcony, TONES} from '../places/Places';
import {TOTAL_FRAMES} from '../timeline';
import {TwinBellClock} from '../illustrations/hookIll';
import {MoonPushed, NeedsPyramid, ScissorsTd} from '../illustrations/fase3Ill';
import {AutoplayQueueCard, BrowserTabsCard, MelatoninBar, NewThumbCard, RepeatThumbCards, SearchCard, SleepTimelineCard, TwoNightBars} from '../assets/cards';

const B0 = bf(38);
const dawnAt = (f: number) => f < bf(45) ? 0 : f < bf(48) ? smooth(prog(f, wf(45, 'orgasme'), be(45))) : 0;
export const FASE3: SectionDef = {
  id: 'F3', from: B0, to: TOTAL_FRAMES, tones: TONES.balcony, spot: '#9FD0FF',
  place: (tone, f) => <PlaceBalcony tone={tone} t={f} dawn={dawnAt(f)} />,
  cams: [
    // 38: reveal (fade lewat gelap) lalu pull pelan
    {f: B0, x: 600, y: 900, z: 1.2, tone: 1}, {f: B0 + 2, x: 600, y: 930, z: 1.0, dur: 60, tone: 0},
    // 39: zoom ke thumbnail (warna makin pucat)
    {f: bf(39), x: 560, y: 860, z: 1.15, dur: 16, tone: 3},
    // 40: punch-in kecil (snap)
    {f: bf(40), x: 540, y: 860, z: 1.05, dur: 14, tone: 0}, {f: wf(40, 'baru'), x: 520, y: 850, z: 1.32, dur: 12, ease: 'snap', tone: 2},
    // 41: zoom ke kolom pencarian + mikro push
    {f: bf(41), x: 620, y: 900, z: 1.0, dur: 16}, {f: wf(41, 'baru'), x: 760, y: 700, z: 1.4, dur: 16}, {f: wf(41, 'membuat'), x: 790, y: 660, z: 1.6, dur: 16},
    // 42: tilt turun panjang di antrean autoplay
    {f: bf(42), x: 540, y: 560, z: 1.25, dur: 16}, {f: bf(42, 18), x: 540, y: 1200, z: 1.25, dur: 60},
    // 43: extreme zoom ke mata merah, lalu pull ke tab berlipat
    {f: bf(43), x: 600, y: 866, z: 3.3, dur: 14}, {f: wf(43, 'waspada'), x: 700, y: 820, z: 1.15, dur: 18},
    // 44: tilt ke bulan
    {f: bf(44), x: 720, y: 760, z: 1.05, dur: 16}, {f: wf(44, 'menunda'), x: 800, y: 680, z: 1.22, dur: 16},
    // 45: pull-out, warna geser ke abu subuh
    {f: bf(45), x: 600, y: 930, z: 1.2, dur: 14, tone: 3}, {f: wf(45, 'orgasme'), x: 600, y: 930, z: 0.98, dur: 50, tone: 3},
    // 46: zoom ke kartu timeline
    {f: bf(46), x: 540, y: 860, z: 1.2, dur: 16, tone: 3},
    // 47: WHIP ke pagi: zombie di meja balkon, alarm bunyi
    {f: bf(47), x: 1500, y: 930, z: 1.0, dur: 2, tone: 3}, {f: bf(47, 2), x: 600, y: 940, z: 1.0, dur: 12, ease: 'snap', tone: 3},
    // 48: malam lagi — zoom ke bar (kontras naik)
    {f: bf(48), x: 540, y: 870, z: 1.0, dur: 16, tone: 0}, {f: wf(48, 'kebutuhan'), x: 560, y: 840, z: 1.25, dur: 16, tone: 2},
    // 49: pull-out pelan ke wide, tahan sampai BGM habis
    {f: bf(49), x: 540, y: 850, z: 1.35, dur: 12, tone: 1}, {f: bf(49, 14), x: 560, y: 900, z: 1.0, dur: 80, tone: 0},
  ],
  els: [
    // 38: duduk di kursi balkon scrolling
    charEl({id: 'c38', from: B0 - 6, to: bf(39, 10), x: 600, halo: '#6FB4FF', pose: 'sitting_on_balcony_chair_scrolling', expr: 'hooked'}),
    // 39: thumbnail blur sama 3x + bar GAIRAH turun
    {id: 'rep39', from: bf(39, 4), to: be(39) - 2, x: 500, y: 860, s: 1.0, enter: 'slide', exit: 'slideOut', layer: 2,
      node: (_t, _k, f) => <RepeatThumbCards t={f} k={prog(f, wf(39, 'konten'), wf(39, 'menurun') + 4)} />},
    // 40: thumbnail BARU + bar melonjak
    {id: 'new40', from: bf(40), to: be(40) - 2, x: 540, y: 860, s: 1.05, enter: 'none', exit: 'slideOut', layer: 2,
      node: (_t, _k, f) => <NewThumbCard t={f} k={prog(f, wf(40, 'konten'), wf(40, 'naik') + 6)} />},
    // 41: ngetik cepat + kolom pencarian diketik ulang
    charEl({id: 'c41', from: bf(41) - 4, to: be(41), x: 420, s: 0.9, halo: '#FF8FBE', pose: 'typing_search_fast', expr: 'restless'}),
    {id: 'srch41', from: bf(41, 8), to: be(41), x: 800, y: 680, s: 0.72, enter: 'slide', layer: 2, node: (_t, _k, f) => <SearchCard t={f} />},
    // 42: antrean PUTAR BERIKUTNYA tanpa ujung
    {id: 'auto42', from: bf(42), to: be(42), x: 540, y: 880, s: 1.0, enter: 'slide', exit: 'fade', layer: 2, node: (_t, _k, f) => <AutoplayQueueCard t={f} />},
    // 43: mata merah melotot + tab browser berlipat
    charEl({id: 'c43', from: bf(43) - 4, to: be(44), x: 600, s: 0.95, halo: '#6FB4FF', pose: 'red_eyes_staring', expr: 'alert_wide_eyed', phone: '#8FB8FF'}),
    {id: 'tabs43', from: wf(43, 'waspada') - 4, to: be(43), x: 860, y: 620, s: 0.6, enter: 'pop', exit: 'fade', layer: 2,
      node: (_t, _k, f) => <BrowserTabsCard t={f} n={2 + 12 * prog(f, wf(43, 'waspada'), be(43))} />},
    // 44: sinar biru mendorong bulan menjauh, MELATONIN tertahan
    {id: 'moon44', from: bf(44, 2), to: be(44), x: 760, y: 720, s: 0.85, enter: 'glow', glow: '#6FB4FF', glowR: 380, rise: false, layer: 2,
      node: (_t, _k, f) => <MoonPushed t={f} k={smooth(prog(f, wf(44, 'cahaya'), wf(44, 'menunda') + 10))} />},
    {id: 'mel44', from: wf(44, 'layar'), to: be(44), x: 760, y: 1110, s: 0.72, enter: 'slide', layer: 3, node: (_t, _k, f) => <MelatoninBar t={f} />},
    // 45: ketiduran di kursi, HP jatuh ke pangkuan, langit mulai abu subuh
    charEl({id: 'c45', from: be(44), to: be(45), x: 600, halo: '#FFE7C8', pose: 'dozing_off_in_chair', expr: 'exhausted', enter: 'none'}),
    // 46: timeline 8 JAM digunting jadi 3 JAM
    {id: 'tl46', from: bf(46, 2), to: be(46) - 2, x: 540, y: 880, s: 1.05, enter: 'tape', exit: 'slideOut', layer: 2,
      node: (_t, _k, f) => <SleepTimelineCard t={f} cut={prog(f, wf(46, 'terpotong'), wf(46, 'terpotong') + 30)} />},
    {id: 'sc46', from: wf(46, 'waktu'), to: wf(46, 'terpotong') + 34, x: 0, y: 0, enter: 'pop', exit: 'fade', layer: 3,
      node: (_t, _k, f) => {
        const p = smooth(prog(f, wf(46, 'waktu'), wf(46, 'terpotong')));
        return <g transform={`translate(${250 + p * 210},${700 + p * 60}) rotate(${60 + p * 10}) scale(0.7)`}><ScissorsTd open={0.5 + 0.5 * Math.sin(f * 0.6)} /></g>;
      }},
    // 47: pagi — zombie di meja dengan gelas kopi bertumpuk, alarm bunyi
    charEl({id: 'c47', from: bf(47), to: be(47), x: 600, halo: '#FFE7C8', pose: 'zombie_at_desk_with_coffee', expr: 'zombie', enter: 'none'}),
    {id: 'al47', from: bf(47), to: be(47), x: 900, y: 1000, s: 0.36, enter: 'none', reflect: false, layer: 3,
      node: (_t, _k, f) => <TwinBellClock t={f} minutes={60 + 6 * 60 + 30} ring={f < wf(47, 'membuat') ? 1 : 0.2} />},
    // 48: malam lagi: KEMARIN vs MALAM INI
    {id: 'bars48', from: bf(48, 4), to: be(48) - 2, x: 540, y: 860, s: 0.95, enter: 'slide', exit: 'slideOut', layer: 2,
      node: (_t, _k, f) => <TwoNightBars t={f} k={prog(f, wf(48, 'malam'), wf(48, 'besar') + 8)} />},
    // 49: piramida kebutuhan — HP 18+ nyelip ke lantai dasar
    {id: 'pyr49', from: bf(49), to: TOTAL_FRAMES + 20, x: 540, y: 860, s: 0.85, enter: 'glow', exit: 'none', glow: '#FFE7A6', glowR: 460, layer: 2,
      node: (_t, _k, f) => <NeedsPyramid t={f} k={smooth(prog(f, wf(49, 'pola'), wf(49, 'kebutuhan') + 6))} />},
  ],
};
