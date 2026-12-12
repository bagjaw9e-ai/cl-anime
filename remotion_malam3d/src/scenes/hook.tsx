// HOOK (beat 1-3, frame 0-85): QUICK CUT ke 3 ruangan beda (kamar mandi → lorong → kamar tidur), tiap cut snap dolly/whip + glitch.
// Frame terakhir beat 3 = frame awal ONE SHOT (kamera & karakter persis sama, tanpa transisi).
import React from 'react';
import {aim, camTrack, EASE, lerpCam, V3} from '../cameraTrack';
import {Cam} from '../three/CameraRig';
import {lerpTone} from '../three/Tone';
import {ToonMan3D} from '../three/character/ToonMan3D';
import {Phone3D, TissueBox3D} from '../three/props/HandProps';
import {r3} from '../three/TMesh';
import {BATH_NIGHT, BATH_ZOOM, Bathroom} from '../three/environments/Bathroom';
import {HALL_NIGHT, HALL_ZOOM, Hallway} from '../three/environments/Hallway';
import {BED, BEDROOM_NIGHT, Bedroom} from '../three/environments/Bedroom';
import {B, Frame3D, SectionDef, seg} from './common';

// ---- karakter kamar tidur (dipakai juga ONE SHOT): HP di tangan kiri, layar 18+ blur + sensor
export const BED_CHAR_P: V3 = [BED.x, 0.05, -1.85];
export const BED_SUBJ: V3 = [0.55, 1.05, -2.35];
export const bedPhone = <Phone3D position={[-0.1, -0.08, 0]} rotation={r3(0, 0, 0)} glow={1} />;
// kamera akhir hook = kamera awal one shot
export const HOOK_END_CAM: Cam = {pos: [4.4, 4.5, 4.6], target: [0.3, 0.95, -1.9], fov: 40};

// beat 1: kamar mandi — snap dolly-in, frame 0 langsung bergerak
const B1_SUBJ: V3 = [0.3, 1.22, -1.45];
const b1 = (f: number): Frame3D => {
  const k = EASE.snap((f + 3) / 13);
  const cam = lerpCam(aim(B1_SUBJ, 26, 8, 6.8, 40, -5), aim(B1_SUBJ, 16, 5, 5.0, 38, 0), k);
  const tone = lerpTone(BATH_NIGHT, BATH_ZOOM, seg(f, 2, 14));
  return {
    cam, tone, subj: B1_SUBJ, lightTarget: [0, 0, -1], span: 5, focus: {p: B1_SUBJ, range: 2.4, bokeh: 2},
    content: (
      <Bathroom tone={tone}>
        <ToonMan3D pose={'wagging_finger_at_mirror'} expr={'serious'} frame={f} position={[0.3, 0, -1.45]} seed={1} />
      </Bathroom>
    ),
  };
};

// beat 2: lorong — whip masuk lalu kamera ikut dari samping, karakter jinjit ke pintu kamar
const B2 = B(2), B3 = B(3);
const hallX = (f: number) => 0.9 + 1.7 * seg(f, B2, B3);
const b2 = (f: number): Frame3D => {
  const x = hallX(f);
  const subj: V3 = [x + 0.3, 1.2, -0.35];
  const track = (g: number) => aim([hallX(g) + 0.3, 1.2, -0.35], 6, 6, 5.0, 40);
  const cam = camTrack([
    {at: B2, cam: (g) => ({...aim([hallX(g) - 0.4, 1.2, -0.35], -48, 10, 5.2, 46), roll: -12})},
    {at: B2 + 1, dur: 7, ease: 'snap', cam: track},
    {at: B2 + 22, dur: 14, ease: 'io', cam: (g) => aim([hallX(g) + 0.45, 1.2, -0.45], 14, 5, 4.3, 38)},
  ], f);
  const tone = lerpTone(HALL_NIGHT, HALL_ZOOM, seg(f, B2 + 22, B2 + 34));
  return {
    cam, tone, subj, lightTarget: [1.5, 0, -0.4], span: 5, focus: {p: subj, range: 2.2, bokeh: 2},
    content: (
      <Hallway tone={tone}>
        <ToonMan3D pose={'tiptoeing_with_phone_and_tissue'} expr={'sneaky'} frame={f} position={[x, 0, -0.35]} rotY={90} seed={2}
          rHand={<Phone3D position={[0, -0.06, 0.03]} rotation={r3(-60, 0, 0)} glow={1} />}
          lHand={<TissueBox3D position={[0.0, -0.02, 0.06]} rotation={r3(0, 90, 0)} />} />
      </Hallway>
    ),
  };
};

// beat 3: kamar tidur malam — snap push ke karakter, lampu dinding dimatikan, lalu DIAM (frame awal one shot)
const b3 = (f: number): Frame3D => {
  const k = EASE.back(seg(f, B3, B3 + 12));
  const start: Cam = {pos: [6.2, 5.8, 7.6], target: [0.2, 1.0, -1.7], fov: 46, roll: 6};
  const cam = lerpCam(start, HOOK_END_CAM, k);
  const tone = BEDROOM_NIGHT;
  const wall = f < B3 + 6 ? 1 : 0; // klik saklar
  return {
    cam, tone, subj: BED_SUBJ, lightTarget: [0, 0, -1], span: 5, focus: {p: BED_SUBJ, range: 2.6, bokeh: 2.2},
    content: (
      <Bedroom tone={tone} wallLamp={wall}>
        <ToonMan3D pose={'lying_in_bed_phone_glow'} expr={'hooked'} frame={f} position={BED_CHAR_P} seed={3} lHand={bedPhone} />
      </Bedroom>
    ),
  };
};

export const HOOK: SectionDef = {
  id: 'HOOK', from: 0, to: B(4),
  render: (f) => (f < B2 ? b1(f) : f < B3 ? b2(f) : b3(f)),
};
