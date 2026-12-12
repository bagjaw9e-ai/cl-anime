// FASE 1 · JEBAKAN INSOMNIA (beat 5-12): ruang tengah apartemen malam. Masuk = fly-through dari atas dinding.
// Tiap zoom-in ganti tone (NIGHT / AMBER / MAGENTA), tempat tetap. Keluar = kamera mendongak & naik cepat (awal top-down ke Fase 2).
import React from 'react';
import {aim, camTrack, drift, enterMove, exitMove, shake, toneTrack, V3} from '../cameraTrack';
import {Cam} from '../three/CameraRig';
import {withTone} from '../three/Tone';
import {ToonMan3D} from '../three/character/ToonMan3D';
import {Phone3D} from '../three/props/HandProps';
import {r3} from '../three/TMesh';
import {COFFEE, FLOOR_LAMP, LIVING_AMBER, LIVING_MAGENTA, LIVING_NIGHT, LivingRoom} from '../three/environments/LivingRoom';
import {CableSnap3D, ChainMachine3D, Mousetrap3D, PhoneIntruder3D, TimelineBoard3D, TornCushion3D} from '../three/props/propsHookF1';
import {Brain3D, Sparks3D, Steam3D} from '../three/props/common';
import {B, E, Frame3D, lerp, lv, Pop, ramp, SectionDef, seg, W} from './common';

const S = B(5), END = B(13);
const LIVING_TEAL = withTone(LIVING_NIGHT, {key: {color: '#A8E8F0', intensity: 1.3}, rim: {color: '#8FE8FF', intensity: 1.4}, grade: {contrast: 0.14}, tint: {color: '#A8E0F0', amount: 0.1}});
const SOFA_P: V3 = [0.72, 0.25, -0.35];
const HEAD: V3 = [0.55, 1.35, -0.35];
const TRAP_P: V3 = [-0.95, 0, 0.75];
const MACH_P: V3 = [-1.15, 0.42, -0.5];
const BOARD_P: V3 = [-1.65, 0, 1.0];
const CUSH_P: V3 = [0.55, 0.6, 0.48];
const SNAP = W(6, 'jebakannya');
const CUT = W(11, 'otak') - 6;

// ---- karakter: duduk di sofa (menghadap TV, -x); beat 6 berdiri melangkah ke perangkap lalu kembali duduk
const charPos = (f: number): V3 => {
  if (f < B(6)) return SOFA_P;
  if (f < B(7)) {
    const up = ramp(f, B(6), B(6) + 9, 'out'), step = ramp(f, B(6) + 9, SNAP - 2, 'io');
    return lv(lv(SOFA_P, [0.15, 0, 0.75], up), [-0.12, 0, 0.75], step);
  }
  return lv([-0.12, 0, 0.75], SOFA_P, ramp(f, B(7), B(7) + 9, 'io'));
};
const POSE: Array<[number, string, number?]> = [
  [S, 'staring_at_dark_tv_on_sofa'], [B(6), 'stepping_into_mousetrap', 9], [B(7), 'curious_lean_on_sofa', 9], [B(9), 'dizzy_on_sofa', 10],
  [B(10), 'stretching_relaxed_on_sofa', 12], [B(11), 'startled_on_sofa', 7], [B(12), 'scrolling_phone_on_sofa', 10],
];
const EXPR: Array<[number, string]> = [
  [S, 'wideTired'], [B(6), 'curious'], [SNAP - 1, 'starShock'], [B(7), 'curious'], [B(9), 'normal'], [W(9, 'bikin'), 'spiral'], [B(10), 'satisfied'],
  [B(11), 'normal'], [CUT, 'shocked'], [B(12), 'hooked'], [W(12, 'otak'), 'curious'],
];

