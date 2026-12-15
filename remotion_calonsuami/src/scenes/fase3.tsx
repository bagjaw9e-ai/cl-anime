// FASE 3 · SULIT DIAJAK BICARA (beat 16-20): teras belakang senja, lantai basah. Tata letak: rumah + pintu kaca x -420..60, lampu teras (430,560),
// kursi rotan suami x 330 (set piece belakang+depan supaya pose bisa berganti tanpa kursi berkedip), meja teras x 520, kursi rotan istri x 720.
import React from 'react';
import {interpolate} from 'remotion';
import {SectionDef} from './engine';
import {PlaceTerasCs, TONES_CS} from '../places/PlacesCs';
import {HZ} from '../places/Places';
import {ill, man, setPiece, wife} from '../characterTrack';
import {PatioTableCs, RattanChairCs} from '../components/CalonProps';
import * as I from '../illustrations/csIll';
import {B, W, prog} from './common';

const pw = (f: number, xs: number[], ys: number[]) => interpolate(f, xs, ys, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
export const MX3 = 330, WX3 = 720, CS = 0.95;
export const HEAD3 = {x: 345, y: 800}; // pusat kepala suami duduk (dicek still)
const chair = (x: number, s: number, front: boolean) => <g transform={`translate(${x},${HZ}) scale(${s})`}><RattanChairCs front={front} /></g>;
const BOUNCE = (f: number) => (((f - B(16) - 14) / 44) % 1 + 1) % 1;
const EAR_K = (f: number) => pw(f, [W(18, 'masuk') - 16, W(18, 'kanan') + 14], [0, 1]);

export const F3: SectionDef = {
  id: 'f3', from: B(16), to: B(21), tones: TONES_CS.teras,
  place: (tone, f) => <PlaceTerasCs tone={tone} t={f} />,
  cams: [
    {f: B(16), x: 530, y: 880, z: 1.0, tone: 0},
    {f: W(16, 'sulit') - 8, x: 520, y: 790, z: 1.25, dur: 18, tone: 1},
    // B17 push ke suami pakai headphone
    {f: B(17), x: 540, y: 860, z: 1.0, dur: 14, tone: 0},
    {f: W(17, 'ngobrol'), x: 370, y: 880, z: 1.32, dur: 20, tone: 2},
    // B18 zoom ke kepala suami: rencana masuk kiri keluar kanan, lalu turun ngikutin yang jatuh
    {f: B(18), x: 540, y: 860, z: 1.0, dur: 14, tone: 0},
    {f: W(18, 'masuk') - 12, x: HEAD3.x, y: HEAD3.y + 40, z: 1.6, dur: 18, tone: 3},
    {f: W(18, 'keluar') + 4, x: HEAD3.x + 40, y: 960, z: 1.3, dur: 24, tone: 3},
    // B19 zoom ke karakter otak ngetik
    {f: B(19), x: 480, y: 820, z: 1.0, dur: 14, tone: 0},
    {f: W(19, 'fokus') - 6, x: 360, y: 560, z: 1.5, dur: 18, tone: 1},
    // B20 punch-in + shake (kontras naik) → amigdala
    {f: B(20), x: 480, y: 860, z: 1.0, dur: 14, tone: 0},
    {f: W(20, 'gelisah') - 6, x: 350, y: 860, z: 1.42, dur: 14, ease: 'snap', tone: 2},
    {f: W(20, 'amigdala') - 10, x: 345, y: 560, z: 1.62, dur: 20, tone: 3},
  ],
  shakes: [[W(20, 'gelisah'), 16, 6], [W(20, 'sakau'), 12, 5]],
  els: [
    setPiece('f3_chb', B(16), B(21), () => chair(MX3, CS, false), 0, true),
    setPiece('f3_tb', B(16), B(21), () => <g transform={`translate(520,${HZ})`}><PatioTableCs top={-200} /></g>, 2, true),
    setPiece('f3_chf', B(16), B(21), () => chair(MX3, CS, true), 2, false),
    setPiece('f3_wcb', B(16), B(19), () => chair(WX3, CS * 0.92, false), 0, true),
    setPiece('f3_wcf', B(16), B(19), () => chair(WX3, CS * 0.92, true), 2, false),
    // B16 bubble chat istri mantul dari kepala suami
    man('f3_m16', B(16), B(17), MX3, 'nodding_without_listening', 'absent', {noProps: true, enter: 'none'}),
    wife('f3_w16', B(16), B(17), WX3, 'sitting_beside_husband_talking', 'patient', {noFurn: true, enter: 'none'}),
    ill('f3_bb', B(16) + 12, B(17), 520, 720, 1, (_t, _k, f) => <I.BounceBubbleCs t={f} k={BOUNCE(f)} from={{x: 140, y: 0}} to={{x: -150, y: -20}} />, {enter: 'pop', reflect: false, layer: 3}),
    // B17 headphone, ngangguk asal; istri pegang teh
    man('f3_m17', B(17), B(18), MX3, [[B(17), 'wearing_headphones_at_patio'], [W(17, 'mereka'), 'nodding_without_listening']], 'absent', {noFurn: true, enter: 'none'}),
    wife('f3_w17', B(17), B(18), WX3, 'holding_tea_cup_alone', [[B(17), 'patient'], [W(17, 'mereka'), 'frustrated']], {noFurn: true, enter: 'none'}),
    // B18 buku rencana → ikon masuk telinga kiri keluar kanan, jatuh
    man('f3_m18', B(18), B(19), MX3, 'nodding_without_listening', 'absent', {noFurn: true, enter: 'none'}),
    wife('f3_w18', B(18), B(19), WX3, 'showing_planner_to_husband', [[B(18), 'hopeful'], [W(18, 'keluar'), 'frustrated']], {noFurn: true, enter: 'none'}),
    ill('f3_ear', W(18, 'masuk') - 16, B(19), HEAD3.x, HEAD3.y, 1, (_t, _k, f) => <I.EarPassCs t={f} k={EAR_K(f)} earL={{x: -70, y: 0}} earR={{x: 70, y: 0}} floor={HZ - HEAD3.y} />,
      {enter: 'none', reflect: false, layer: 4}),
    // B19 otak ngetik cari bacol, istri ngelambai di depannya
    man('f3_m19', B(19), B(20), MX3, 'typing_search_under_table', 'hooked', {noFurn: true, enter: 'none'}),
    wife('f3_w19', B(19), B(20), 640, 'waving_hand_in_front_of_husband', 'frustrated', {enter: 'glow', inDur: 10, look: () => ({x: -1, y: 0})}),
    ill('f3_srch', B(19) + 6, B(20), 360, 650, 0.56, (t) => <I.BrainSearchCs t={t} />, {enter: 'pop', reflect: false, layer: 4}),
    // B20 sakau di kursi rotan + amigdala ngamuk
    man('f3_m20', B(20), B(21), MX3, 'shaking_restless_on_rattan_chair', 'sakau_shaking', {noFurn: true, enter: 'none'}),
    wife('f3_w20', B(20), B(21), 760, 'standing', 'scared', {enter: 'glow', inDur: 10, look: () => ({x: -1, y: 0})}),
    ill('f3_amy', W(20, 'amigdala') - 16, B(21), 345, 660, 1.3, (t) => <I.AmygdalaTantrumCs t={t} />, {enter: 'pop', reflect: false, layer: 4}),
  ],
};
