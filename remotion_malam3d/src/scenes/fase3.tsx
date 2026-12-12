// FASE 3 · ILUSI NGANTUK (beat 21-28): sleep lab malam. Masuk = fly-through, karakter ambruk ke kasur pasien, HP jatuh tertelungkup.
// Dinding solid di -z dan -x → kamera dari sisi +x / +z. Tiap zoom-in ganti tone, tempat tetap. Keluar = kamera naik (awal top-down Fase 4).
import React from 'react';
import {aim, camTrack, drift, enterMove, toneTrack, V3} from '../cameraTrack';
import {Cam} from '../three/CameraRig';
import {withTone} from '../three/Tone';
import {ToonMan3D} from '../three/character/ToonMan3D';
import {Phone3D, WindKey3D} from '../three/props/HandProps';
import {r3} from '../three/TMesh';
import {LAB_NIGHT, LAB_TEAL, LAB_WHEEL_P, LAB_ZOOM, SleepLab} from '../three/environments/SleepLab';
import {BrainRunner3D, CompareBeds3D, HoloBed3D, HormoneButtons3D, naturalTex, ScreenPlane, SunMoonWheel3D} from '../three/props/propsF2F3';
import {B, E, exitUp, Frame3D, integ, lerp, lv, Pop, ramp, SectionDef, seg, track, trackV, W} from './common';

const S = B(21), END = B(29);
const LAB_AMBER = withTone(LAB_NIGHT, {key: {color: '#FFD9A0', intensity: 1.2}, rim: {color: '#FFC46B', intensity: 1.4}, grade: {contrast: 0.12}, tint: {color: '#FFE0B0', amount: 0.1}});
const LAB_VIOLET = withTone(LAB_NIGHT, {key: {color: '#C9A8FF', intensity: 1.2}, rim: {color: '#8FF6FF', intensity: 1.6}, grade: {contrast: 0.18}, tint: {color: '#C8B0FF', amount: 0.14}});
const LAB_RED = withTone(LAB_NIGHT, {rim: {color: '#FF7A8A', intensity: 1.5}, grade: {contrast: 0.14}, tint: {color: '#FFB0B8', amount: 0.1}});
const LAB_ROSE = withTone(LAB_NIGHT, {key: {color: '#FFB8C8', intensity: 1.2}, rim: {color: '#FF9AB0', intensity: 1.4}, grade: {contrast: 0.1}, tint: {color: '#FFC0D0', amount: 0.1}});
const LAB_GOLD = withTone(LAB_ZOOM, {key: {color: '#FFE6A8', intensity: 1.25}, tint: {color: '#FFE8B8', amount: 0.08}});

// ---- titik penting
const FOOT: V3 = [0.5, 0, -0.25];               // berdiri di ujung kaki kasur pasien
const ONBED: V3 = [0.5, 0.2, -1.6];            // ambruk tengkurap (kepala ke arah -z)
const KEY_P: V3 = [1.3, 0, 0.3];                // beat 23 berdiri (punggung menghadap kamera)
const POKE_P: V3 = [-0.2, 0, -0.2];             // beat 24 nyolek kasur hologram
const HOLO_P: V3 = [-1.03, 0, 0.28];
const PANEL_P: V3 = [-1.5, 0, -0.5];
const MON_P: V3 = [1.75, 0, -2.5];
const MON_SCREEN: V3 = [1.75, 1.75, -2.5];
const BEDS_P: V3 = [-0.6, 0, 0.9];
const SWAY_P: V3 = [1.6, 0, 1.2];
const RUN_P: V3 = [0.3, 0, 0.4];
const DIZZY_P: V3 = [1.5, 0, -1.2];
const CRASH = W(21, 'crot');

