// FASE 1 · KETAGIHAN DOPAMIN — apartemen lantai atas malam (jendela kaca kota + marmer), tone navy-ungu. Beat 6-19.
import React from 'react';
import {SectionDef} from './engine';
import {bf, be, prog, smooth, wf} from './common';
import {charEl} from '../characterTrack';
import {PlaceHighriseApt, TONES} from '../places/Places';
import {ONE_CAROUSEL_ANG} from './hook';
import {IconCarousel} from '../illustrations/hookIll';
import {BodySilhouette, DigitalClockTd, DishReceptorNeuron, DopamineMonitor, DropperBottle, HangingBulbTd, NerveChargerIV, SheepJump} from '../illustrations/fase1Ill';
import {CompareSleepCard, HowToSleepCard, SleepToggleMockup} from '../assets/cards';

const F0 = bf(6), F1E = be(19);
export const FASE1: SectionDef = {
  id: 'F1', from: F0, to: F1E, tones: TONES.apartment, spot: '#C9B0FF',
  place: (tone, f) => <PlaceHighriseApt tone={tone} t={f} />,
  cams: [
    // 6: pull-out dari komidi putar → reveal apartemen
    {f: F0, x: 540, y: 600, z: 2.6, tone: 3}, {f: F0 + 2, x: 540, y: 930, z: 1.0, dur: 34, tone: 0},
    // 7: zoom ke botol hormon + siluet (kanan, depan jendela)
    {f: bf(7), x: 1400, y: 860, z: 1.22, dur: 18},
    // 8: extreme zoom ke mata
    {f: bf(8), x: 540, y: 818, z: 3.0, dur: 16},
    // 9: tilt turun ke badan yang tenggelam ke kasur
    {f: bf(9), x: 540, y: 1150, z: 1.45, dur: 16},
    // 10: kartu perbandingan (zoom) + mikro push ke cap
    {f: bf(10, 2), x: 540, y: 870, z: 1.2, dur: 18}, {f: wf(10, 'bukan') - 6, x: 640, y: 900, z: 1.42, dur: 16},
    // 11: push ke bohlam
    {f: bf(11), x: 300, y: 720, z: 1.25, dur: 16}, {f: wf(11, 'kelelahan'), x: 300, y: 740, z: 1.5, dur: 14},
    // 12: monitor DOPAMIN (zoom-out dulu lalu push, kontras naik)
    {f: bf(12), x: 540, y: 860, z: 1.1, dur: 16}, {f: wf(12, 'dopamin'), x: 560, y: 830, z: 1.32, dur: 16},
    // 13: toggle DEEP SLEEP
    {f: bf(13), x: 600, y: 880, z: 1.05, dur: 16}, {f: wf(13, 'cara'), x: 720, y: 820, z: 1.45, dur: 16},
    // 14: kartu CARA TIDUR — tilt atas → bawah
    {f: bf(14), x: 540, y: 640, z: 1.22, dur: 14}, {f: wf(14, 'dopamin'), x: 540, y: 900, z: 1.22, dur: 50},
    // 15: neuron reseptor (tekstur berubah)
    {f: bf(15), x: 540, y: 880, z: 1.0, dur: 16}, {f: wf(15, 'reseptor'), x: 580, y: 880, z: 1.22, dur: 16},
    // 16: saraf-charger — tilt
    {f: bf(16), x: 500, y: 700, z: 1.15, dur: 14}, {f: wf(16, 'ketergantungan'), x: 520, y: 900, z: 1.15, dur: 30},
    // 17: pan dari jam ke domba ke karakter guling
    {f: bf(17), x: 420, y: 800, z: 1.0, dur: 16}, {f: wf(17, 'susah'), x: 640, y: 900, z: 1.0, dur: 40},
    // 18: cahaya amber — zoom ke HP bersih (warna geser ke amber)
    {f: bf(18), x: 540, y: 940, z: 1.0, dur: 16, tone: 4}, {f: wf(18, 'dipulihkan'), x: 540, y: 1050, z: 1.75, dur: 22, tone: 4}, {f: wf(18, 'link'), x: 540, y: 1060, z: 1.95, dur: 12, tone: 4},
    // 19: lampu amber meredup, push ke karakter menangkup telinga
    {f: bf(19), x: 540, y: 930, z: 1.0, dur: 16, tone: 2}, {f: wf(19, 'dengerin'), x: 600, y: 740, z: 1.45, dur: 20, tone: 2},
  ],
  els: [
    // 6: komidi putar (match cut dari one shot) memudar saat pull-out
    {id: 'f1car', from: F0 - 1, to: F0 + 16, x: 540, y: 600, s: 0.55, enter: 'none', exit: 'fade', outDur: 14, layer: 3,
      node: (_t, _k, f) => <IconCarousel t={f} ang={ONE_CAROUSEL_ANG(f)} />},
    charEl({id: 'c6', from: F0, to: bf(7, 22), x: 540, enter: 'glow', halo: '#B98BFF', pose: 'slumped_on_bed_phone_on_chest', expr: 'sated_blank'}),
    // 7: botol PROLAKTIN + OKSITOSIN netes ke siluet berpakaian (cairan menyebar)
    {id: 'body7', from: bf(7), to: be(7), x: 1400, y: 1000, s: 0.62, enter: 'glow', glow: '#B98BFF', glowR: 420, rise: true,
      node: (_t, _k, f) => <BodySilhouette t={f} fill={smooth(prog(f, wf(7, 'prolaktin'), be(7) - 4)) * 0.95} />},
    {id: 'bot7', from: bf(7, 4), to: be(7), x: 1400, y: 560, s: 0.5, enter: 'pop', layer: 2,
      node: (_t, _k, f) => (
        <g>
          <g transform="translate(-250,0) rotate(-8)"><DropperBottle t={f} label="PROLAKTIN" color="#B98BFF" seed={1} drip={f > wf(7, 'prolaktin') ? 1 : 0} /></g>
          <g transform="translate(250,0) rotate(8)"><DropperBottle t={f} label="OKSITOSIN" color="#FF8FBE" seed={2} drip={f > wf(7, 'oksitosin') ? 1 : 0} /></g>
        </g>
      )},
    // 8: mata berat (beban di kelopak)
    charEl({id: 'c8', from: bf(8) - 6, to: bf(9, 4), x: 540, halo: '#B98BFF', pose: 'eyelids_heavy', expr: 'drowsy', exit: 'none'}),
    // 9: tenggelam ke kasur empuk
    charEl({id: 'c9', from: bf(9, 4), to: bf(10, 14), x: 540, halo: '#B98BFF', pose: 'melting_into_mattress', expr: 'sated_blank', enter: 'none',
      propK: (_k, f) => 0.1 + 0.7 * smooth(prog(f, bf(9, 4), be(9) + 6))}),
    // 10: kartu perbandingan, kanan dicap merah
    {id: 'cmp10', from: bf(10, 4), to: be(10) - 4, x: 540, y: 870, s: 1.1, enter: 'slide', exit: 'slideOut', layer: 2,
      node: (_t, _k, f) => <CompareSleepCard t={f} stamp={prog(f, wf(10, 'bukan'), wf(10, 'bukan') + 12)} />},
    // 11: bohlam putus, gelap
    {id: 'bulb11', from: bf(11) - 2, to: be(11), x: 300, y: 700, s: 1.1, enter: 'glow', inDur: 10, layer: 2,
      node: (_t, _k, f) => <HangingBulbTd t={f} broken={prog(f, wf(11, 'kelelahan'), wf(11, 'kelelahan') + 22)} cord={700} />},
    // 12: counter DOPAMIN 100 → 1.000 + grafik melonjak
    {id: 'mon12', from: bf(12, 4), to: be(12) - 2, x: 540, y: 850, s: 1.05, enter: 'pop', glow: '#7CF2D6', glowR: 420, rise: false, layer: 2,
      node: (_t, _k, f) => <DopamineMonitor t={f} k={smooth(prog(f, wf(12, 'dopamin'), be(12) - 16))} />},
    // 13: mockup pengaturan: toggle DEEP SLEEP terkunci + karakter mengetuk-ngetuk
    charEl({id: 'c13', from: bf(13) - 4, to: be(13), x: 330, s: 0.9, halo: '#7FB8FF', pose: 'sleep_toggle_tapping', expr: 'frustrated'}),
    {id: 'tog13', from: bf(13, 8), to: be(13), x: 760, y: 820, s: 0.95, enter: 'slide', exit: 'fade', glow: '#7FB8FF', glowR: 300, rise: false, layer: 2,
      node: (_t, _k, f) => <SleepToggleMockup t={f} k={0} />},
    // 14: kartu CARA TIDUR: panah nyala berurutan, toggle DEEP SLEEP kebuka
    {id: 'how14', from: bf(14), to: be(14) - 2, x: 540, y: 840, s: 0.88, enter: 'tape', exit: 'slideOut', layer: 2,
      node: (_t, _k, f) => <HowToSleepCard t={f} k={prog(f, wf(14, 'lonjakan'), be(14) - 6)} />},
    // 15: neuron dengan reseptor parabola melemah
    {id: 'neu15', from: bf(15, 4), to: be(15), x: 540, y: 880, s: 1.0, enter: 'glow', glow: '#9F8CFF', glowR: 420, layer: 2,
      node: (_t, _k, f) => <DishReceptorNeuron t={f} weak={smooth(prog(f, wf(15, 'perlahan'), be(15) - 4))} />},
    // 16: saraf dicolok charger ala infus
    {id: 'iv16', from: bf(16, 2), to: be(16), x: 520, y: 860, s: 1.05, enter: 'glow', glow: '#FFD166', glowR: 380, layer: 2,
      node: (_t, _k, f) => <NerveChargerIV t={f} k={smooth(prog(f, wf(16, 'jadi'), wf(16, 'ketergantungan') + 10))} />},
    // 17: guling-guling → hitung domba gagal; jam digital 01.00 → 02.30; domba nabrak pagar
    charEl({id: 'c17', from: bf(17) - 4, to: be(17), x: 600, s: 0.9, halo: '#9FB4E0',
      pose: [[-100, 'tossing_turning_in_bed'], [wf(17, 'kalau'), 'counting_sheep_fail']], expr: [[-100, 'restless'], [wf(17, 'coli'), 'frustrated']]}),
    {id: 'clk17', from: bf(17), to: be(17), x: 300, y: 640, s: 0.55, enter: 'pop', layer: 2, glow: '#FF7A5A', glowR: 260, rise: false,
      node: (_t, _k, f) => <DigitalClockTd t={f} minutes={60 + 90 * smooth(prog(f, bf(17), be(17) - 6))} />},
    {id: 'sheep17', from: bf(17, 10), to: be(17), x: 800, y: 560, s: 0.6, enter: 'pop', layer: 2, node: (_t, _k, f) => <SheepJump t={f} />},
    // 18: cahaya amber: HP bersih menampilkan profil PMO SAVIOR, tombol link di bio menyala
    charEl({id: 'c18', from: bf(18) + 1, to: be(18), x: 540, s: 1.0, halo: '#FFB648', pose: 'holding_clean_phone_showing_profile', expr: 'relieved'}),
    // 19: lampu amber meredup, karakter menangkup telinga
    charEl({id: 'c19', from: bf(19) - 4, to: F1E + 20, x: 560, s: 0.95, halo: '#9FB4E0', pose: 'cupping_ear_listening', expr: [[-100, 'alert_wide_eyed'], [wf(19, 'terjadi'), 'curious']]}),
  ],
};