// ---- kamera
const A5 = aim([0.45, 0.8, -0.35], -32, 12, 6.2, 44, 0, 40);                                   // 3/4 depan karakter di sofa (dari sisi TV)
const OTS: Cam = {pos: [2.6, 2.0, 0.9], target: [-3.4, 1.55, -0.5], fov: 44};              // dari balik bahu → TV mati memantulkan muka + jam
const TRAP_CAM = aim([-0.5, 0.8, 0.75], -20, 16, 6.2, 44, 0, 40);
const machCam = (f: number) => aim([MACH_P[0], 0.62, lerp(-0.85, -0.15, ramp(f, B(7) + 6, E(7) - 4))], -40, 20, 3.6, 40);
const boardCam = (d: number) => aim([-1.8, 0.75, 1.1], 16, 6, d, 40);
const SOFA_W = aim([0.45, 0.8, -0.2], -34, 14, 6.2, 44, 0, 40);
const SOFA_P2 = aim([0.5, 0.85, -0.1], -38, 15, 4.6, 40, 0, 40);
const orbit10 = (f: number) => aim([0.6, 0.85, -0.35], lerp(-36, -8, ramp(f, B(10), E(10), 'lin')), 13, 6.8, 44, 0, 40);
const CABLE = aim([1.6, 0.7, -2.65], 62, 12, 3.9, 40);
const BRAIN_LOW = aim([0.5, 1.15, -0.35], -45, 10, 5.7, 42);
const BRAIN_UP = aim([0.52, 1.9, -0.35], -45, -2, 5.0, 42);
const ENTRY_START: Cam = {pos: [0.2, 8.0, -7.5], target: [0.2, 1.2, -1.2], fov: 56};

const MOVES = [
  {at: S, cam: (f: number) => enterMove(ENTRY_START, A5, seg(f, S, S + 22))},
  {at: S + 22, dur: 1, cam: (f: number) => drift(A5, f, 0.05)},
  {at: W(5, 'buat') - 3, dur: 12, cam: OTS},
  {at: B(6), dur: 12, cam: TRAP_CAM, ease: 'out' as const},
  {at: B(7), dur: 11, cam: machCam},
  {at: B(8), dur: 12, cam: (f: number) => boardCam(lerp(5.6, 4.2, ramp(f, B(8), W(8, 'klimaks'), 'lin')))},
  {at: B(9), dur: 12, cam: (f: number) => drift(SOFA_W, f, 0.04)},
  {at: W(9, 'rusak') - 4, dur: 9, cam: SOFA_P2, ease: 'snap' as const},
  {at: B(10), dur: 12, cam: orbit10},
  {at: B(11), dur: 12, cam: CABLE},
  {at: B(12), dur: 12, cam: (f: number) => drift(BRAIN_LOW, f, 0.04)},
  {at: W(12, 'otak') - 4, dur: 14, cam: (f: number) => drift(BRAIN_UP, f, 0.04)},
];
const TONES = [
  {at: S, tone: LIVING_NIGHT}, {at: W(5, 'buat') - 3, tone: LIVING_AMBER, dur: 12}, {at: B(6), tone: LIVING_MAGENTA, dur: 12},
  {at: B(7), tone: LIVING_TEAL, dur: 11}, {at: B(8), tone: LIVING_AMBER, dur: 12}, {at: B(9), tone: LIVING_NIGHT, dur: 12},
  {at: W(9, 'rusak') - 4, tone: LIVING_MAGENTA, dur: 9}, {at: B(10), tone: LIVING_AMBER, dur: 14}, {at: B(11), tone: LIVING_MAGENTA, dur: 12},
  {at: B(12), tone: LIVING_NIGHT, dur: 12}, {at: W(12, 'otak') - 4, tone: LIVING_TEAL, dur: 14},
];
const clockTxt = (f: number) => (f < W(5, 'buat') + 4 ? '01:00' : f < W(5, 'buat') + 12 ? '01:30' : f < W(5, 'ngatasin') + 2 ? '02:00' : '02:30');
const clockPop = (f: number) => {
  const ks = [W(5, 'buat') + 4, W(5, 'buat') + 12, W(5, 'ngatasin') + 2];
  let p = 1;
  for (const k of ks) if (f >= k && f < k + 6) p = 1 + 0.25 * Math.sin(((f - k) / 6) * Math.PI);
  return p;
};
// pulsa reward otak tiap jempol scroll (beat 12)
const scrollPulse = (f: number) => { const k = ((f - B(12)) % 21) / 21; return f < B(12) ? 0 : Math.exp(-k * 5); };

