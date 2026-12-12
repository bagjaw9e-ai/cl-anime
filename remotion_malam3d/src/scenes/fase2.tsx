// FASE 2 · MODE SIAGA (beat 13-20): kamar kos sempit malam. Masuk = top-down (kamera turun dari atas atap kos).
// Dinding solid di -z (jendela) dan +x → kamera selalu dari sisi -x / +z. Tiap zoom-in ganti tone, tempat tetap. Keluar = fly-through maju.
import React from 'react';
import {aim, camTrack, drift, enterMove, toneTrack, V3} from '../cameraTrack';
import {Cam} from '../three/CameraRig';
import {withTone} from '../three/Tone';
import {ToonMan3D} from '../three/character/ToonMan3D';
import {Phone3D, Siren3D} from '../three/props/HandProps';
import {r3} from '../three/TMesh';
import {KOS_BLUE, KOS_LIT, KOS_NIGHT, KOS_SIREN, KosRoom} from '../three/environments/KosRoom';
import {BlueBeam3D, BodyTempBoard3D, ExhaustDopamine3D, Handlebar3D, HeartDrum3D, MelatoninTap3D, SympSwitch3D} from '../three/props/propsF2F3';
import {B, E, exitFwd, Frame3D, integ, lerp, Pop, ramp, SectionDef, seg, track, trackV, W} from './common';

const S = B(13), END = B(21);
const KOS_PINK = withTone(KOS_NIGHT, {key: {color: '#FFA8DC', intensity: 1.2}, rim: {color: '#FF7AC0', intensity: 1.5}, grade: {contrast: 0.12}, tint: {color: '#FFB6DE', amount: 0.12}});
const KOS_RED = withTone(KOS_NIGHT, {key: {color: '#FF9A8A', intensity: 1.25}, rim: {color: '#FF5A6A', intensity: 1.6}, grade: {contrast: 0.16}, tint: {color: '#FFA8A0', amount: 0.14}});
const KOS_DEEP = withTone(KOS_NIGHT, {rim: {color: '#B79CFF', intensity: 1.4}, grade: {contrast: 0.1}, tint: {color: '#C2B0FF', amount: 0.1}});
const KOS_AQUA = withTone(KOS_LIT, {key: {color: '#A8F0E8', intensity: 1.2}, rim: {color: '#7FE8D8', intensity: 1.4}, grade: {contrast: 0.12}, tint: {color: '#B0F0E8', amount: 0.1}});
const KOS_COOL = withTone(KOS_LIT, {key: {color: '#B8D0FF', intensity: 1.2}, grade: {contrast: 0.12}, tint: {color: '#C0D4FF', amount: 0.1}});

// ---- titik penting
const SIT: V3 = [-1.0, 0.22, -1.5];            // duduk di tepi kasur single (menghadap +z)
const STAND: V3 = [-0.3, 0, -1.05];             // berdiri di tengah kamar
const HB: V3 = [0.22, 0, -1.05];                // setang motor di depan karakter (karakter menghadap +x)
const EXH: V3 = [-0.85, 0.32, -1.05];           // knalpot di belakang karakter, asap ke -x
const DRUM: V3 = [0.7, 0, -0.2];
const WALL_R = r3(0, -90, 0);                   // props dinding di dinding kanan (+x), menghadap -x (ke sisi kamera)
const SWITCH: V3 = [2.33, 1.65, -0.9];          // di atas meja kecil
const BOARD: V3 = [2.33, 1.55, -0.9];
const TAP: V3 = [2.33, 1.8, -0.9];
const PHONE_W: V3 = [-0.88, 0.95, -1.3];        // posisi HP di tangan (perkiraan, world) → asal sinar biru
const SPOUT: V3 = [1.97, 1.59, -0.9];

const charPos = (f: number): V3 => trackV([[S, SIT], [B(14), SIT], [B(14) + 9, STAND], [B(19), STAND], [B(19) + 10, SIT]], f);
const charRot = (f: number) => track([[S, 0], [B(14), 0], [B(14) + 9, 90], [B(17), 90], [B(17) + 7, 20], [B(19), 20], [B(19) + 10, 0]], f);
const POSE: Array<[number, string, number?]> = [
  [S, 'sitting_on_kos_bed_wide_eyed'], [B(14), 'twisting_motorbike_throttle', 9], [B(16), 'standing_alert_siren_on_head', 8], [B(19), 'drowsy_phone_on_bed', 10],
];
const EXPR: Array<[number, string]> = [
  [S, 'hooked'], [B(14), 'curious'], [W(14, 'ngegas'), 'star'], [B(15), 'shocked'], [B(16), 'alert'], [B(19), 'half'], [W(19, 'tidur'), 'tired'], [B(20), 'half'],
  [W(20, 'blue'), 'hooked'],
];
// BPM naik 72 → 120 (fase terintegrasi supaya pukulan drum tidak meloncat)
const bpm = (f: number) => lerp(72, 120, ramp(f, B(15), W(15, 'naik') + 8, 'io'));
// waktu drum (detik ekuivalen BPM saat ini); pukulan digayakan 2,5x BPM tampilan supaya "makin cepat" terasa dalam beat 1,1 dtk
// → jumlah pukulan = 2,5 · Σ bpm/1800 (rumus sama dipakai scripts/sfx_cues_malam.py)
const DRUM_X = 2.5;
const drumT = (f: number) => (DRUM_X * integ(B(15), f, bpm)) / bpm(f);

