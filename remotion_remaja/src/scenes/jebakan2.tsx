// JEBAKAN 2 (beat 14-27): pom bensin 24 jam. Masuk: match cut muka jam → papan LED harga lalu pull-out. Keluar: lampu kanopi padam satu per satu → gelap.
import React from 'react';
import {SectionDef} from './engine';
import {FLOOR, PUMP_X, PlacePom, SIGN_P, TONES, TOTEM_X} from '../places/Places';
import {ill, man} from '../characterTrack';
import {FogPuffs, JerryCan} from '../components/RemajaProps';
import {FastLane, WorkPile, WorryFire} from '../illustrations/rjIll';
import {B, W, cl, lerp, prog, sm, steps, trk} from './common';

const XF = 1262, X14 = 270, X15 = 390, X17 = PUMP_X[0] + 168, X18 = 950, X20 = PUMP_X[0] + 196, X21 = -372, X22 = 1650, X24 = SIGN_P.x;
const FIRE0 = W(18, 'rasa') - 8, GRAB = W(18, 'harus') - 4, SPRAY = W(18, 'dipadamkan') - 2, SIGN_ON = W(26, 'link') - 8, OFF0 = W(27, 'satu') - 2;
const path = trk(X14, [[B(14), 34, X15], [B(16), B(17) - B(16) - 2, X17, 'lin'], [GRAB - 4, 16, X18], [B(20) - 4, 14, X20], [B(21) - 6, 20, X21], [B(22) - 5, 18, 760], [B(22) + 13, 36, X22], [B(24) - 5, 16, X24]]);
const kf = (f: number) => {
  if (f < B(15) - 2) return 0;
  if (f < B(16) - 2) return f < W(15, 'pergeseran') + 8 ? 0.001 + 0.999 * sm(prog(f, B(15) - 2, W(15, 'pergeseran') + 6)) : 1 + sm(prog(f, W(15, 'peta'), W(15, 'limbik'))) + 0.001;
  if (f < GRAB) return 0;
  if (f < B(19) - 4) return 0.001 + sm(prog(f, SPRAY, SPRAY + 8)) * (1 - 0.99 * sm(prog(f, B(19) - 14, B(19) - 6)));
  if (f < B(21) - 4) return 0;
  if (f < B(22) - 4) return 0.001 + sm(prog(f, W(21, 'ambang'), W(21, 'naik') + 6));
  if (f < B(23) - 3) return steps([[B(22) + 8, W(22, 'bokep') + 4, 0.001, 0.8], [W(22, 'makin'), W(22, 'ekstrem') + 6, 0.8, 1]])(f);
  if (f < B(24) - 4) return 0;
  if (f < B(25) - 3) return 0.001 + sm(prog(f, W(24, 'punya') - 6, W(24, 'neuroplasticity') + 12));
  if (f < B(26) - 3) return 0.001 + 0.999 * prog(f, W(25, 'pulih') - 12, W(25, 'kerusakan') + 18);
  return 0;
};
const litF = (f: number) => (((f - B(20)) * 0.93) % 100).toFixed(2).padStart(5, '0');
export const J2: SectionDef = {
  id: 'j2', from: B(14), to: B(28), tones: TONES.pom,
  place: (tone, f) => {
    const on = [0, 1, 2, 3, 4].map((i) => { const a = OFF0 + [0, 4, 2, 1, 3][i] * 15; return f < a ? 1 : f < a + 6 ? (Math.floor((f - a) / 2) % 2 ? 0.8 : 0.1) : 0.02; });
    const sign = f < SIGN_ON ? (f >= B(24) + 6 ? -1 : 0) : f < SIGN_ON + 8 ? (Math.floor((f - SIGN_ON) / 2) % 2 ? 1 : 0.2) : f < OFF0 + 74 ? 1 : f < OFF0 + 82 ? (Math.floor((f - OFF0) / 2) % 2 ? 0.8 : 0.1) : 0;
    const kn = f >= B(22) - 4 && f < B(23) - 3 ? kf(f) : 0;
    return <PlacePom tone={tone} t={f} on={on} sign={sign} price={sm(prog(f, W(21, 'ambang') - 2, W(21, 'naik') + 8)) * (f < B(24) ? 1 : 0)} scr18={f >= B(22) - 2 && f < B(24) ? 1 : 0}
      litAt={0} liters={f >= B(20) - 2 && f < B(21) ? litF(f) : undefined} apar={f < GRAB + 2 || f >= B(20)} nozzleOut={f >= B(20) - 2 && f < B(21) - 4 ? 0 : kn > 0.77 ? 3 : -1} />;
  },
  cams: [
    {f: B(14), x: TOTEM_X - 14, y: 692, z: 3.0, tone: 0, c: 1.2},                                     // angka LED di posisi muka jam
    {f: B(14) + 2, x: X15 - 60, y: 810, z: 1.0, dur: 26, tone: 0, c: 1},                                // pull-out ke kanopi terang
    {f: W(15, 'pergeseran') - 4, x: X15, y: 790, z: 1.5, dur: 24, tone: 1, c: 1.12},                     // zoom ke peta
    {f: B(16) - 4, x: X15 + 60, y: 900, z: 1.12, dur: 14, tone: 0, c: 1.06},                             // tilt ke kaki
    {f: B(16) + 10, x: X17, y: 890, z: 1.12, dur: B(17) - B(16) - 14, ease: 'lin', tone: 0, c: 1.1},      // tracking kaki
    {f: B(17) - 2, x: X17 + 10, y: 690, z: 1.36, dur: 20, tone: 1, c: 1.08},                             // push-in stres
    {f: B(18), x: 1040, y: 860, z: 1.04, dur: 20, tone: 0, c: 1.02},
    {f: FIRE0 + 6, x: 1070, y: 900, z: 1.16, dur: 22, tone: 2, c: 1.16},                                 // api nyala
    {f: SPRAY - 4, x: 1120, y: 890, z: 1.34, dur: 18, tone: 2, c: 1.26},                                 // semprot, kontras naik
    {f: B(19) - 6, x: 1090, y: 850, z: 1.06, dur: 18, tone: 0, c: 1},                                    // pull-out: sumbernya masih ada
    {f: B(20) - 4, x: X20 - 50, y: 850, z: 1.14, dur: 16, tone: 3, c: 1.06},
    {f: W(20, 'dorongan') - 4, x: X20 - 60, y: 810, z: 1.32, dur: 26, tone: 3, c: 1.18},                    // ke angka liter
    {f: B(21) - 6, x: -200, y: 850, z: 1.04, dur: 20, tone: 0, c: 1.02},
    {f: W(21, 'ambang') + 2, x: -190, y: 720, z: 1.2, dur: 22, tone: 2, c: 1.16},                         // tilt naik papan harga
    {f: B(22) - 5, x: 780, y: 820, z: 1.04, dur: 18, tone: 0, c: 1.04},
    {f: B(22) + 13, x: X22 + 50, y: 800, z: 1.08, dur: 36, tone: 3, c: 1.14},                             // pan sepanjang dispenser
    {f: W(22, 'makin') - 2, x: X22 + 90, y: 720, z: 1.4, dur: 16, tone: 3, c: 1.22},
    {f: B(23) - 2, x: X22 + 40, y: 640, z: 1.56, dur: 16, tone: 1, c: 1.02},                              // bubble LEGA kecil
    {f: B(24) - 5, x: X24, y: 810, z: 1.0, dur: 18, tone: 4, c: 1},
    {f: W(24, 'punya') - 8, x: X24, y: 730, z: 1.55, dur: 28, tone: 4, c: 1.12},                          // otak menumbuhkan kabel
    {f: W(25, 'pulih') - 8, x: X24 + 16, y: 770, z: 1.86, dur: 22, tone: 4, c: 1.18},                     // plester
    {f: B(26) - 4, x: X24, y: 800, z: 1.0, dur: 20, tone: 4, c: 1},
    {f: SIGN_ON - 2, x: X24, y: 754, z: 1.06, dur: 18, tone: 4, c: 1.14},                                  // tilt naik ke papan nama
    {f: B(27) + 2, x: X24, y: 830, z: 0.88, dur: 60, tone: 0, c: 1.16},                                    // pull-out, lampu padam
  ],
  bgBlur: (_f, c) => cl((c.z - 1.32) / 1.0) * 6,
  els: [
    ill('j2_lane', B(16) - 4, B(17) + 4, 720, FLOOR + 44, 0.92, (_t, _k, f) => <FastLane t={f} n={9} on={sm(prog(f, B(16) - 2, B(16) + 8))} />, {layer: 1}),
    ill('j2_fire', FIRE0, B(19) - 2, XF, FLOOR + 22, 1, (_t, _k, f) => <WorryFire t={f} k={sm(prog(f, FIRE0, FIRE0 + 20)) * (1 - 0.99 * sm(prog(f, SPRAY + 8, W(18, 'instan') + 10)))} />, {layer: 1, enter: 'pop', outDur: 6}),
    ill('j2_pile', B(19) - 8, B(20) - 2, XF, FLOOR + 14, 1, (_t, _k, f) => <WorkPile t={f} />, {layer: 1, enter: 'glow', reflect: true}),
    ill('j2_smoke', SPRAY + 16, B(19) + 12, XF, FLOOR - 110, 1, (_t, _k, f) => <g opacity={sm(prog(f, SPRAY + 16, SPRAY + 30))}><FogPuffs t={f} n={9} w={220} h={200} op={0.85} /></g>, {layer: 3, enter: 'none', outDur: 18, count: false}),
    ill('j2_can', B(20) - 2, B(21) - 4, X20 + 196, FLOOR, 1, (_t, _k, f) => <JerryCan t={f} fill={lerp(0.25, 1, (f - B(20)) / 88)} />, {layer: 3, reflect: true, outDur: 6}),
    man('j2_m', B(14), B(28), 0,
      [[B(14), 'arriving_at_gas_station'], [B(15) - 2, 'unfolding_map_pins_shifting'], [B(16) - 2, 'legs_walking_on_their_own'], [B(17) - 2, 'leaning_on_pump_bored'], [GRAB, 'spraying_fire_extinguisher'], [B(19) - 4, 'looking_back_at_unsolved_pile'],
        [B(20) - 4, 'refueling_nonstop'], [B(21) - 4, 'staring_up_at_price_board'], [B(22) - 4, 'choosing_highest_nozzle'], [B(23) - 3, 'tiny_relief_sigh'], [B(24) - 4, 'watching_brain_sprout_wires'], [B(25) - 3, 'putting_plaster_on_brain'], [B(26) - 3, 'pointing_at_canopy_sign'], [B(27) - 3, 'looking_around_lights_off']],
      [[B(14), 'curious'], [B(15), 'bright_curious'], [B(16), 'panicked'], [B(17), 'bored'], [FIRE0 + 2, 'worried'], [GRAB, 'sweaty_stressed'], [B(19), 'guilty'], [B(20), 'greedy_hooked'], [B(21), 'shocked'], [W(21, 'ambang'), 'jaw_drop'], [B(22), 'tempted'],
        [W(22, 'ekstrem'), 'greedy_hooked'], [B(23), 'relieved'], [W(23, 'yang'), 'small_letdown'], [B(24), 'awe_glow'], [B(25), 'relieved'], [B(26), 'confident'], [B(27), 'wary_scan']],
      {enter: 'none', exit: 'none', noFurn: true, dx: path, k: kf, blink: 9, light: {x: 0.12, y: -0.99},
        silF: (f) => 0.2 + 0.3 * sm(prog(f, OFF0 + 10, OFF0 + 76)),
        rimF: (f) => (f >= B(16) && f < B(17) ? '#7DFFD0' : f >= B(20) && f < B(23) && !(f >= B(21) && f < B(22)) ? '#FF9CD0' : f >= B(21) && f < B(22) ? '#FF6A50' : '#FF9A4A')}),
  ],
};
