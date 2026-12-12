// FASE 5 · OTAK KETAGIHAN POLA (beat 34-38): dapur apartemen tengah malam. Masuk = fly-through, cahaya kulkas terbuka.
// Dinding solid di -z dan -x → kamera dari sisi +x / +z. Tiap zoom-in ganti tone, tempat tetap. Keluar = kamera naik cepat (fly-up ke rooftop).
import React from 'react';
import {aim, camTrack, drift, enterMove, toneTrack, V3} from '../cameraTrack';
import {Cam} from '../three/CameraRig';
import {withTone} from '../three/Tone';
import {ToonMan3D} from '../three/character/ToonMan3D';
import {Phone3D} from '../three/props/HandProps';
import {r3} from '../three/TMesh';
import {BENCH, Kitchen, KITCHEN_COLD, KITCHEN_MIDNIGHT, KITCHEN_VIOLET} from '../three/environments/Kitchen';
import {Amygdala3D, BigPhone3D, DenialSign3D, shortcutTex, ThoughtBubble3D} from '../three/props/propsF4F6';
import {B, E, exitUp, Frame3D, lerp, Pop, ramp, SectionDef, seg, W} from './common';

const S = B(34), END = B(39);
const KIT_RED = withTone(KITCHEN_MIDNIGHT, {key: {color: '#FF8A9A', intensity: 1.0}, rim: {color: '#FF6A7A', intensity: 1.5}, grade: {contrast: 0.16}, tint: {color: '#FFA0B0', amount: 0.12}});
const KIT_AMBER = withTone(KITCHEN_MIDNIGHT, {key: {color: '#FFC890', intensity: 1.1}, rim: {color: '#FFB070', intensity: 1.4}, grade: {contrast: 0.12}, tint: {color: '#FFD0A0', amount: 0.1}});
const KIT_ICE = withTone(KITCHEN_COLD, {key: {intensity: 0.75}, rim: {intensity: 1.1}, grade: {bright: -0.03, contrast: 0.16}});
const KIT_PINK = withTone(KITCHEN_MIDNIGHT, {key: {color: '#FFA8E0', intensity: 1.05}, rim: {color: '#FF8AD0', intensity: 1.5}, grade: {contrast: 0.14}, tint: {color: '#FFB8E6', amount: 0.12}});

// ---- titik penting
const DENY_P: V3 = [-1.2, 0, -0.9];             // beat 34 tutup kuping di depan kulkas terbuka
const AMY_P: V3 = [0.9, 1.3, 0.2];              // beat 35 amigdala melayang di atas meja makan
const THUMB_P: V3 = [-0.6, 0, 1.0];             // beat 36 jempol cepat di HP
const PHONE_P: V3 = [-1.38, 1.22, 1.38];
const FRIDGE_P: V3 = [-2.45, 0, -1.55];         // beat 37 menatap isi kulkas
const BUBBLE_P: V3 = [-2.0, 2.65, -1.45];
const LIE_P: V3 = [1.45, BENCH.top - 0.5, BENCH.z]; // beat 38 rebahan di bangku (kepala ke -x)
const FLOOR_PH: V3 = [0.35, 0.012, 1.75];        // HP 18+ menyala di lantai dekat bangku
const DENIAL = W(34, 'denial');

