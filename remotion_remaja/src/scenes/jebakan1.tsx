// JEBAKAN 1 (beat 3-13): lapangan sekolah malam. Satu karakter menyusuri zona lapangan; saat pindah zona latar melesat (kamera + dia searah).
// Masuk: match cut lampu gang → lampu sorot (posisi layar sama). Keluar: dorong ke jam tangan → papan LED pom bensin.
import React from 'react';
import {SectionDef} from './engine';
import {BLEACH_X, FLOOD_Y, FLOOR, GATE_X, HYDRANT_L, PlaceLapangan, RENO_X, TONES} from '../places/Places';
import {ill, man, setPiece} from '../characterTrack';
import {PinkJet, ScaffoldBrain} from '../components/RemajaProps';
import {FieldHydrant, PinkFlood, SlidingPhone} from '../illustrations/rjIll';
import {B, W, cl, lerp, prog, sm, steps, trk} from './common';

const X3 = GATE_X - 50, X4 = 540, X6 = RENO_X - 130, X8 = 2110, X9 = 2190, X10 = 2690, X11 = BLEACH_X;
const GRAB = W(7, 'masuk'), SLIDE0 = B(7) - 2, OPEN = B(8) + 8, SPRAY = W(8, 'dibanjiri') - 6, LOCK = W(13, 'mengunci');
export const WATCH_AT = {x: X11 - 6, y: 836};
const path = trk(X3, [[B(4) - 4, 18, X4], [B(6) - 4, 18, X6], [B(8) - 6, 20, X8], [B(9) - 2, 12, X9], [B(10) - 5, 18, X10], [B(11) - 4, 12, X11]]);
const kf = (f: number) => {
  if (f < B(4) - 2) return 0.001 + sm(prog(f, B(3) + 2, B(4) - 6));
  if (f < B(5) - 2) return 0.001 + sm(prog(f, W(4, 'prefrontal') + 8, W(4, 'cortex') + 6));
  if (f < B(6) - 4) return steps([[W(5, 'kontrol') - 4, W(5, 'diri') + 4, 0.001, 1], [W(5, 'keputusan') - 4, W(5, 'panjang'), 1, 2], [W(5, 'fokus') - 8, W(5, 'fokus') + 7, 2, 3]])(f);
  if (f < SLIDE0 + 12) return 0.001 + sm(prog(f, W(6, 'tahap'), W(6, 'renovasi') + 6));
  if (f < B(8) - 4) return f < GRAB - 3 ? -0.01 : 0.001 + sm(prog(f, GRAB, GRAB + 18));
  if (f < B(9) - 2) return 0.001 + sm(prog(f, SPRAY, SPRAY + 12));
  if (f < B(10) - 4) return 0.2 + 0.8 * sm(prog(f, B(9), W(9, 'atas')));
  if (f < B(11) - 4) return 0.001 + sm(prog(f, W(10, 'proses'), W(10, 'baca')));
  if (f < B(12) - 3) return 0;
  if (f < B(13) - 2) return 0.001 + sm(prog(f, W(12, 'hambar') - 4, W(12, 'hambar') + 8));
  return 0.001 + sm(prog(f, LOCK - 2, LOCK + 6));
};
export const J1: SectionDef = {
  id: 'j1', from: B(3), to: B(14), tones: TONES.lapangan,
  place: (tone, f) => { const on = (i: number) => (f < B(4) - 10 + i * 5 ? 0.06 : f < B(4) - 7 + i * 5 ? 0.6 : 1); return <PlaceLapangan tone={tone} t={f} gate={0.05 + 0.95 * sm(prog(f, B(3) + 3, B(4) - 4))} lights={[1, on(0), on(1), on(2), on(3)]} />; },
  cams: [
    {f: B(3), x: -370, y: FLOOD_Y + 428, z: 1, tone: 0, c: 1.04},                                   // lampu sorot di posisi layar lampu gang
    {f: B(3) + 6, x: -390, y: 830, z: 1.12, dur: 20, tone: 0, c: 1.08},                               // dolly in
    {f: B(4) - 4, x: X4 + 30, y: 800, z: 1.06, dur: 18, tone: 0, c: 1},
    {f: B(4) + 12, x: X4 + 92, y: 712, z: 1.6, dur: 14, tone: 1, c: 1.14},                             // zoom ke otak (PFC)
    {f: B(5) + 4, x: X4 + 6, y: 700, z: 1.22, dur: 18, tone: 1, c: 1.08},
    {f: W(5, 'keputusan') - 6, x: X4 - 30, y: 640, z: 1.34, dur: 18, tone: 0, c: 1.12},                 // tilt ikut ikon
    {f: W(5, 'fokus') - 8, x: X4 - 40, y: 690, z: 1.4, dur: 14, tone: 1, c: 1.16},
    {f: B(6) - 4, x: X6 + 150, y: 830, z: 1.02, dur: 18, tone: 0, c: 1},
    {f: W(6, 'renovasi') - 6, x: X6 + 200, y: 880, z: 1.32, dur: 20, tone: 1, c: 1.12},                 // push-in otak + perancah
    {f: B(7), x: X6 + 170, y: 960, z: 1.12, dur: 18, tone: 0, c: 1.04},                                // tilt turun ke HP
    {f: GRAB + 4, x: X6 + 26, y: 720, z: 1.5, dur: 20, tone: 2, c: 1.14},                              // HP nyala pink di wajah
    {f: B(8) - 6, x: X8 - 20, y: 830, z: 1.02, dur: 20, tone: 0, c: 1.04},
    {f: SPRAY - 2, x: X8 + 20, y: 770, z: 1.2, dur: 16, tone: 2, c: 1.24},                             // banjir dopamin, kontras naik
    {f: B(9) - 2, x: X9 - 20, y: 860, z: 1.0, dur: 12, tone: 2, c: 1.16},
    {f: B(9) + 14, x: X9 - 10, y: 690, z: 1.08, dur: 24, tone: 2, c: 1.2},                             // tilt naik ke puncak semprotan
    {f: B(10) - 5, x: X10, y: 800, z: 1.06, dur: 18, tone: 0, c: 1},
    {f: W(10, 'butuh'), x: X10, y: 740, z: 1.5, dur: 26, tone: 3, c: 0.94},                            // buku memudar
    {f: B(11) - 4, x: X11 - 40, y: 790, z: 1.16, dur: 12, tone: 3, c: 1},
    {f: B(12), x: X11, y: 660, z: 1.6, dur: 14, tone: 3, c: 0.9},                                      // saturasi turun
    {f: B(13), x: X11, y: 780, z: 1.22, dur: 18, tone: 3, c: 1.02},
    {f: W(13, 'jebakan') - 6, x: WATCH_AT.x, y: WATCH_AT.y - 40, z: 1.75, dur: 28, tone: 4, c: 1.18},
    {f: B(14) - 26, x: WATCH_AT.x, y: WATCH_AT.y, z: 3.1, dur: 26, tone: 4, c: 1.24},                    // dorong ke jam → match cut
  ],
  shakes: [[SPRAY, 34, 7], [LOCK + 4, 8, 5]],
  bgBlur: (_f, c) => cl((c.z - 1.3) / 1.1) * 6,
  els: [
    setPiece('j1_scaf', B(5), B(8) + 10, (_t, _k, f) => <g transform={`translate(${X6 + 296},${FLOOR - 128})`}><ScaffoldBrain t={f} k={prog(f, B(6), W(6, 'renovasi'))} /></g>, 1, true),
    setPiece('j1_hyd', B(7), B(11), (_t, _k, f) => <g transform={`translate(${HYDRANT_L.x},${HYDRANT_L.y})`}><FieldHydrant t={f} open={0.0 + sm(prog(f, OPEN, OPEN + 12))} /></g>, 1, true),
    ill('j1_flood', SPRAY + 4, B(10) + 8, X8 + 10, FLOOR + 28, 1, (_t, _k, f) => <PinkFlood t={f} k={0.1 + 0.9 * sm(prog(f, SPRAY + 4, B(9)))} w={500} />, {layer: 1, enter: 'glow'}),
    ill('j1_jet', B(9) - 2, B(10) - 2, HYDRANT_L.x + 88, HYDRANT_L.y - 106, 1, (_t, _k, f) => <PinkJet t={f} p={0.35 + 0.65 * sm(prog(f, B(9), W(9, 'atas')))} len={86} rise={800} />, {layer: 1, enter: 'glow', inDur: 8}),
    ill('j1_slide', SLIDE0, GRAB - 3, 0, 0, 1, (_t, _k, f) => { const p = prog(f, SLIDE0, GRAB - 6), e = 1 - Math.pow(1 - p, 2.4); return <g transform={`translate(${lerp(X6 + 900, X6 + 176, e)},${FLOOR + 14}) scale(-1,1)`}><SlidingPhone t={f} v={1 - e * 0.98} /></g>; }, {enter: 'none', exit: 'none', layer: 3}),
    man('j1_m', B(3), B(14), 0,
      [[B(3), 'pushing_school_gate_open'], [B(4) - 2, 'balancing_brain_on_palm'], [B(5) - 2, 'catching_floating_icons'], [B(6) - 4, 'wearing_hardhat_holding_cone'], [SLIDE0 + 12, 'picking_up_sliding_phone'],
        [B(8) - 4, 'gripping_spraying_hose'], [B(9) - 2, 'measuring_with_tall_pole'], [B(10) - 4, 'holding_grey_book_yawning'], [B(11) - 4, 'zoning_out_on_bleacher_call'], [B(12) - 3, 'chewing_bland_gum'], [B(13) - 2, 'staring_at_locked_watch']],
      [[B(3), 'determined'], [B(4), 'bright_curious'], [W(5, 'panjang'), 'focused'], [B(6), 'serious'], [B(7), 'shocked'], [GRAB, 'tempted'], [B(8), 'worried'], [SPRAY, 'overpowered'], [B(9), 'jaw_drop'],
        [B(10), 'focused'], [W(10, 'proses'), 'bored'], [B(11), 'vacant_stare'], [B(12), 'tasteless'], [B(13), 'puzzled_what'], [LOCK, 'worried']],
      {enter: 'none', exit: 'none', noFurn: true, dx: path, k: kf, blink: 9, light: {x: 0.3, y: -0.95}, rimF: (f) => (f > GRAB && f < B(10) ? '#FF9CD0' : '#FF9A4A')}),
  ],
};
