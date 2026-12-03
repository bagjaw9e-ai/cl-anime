// HOOK (0 – ±2,9 dtk): QUICK CUT 3 TEMPAT berbeda, tiap cut gerak cepat (snap zoom / whip), frame 0 langsung bergerak.
// + ONE SHOT (beat 4-5): kamar tidur malam, zoom PELAN konstan 1x → 2,8x tanpa cut, tone kuning → ungu → merah gelap + grain naik.
import React from 'react';
import {SectionDef} from './engine';
import {bf, be, prog, smooth, wf} from './common';
import {charEl} from '../characterTrack';
import {PlaceBedTop, PlaceBedroom, PlaceDeskClock, PlaceNightstand, TONES} from '../places/Places';
import {IconCarousel, TwinBellClock} from '../illustrations/hookIll';
import {TissueBoxTd} from '../components/TidurProps';

// 1. "Jangan pernah onani" — NAKAS: tangan meraih kotak tisu lalu BERHENTI mendadak di udara; snap zoom ke tangan
export const H1: SectionDef = {
  id: 'H1', from: 0, to: bf(2), tones: TONES.nightstand, spot: '#FFB648',
  place: (tone, f) => <PlaceNightstand tone={tone} t={f} />,
  cams: [{f: 0, x: 560, y: 960, z: 1.12}, {f: 3, x: 640, y: 1040, z: 2.15, dur: 12, ease: 'snap'}],
  shakes: [[wf(1, 'onani'), 8, 7]],
  els: [charEl({id: 'h1', from: -10, to: bf(2), x: 430, s: 1.05, enter: 'none', exit: 'none', halo: '#FFB648',
    pose: [[-12, 'eyelids_heavy'], [-4, 'reaching_for_tissue_box']], expr: [[-100, 'tempted'], [wf(1, 'onani'), 'alert_wide_eyed']]})],
};

// 2. "dan nonton bokep" — KASUR DARI ATAS: glow pink HP 18+ bocor dari bawah selimut; whip masuk
export const H2: SectionDef = {
  id: 'H2', from: bf(2), to: bf(3), tones: TONES.bedtop, spot: '#FF8FBE', noTexture: false,
  place: (tone, f) => <PlaceBedTop tone={tone} t={f} />,
  cams: [{f: bf(2), x: 980, y: 930, z: 1.3}, {f: bf(2, 1), x: 540, y: 930, z: 1.3, dur: 12, ease: 'snap'}, {f: wf(2, 'bokep'), x: 540, y: 900, z: 1.55, dur: 14}],
  shakes: [[wf(2, 'bokep'), 10, 5]],
  els: [
    charEl({id: 'h2', from: bf(2) - 2, to: bf(3), x: 540, y: 1300, s: 1.0, enter: 'none', exit: 'none', halo: '#FF8FBE', reflect: false, pose: 'phone_under_blanket', expr: 'hooked'}),
    {id: 'h2buzz', from: wf(2, 'bokep') - 2, to: bf(3), x: 540, y: 1020, enter: 'pop', exit: 'none', layer: 3,
      node: (t) => (
        <g opacity={0.85}>
          {[-1, 1].map((sd) => [0, 1].map((k) => (
            <path key={`${sd}${k}`} d={`M ${sd * (110 + k * 26)} -30 q ${sd * 14} 30 0 60`} stroke="#FF8FBE" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 1.6 + k)} />
          )))}
        </g>
      )},
  ],
};

// 3. "sebelum tidur," — MEJA kaca hitam: jam weker 23.58 lalu LONCAT ke 00.00; snap push + shake kecil
export const H3: SectionDef = {
  id: 'H3', from: bf(3), to: bf(4), tones: TONES.deskclock, spot: '#FF8A5A',
  place: (tone, f) => <PlaceDeskClock tone={tone} t={f} />,
  cams: [{f: bf(3), x: 540, y: 940, z: 1.0}, {f: bf(3, 1), x: 540, y: 950, z: 1.32, dur: 12, ease: 'snap'}],
  shakes: [[wf(3, 'tidur') + 2, 10, 9]],
  els: [{id: 'clock', from: bf(3) - 2, to: bf(4), x: 540, y: 980, s: 0.95, enter: 'none', exit: 'none', reflect: true, glow: '#FF8A5A', glowR: 300, rise: false,
    node: (_t, _k, f) => {
      const j = wf(3, 'tidur');
      const m = f < j ? 58 + prog(f, bf(3), j) * 0.6 : 60 + Math.sin(Math.min(1, (f - j) / 6) * Math.PI) * -0.8;
      return <TwinBellClock t={f} minutes={m} ring={f >= j ? Math.max(0, 1 - (f - j) / 20) : 0} />;
    }}],
};

// ONE SHOT 4-5: kamar tidur, karakter terkulai (HP tertelungkup di dada, kotak tisu di nakas, z melayang, kelopak turun pelan),
// komidi putar ikon pola di dinding makin cepat; zoom konstan sampai komidi putar menuhin layar (tanpa cut, tanpa otak)
const O0 = bf(4), O1 = be(5), OM = Math.round((O0 + O1) / 2);
const carouselAng = (f: number) => { const t = Math.max(0, f - bf(5)); return 20 + t * 0.8 + (4.2 * t * t * t) / (78 * 78); };
export const ONESHOT: SectionDef = {
  id: 'ONE', from: O0, to: O1, tones: TONES.bedroom, spot: '#FFD27A',
  place: (tone, f) => <PlaceBedroom tone={tone} t={f} lamp={1 - prog(f, O0, O1) * 0.45} />,
  grain: (f) => 0.04 + prog(f, O0, O1) * 0.12,
  cams: [
    {f: O0, x: 540, y: 960, z: 1.0, tone: 0},
    {f: O0 + 1, x: 540, y: 800, z: Math.sqrt(2.8), dur: OM - O0, ease: 'lin', tone: 1},
    {f: OM + 1, x: 540, y: 600, z: 2.8, dur: O1 - OM, ease: 'lin', tone: 2},
  ],
  els: [
    charEl({id: 'o1', from: O0 - 2, to: O1 + 12, x: 540, s: 0.95, enter: 'none', exit: 'none', halo: '#FFD27A', pose: 'slumped_on_bed_phone_on_chest',
      expr: [[-100, 'drowsy'], [wf(5, 'tapi'), 'sated_blank']]}),
    {id: 'o1tissue', from: O0 - 2, to: O1 + 12, x: 880, y: 1050, s: 0.75, enter: 'none', exit: 'none', reflect: true, node: (t) => <TissueBoxTd t={t + O0} pull={0.35} />},
    {id: 'carousel', from: bf(5, 2), to: O1 + 12, x: 540, y: 600, s: 0.55, enter: 'glow', inDur: 20, exit: 'none', glow: '#FF8FBE', glowR: 420, layer: 0,
      node: (_t, _k, f) => <IconCarousel t={f} ang={carouselAng(f)} glow={0.6 + 0.4 * smooth(prog(f, bf(5), O1))} />},
  ],
};
export const HOOK_SECTIONS = [H1, H2, H3, ONESHOT];
export const ONE_CAROUSEL_ANG = carouselAng;
