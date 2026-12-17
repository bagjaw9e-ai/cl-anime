// FASE 1 (beat 2-5): pasar malam yang sudah sepi. Masuk lewat MATCH CUT bohlam warung → bohlam pasar (kamera mulai close-up bohlam lalu tilt/pull-out).
// B2 bohlam warna-warni menyala satu per satu + mesin gulali berputar; B3 bohlam terakhir berkedip ("hmm"); B4 ember DOPAMIN mengguyur otak spons
// di atas kepala (tilt ke ember lalu turun ke otak, tone pink); B5 genangan pink menyebar + LED DOPAMIN naik → MAX berkedip, pull-out kontras naik.
import React from 'react';
import {SectionDef} from './engine';
import {FLOOR, PlacePasar, STRING_N, TONES, stringBulbPos} from '../places/Places';
import {ill, man, setPiece} from '../characterTrack';
import {CottonCandyMachine, DopaminBucket, PinkPuddle} from '../illustrations/dpIll';
import {SpongeBrain} from '../components/BrainIllustration';
import {LedCounter} from '../components/LedCounter';
import {B, W, blinkOn, cl, pad, prog, sm} from './common';

export const MATCH_BULB = 16;                         // bohlam kuning (baris 2) = sambungan match cut
const MB = stringBulbPos(MATCH_BULB);
const X = 470, S = 0.94;
const LIT_A = W(2, 'ketika') - 2, LIT_B = W(2, 'enak') + 14;
const BUCKET_IN = W(4, 'kecanduan') - 4, POUR = W(4, 'diguyur'), BRAIN_IN = W(4, 'diguyur') + 4;
const ASK = W(5, 'mengakibatkan') - 4;
const BRAIN = {x: X, y: 455};
const BUCKET = {x: X - 120, y: 230};
const lit = (f: number) => (f < LIT_A ? 0 : STRING_N * sm(prog(f, LIT_A, LIT_B)));
const ledVal = (f: number) => Math.round(999 * Math.pow(prog(f, W(5, 'dopamin') - 4, W(5, 'banyak') + 6), 1.6));

export const F1: SectionDef = {
  id: 'f1', from: B(2), to: B(6), tones: TONES.pasar,
  place: (tone, f) => (
    <PlacePasar tone={tone} t={f} lit={lit(f)} keep={MATCH_BULB}
      lastBlink={f >= B(3) && f < B(4) + 6 ? (Math.sin((f - B(3)) * 1.3) > 0 ? 1 : 0.1) : 0} />
  ),
  cams: [
    {f: B(2), x: MB.x, y: MB.y, z: 3.4, tone: 1, c: 1.1},                       // close-up bohlam (match cut)
    {f: B(2) + 2, x: 520, y: 700, z: 1.06, dur: 22, ease: 'out', tone: 0, c: 1},  // pull-out + tilt turun ke karakter
    {f: W(2, 'timbul') - 4, x: 540, y: 560, z: 1.12, dur: 26, tone: 1, c: 1.08},  // tilt naik: bohlam nyala satu per satu
    {f: B(3) - 2, x: X, y: 520, z: 1.5, dur: 10, tone: 2, c: 1.14},               // B3 zoom kecil ke wajah
    {f: B(4) + 6, x: 520, y: 760, z: 1.0, dur: 18},                                // kembali lebar
    {f: BUCKET_IN, x: BUCKET.x + 40, y: 330, z: 1.3, dur: 20, tone: 1, c: 1.1},   // tilt ke ember
    {f: POUR + 26, x: X, y: 560, z: 1.45, dur: 30, tone: 2, c: 1.2},              // turun ke otak (pink)
    {f: W(4, 'dopamin') - 6, x: BUCKET.x + 50, y: 330, z: 1.55, dur: 16, tone: 2, c: 1.24}, // dorong ke ember/label DOPAMIN
    {f: B(5) - 4, x: 560, y: 820, z: 0.98, dur: 22, tone: 3, c: 1.22},            // B5 pull-out, kontras naik
  ],
  bgBlur: (_f, c) => cl((c.z - 1.35) / 1.0) * 5,
  els: [
    setPiece('f1_pud', B(4) + 30, B(6), (_t, _k, f) => (
      <g transform={`translate(${X + 20},${FLOOR + 8})`}><PinkPuddle t={f} k={0.15 + 0.4 * prog(f, B(4) + 30, B(5)) + 0.45 * sm(prog(f, B(5), W(5, 'mengakibatkan')))} w={420} /></g>
    ), 1),
    man('f1_m', B(2), B(6), X,
      [[B(2), 'grinning_guilty_pleasure'], [B(3) - 4, 'nodding_slowly_hmm'], [POUR - 6, 'standing_under_dripping_bucket'], [ASK, 'raising_hands_asking_what']],
      [[B(2), 'guilty_grin'], [B(3) - 4, 'curious'], [POUR, 'drenched_bliss'], [ASK, 'puzzled_what']],
      {s: S, enter: 'none', exit: 'none', light: {x: -0.4, y: -0.92}, rim: '#FFB06A', k: (f) => (f >= ASK ? 1 : 0.001)}),
    ill('f1_cc', W(2, 'timbul') - 6, B(4) - 2, 830, FLOOR - 110, 0.82, (_t, _k, f) => <CottonCandyMachine t={f} />, {enter: 'rise', exit: 'fade', reflect: true}),
    ill('f1_bucket', BUCKET_IN, B(5) + 18, BUCKET.x, BUCKET.y, 0.46, (_t, _k, f) => (
      <DopaminBucket t={f} tilt={sm(prog(f, POUR - 10, POUR + 6))} pour={sm(prog(f, POUR, POUR + 12)) * (1 - sm(prog(f, B(5), B(5) + 14)))} len={300} />
    ), {enter: 'drop', exit: 'fade', inDur: 14, layer: 4}),
    ill('f1_brain', BRAIN_IN, W(5, 'banyak'), BRAIN.x, BRAIN.y, 0.42, (_t, _k, f) => (
      <SpongeBrain t={f} wet={sm(prog(f, POUR + 8, W(4, 'cinta')))} drip={prog(f, POUR + 20, POUR + 60)} />
    ), {enter: 'pop', exit: 'fade', layer: 3}),
    ill('f1_led', W(5, 'dopamin') - 8, B(6), 850, 1000, 0.5, (_t, _k, f) => {
      const max = f >= W(5, 'banyak') + 6;
      return <LedCounter text={max ? 'MAX' : pad(ledVal(f), 3)} h={110} label="DOPAMIN" on={max ? blinkOn(f, W(5, 'banyak') + 6, 10, 0.15) : 1} />;
    }, {enter: 'pop', exit: 'none', layer: 3}),
  ],
};