// ---- kamera
const ENTRY_START: Cam = {pos: [-0.7, 10.5, 0.4], target: [-0.8, 0.6, -1.4], fov: 52, roll: 0};
const K13 = aim([-1.0, 0.8, -1.5], 20, 12, 6.4, 44, 0, 40);
const K13P = aim([-1.0, 1.05, -1.5], 16, 10, 4.4, 42, 0, 40);
const K14 = aim([-0.1, 0.9, -1.05], 20, 10, 6.0, 44, 0, 40);
const K14X = aim([-1.55, 0.6, -1.05], 12, 8, 4.2, 40);
const K15 = aim([DRUM[0], 0.62, DRUM[2]], 14, 6, 3.3, 40);
const K16A = aim([0.9, 1.1, -0.95], -45, 8, 5.4, 44, 0, 40);
const K16B = aim(SWITCH, -72, 2, 2.9, 40);
const orbit17 = (f: number) => aim([STAND[0], 1.3, STAND[2]], lerp(-50, 15, ramp(f, B(17), E(17), 'lin')), 10, 6.2, 44, 0, 40);
const K17P = (f: number) => aim([STAND[0], 1.55, STAND[2]], lerp(-5, 15, ramp(f, W(17, 'mode') - 3, E(17), 'lin')), 6, 4.6, 42, 0, 0);
const board18 = (d: number) => aim(BOARD, -72, 4, d, 40, 0, 45);
const K19A = aim([-0.95, 0.85, -1.5], 22, 10, 6.0, 44, 0, 40);
const K19B = aim([TAP[0], 1.75, TAP[2]], -72, 0, 3.0, 40, 0, 0);
const K20W: Cam = {pos: [-2.75, 1.75, 0.05], target: [1.4, 1.4, -1.0], fov: 46, sy: 40};      // dari balik bahu: sinar memanjang ke keran
const K20P: Cam = {pos: [-1.7, 1.7, 0.4], target: [1.9, 1.5, -0.9], fov: 42, sy: 20};

const MOVES = [
  {at: S, cam: (f: number) => enterMove(ENTRY_START, K13, seg(f, S, S + 22))},
  {at: S + 22, dur: 1, cam: (f: number) => drift(K13, f, 0.04)},
  {at: W(13, 'bokep') - 4, dur: 14, cam: K13P},
  {at: B(14), dur: 12, cam: K14},
  {at: W(14, 'dopamin') - 4, dur: 10, cam: K14X, ease: 'snap' as const},
  {at: B(15), dur: 6, cam: K15, ease: 'snap' as const},
  {at: B(16), dur: 10, cam: K16A},
  {at: W(16, 'simpatik') - 4, dur: 12, cam: K16B},
  {at: B(17), dur: 9, cam: orbit17},
  {at: W(17, 'mode') - 3, dur: 8, cam: K17P, ease: 'snap' as const},
  {at: B(18), dur: 12, cam: (f: number) => board18(lerp(3.7, 2.9, ramp(f, B(18), W(18, 'suhu'), 'lin')))},
  {at: B(19), dur: 12, cam: (f: number) => drift(K19A, f, 0.04)},
  {at: W(19, 'melatonin') - 4, dur: 14, cam: K19B},
  {at: B(20), dur: 12, cam: K20W},
  {at: W(20, 'blue') - 4, dur: 12, cam: K20P},
];
const TONES = [
  {at: S, tone: KOS_NIGHT}, {at: W(13, 'bokep') - 4, tone: KOS_DEEP, dur: 14}, {at: B(14), tone: KOS_NIGHT, dur: 12},
  {at: W(14, 'dopamin') - 4, tone: KOS_PINK, dur: 10}, {at: B(15), tone: KOS_RED, dur: 6}, {at: B(16), tone: KOS_NIGHT, dur: 10},
  {at: W(16, 'aktif'), tone: KOS_LIT, dur: 4}, {at: W(17, 'mode') - 3, tone: KOS_SIREN, dur: 8}, {at: B(18), tone: KOS_LIT, dur: 12},
  {at: W(18, 'suhu') - 6, tone: KOS_COOL, dur: 14}, {at: B(19), tone: KOS_LIT, dur: 12}, {at: W(19, 'melatonin') - 4, tone: KOS_AQUA, dur: 14},
  {at: B(20), tone: KOS_LIT, dur: 12}, {at: W(20, 'blue') - 4, tone: KOS_BLUE, dur: 12},
];