const charPos = (f: number): V3 => (f < B(35) ? DENY_P : f < B(36) ? [DENY_P[0] - 0.4, 0, DENY_P[2] - 0.3] : f < B(37) ? THUMB_P : f < B(38) ? FRIDGE_P : LIE_P);
const charRot = (f: number) => (f < B(35) ? 25 : f < B(36) ? 60 : f < B(37) ? 30 : f < B(38) ? 180 : 90);
const POSE: Array<[number, string, number?]> = [
  [S, 'covering_ears_denial'], [B(35), 'standing_alert_siren_on_head', 1], [B(36), 'thumbing_phone_standing', 1], [B(37), 'staring_into_fridge_midnight', 1],
  [B(38), 'eyelids_springing_open', 1],
];
const EXPR: Array<[number, string]> = [
  [S, 'forcedShut'], [DENIAL - 2, 'annoyed'], [B(35), 'curious'], [B(36), 'hooked'], [W(36, 'jalan'), 'tempted'], [B(37), 'empty'], [W(37, 'kepikiran'), 'tempted'],
  [B(38), 'forcedShut'], [W(38, 'merem') + 2, 'alert'], [W(38, 'merem') + 14, 'forcedShut'], [W(38, 'bacol') - 2, 'alert'], [W(38, 'bacol') + 12, 'forcedShut'],
  [W(38, 'onani') + 2, 'alert'], [W(38, 'crot') - 4, 'wideTired'],
];

// ---- kamera
const ENTRY_START: Cam = {pos: [3.6, 2.5, 6.6], target: [-0.6, 1.3, -0.6], fov: 56, roll: 8};
const K34 = aim([DENY_P[0], 1.35, DENY_P[2]], 30, 8, 6.2, 44, 0, 0);
const K34Z = aim([DENY_P[0], 2.05, DENY_P[2]], 25, 4, 3.4, 42, 0, 0);
const amy35 = (f: number) => aim(AMY_P, 20, 6, lerp(3.6, 2.6, ramp(f, B(35) + 4, E(35), 'io')), 40, 0, 0);
const K36 = aim([-0.95, 1.15, 1.15], 15, 8, 5.2, 44, 0, 40);
const K36P = aim([PHONE_P[0], PHONE_P[1] - 0.15, PHONE_P[2]], 18, 3, 2.7, 40, 0, 0);
const K37 = aim([FRIDGE_P[0] + 0.25, 1.85, FRIDGE_P[2] + 0.05], 42, 6, 5.6, 44, 0, 0);
const K37P = aim([BUBBLE_P[0], BUBBLE_P[1] + 0.1, BUBBLE_P[2]], 70, 4, 2.6, 40, 0, 0);
// rebahan: kamera dari atas + roll 90 → wajah tampil tegak (ubun-ubun ke atas layar)
const K38 = aim([0.85, 0.7, BENCH.z + 0.15], 0, 80, 5.0, 42, -90, 0);
const K38Z = aim([0.65, 0.75, BENCH.z + 0.1], 0, 80, 4.0, 40, -90, 0);
const K38X = aim([0.5, 0.78, BENCH.z + 0.05], 0, 80, 3.3, 40, -90, 0);

const MOVES = [
  {at: S, cam: (f: number) => enterMove(ENTRY_START, K34, seg(f, S, S + 16))},
  {at: S + 16, dur: 1, cam: (f: number) => drift(K34, f, 0.04)},
  {at: DENIAL - 4, dur: 9, cam: K34Z, ease: 'snap' as const},
  {at: B(35), dur: 12, cam: amy35},
  {at: B(36), dur: 12, cam: (f: number) => drift(K36, f, 0.04)},
  {at: W(36, 'pola') - 4, dur: 10, cam: K36P, ease: 'snap' as const},
  {at: B(37), dur: 12, cam: (f: number) => drift(K37, f, 0.04)},
  {at: W(37, 'kepikiran') - 4, dur: 9, cam: K37P, ease: 'snap' as const},
  {at: B(38), dur: 12, cam: (f: number) => drift(K38, f, 0.03)},
  {at: W(38, 'susah') - 3, dur: 10, cam: K38Z, ease: 'snap' as const},
  {at: W(38, 'onani') - 3, dur: 9, cam: K38X, ease: 'snap' as const},
];
const TONES = [
  {at: S, tone: KITCHEN_MIDNIGHT}, {at: DENIAL - 4, tone: KIT_RED, dur: 9}, {at: B(35), tone: KITCHEN_MIDNIGHT, dur: 12}, {at: W(35, 'otak') - 4, tone: KIT_AMBER, dur: 12},
  {at: B(36), tone: KITCHEN_MIDNIGHT, dur: 12}, {at: W(36, 'pola') - 4, tone: KITCHEN_VIOLET, dur: 10}, {at: B(37), tone: KITCHEN_MIDNIGHT, dur: 12},
  {at: W(37, 'kepikiran') - 4, tone: KIT_PINK, dur: 9}, {at: B(38), tone: KITCHEN_MIDNIGHT, dur: 12}, {at: W(38, 'susah') - 3, tone: KIT_ICE, dur: 10},
  {at: W(38, 'onani') - 3, tone: KIT_RED, dur: 9},
];

