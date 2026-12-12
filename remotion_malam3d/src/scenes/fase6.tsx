// FASE 6 · RESET & CTA (beat 39-42): atap gedung / helipad saat matahari terbit. Masuk = fly-up (kamera naik dari sisi gedung) + sparkle.
// Pagar di -z dan -x, matahari di belakang (-x,-z) → kamera dari sisi +x / +z (backlight). Tiap zoom-in ganti tone, tempat tetap.
// Penutup = crane naik ke aerial atap.
import React from 'react';
import {aim, camTrack, drift, enterMove, lerpCam, toneTrack, V3} from '../cameraTrack';
import {Cam} from '../three/CameraRig';
import {withTone} from '../three/Tone';
import {ToonMan3D} from '../three/character/ToonMan3D';
import {Marker3D, Planner3D} from '../three/props/HandProps';
import {r3} from '../three/TMesh';
import {PAD, Rooftop, ROOF_DAWN, ROOF_GOLD, ROOF_ROSE} from '../three/environments/Rooftop';
import {BrainLounger3D, GoldWave3D, LinkChip3D, plannerTex, ResetButton3D, ResetProgress3D} from '../three/props/propsF4F6';
import {TOTAL_FRAMES} from '../timeline';
import {B, E, Frame3D, Pop, ramp, SectionDef, seg, track, W} from './common';
import {EASE} from '../cameraTrack';

const S = B(39), END = TOTAL_FRAMES;
const ROOF_PEACH = withTone(ROOF_DAWN, {key: {color: '#FFC8A0', intensity: 2.0}, rim: {color: '#FFD0A8', intensity: 1.5}, grade: {contrast: 0.1}, tint: {color: '#FFD8B8', amount: 0.1}});
const ROOF_WARM = withTone(ROOF_GOLD, {key: {color: '#FFE0A0'}, grade: {contrast: 0.14, sat: 0.06}, tint: {color: '#FFE4B0', amount: 0.1}});

// ---- titik penting
const CHAR_P: V3 = PAD;                         // berdiri di tengah helipad, menghadap kamera (+z) sedikit ke +x
const BTN_P: V3 = [0.56, 0, 0.02];              // tombol RESET di depan karakter
const CHIP_P: V3 = [0.55, 2.55, -0.35];
const PROG_P: V3 = [1.35, 1.4, 0.25];
const LOUNGE_P: V3 = [-1.5, 0, 0.7];
const PLANNER_W: V3 = [0.7, 1.45, -0.25];        // posisi agenda di tangan kiri (dunia, perkiraan untuk kamera)
const LINK = W(39, 'link'), RESET = W(40, 'reset'), WAJIB = W(42, 'wajib');
const CROSS_A = W(42, 'kegiatan') + 8, CROSS_B = W(42, 'wajib') + 8;
const CRANE = CROSS_B + 6;

const POSE: Array<[number, string, number?]> = [
  [S, 'stretching_at_sunrise'], [LINK - 8, 'pointing_up_at_link', 8], [RESET - 6, 'pressing_big_reset_button', 6], [B(42), 'crossing_out_planner', 1],
];
const EXPR: Array<[number, string]> = [
  [S, 'satisfied'], [LINK - 8, 'normal'], [RESET - 6, 'determined'], [RESET + 14, 'star'], [B(42), 'serious'], [CROSS_B, 'determined'],
];
const press = (f: number) => seg(f, RESET, RESET + 12);

// ---- kamera
const ENTRY_START: Cam = {pos: [1.6, -9, 7.5], target: [0.4, -1.5, -0.6], fov: 56, roll: -6};
const K39 = aim([0.45, 1.05, -0.35], 15, 8, 6.2, 44, 0, 20);
const K39C = aim([0.5, 2.15, -0.3], 15, 2, 3.8, 42, 0, 0);
const K40 = aim([0.7, 1.15, -0.2], 22, 12, 5.0, 42, 0, 0);
const lounge41 = (f: number) => aim([LOUNGE_P[0], 0.75, LOUNGE_P[2]], 30, 12, track([[B(41), 3.3], [E(41), 2.6]], f, 'lin'), 40, 0, 0);
const K42 = aim([0.45, 1.25, -0.45], 18, 8, 4.8, 44, 0, 30);
const K42P = aim([PLANNER_W[0] + 0.08, PLANNER_W[1] - 0.03, PLANNER_W[2] + 0.03], 15, 6, 2.7, 40, 0, 0);
const AERIAL: Cam = {pos: [6.5, 9.5, 10.5], target: [-0.5, 0.6, -2.2], fov: 46};