export const F2: SectionDef = {
  id: 'F2', from: S, to: END,
  render: (f): Frame3D => {
    let cam = camTrack(MOVES, f);
    if (f >= END - 8) cam = exitFwd(cam, seg(f, END - 8, END));
    const tone = toneTrack(TONES, f);
    const t = f / 30;
    const twist = 35 * ramp(f, W(14, 'ngegas') - 3, W(14, 'ngegas') + 4, 'back') + (f >= W(14, 'ngegas') ? Math.sin(t * 40) * 3 : 0);
    const lights = ramp(f, W(16, 'aktif') - 1, W(16, 'aktif') + 3, 'snap');
    const phoneOn = f < B(14) + 4 || f >= B(19) + 4;
    const sirenOn = f >= B(17) - 2 && f < E(17);
    const cool = f < B(18) + 10 ? 0 : Math.min(ramp(f, B(18) + 10, W(18, 'suhu'), 'out') * 0.32, 0.32) + (f > W(18, 'suhu') ? Math.sin(t * 30) * 0.01 : 0);
    const beamK = ramp(f, W(20, 'blue') - 2, W(20, 'blue') + 8, 'out');
    const closed = ramp(f, W(20, 'light') + 2, W(20, 'light') + 14, 'out');
    const subj: V3 = f < B(14) ? [SIT[0], 0.95, SIT[2]] : f < B(15) ? (f < W(14, 'dopamin') - 4 ? [-0.1, 0.9, -1.05] : [-1.5, 0.6, -1.05]) : f < B(16) ? [DRUM[0], 0.62, DRUM[2]]
      : f < B(17) ? SWITCH : f < B(18) ? [STAND[0], 1.2, STAND[2]] : f < B(19) ? BOARD : f < W(19, 'melatonin') - 4 ? [SIT[0], 0.95, SIT[2]] : f < B(20) ? TAP : [0.9, 1.35, -1.0];
    return {
      cam, tone, subj, lightTarget: [0, 0, -1], span: 4.5, focus: f < S + 20 ? null : {p: subj, range: 2.2, bokeh: 2},
      content: (
        <KosRoom tone={tone} lightsOn={lights} fanSpin={t * 900}>
          <ToonMan3D frame={f} position={charPos(f)} rotY={charRot(f)} seed={6} pose={POSE} expr={EXPR}
            rHand={phoneOn ? <Phone3D position={[-0.06, -0.06, 0.03]} rotation={r3(-80, 0, 0)} glow={1} /> : undefined}
            head={sirenOn ? <Siren3D spin={t * 520} on scale={1.1} /> : undefined} />
          {/* beat 14: setang motor + knalpot asap DOPAMIN */}
          <Pop f={f} a={B(14) + 2} b={E(14) - 3}>
            <group position={HB} rotation={r3(0, 90, 0)} scale={[0.6, 1, 1]}><Handlebar3D twist={twist} t={t} /></group>
          </Pop>
          <Pop f={f} a={W(14, 'ngegas') - 2} b={E(14) - 3} p={EXH} r={r3(0, 180, 0)}>
            <ExhaustDopamine3D t={t} k={ramp(f, W(14, 'ngegas'), W(14, 'ngegas') + 12, 'out')} />
          </Pop>
          {/* beat 15: jantung-drum, BPM 72 → 120 */}
          <Pop f={f} a={B(15) - 3} b={E(15) - 3} p={DRUM} r={r3(0, -20, 0)} s={0.9}>
            <HeartDrum3D t={drumT(f)} bpm={Math.round(bpm(f))} />
          </Pop>
          {/* beat 16: saklar SIMPATIK di dinding → ON */}
          <Pop f={f} a={B(16) + 2} b={B(18) - 2} p={SWITCH} r={WALL_R}>
            <SympSwitch3D on={ramp(f, W(16, 'aktif') - 3, W(16, 'aktif') + 2, 'snap')} />
          </Pop>
          {/* beat 18: papan suhu tubuh 23.00 (dingin naik lalu ketahan) */}
          <Pop f={f} a={B(18)} b={E(18) - 3} p={BOARD} r={WALL_R}>
            <BodyTempBoard3D cool={cool} />
          </Pop>
          {/* beat 19-20: keran MELATONIN netes → ditembak sinar biru dari HP → macet */}
          <Pop f={f} a={B(19) + 4} b={END - 2} p={TAP} r={WALL_R}>
            <MelatoninTap3D t={t} flow={ramp(f, W(19, 'melatonin'), W(19, 'melatonin') + 10) * (1 - closed)} closed={closed} />
          </Pop>
          {beamK > 0.01 ? <BlueBeam3D a={PHONE_W} b={SPOUT} k={beamK} width={0.09} /> : null}
        </KosRoom>
      ),
    };
  },
};
