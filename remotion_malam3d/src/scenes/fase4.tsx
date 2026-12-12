// FASE 4 · EFEK BESOK PAGI (beat 29-33): kantor open space pagi. Masuk = top-down (kamera turun dari atas kantor).
// Dinding solid di -z (jendela) dan -x (pintu) → kamera dari sisi +x / +z. Tiap zoom-in ganti tone, tempat tetap. Keluar = fly-through maju.
import React from 'react';
import {aim, camTrack, drift, enterMove, toneTrack, V3} from '../cameraTrack';
import {Cam} from '../three/CameraRig';
import {withTone} from '../three/Tone';
import {ToonMan3D} from '../three/character/ToonMan3D';
import {r3} from '../three/TMesh';
import {DESKS, Office, OFFICE_FOG, OFFICE_MORNING, OFFICE_WARM} from '../three/environments/Office';
import {BigPhone3D, Bolt3D, CrackFx3D, FogCloud3D, LoadingFace, sleepAppTex} from '../three/props/propsF4F6';
import {B, E, exitFwd, Frame3D, lerp, Pop, ramp, SectionDef, seg, track, W} from './common';

const S = B(29), END = B(34);
const OFF_LAV = withTone(OFFICE_MORNING, {key: {color: '#E2C8FF', intensity: 1.8}, rim: {color: '#C9A8FF', intensity: 1.1}, grade: {contrast: 0.1, sat: -0.06},
  tint: {color: '#DCCBFF', amount: 0.12}});
const OFF_ALARM = withTone(OFFICE_MORNING, {key: {color: '#FFB0A0', intensity: 2.0}, rim: {color: '#FF8A7A', intensity: 1.2}, grade: {contrast: 0.16, sat: 0.06},
  tint: {color: '#FFC0B4', amount: 0.12}});

// ---- titik penting
const WALK_Z = 2.45;                       // lorong depan kursi (pintu di x -3.92, z 2.2)
const RONTOK = W(30, 'rontok');
const walkX = (f: number) => track([[S, -3.55], [RONTOK, -1.75], [E(30), -1.45]], f, 'lin');
const DESK: V3 = DESKS[3];
const SEAT: V3 = [DESK[0], 0.195, DESK[2] + 0.72];   // duduk di kursi meja kanan-depan, menghadap monitor (-z)
const LEAN: V3 = [0.6, 0, 0.3];                      // bersandar ke partisi tegak (x 0.2) di sisi kanan badan
const SLIDE = W(32, 'capek') - 4;
const RECOIL: V3 = [0.35, 0, 2.6];
const PHONE_P: V3 = [-0.5, 1.2, 2.95];
const UDAH = W(33, 'udah');

const charPos = (f: number): V3 => {
  if (f < B(31)) return [walkX(f), 0, WALK_Z];
  if (f < B(32)) return SEAT;
  if (f < B(33)) return LEAN;
  return RECOIL;
};
const charRot = (f: number) => (f < B(31) ? 90 : f < B(32) ? 155 : f < B(33) ? 0 : -40);
const POSE: Array<[number, string, number?]> = [
  [S, 'dragging_feet_into_office'], [B(30), 'joint_creaking_bolt_falling', 8], [B(31), 'foggy_head_at_desk', 1],
  [B(32), 'leaning_on_cubicle_sleepy', 1], [SLIDE, 'leaning_slide_down', 8], [B(33), 'recoil_surprised', 1],
];
const EXPR: Array<[number, string]> = [
  [S, 'tired'], [RONTOK - 2, 'shocked'], [RONTOK + 10, 'sweaty'], [B(31), 'empty'], [W(31, 'brain'), 'spiral'], [B(32), 'yawn'], [SLIDE, 'tired'],
  [B(33), 'half'], [UDAH - 2, 'shocked'],
];
// baut copot dari siku kanan (sisi +z karena karakter menghadap +x), jatuh + memantul di lantai
const boltAt = (f: number) => {
  const out = 0.07 * seg(f, RONTOK, RONTOK + 5);           // baut nongol dulu dari siku, lalu jatuh
  const x0 = walkX(RONTOK) + 0.06, z0 = WALK_Z + 0.3 + out;
  const k = seg(f, RONTOK + 5, RONTOK + 15);
  const y = f < RONTOK + 15 ? lerp(1.05, 0.05, k * k) : 0.05 + Math.max(0, Math.sin(((f - RONTOK - 15) / 9) * Math.PI)) * 0.12 * (f < RONTOK + 24 ? 1 : 0);
  const x = x0 + 0.25 * seg(f, RONTOK + 5, RONTOK + 26), z = z0 + 0.12 * seg(f, RONTOK + 5, RONTOK + 26);
  return {p: [x, y, z] as V3, spin: f < RONTOK + 5 ? Math.sin(f * 2.2) * 20 : (f - RONTOK - 5) * 26 * (1 - 0.7 * seg(f, RONTOK + 15, RONTOK + 28))};
};