const MOVES = [
  {at: S, cam: (f: number) => enterMove(ENTRY_START, K39, seg(f, S, S + 24))},
  {at: S + 24, dur: 1, cam: (f: number) => drift(K39, f, 0.04)},
  {at: LINK - 7, dur: 10, cam: K39C, ease: 'snap' as const},
  {at: RESET - 3, dur: 8, cam: (f: number) => drift(K40, f, 0.03), ease: 'snap' as const},
  {at: B(41), dur: 10, cam: lounge41},
  {at: B(42), dur: 12, cam: (f: number) => drift(K42, f, 0.04)},
  {at: CROSS_A - 8, dur: 10, cam: K42P, ease: 'snap' as const},
  {at: CRANE, dur: 1, cam: (f: number) => lerpCam(K42P, AERIAL, EASE.io(seg(f, CRANE, END - 2)))},
];
const TONES = [
  {at: S, tone: ROOF_DAWN}, {at: LINK - 7, tone: ROOF_PEACH, dur: 10}, {at: RESET - 3, tone: ROOF_GOLD, dur: 8}, {at: B(41), tone: ROOF_DAWN, dur: 10},
  {at: B(41) + 2, tone: ROOF_ROSE, dur: 12}, {at: B(42), tone: ROOF_DAWN, dur: 12}, {at: CROSS_A - 8, tone: ROOF_WARM, dur: 10}, {at: CRANE, tone: ROOF_GOLD, dur: 30},
];

export const F6: SectionDef = {
  id: 'F6', from: S, to: END,
  render: (f): Frame3D => {
    const cam = camTrack(MOVES, f);
    const tone = toneTrack(TONES, f);
    const t = f / 30;
    const sunY = 2 + 7 * ramp(f, S, END, 'out');
    const subj: V3 = f < LINK - 7 ? [0.45, 1.05, -0.35] : f < RESET - 3 ? CHIP_P : f < B(41) ? [0.7, 1.1, -0.2] : f < B(42) ? [LOUNGE_P[0], 0.7, LOUNGE_P[2]]
      : f < CROSS_A - 8 ? [0.45, 1.25, -0.5] : PLANNER_W;
    return {
      cam, tone, subj, lightTarget: [0.3, 0, -0.4], span: 5, focus: f < S + 22 || f >= CRANE ? null : {p: subj, range: 2.4, bokeh: 2},
      content: (
        <Rooftop tone={tone} sunY={sunY}>
          <ToonMan3D frame={f} position={CHAR_P} rotY={15} seed={21} pose={POSE} expr={EXPR}
            lHand={f >= B(42) ? <Planner3D position={[0, -0.06, 0.16]} rotation={r3(90, 0, -30)} scale={1.6} page={plannerTex(ramp(f, CROSS_A, CROSS_B, 'io'))} /> : undefined}
            rHand={f >= B(42) ? <Marker3D position={[0, -0.06, 0.02]} rotation={r3(-30, 0, 0)} scale={1.4} /> : undefined} />
          {/* beat 39-40: tombol RESET raksasa */}
          <Pop f={f} a={RESET - 16} b={E(40) - 4} p={BTN_P} r={r3(0, 15, 0)} s={0.8}>
            <ResetButton3D press={press(f)} t={t} />
          </Pop>
          {/* beat 39: chip "LINK DI BIO" berkilau */}
          <Pop f={f} a={LINK - 6} b={RESET + 2} p={CHIP_P} r={r3(0, 15, 0)}>
            <LinkChip3D t={t} />
          </Pop>
          {/* beat 40: gelombang emas + panel progres RESET */}
          <GoldWave3D p={BTN_P} k={seg(f, RESET + 6, RESET + 56)} maxR={4} />
          <Pop f={f} a={W(40, 'kerusakan') - 2} b={E(40) - 4} p={PROG_P} r={r3(0, -10, 0)} s={0.55}>
            <ResetProgress3D k={ramp(f, W(40, 'kerusakan'), W(40, 'pmo') + 2, 'io')} />
          </Pop>
          {/* beat 41: otak santai di kursi pantai, makin terlena */}
          <Pop f={f} a={B(41) - 2} b={E(41) - 3} p={LOUNGE_P} r={r3(0, 30, 0)} s={1.3}>
            <BrainLounger3D t={t} sleepy={ramp(f, B(41), W(41, 'terlena') + 6, 'io')} />
          </Pop>
        </Rooftop>
      ),
    };
  },
};
