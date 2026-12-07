// MINGGU 2 (beat 18-27): LAUNDRY KOIN MALAM (deret mesin cuci, kursi plastik, neon "24 JAM", lantai mengkilap). Tone teal pucat -> teal kusam
// (desaturasi) -> teal kontras. Tata letak: kursi/karakter x≈340, mesin cuci utama x 800 (puncak panel y≈790, jendela y≈1050).
import React from 'react';
import {SectionDef} from './engine';
import {PlaceLaundry, TONES_TH} from '../places/Stages';
import {HZ} from '../places/Places';
import {act, ill, man} from '../characterTrack';
import {AmygdalaCard, DopaminConfettiCard} from '../assets/thCards';
import {DryingRackTh, ReceiptPrinterTh, WasherLcdTh, WasherTh} from '../illustrations/thIll';
import {StageChip} from '../components/StageChip';
import {B, W, prog, sm} from './common';

const S = B(18), E = B(28), WX = 800, WS = 1.05;
const washer = (id: string, a: number, b: number, o: Partial<React.ComponentProps<typeof WasherTh>> | ((f: number) => Partial<React.ComponentProps<typeof WasherTh>>), layer = 0) =>
  ill(id, a, b, WX, HZ, WS, (t, _k, f) => <WasherTh t={t} {...(typeof o === 'function' ? o(f) : o)} />, {enter: 'none', exit: 'none', reflect: true, layer});

export const M2: SectionDef = {
  id: 'm2', from: S, to: E, tones: TONES_TH.laundry, spot: '#8FF0E0',
  place: (tone, f) => <PlaceLaundry tone={tone} t={f} />,
  cams: [
    // B18 reveal dari gelap: deret mesin berputar, masuk & duduk
    {f: S, x: 760, y: 880, z: 0.9},
    {f: S + 30, x: 600, y: 900, z: 1.0, dur: 30},
    // B19 lesu: zoom ke kursi + jemuran
    {f: B(19), x: 460, y: 900, z: 1.22, dur: 12},
    // B20 libido drop: zoom ke panel LED
    {f: B(20), x: WX, y: 830, z: 1.9, dur: 10},
    // B21 mood datar: push ke jendela (pantulan wajah datar)
    {f: B(21), x: WX, y: 1050, z: 1.7, dur: 10},
    // B22 struk flatline: tilt turun ngikutin struk
    {f: B(22), x: WX, y: 620, z: 1.25, dur: 10},
    {f: B(22, 10), x: WX, y: 680, z: 1.35, dur: 40},
    // B23 kartu amigdala
    {f: B(23), x: 600, y: 860, z: 1.0, dur: 10},
    {f: B(23, 2), x: 620, y: 850, z: 1.18, dur: 12},
    // B24 LCD RESET DOPAMIN (zoom + tekstur)
    {f: B(24), x: 540, y: 880, z: 1.0, dur: 10},
    {f: B(24, 4), x: 540, y: 860, z: 1.22, dur: 14},
    // B25 mondar-mandir: pan
    {f: B(25), x: 540, y: 900, z: 1.0, dur: 10},
    // B26 konfeti dopamin
    {f: B(26), x: 600, y: 860, z: 1.0, dur: 10},
    {f: B(26, 4), x: 620, y: 850, z: 1.22, dur: 14},
    // B27 bilas bersih: push ke drum
    {f: B(27), x: 640, y: 980, z: 1.1, dur: 10},
    {f: B(27, 8), x: 700, y: 1040, z: 1.35, dur: 24},
    {f: W(27, 'didetoks'), x: 720, y: 1050, z: 1.55, dur: 30},
  ],
  els: [
    // B18-19
    ill('c18', S + 8, B(19), 600, 500, 1.15, (t) => <StageChip x={0} y={0} text="MINGGU KE-2" t={t} dur={B(19) - S - 8} />, {enter: 'none', exit: 'none', reflect: false, layer: 4}),
    ill('row18', S, B(20), 0, 0, 1, (t) => <g>{[620, 860, 1100].map((x, i) => <g key={x} transform={`translate(${x},${HZ}) scale(0.95)`}><WasherTh t={t + i * 13} spin={0.7 + i * 0.25} glow={i === 1} bar={0.9} /></g>)}</g>,
      {enter: 'none', exit: 'none', reflect: true, layer: 0}),
    man('m18', S + 6, B(20), 400, 'slumped_on_laundry_chair', 'sleepy', {inDur: 14}),
    ill('rack19', B(19), B(20), 150, HZ, 0.9, (t, k) => <DryingRackTh t={t} droop={k * 1.4} />, {enter: 'glow', inDur: 8, reflect: true}),
    // B20-B22 mesin utama (LED turun, pantulan wajah, struk)
    washer('w20', B(20), B(23), (f) => ({bar: f < B(21) ? 1 - 0.84 * sm(prog(f, B(20, 3), B(20, 24))) : 0.16, reflect: f >= B(21) && f < B(22) ? sm(prog(f, B(21), B(21, 8))) : 0,
      spin: f >= B(21) ? 0.5 : 1, glow: f < B(22)})),
    man('m21', B(21), B(22), 590, 'staring_at_washer_window', 'flat', {enter: 'none'}),
    ill('rcp22', B(22), B(23), WX, HZ - 440 * WS, 0.85, (t, k) => <ReceiptPrinterTh t={t} k={k * 1.3} />, {enter: 'pop', inDur: 7, reflect: false}),
    // B23 kartu diagram amigdala
    washer('w23', B(23), B(24), {spin: 0.6, bar: 0.3}),
    ill('amy23', B(23), B(24), 600, 840, 0.86, (t, k) => <AmygdalaCard t={t} k={k * 1.3} />, {enter: 'tape', inDur: 8, exit: 'slideOut'}),
    // B24 LCD close-up RESET DOPAMIN: OVERLOAD -> NORMAL
    ill('lcd24', B(24), B(25), 540, 860, 1.0, (t, k) => <WasherLcdTh t={t} k={sm((k - 0.25) / 0.6)} />, {enter: 'slide', inDur: 9}),
    // B25 mondar-mandir cek jam tangan
    ill('row25', B(25), B(27), 0, 0, 1, (t) => <g>{[700, 1000].map((x, i) => <g key={x} transform={`translate(${x},${HZ}) scale(0.9)`}><WasherTh t={t + i * 9} spin={0.8} bar={0.5} /></g>)}</g>,
      {enter: 'none', reflect: true, layer: 0}),
    man('m25', B(25), B(26), 420, 'pacing_between_washers', 'restless', {inDur: 6, dx: (f) => Math.sin(prog(f, B(25), B(26)) * Math.PI * 2) * 160,
      flip: false}),
    // B26 konfeti DOPAMIN dari HP 18+ (blur)
    man('m26', B(26), B(27), 260, 'slumped_on_laundry_chair', 'tempted', {inDur: 8}),
    ill('dop26', B(26), B(27), 640, 840, 0.82, (t, k) => <DopaminConfettiCard t={t} k={k * 1.2} />, {enter: 'slide', inDur: 9, exit: 'slideOut'}),
    // B27 mode bilas: busa bersih, ikon 18+ memudar
    washer('w27', B(27), E, (f) => ({rinse: 1, fade18: sm(prog(f, W(27, 'didetoks'), W(27, 'didetoks') + 30)), lcd: 'BILAS', glow: true, spin: 1.2}), 0),
    man('m27', B(27), E, 470, 'staring_at_washer_window', 'relieved', {inDur: 8}),
  ],
};
