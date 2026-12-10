// 1 STILL PER TEMPAT (1080x1920, frame = indeks still): dunia lewat engine asli (SectionWorld + kamera + tone + pantulan) + overlay
// (teks fase, baterai, subtitle / poin penting) di frame contoh bagian itu → cek: full bleed TANPA vignette, pantulan, kontras subjek,
// subjek di tengah zona ilustrasi (x 140-940, y 440-1250), teks fase/baterai/subtitle tidak menabrak ilustrasi.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {SectionDef, SectionWorld} from './scenes/engine';
import {ill, man} from './characterTrack';
import {PLACE_KT, PlaceKt, TONES_KT} from './places/PlacesKt';
import {Overlay} from './components/Overlay';
import {beatF} from './timeline';
import {HZ} from './places/Places';
import {
  DayNightWindowKt, KortisolBalloonBigKt, NeuroSignboardKt, ParkLampKt, PunchMachineKt, StudyDeskKt, TissueBinKt, AlmondJarKt, TrafficJamKt,
} from './illustrations/ktIll';
import {NotifStackKt} from './assets/ktCards';

const K = (v: number) => () => v;
type PS = {place: PlaceKt; label: string; cam: [number, number, number]; tone: number; els: SectionDef['els']; of: number};
export const STILLS: PS[] = [
  {place: 'sink', label: 'HOOK B1 · wastafel (siang)', cam: [560, 860, 1], tone: 0, of: beatF(1, 6), els: [
    ill('win', 0, 9999, 170, 640, 0.66, (t) => <DayNightWindowKt t={t} night={0} />, {enter: 'none', reflect: false, layer: 0}),
    man('m', 0, 9999, 420, 'brushing_teeth_day_night_montage', 'routine_blank', {halo: '#FFFFFF', haloAmt: 0.6})]},
  {place: 'desk', label: 'HOOK B2 · meja kerja (malam)', cam: [580, 880, 1], tone: 0, of: beatF(2, 20), els: [
    ill('desk', 0, 9999, 780, HZ, 0.9, (t) => <StudyDeskKt t={t} />, {enter: 'none', reflect: true, layer: 0}),
    man('m', 0, 9999, 380, 'plugging_earphones_sneaky', 'sneaky'),
    ill('bin', 0, 9999, 880, HZ, 0.9, (t) => <TissueBinKt t={t} />, {enter: 'none', reflect: true, layer: 2})]},
  {place: 'bed', label: 'HOOK B3 · kasur malam', cam: [540, 900, 1.05], tone: 0, of: beatF(3, 40), els: [
    man('m', 0, 9999, 540, 'laptop_on_lap_dimming_screen', 'hooked', {k: K(0.45)})]},
  {place: 'bed', label: 'ONE SHOT akhir · zoom 2,5x merah', cam: [610, 880, 2.5], tone: 3, of: beatF(4, 40), els: [
    man('m', 0, 9999, 540, 'clutching_neck_tense', 'tense'),
    ill('bal', 0, 9999, 690, 1050, 0.42, (t) => <KortisolBalloonBigKt t={t} inflate={1} string={110} />, {enter: 'none', reflect: false, layer: 3})]},
  {place: 'arcade', label: 'F1 · arcade malam neon ungu', cam: [560, 850, 0.95], tone: 0, of: beatF(5, 40), els: [
    man('m', 0, 9999, 360, 'punching_arcade_bag', 'stressed'),
    ill('pm', 0, 9999, 760, HZ, 0.66, (t) => <PunchMachineKt t={t} hit={0.4} val={999} />, {enter: 'none', reflect: true, layer: 0})]},
  {place: 'kitchen', label: 'F2 · dapur siang (marmer)', cam: [560, 860, 0.95], tone: 0, of: beatF(13, 20), els: [
    man('m', 0, 9999, 300, 'opening_pantry_glowing', 'excited', {k: K(0.9), halo: '#FFFFFF', haloAmt: 0.5}),
    ill('aj', 0, 9999, 150, 958, 0.55, (t) => <AlmondJarKt t={t} roll={0.1} />, {enter: 'none', reflect: false, layer: 0})]},
  {place: 'taxi', label: 'F3 · taksi online, hujan, macet', cam: [540, 860, 1], tone: 0, of: beatF(21, 30), els: [
    ill('tj', 0, 9999, 300, 960, 0.55, (t) => <TrafficJamKt t={t} />, {enter: 'none', reflect: false, layer: 0}),
    man('m', 0, 9999, 600, 'sitting_in_taxi_backseat_stressed', 'stressed', {k: K(0.6)}),
    ill('nt', 0, 9999, 760, 470, 0.62, (t) => <NotifStackKt t={t} n={3} />, {enter: 'none', reflect: false, layer: 3})]},
  {place: 'park', label: 'F4 · taman (malam biru)', cam: [540, 870, 1], tone: 0, of: beatF(26, 40), els: [
    ill('l1', 0, 9999, 180, HZ, 0.9, (t) => <ParkLampKt t={t} on={1} />, {enter: 'none', reflect: true, layer: 0}),
    man('m', 0, 9999, 560, 'sitting_park_bench_bouncing_leg', 'restless')]},
  {place: 'park', label: 'F4 · taman (subuh emas)', cam: [560, 860, 0.95], tone: 3, of: beatF(27, 75), els: [
    man('m', 0, 9999, 290, 'stopping_jog_reading_signboard', 'hopeful', {halo: '#FFE7A6'}),
    ill('sb', 0, 9999, 740, HZ, 0.7, (t) => <NeuroSignboardKt t={t} k={1} />, {enter: 'none', reflect: true, layer: 0})]},
];
// posisi contoh poin penting di still (di Main per beat: KEY_POS)
const keyPos = () => ({x: 540, y: 600});

export const PlaceStills: React.FC = () => {
  const i = useCurrentFrame();
  const S = STILLS[Math.min(i, STILLS.length - 1)];
  const P = PLACE_KT[S.place];
  const sec: SectionDef = {id: S.place, from: 0, to: 9999, tones: TONES_KT[S.place], cams: [{f: 0, x: S.cam[0], y: S.cam[1], z: S.cam[2], tone: S.tone}], els: S.els,
    place: (tone, f) => <P tone={tone} t={f} />};
  return (
    <AbsoluteFill style={{background: '#05060A'}}>
      <SectionWorld s={sec} f={60} blur={false} />
      <Overlay f={S.of} keyPos={keyPos} />
    </AbsoluteFill>
  );
};
