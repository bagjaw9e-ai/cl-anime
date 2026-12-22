// JEBAKAN 3 (beat 28-42): jembatan sungai kota berkabut. Masuk dari gelap → reveal. Bangku + laptop = beat 33-39. Akhir: pull-out pelan ke jembatan luas.
import React from 'react';
import {CamState} from '../cameraTrack';
import {SectionDef} from './engine';
import {BENCH_X, FLOOR, PlaceJembatan, TONES} from '../places/Places';
import {ill, man, setPiece} from '../characterTrack';
import {BridgeBench, FogPuffs, LaptopStand} from '../components/RemajaProps';
import {RamScreen} from '../illustrations/rjIll';
import {TubeLed} from '../components/TubeLed';
import {VO_END_F} from '../timeline';
import {B, W, cl, prog, sm, steps, trk} from './common';

const X28 = 540, X29 = 640, XS = BENCH_X - 56, X40 = 2300, X42 = 2390, LAPX = XS + 206;
const FACE = {x: XS, y: 748};
const path = trk(X28, [[B(29), 60, X29], [B(33) - 5, 18, XS], [B(40) - 5, 18, X40], [B(42) + 2, VO_END_F - B(42) - 2, X42, 'lin']]);
const kf = (f: number) => {
  if (f < B(29) - 2) return 0;
  if (f < B(30) - 3) return 0.1 + 0.9 * sm(prog(f, B(29), B(30)));
  if (f < B(35) - 3) return 0;
  if (f < B(36) - 3) return steps([[W(35, 'baru') - 4, W(35, 'baris') + 5, 0.001, 3], [W(35, 'mata') - 7, W(35, 'mata') + 7, 3, 3.7]])(f);
  if (f < B(40) - 3) return 0;
  if (f < B(41) - 3) return 0.001 + 0.55 * sm(prog(f, B(40) + 10, B(41)));
  return 0;
};
export const J3: SectionDef = {
  id: 'j3', from: B(28), to: 99999, tones: TONES.jembatan,
  place: (tone, f) => <PlaceJembatan tone={tone} t={f} bench={false} mist={0.55 + 0.45 * sm(prog(f, B(29), B(29) + 40)) - 0.35 * sm(prog(f, B(33), B(33) + 40)) + 0.35 * sm(prog(f, B(40), B(42)))} />,
  cams: [
    {f: B(28), x: X28 + 70, y: 760, z: 0.9, tone: 0, c: 1},                                              // reveal jembatan luas
    {f: B(28) + 4, x: X28 + 20, y: 790, z: 1.04, dur: 50, tone: 0, c: 1},
    {f: W(28, 'kepala') - 8, x: X28, y: 650, z: 1.42, dur: 22, tone: 3, c: 1.14},                          // kepala berat
    {f: B(29) - 4, x: X29 - 40, y: 790, z: 1.06, dur: 20, tone: 1, c: 0.9},                                // kabut: kontras turun…
    {f: W(29, 'fog') - 4, x: X29, y: 680, z: 1.42, dur: 36, tone: 1, c: 1.16},                             // …lalu naik, dolly ke kabut
    {f: B(30) - 3, x: X29, y: 760, z: 1.06, dur: 14, tone: 2, c: 1.08},
    {f: W(30, 'berlebih') - 4, x: X29, y: 730, z: 1.2, dur: 16, tone: 2, c: 1.24},                          // punch-in kecil
    {f: B(31) - 3, x: X29 - 60, y: 730, z: 1.3, dur: 18, tone: 0, c: 1.02},
    {f: W(31, 'prefrontal') - 8, x: X29 - 104, y: 720, z: 1.9, dur: 28, tone: 3, c: 1.16},                  // sinyal macet
    {f: B(32) - 4, x: X29 + 160, y: 790, z: 0.98, dur: 18, tone: 0, c: 1.04},
    {f: W(32, 'penuh') - 6, x: X29 + 190, y: 700, z: 1.16, dur: 24, tone: 4, c: 1.18},                       // push ke layar RAM
    {f: B(33) - 5, x: XS + 80, y: 850, z: 1.02, dur: 18, tone: 0, c: 1},
    {f: W(33, 'laptop') - 8, x: XS + 116, y: 900, z: 1.36, dur: 30, tone: 4, c: 1.1},
    {f: B(34) - 4, x: XS - 50, y: 740, z: 1.42, dur: 18, tone: 0, c: 1.08},                                  // tilt ke lembar modul
    {f: B(35) - 2, x: XS, y: 850, z: 1.56, dur: 14, tone: 4, c: 1.12},
    {f: W(35, 'mata') - 2, x: FACE.x + 4, y: FACE.y + 6, z: 4, dur: 22, tone: 1, c: 1.2},                       // extreme push-in ke mata
    {f: B(36) - 4, x: XS + 70, y: 770, z: 1.32, dur: 16, tone: 4, c: 1.1},                                   // HP chat
    {f: B(37) - 2, x: XS + 50, y: 740, z: 1.12, dur: 18, tone: 0, c: 1},                                      // pull-out: bubble kosong
    {f: B(38) - 4, x: XS + 120, y: 860, z: 1.2, dur: 18, tone: 0, c: 1.04},
    {f: W(38, 'simpel') - 4, x: XS + 156, y: 900, z: 1.44, dur: 28, tone: 3, c: 1.16},                         // zoom ke keyboard/layar
    {f: B(39) - 2, x: XS + 116, y: 880, z: 1.4, dur: 18, tone: 0, c: 1.02},
    {f: W(39, 'turun') - 6, x: XS + 150, y: 890, z: 1.62, dur: 26, tone: 4, c: 1.12},                          // meter IQ stabil
    {f: B(40) - 5, x: X40, y: 800, z: 1.06, dur: 18, tone: 0, c: 1.04},
    {f: W(40, 'transmisi') - 6, x: X40, y: 790, z: 1.7, dur: 26, tone: 2, c: 1.22},                            // kabel saraf
    {f: B(41) - 3, x: X40, y: 680, z: 1.36, dur: 18, tone: 0, c: 1.02},
    {f: W(41, 'stimulasi') - 6, x: X40 + 30, y: 800, z: 1.6, dur: 18, tone: 2, c: 1.14},                       // tilt ke saku
    {f: B(42) - 4, x: X40 + 10, y: 700, z: 1.2, dur: 16, tone: 0, c: 1.06},
    {f: B(42) + 12, x: X42 - 10, y: 742, z: 0.88, dur: VO_END_F - B(42) - 12, tone: 0, c: 1},                   // pull-out pelan → ditahan
  ],
  shakes: [[B(30), 74, 3]],
  bgBlur: (_f, c) => cl((c.z - 1.32) / 1.1) * 6,
  fg: (f: number, _c: CamState) => { const o = sm(prog(f, B(29), B(29) + 34)) * (1 - sm(prog(f, B(30) - 4, B(30) + 12))) * 0.6 + sm(prog(f, B(42), VO_END_F)) * 0.45; return o < 0.01 ? null : <g opacity={o}><g transform="translate(540,1230)"><FogPuffs t={f * 1.5} n={12} w={1300} h={260} op={0.9} seed={70} /></g></g>; },
  els: [
    setPiece('j3_bench', B(32), B(41), () => <g transform={`translate(${BENCH_X},${FLOOR - 6})`}><BridgeBench w={540} /></g>, 1, true),
    setPiece('j3_lap', B(32), B(41), (_t, _k, f) => <g transform={`translate(${LAPX},${FLOOR})`}><LaptopStand t={f} mode={f < B(38) - 6 ? 'revisi' : f < B(39) - 2 ? 'type' : 'iq'} /></g>, 1, true),
    ill('j3_ram', B(32) - 2, B(33) - 3, X29 + 282, 622, 0.94, (_t, _k, f) => <RamScreen t={f} />, {layer: 1, enter: 'pop', outDur: 5}),
    ill('j3_five', W(36, '5') - 8, B(37) - 1, XS - 190, 760, 0.95, () => <TubeLed text="5:00" h={62} label="MENIT" />, {enter: 'pop', layer: 3, outDur: 6}),
    man('j3_m', B(28), 99999, 0,
      [[B(28), 'holding_heavy_wobbling_head'], [B(29) - 2, 'walking_into_fog'], [B(30) - 3, 'getting_zapped_by_sparks'], [B(31) - 3, 'watching_slow_signal_brain'], [B(32) - 3, 'chasing_runaway_close_buttons'], [B(33) - 4, 'sitting_bench_laptop_revision'], [B(34) - 3, 'holding_module_page'],
        [B(35) - 3, 'eyes_empty_after_three_lines'], [B(36) - 3, 'reading_friend_chat'], [B(37) - 3, 'blank_memory_bubble'], [B(38) - 3, 'hammering_backspace'], [B(39) - 3, 'relieved_at_steady_meter'], [B(40) - 3, 'untangling_kinked_cable'], [B(41) - 3, 'yawning_phone_glow'], [B(42) - 3, 'followed_by_thought_bubble']],
      [[B(28), 'worried'], [W(28, 'Kok'), 'dizzy_heavy'], [B(29), 'dazed'], [B(30), 'zapped'], [B(31), 'torn_anxious'], [B(32), 'annoyed_grit'], [B(33), 'focused'], [B(34), 'curious'], [B(35), 'focused'], [W(35, 'kosong') - 2, 'vacant_stare'], [B(36), 'puzzled_what'], [B(37), 'confused'],
        [B(38), 'annoyed_grit'], [B(39), 'worried'], [W(39, 'turun'), 'relieved'], [B(40), 'focused'], [W(40, 'seret'), 'torn_anxious'], [B(41), 'sleepy'], [B(42), 'lethargic']],
      {enter: 'none', exit: 'none', noFurn: true, dx: path, k: kf, blink: 9, light: {x: 0.5, y: -0.86}, rimF: (f) => (f >= B(30) && f < B(31) ? '#FFD07A' : f >= B(41) && f < B(42) ? '#FF9CD0' : '#FF9A4A')}),
  ],
};