const charPos = (f: number): V3 => {
  if (f < B(23)) return trackV([[S, FOOT], [CRASH - 12, FOOT], [CRASH, ONBED]], f, 'in');
  if (f < B(24)) return KEY_P;
  if (f < B(26)) return POKE_P;
  if (f < B(27)) return SWAY_P;
  if (f < B(28) - 2) return [-2.6, 0, -2.7];   // beat 27: karakter keluar frame (sudut belakang)
  return DIZZY_P;
};
const charRot = (f: number) => (f < B(23) ? 180 : f < B(24) ? 200 : f < B(26) ? -60 : f < B(28) ? -50 : 15);
const POSE: Array<[number, string, number?]> = [
  [S, 'swaying_half_asleep'], [CRASH - 12, 'falling_onto_bed', 8], [CRASH - 2, 'collapsing_on_lab_bed', 5], [B(23), 'winding_down_like_toy', 1],
  [B(24), 'poking_hologram_bed', 1], [B(26), 'swaying_half_asleep', 1], [B(28), 'dizzy_looking_up', 1],
];
const EXPR: Array<[number, string]> = [
  [S, 'half'], [CRASH, 'tired'], [B(23), 'half'], [W(23, 'teler'), 'spiral'], [B(24), 'curious'], [W(24, 'ilusi') - 2, 'starShock'], [B(26), 'half'],
  [B(28), 'spiral'],
];
// kunci putar: muter cepat lalu melambat & berhenti di "mendadak"
const keyRate = (f: number) => 720 * (1 - ramp(f, B(23) + 6, W(23, 'mendadak') + 6, 'out'));
// HP jatuh tertelungkup ke lantai (memantul kecil)
const PH_A: V3 = [0.78, 1.0, -0.45], PH_B: V3 = [1.25, 0.012, -0.12];
const phoneFall = (f: number) => {
  const k = seg(f, CRASH - 6, CRASH + 4);
  const bounce = f > CRASH + 4 && f < CRASH + 12 ? Math.sin(((f - CRASH - 4) / 8) * Math.PI) * 0.06 : 0;
  const p = lv(PH_A, PH_B, k * k);
  return {p: [p[0], p[1] + bounce, p[2]] as V3, r: r3(-90 * Math.min(1, k * 1.3), 0, 30 * k)};
};

// ---- kamera
const ENTRY_START: Cam = {pos: [6.5, 2.6, 6.0], target: [1.5, 1.2, -0.2], fov: 54, roll: -10};
const K21 = aim([0.5, 0.6, -1.0], 62, 18, 6.8, 44, 0, 40);
const panel22 = (d: number) => aim([PANEL_P[0], 0.85, PANEL_P[2]], 40, 12, d, 40);
const orbit23 = (f: number) => aim([KEY_P[0], 1.0, KEY_P[2]], lerp(120, 22, ramp(f, B(23), E(23) - 6, 'io')), 10, 6.4, 44, 0, 40);
const K23K = aim([KEY_P[0] - 0.05, 1.3, KEY_P[2] - 0.1], 18, 6, 4.4, 40, 0, 30);
const poke24 = (d: number) => aim([-0.55, 1.0, 0.0], 15, 14, d, 44, 0, 40);
const mon25 = (f: number) => aim([MON_SCREEN[0], lerp(0.9, 1.75, ramp(f, B(25), B(25) + 16, 'io')), MON_SCREEN[2]], -25, 4, 2.7, 40, 0, 0);
const pan26 = (f: number) => aim([lerp(-1.45, 0.25, ramp(f, B(26) + 6, W(26, 'berkualitas'), 'io')), 0.55, BEDS_P[2]], 10, 16, 3.5, 40, 0, 20);
const K26W = aim([0.35, 0.8, 1.0], 12, 12, 6.6, 44, 0, 40);
const run27 = (f: number) => aim([RUN_P[0], 0.7, RUN_P[2]], lerp(-40, 0, ramp(f, B(27), E(27), 'lin')), 8, 4.4, 42, 0, 20);
const K28W = aim([1.6, 1.5, -2.0], 12, 4, 6.0, 46, 0, 0);
const K28Z = aim(LAB_WHEEL_P, 10, -6, 3.2, 40, 0, 0);

const MOVES = [
  {at: S, cam: (f: number) => enterMove(ENTRY_START, K21, seg(f, S, S + 16))},
  {at: S + 16, dur: 1, cam: (f: number) => drift(K21, f, 0.04)},
  {at: B(22), dur: 12, cam: (f: number) => panel22(lerp(5.4, 4.5, ramp(f, B(22), W(22, 'prolaktin'), 'lin')))},
  {at: B(23), dur: 10, cam: orbit23},
  {at: W(23, 'teler') - 3, dur: 9, cam: K23K, ease: 'snap' as const},
  {at: B(24), dur: 12, cam: (f: number) => poke24(lerp(6.2, 5.0, ramp(f, B(24), W(24, 'kimiawi'), 'io')))},
  {at: B(25), dur: 12, cam: mon25},
  {at: B(26), dur: 12, cam: pan26},
  {at: W(26, 'berkualitas') + 4, dur: 14, cam: K26W},
  {at: B(27), dur: 12, cam: run27},
  {at: B(28), dur: 12, cam: (f: number) => drift(K28W, f, 0.04)},
  {at: W(28, 'sirkadiannya') - 4, dur: 12, cam: K28Z},
];
const TONES = [
  {at: S, tone: LAB_NIGHT}, {at: B(22), tone: LAB_AMBER, dur: 12}, {at: B(23), tone: LAB_NIGHT, dur: 10}, {at: W(23, 'teler') - 3, tone: LAB_ZOOM, dur: 9},
  {at: B(24), tone: LAB_NIGHT, dur: 12}, {at: W(24, 'ilusi') - 2, tone: LAB_VIOLET, dur: 6}, {at: B(25), tone: LAB_RED, dur: 12},
  {at: B(26), tone: LAB_NIGHT, dur: 12}, {at: W(26, 'berkualitas') - 2, tone: LAB_GOLD, dur: 10}, {at: B(27), tone: LAB_ROSE, dur: 12},
  {at: B(28), tone: LAB_NIGHT, dur: 12}, {at: W(28, 'sirkadiannya') - 4, tone: LAB_TEAL, dur: 12},
];

