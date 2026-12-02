// FASE 2 · KORTISOL & PELARIAN — ruang kerja rumah malam (meja + laptop + tumpukan tagihan + lampu meja, lantai kayu mengkilap),
// tone hijau-teal kusam + aksen oranye lampu meja. Beat 20-37.
import React from 'react';
import {SectionDef} from './engine';
import {bf, be, prog, smooth, wf} from './common';
import {charEl} from '../characterTrack';
import {PlaceStudy, TONES} from '../places/Places';
import {DropperBottle} from '../illustrations/fase1Ill';
import {BillIcon, BreathWaves, CeilingFanNotes, HpaSubwayMap, NoiseHeadphones, SpotBeam, VesselFlow} from '../illustrations/fase2Ill';
import {ClipboardFlowCard, MazeShortcutCard, NotifStack, RoutineChecklistCard, TimerCard} from '../assets/cards';
import {HandsetTd} from '../assets/HandsetTd';
import {TissueBoxTd} from '../components/TidurProps';

const S0 = bf(20), S1 = be(37);
const SOFA = {x: 1350, s: 0.8};
// posisi kepala karakter rebahan di sofa (pose exhale_relief_lying: roll -90, liftY 124) untuk headphone
const HEAD = {x: SOFA.x - 296 * SOFA.s, y: 1250 - (228 - 124) * SOFA.s};
export const FASE2: SectionDef = {
  id: 'F2', from: S0, to: S1, tones: TONES.study, spot: '#FFB648',
  place: (tone, f) => <PlaceStudy tone={tone} t={f} lamp={f < wf(25, 'membuat') ? 0.35 : f < wf(25, 'membuat') + 6 ? (f % 2 ? 1 : 0.4) : 1}
    billPat={f >= wf(30, 'bukan') && f < be(30) ? 1 : 0} />,
  cams: [
    // 20: whip → reveal, lalu push ke clipboard
    {f: S0, x: 620, y: 900, z: 1.0}, {f: wf(20, 'amigdala'), x: 360, y: 800, z: 1.3, dur: 18},
    // 21: labirin
    {f: bf(21), x: 540, y: 850, z: 1.0, dur: 14}, {f: wf(21, 'pintas'), x: 560, y: 840, z: 1.22, dur: 16},
    // 22: peta HPA (kontras naik)
    {f: bf(22), x: 540, y: 900, z: 1.0, dur: 16}, {f: wf(22, 'sumbu'), x: 540, y: 880, z: 1.15, dur: 14},
    // 23: tilt turun ikut kereta H → A
    {f: bf(23), x: 540, y: 640, z: 1.55, dur: 14}, {f: wf(23, 'menghubungkan'), x: 570, y: 930, z: 1.55, dur: 46},
    // 24: botol KORTISOL → pembuluh darah
    {f: bf(24), x: 540, y: 820, z: 1.0, dur: 16}, {f: wf(24, 'dilepas'), x: 540, y: 880, z: 1.22, dur: 16},
    // 25: push ke karakter duduk tegak
    {f: bf(25), x: 720, y: 960, z: 1.0, dur: 16}, {f: wf(25, 'tetap'), x: 720, y: 880, z: 1.35, dur: 16},
    // 26: zoom ke smartwatch
    {f: bf(26), x: 708, y: 905, z: 2.6, dur: 14},
    // 27: tilt naik ke kipas langit-langit
    {f: bf(27), x: 620, y: 360, z: 1.05, dur: 16},
    // 28: zoom ke bahu (tekstur berubah)
    {f: bf(28), x: 720, y: 890, z: 2.0, dur: 16},
    // 29: pull-out ke sofa
    {f: bf(29), x: 1250, y: 1000, z: 1.0, dur: 22},
    // 30: pan ke meja: tagihan tetap utuh
    {f: bf(30), x: 300, y: 960, z: 1.55, dur: 18},
    // 31: tilt dari tagihan ke HP 18+
    {f: wf(31, 'mengalihkan'), x: 120, y: 900, z: 1.6, dur: 30},
    // 32: zoom ke headphone di sofa
    {f: bf(32), x: HEAD.x + 60, y: HEAD.y - 60, z: 1.0, dur: 18}, {f: wf(32, 'meredam'), x: HEAD.x + 40, y: HEAD.y - 40, z: 1.35, dur: 16},
    // 33: static + float
    {f: bf(33), x: HEAD.x + 120, y: HEAD.y - 60, z: 1.2, dur: 20},
    // 34: zoom ke timer
    {f: bf(34), x: 1060, y: 820, z: 1.3, dur: 16},
    // 35: pull-out — notifikasi numpuk
    {f: bf(35), x: 1060, y: 860, z: 1.05, dur: 18},
    // 36: push ke paku
    {f: bf(36), x: 640, y: 960, z: 1.0, dur: 16}, {f: wf(36, 'menancapkan'), x: 740, y: 880, z: 1.55, dur: 14},
    // 37: checklist — tilt atas → bawah
    {f: bf(37), x: 540, y: 700, z: 1.15, dur: 16}, {f: wf(37, 'insomnia'), x: 540, y: 900, z: 1.15, dur: 56},
  ],
  shakes: [[2556, 8, 6], [2584, 8, 6]], // = frame pukulan palu (siklus hammer 0,95 dtk di rig) & SFX td_hammer_nail
  els: [
    // 20: pijat pelipis + clipboard flowchart dicap POLA
    charEl({id: 'c20', from: S0 - 6, to: be(21), x: 720, halo: '#FFB648', pose: 'rubbing_temples_stressed', expr: 'stressed'}),
    {id: 'clip20', from: bf(20, 18), to: be(20) - 2, x: 330, y: 760, s: 0.72, enter: 'slide', exit: 'slideOut', layer: 2,
      node: (_t, _k, f) => <ClipboardFlowCard t={f} k={prog(f, bf(20, 18), wf(20, 'PMO') + 10)} stamp={prog(f, wf(20, 'pola'), wf(20, 'pola') + 12)} />},
    // 21: labirin dengan jalan pintas ke HP 18+
    {id: 'maze21', from: bf(21, 2), to: be(21) - 2, x: 540, y: 840, s: 1.0, enter: 'tape', exit: 'slideOut', layer: 2,
      node: (_t, _k, f) => <MazeShortcutCard t={f} k={prog(f, wf(21, 'pintas'), be(21) - 8)} />},
    // 22-23: peta jalur kereta HPA di atas siluet berpakaian, kereta jalan H → A
    {id: 'hpa22', from: bf(22, 2), to: be(23), x: 540, y: 900, s: 0.86, enter: 'glow', glow: '#FF9A3C', glowR: 460, layer: 2,
      node: (_t, _k, f) => <HpaSubwayMap t={f} lit={3 * prog(f, wf(22, 'mengaktifkan'), be(22) - 4)} train={f < bf(23) ? -1 : prog(f, wf(23, 'jalur'), be(23) - 8)} />},
    // 24: botol KORTISOL netes ke aliran darah
    {id: 'cor24', from: bf(24, 2), to: be(24), x: 540, y: 600, s: 0.55, enter: 'pop', layer: 2,
      node: (_t, _k, f) => <DropperBottle t={f} label="KORTISOL" color="#FF9A3C" seed={3} drip={f > wf(24, 'dilepas') ? 1 : 0} />},
    {id: 'ves24', from: bf(24, 6), to: be(24), x: 540, y: 1010, s: 1.0, enter: 'glow', glow: '#FF6A7A', glowR: 380, rise: false, layer: 1,
      node: (_t, _k, f) => <VesselFlow t={f} tint={smooth(prog(f, wf(24, 'dilepas') + 14, be(24)))} />},
    // 25: duduk tegak waspada (lampu meja nyala)
    charEl({id: 'c25', from: bf(25) - 4, to: be(25), x: 720, halo: '#FFB648', pose: 'sitting_up_wide_awake', expr: 'alert_wide_eyed'}),
    // 26: smartwatch BPM 72 → 118
    charEl({id: 'c26', from: be(25), to: be(26), x: 720, halo: '#FF5A6A', pose: 'checking_smartwatch', expr: 'stressed', enter: 'none',
      propK: (_k, f) => 0.001 + smooth(prog(f, wf(26, 'berdetak'), be(26) - 4))}),
    // 27: kipas langit-langit dengan sticky note berputar
    {id: 'fan27', from: bf(27) - 4, to: be(27), x: 620, y: 330, s: 1.0, enter: 'glow', layer: 2, node: (t) => <CeilingFanNotes t={t} ang={t * 7} />},
    // 28: bahu tegang
    charEl({id: 'c28', from: bf(28) - 4, to: be(28), x: 720, halo: '#FF5A6A', pose: 'tense_shoulders_rolling', expr: 'stressed'}),
    // 29-34: rebahan di sofa (lega) → frustrasi saat headphone lepas
    charEl({id: 'c29', from: bf(29) - 4, to: be(34), x: SOFA.x, s: SOFA.s, halo: '#7CF2D6', pose: 'exhale_relief_lying',
      expr: [[-100, 'relieved'], [wf(34, 'stres'), 'frustrated']]}),
    {id: 'tbl29', from: bf(29) - 4, to: be(29), x: 760, y: 1250, s: 0.9, enter: 'rise', reflect: true, layer: 1,
      node: (t) => (
        <g>
          <rect x={-120} y={-150} width={240} height={18} rx={6} fill="#5A3E2A" /><rect x={-104} y={-132} width={14} height={132} fill="#3A281C" /><rect x={90} y={-132} width={14} height={132} fill="#3A281C" />
          <g transform="translate(-40,-150)"><TissueBoxTd t={t} s={0.55} pull={0.3} /></g>
          <g transform="translate(60,-160) rotate(90)"><HandsetTd t={t} w={36} h={72} mode="back" glow={0.3} /></g>
        </g>
      )},
    // 31: lampu sorot pindah dari tumpukan tagihan ke HP 18+
    {id: 'ph31', from: bf(31), to: be(31), x: 70, y: 950, s: 0.55, rot: -8, enter: 'pop', layer: 2, node: (t) => <HandsetTd t={t + bf(31)} w={150} h={290} mode="blur18" glow={1} />},
    {id: 'spot31', from: bf(31), to: be(31), x: 0, y: 0, enter: 'glow', layer: 3,
      node: (_t, _k, f) => {
        const p = smooth(prog(f, wf(31, 'mengalihkan'), wf(31, 'fokus') + 6));
        return <SpotBeam x0={300} y0={360} x1={270 + (70 - 270) * p} y1={960 - p * 20} w={150} op={0.9} />;
      }},
    // 32-33: headphone peredam menutup telinga, ikon tagihan buram; gelombang napas tenang
    {id: 'hp32', from: bf(32, 4), to: wf(34, 'stres'), x: HEAD.x, y: HEAD.y, s: SOFA.s * 1.15, rot: -90, enter: 'pop', exit: 'drop', layer: 3,
      node: (t) => <NoiseHeadphones t={t} />},
    {id: 'bills32', from: bf(32), to: be(32), x: HEAD.x + 120, y: HEAD.y - 150, enter: 'pop', layer: 2,
      node: (_t, _k, f) => {
        const b = 6 * smooth(prog(f, wf(32, 'meredam'), be(32) - 6));
        return (
          <g>
            <g transform="translate(-260,-120)"><BillIcon t={f} kind="bill" blur={b} /></g>
            <g transform="translate(40,-210)"><BillIcon t={f} kind="mail" blur={b} /></g>
            <g transform="translate(300,-80)"><BillIcon t={f} kind="boss" blur={b} /></g>
          </g>
        );
      }},
    {id: 'breath33', from: bf(33), to: be(33), x: HEAD.x + 120, y: HEAD.y - 40, enter: 'glow', layer: 0, node: (_t, _k, f) => <BreathWaves t={f} R={380} />},
    // 34: timer 05.00 → 00.00, headphone lepas
    {id: 'tim34', from: bf(34, 4), to: be(34) - 2, x: 1060, y: 800, s: 0.95, enter: 'slide', exit: 'slideOut', layer: 3,
      node: (_t, _k, f) => <TimerCard t={f} k={prog(f, wf(34, 'onani'), wf(34, 'sesaat') + 4)} />},
    // 35: notifikasi tagihan/email/bos muncul lagi lebih banyak
    {id: 'not35', from: bf(35), to: be(35), x: 1060, y: 840, s: 1.18, enter: 'none', exit: 'fade', layer: 3,
      node: (_t, _k, f) => <NotifStack t={f} n={0.4 + 5.8 * prog(f, bf(35), be(35) - 8)} />},
    // 36: palu memaku papan POLA
    charEl({id: 'c36', from: bf(36) - 4, to: be(36), x: 600, halo: '#FFB648', pose: 'nail_hammering', expr: 'guilty'}),
    // 37: checklist RUTINITAS MALAM dicentang otomatis
    {id: 'chk37', from: bf(37), to: S1 + 14, x: 540, y: 780, s: 0.82, enter: 'tape', exit: 'none', layer: 2,
      node: (_t, _k, f) => <RoutineChecklistCard t={f} k={prog(f, wf(37, 'harus'), be(37) - 10)} />},
  ],
};