// ---- kamera
const ENTRY_START: Cam = {pos: [-3.0, 11, 4.2], target: [-3.2, 0.8, 2.4], fov: 52, roll: 0};
const walkCam = (f: number) => aim([walkX(f) + 0.2, 1.0, WALK_Z], 40, 12, 6.0, 44, 0, 40);
const ELBOW = (): V3 => [walkX(RONTOK) + 0.1, 0.75, WALK_Z + 0.25];
// close-up siku (kepala di luar frame atas), lalu tilt turun ngikutin baut jatuh ke lantai
const k30 = (f: number) => aim([walkX(RONTOK) + 0.12, track([[RONTOK + 5, 0.5], [RONTOK + 17, 0.3]], f), WALK_Z + 0.3], 28, 4, 2.6, 40, 0, 0);
const K31 = aim([SEAT[0] - 0.05, 1.45, SEAT[2] - 0.3], 75, 12, 4.8, 44, 0, 40);
const K31P = aim([SEAT[0], 1.95, SEAT[2] - 0.1], 72, 4, 4.2, 42, 0, 0);
const lean32 = (f: number) => aim([0.45, lerp(1.0, 0.75, ramp(f, SLIDE, E(32), 'io')), LEAN[2]], 18, 12, lerp(5.2, 4.3, ramp(f, SLIDE, E(32), 'io')), 44, 0, 40);
const K33 = aim([-0.12, 1.12, 2.75], 8, 8, 4.8, 44, 0, 40);
const K33P = aim([-0.08, 1.2, 2.88], 12, 4, 3.3, 40, 0, 0);

const MOVES = [
  {at: S, cam: (f: number) => enterMove(ENTRY_START, walkCam(f), seg(f, S, S + 20))},
  {at: S + 20, dur: 1, cam: walkCam},
  {at: RONTOK - 4, dur: 8, cam: k30, ease: 'snap' as const},
  {at: B(31), dur: 12, cam: (f: number) => drift(K31, f, 0.04)},
  {at: W(31, 'brain') - 3, dur: 9, cam: K31P, ease: 'snap' as const},
  {at: B(32), dur: 10, cam: lean32},
  {at: B(33), dur: 12, cam: (f: number) => drift(K33, f, 0.04)},
  {at: UDAH - 4, dur: 10, cam: K33P, ease: 'snap' as const},
];
const TONES = [
  {at: S, tone: OFFICE_MORNING}, {at: RONTOK - 4, tone: OFFICE_WARM, dur: 8}, {at: B(31), tone: OFFICE_MORNING, dur: 12},
  {at: W(31, 'brain') - 3, tone: OFFICE_FOG, dur: 9}, {at: B(32), tone: OFFICE_MORNING, dur: 10}, {at: SLIDE, tone: OFF_LAV, dur: 10},
  {at: B(33), tone: OFFICE_MORNING, dur: 12}, {at: UDAH - 4, tone: OFF_ALARM, dur: 10},
];

export const F4: SectionDef = {
  id: 'F4', from: S, to: END,
  render: (f): Frame3D => {
    let cam = camTrack(MOVES, f);
    if (f >= END - 8) cam = exitFwd(cam, seg(f, END - 8, END));
    const tone = toneTrack(TONES, f);
    const t = f / 30;
    const bolt = boltAt(f);
    const score = Math.round(lerp(100, 23, ramp(f, UDAH, E(33) - 10, 'io')));
    const subj: V3 = f < RONTOK - 4 ? [walkX(f), 1.0, WALK_Z] : f < B(31) ? ELBOW() : f < B(32) ? [SEAT[0], 1.3, SEAT[2]] : f < B(33) ? [LEAN[0], 0.95, LEAN[2]]
      : f < UDAH - 4 ? [0, 1.1, 2.75] : PHONE_P;
    return {
      cam, tone, subj, lightTarget: [0, 0, 0.8], span: 5, focus: f < S + 18 ? null : {p: subj, range: 2.4, bokeh: 2},
      content: (
        <Office tone={tone} doorOpen={f < B(30) ? 1 : 0.6}
          screens={[undefined, undefined, undefined, f >= B(31) - 4 && f < B(32) ? <LoadingFace t={t} w={0.84} h={0.46} /> : undefined]}>
          <ToonMan3D frame={f} position={charPos(f)} rotY={charRot(f)} seed={11} pose={POSE} expr={EXPR} messyHair
            head={f >= B(31) && f < B(32) ? (
              <Pop f={f} a={B(31) + 4} p={[0, 0.38, 0]} s={0.9}><FogCloud3D t={t} d={ramp(f, W(31, 'lemot') - 4, W(31, 'fog'), 'out')} /></Pop>
            ) : undefined} />
          {/* beat 30: baut copot dari siku + retakan "krek" */}
          {f >= RONTOK - 1 && f < B(31) ? <Bolt3D p={bolt.p} spin={bolt.spin} s={1.4} /> : null}
          {f >= RONTOK - 2 && f < B(31) ? <CrackFx3D p={ELBOW().map((v, i) => v + [0, 0.3, 0.06][i]) as V3} r={r3(0, 30, 0)} s={0.9}
            k={seg(f, RONTOK - 2, RONTOK + 16)} /> : null}
          {/* beat 33: HP aplikasi tidur, skor menghitung turun */}
          <Pop f={f} a={B(33) + 4} b={E(33) - 4} p={PHONE_P} r={r3(0, 18, 0)}>
            <BigPhone3D tex={sleepAppTex(score)} t={t} s={0.8} />
          </Pop>
        </Office>
      ),
    };
  },
};