export const F5: SectionDef = {
  id: 'F5', from: S, to: END,
  render: (f): Frame3D => {
    let cam = camTrack(MOVES, f);
    if (f >= END - 8) cam = exitUp(cam, seg(f, END - 8, END), 6.5, 9);
    const tone = toneTrack(TONES, f);
    const t = f / 30;
    const step = f < W(36, 'sebagai') ? 0 : f < W(36, 'pola') ? 1 : f < W(36, 'jalan') ? 2 : 3;
    const ping = f >= B(38) ? 0.7 + 0.5 * Math.max(0, Math.sin(t * 9)) : 1;
    const subj: V3 = f < DENIAL - 4 ? [DENY_P[0], 1.2, DENY_P[2]] : f < B(35) ? [DENY_P[0], 2.0, DENY_P[2]] : f < B(36) ? AMY_P : f < W(36, 'pola') - 4 ? [-0.95, 1.15, 1.15]
      : f < B(37) ? PHONE_P : f < W(37, 'kepikiran') - 4 ? [FRIDGE_P[0], 1.5, FRIDGE_P[2]] : f < B(38) ? BUBBLE_P : [0.35, 0.75, BENCH.z + 0.1];
    return {
      cam, tone, subj, lightTarget: [-0.5, 0, 0], span: 4.5, focus: f < S + 14 ? null : {p: subj, range: 2.2, bokeh: 2},
      content: (
        <Kitchen tone={tone} fridgeOpen={f < B(38) ? 1 : 0.35}>
          <ToonMan3D frame={f} position={charPos(f)} rotY={charRot(f)} seed={13} pose={POSE} expr={EXPR} messyHair={f >= B(37)}
            head={f < B(35) ? <DenialSign3D swing={Math.sin(t * 8) * 12} s={0.9} /> : undefined}
            rHand={f >= B(36) && f < B(37) ? <Phone3D position={[-0.05, -0.06, 0.04]} rotation={r3(-75, 0, 0)} glow={1} screen={'off'} /> : undefined} />
          {/* beat 35: amigdala almond lucu (lalu senyum licik) */}
          <Pop f={f} a={B(35) + 4} b={E(35) - 3} p={AMY_P}>
            <Amygdala3D t={t} s={1.0} mood={f < W(35, 'amigdala') + 8 ? 'cute' : 'sly'} />
          </Pop>
          {/* beat 36: layar "MODE TIDUR" = jalan pintas otomatis */}
          <Pop f={f} a={B(36) + 6} b={E(36) - 4} p={PHONE_P} r={r3(0, 18, 0)}>
            <BigPhone3D tex={shortcutTex(step)} t={t} s={0.8} />
          </Pop>
          {/* beat 37: gelembung pikiran berisi layar 18+ (blur + sensor + badge) */}
          <Pop f={f} a={B(37) + 8} b={E(37) - 3} p={BUBBLE_P} r={r3(0, 65, 0)} s={0.8}>
            <ThoughtBubble3D t={t} />
          </Pop>
          {/* beat 38: HP 18+ menyala di lantai, terus "manggil" */}
          <Pop f={f} a={B(38) + 4} p={FLOOR_PH} r={r3(-90, 0, -25)}>
            <Phone3D glow={ping} />
          </Pop>
        </Kitchen>
      ),
    };
  },
};