export const F1: SectionDef = {
  id: 'F1', from: S, to: END,
  render: (f) => {
    let cam = camTrack(MOVES, f);
    cam = shake(cam, f, SNAP, 9, 0.06, 2);
    if (f >= END - 8) cam = exitMove(cam, [0, 0, 0], 5.5, seg(f, END - 8, END), 0, 7);
    const tone = toneTrack(TONES, f);
    const t = f / 30;
    const cp = charPos(f);
    const standing = f >= B(6) + 4 && f < B(7) + 5;
    const cutK = seg(f, CUT, CUT + 10);
    const flick = cutK > 0.4 ? (Math.sin(f * 1.7) * Math.sin(f * 0.53) > 0.1 ? 1 : 0.15) : 1;
    const subj: V3 = f < B(6) ? HEAD : f < B(7) ? [-0.4, 0.6, 0.75] : f < B(8) ? [MACH_P[0], 0.7, -0.5] : f < B(9) ? [-1.8, 0.75, 1.1] : f < B(11) ? HEAD
      : f < B(12) ? [1.6, 0.5, -2.7] : [0.55, 1.6, -0.35];
    return {
      cam, tone, subj, lightTarget: [0, 0, -0.5], span: 5.5, focus: f < S + 20 ? null : {p: subj, range: 2.4, bokeh: 2.2},
      content: (
        <LivingRoom tone={tone} clock={clockTxt(f)} clockPop={clockPop(f)} cushion={f < B(9) - 2 || f >= E(9)} cable={f < B(11)}
          lamp={f >= E(11) ? 0.35 : 1} lampFlicker={f >= B(11) && f < E(11) ? flick : 1}>
          <ToonMan3D frame={f} position={standing ? [cp[0], 0, cp[2]] : cp} rotY={-90} seed={4} pose={POSE} expr={EXPR}
            rHand={f >= B(12) - 4 ? <Phone3D position={[-0.06, -0.06, 0.03]} rotation={r3(-80, 0, 0)} glow={1} /> : undefined} />
          {/* beat 6: perangkap tikus raksasa + umpan HP 18+ */}
          <Pop f={f} a={B(6) - 2} b={E(6) - 4} p={TRAP_P} r={r3(0, 0, 0)}>
            <Mousetrap3D snap={seg(f, SNAP - 3, SNAP + 20)} />
          </Pop>
          {/* beat 7: mesin reaksi berantai di meja kopi */}
          <Pop f={f} a={B(7) - 2} b={E(7) - 3} p={MACH_P} r={r3(0, -90, 0)} s={0.62}>
            <ChainMachine3D k={ramp(f, B(7) + 6, E(7) - 4, 'lin')} />
          </Pop>
          {/* beat 8: papan timeline KLIMAKS, percikan di awal bar */}
          <Pop f={f} a={B(8) - 2} b={E(8) - 3} p={BOARD_P} r={r3(0, 22, 0)} s={0.7}>
            <TimelineBoard3D t={t} spark={1} />
          </Pop>
          {/* beat 9: bantal sobek, kapuk + per mencuat */}
          <Pop f={f} a={B(9) - 2} b={E(9) - 3} p={CUSH_P} r={r3(0, 90, 0)} s={0.8}>
            <TornCushion3D t={t} tear={ramp(f, W(9, 'bikin') - 4, W(9, 'bikin') + 14, 'out')} spring={ramp(f, W(9, 'rusak') - 3, W(9, 'rusak') + 8, 'back')} />
          </Pop>
          {/* beat 10: uap hangat di sekitar karakter */}
          <Pop f={f} a={B(10)} b={E(10) - 4}>
            <Steam3D t={t} p={[0.4, 0.75, -1.15]} n={4} height={0.9} spread={0.18} size={0.06} opacity={0.6} />
            <Steam3D t={t + 0.7} p={[0.4, 0.75, 0.45]} n={4} height={0.9} spread={0.18} size={0.06} opacity={0.6} />
          </Pop>
          {/* beat 11: HP penyusup bertopeng memotong kabel lampu berdiri */}
          <Pop f={f} a={B(11) - 2} b={E(11) - 4}>
            <PhoneIntruder3D t={t} p={lv([1.15, 0, -3.35], [1.75, 0, -2.86], ramp(f, B(11), CUT - 2))} r={r3(0, 40, 0)} s={0.95}
              cut={cutK} walk={f < CUT - 2 ? 1 : 0} />
          </Pop>
          {f >= B(11) ? <CableSnap3D p={[FLOOR_LAMP[0], 0.03, -2.7]} r={r3(0, 90, 0)} len={1.7} cut={cutK} /> : null}
          {/* beat 12: otak toon melayang, area reward menyala tiap scroll */}
          <Pop f={f} a={B(12) + 6} b={END - 8} p={[0.55, 2.4 + Math.sin(t * 2) * 0.04, -0.35]} r={r3(0, -70 + Math.sin(t) * 10, 0)} s={0.62}>
            <Brain3D reward={0.25 + 0.75 * scrollPulse(f)} t={t} />
            <Sparks3D k={((f - B(12)) % 21) / 12} r={0.55} n={6} seed={(f - B(12)) % 21} />
          </Pop>
        </LivingRoom>
      ),
    };
  },
};