export const F3: SectionDef = {
  id: 'F3', from: S, to: END,
  render: (f): Frame3D => {
    let cam = camTrack(MOVES, f);
    if (f >= END - 8) cam = exitUp(cam, seg(f, END - 8, END));
    const tone = toneTrack(TONES, f);
    const t = f / 30;
    const turn = f >= B(23) && f < B(24) ? integ(B(23), f, keyRate) : 0;
    const ph = phoneFall(f);
    const glitch = Math.max(0, 1 - Math.abs(f - W(24, 'ilusi')) / 8);
    const wheelA = 160 * Math.sin(t * 2.3) + 80 * Math.sin(t * 5.1 + 1);
    const subj: V3 = f < B(22) ? [0.5, 0.65, -0.9] : f < B(23) ? [PANEL_P[0], 0.85, PANEL_P[2]] : f < B(24) ? [KEY_P[0], 1.05, KEY_P[2]] : f < B(25) ? [-0.6, 0.7, 0.05]
      : f < B(26) ? MON_SCREEN : f < B(27) ? [0.0, 0.6, 0.95] : f < B(28) ? [RUN_P[0], 0.7, RUN_P[2]] : f < W(28, 'sirkadiannya') - 4 ? [1.6, 1.4, -1.6] : LAB_WHEEL_P;
    return {
      cam, tone, subj, lightTarget: [0.3, 0, -1], span: 5, focus: f < S + 14 ? null : {p: subj, range: 2.4, bokeh: 2},
      content: (
        <SleepLab tone={tone} bedBack={0}
          monitorScreen={f >= B(25) - 4 && f < B(26) ? <ScreenPlane tex={naturalTex(ramp(f, W(25, 'natural') - 6, W(25, 'natural') + 4, 'out'))} w={0.7} h={0.46} /> : undefined}>
          <ToonMan3D frame={f} position={charPos(f)} rotY={charRot(f)} seed={8} pose={POSE} expr={EXPR}
            rHand={f < CRASH - 6 ? <Phone3D position={[-0.06, -0.06, 0.03]} rotation={r3(-80, 0, 0)} glow={1} /> : undefined}
            back={f >= B(23) && f < B(24) ? <WindKey3D turn={turn} scale={1.3} /> : undefined} />
          {/* beat 21: HP jatuh tertelungkup */}
          {f >= CRASH - 6 && f < E(22) ? <Phone3D position={ph.p} rotation={ph.r} glow={0.6} /> : null}
          {/* beat 22: panel tombol PROLAKTIN / OKSITOSIN */}
          <Pop f={f} a={B(22) - 2} b={E(22) - 3} p={PANEL_P} r={r3(0, 40, 0)}>
            <HormoneButtons3D pa={ramp(f, W(22, 'prolaktin') - 2, W(22, 'prolaktin') + 4, 'snap')} pb={ramp(f, W(22, 'oksitosin') - 2, W(22, 'oksitosin') + 4, 'snap')} />
          </Pop>
          {/* beat 24: kasur empuk berkilau = hologram */}
          <Pop f={f} a={B(24) + 2} b={E(24) - 3} p={HOLO_P} r={r3(0, 30, 0)}>
            <HoloBed3D t={t} glitch={glitch} />
          </Pop>
          {/* beat 26: kasur TELER vs BERKUALITAS */}
          <Pop f={f} a={B(26) - 2} b={E(26) - 3} p={BEDS_P}>
            <CompareBeds3D t={t} stars={ramp(f, W(26, 'berkualitas') - 4, W(26, 'berkualitas') + 14, 'out')} />
          </Pop>
          {/* beat 27: otak lari maraton ngos-ngosan */}
          <Pop f={f} a={B(27) - 2} b={E(27) - 3} p={RUN_P} r={r3(0, -15, 0)}>
            <BrainRunner3D t={t} />
          </Pop>
          {/* beat 28: roda jam matahari-bulan muter kacau */}
          <Pop f={f} a={B(28) - 2} p={LAB_WHEEL_P}>
            <SunMoonWheel3D angle={wheelA} />
          </Pop>
        </SleepLab>
      ),
    };
  },
};
