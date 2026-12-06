// 1 STILL PER TEMPAT (1080x1920): tempat + subjek di tengah (lighting fokus) + overlay baterai / subtitle / poin penting / label bagian
// pada frame nyata — cek reflection, kontras, posisi tengah, layout.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character} from './components/Character';
import {LitCharacter, Reflect} from './components/Lit';
import {Grain, Vignette} from './components/Bg';
import {Overlay} from './components/UI';
import {EdgeShade, FocusLight} from './screenFx';
import {HZ, PTone, PlaceDarkStudio, PlaceLockNakas, PlaceMorningWindow, PlaceOutletCorner, PlaceSinkMirror, PlaceStudyDesk, PlaceSunnyLiving, TONES, Texture} from './places/Places';
import {DayPlanBoard, MorningFlare, StopwatchTd, WaterGlass} from './illustrations/promoIll';
import {SocialMockup} from './assets/mockups';

export type Still = {name: string; frame: number; tone: PTone; focus: [number, number, number, number]; spot: string; world: (t: number) => React.ReactNode};
const C = (id: string, x: number, s: number, pose: never | string, expr: string, halo: string, k = 0) =>
  <LitCharacter id={id} x={x} y={HZ} scale={s} pose={pose as never} expression={expr as never} outfit="homewear" haloColor={halo} propK={k} />;
export const STILLS: Still[] = [
  {name: 'HOOK 1 · sudut kamar + stop kontak', frame: 10, tone: TONES.outlet[0], focus: [600, 980, 460, 560], spot: '#FF8FBE', world: (t) => (
    <g><PlaceOutletCorner tone={TONES.outlet[0]} t={t} /><Texture tone={TONES.outlet[0]} t={t} /><Reflect floor={HZ} op={0.25} depth={300}>{C('s1', 470, 1.15, 'unplugging_charger', 'determined', '#FF8FBE', 0.3)}</Reflect></g>)},
  {name: 'HOOK 2 · nakas + kotak pengunci', frame: 30, tone: TONES.nakas[0], focus: [600, 940, 460, 560], spot: '#FFB648', world: (t) => (
    <g><PlaceLockNakas tone={TONES.nakas[0]} t={t} /><Reflect floor={HZ} op={0.25} depth={300}>{C('s2', 430, 1.05, 'locking_phone_box', 'determined', '#FFB648', 0.6)}</Reflect></g>)},
  {name: 'HOOK 3 · wastafel + cermin', frame: 60, tone: TONES.sink[0], focus: [540, 820, 460, 600], spot: '#E8FFFF', world: (t) => (
    <g><PlaceSinkMirror tone={TONES.sink[0]} t={t} fog={0.15} reflection={<g transform="translate(0,560) scale(-1.1,1.1)"><Character id="mr" x={0} y={0} pose="washing_face_looking_up" expression="refreshed" outfit="homewear" noProps noShadow /></g>} />
      <Reflect floor={HZ} op={0.3} depth={300}>{C('s3', 540, 1.0, 'washing_face_looking_up', 'refreshed', '#9FE8DD')}</Reflect></g>)},
  {name: 'HOOK 4 · jendela kamar pagi', frame: 95, tone: TONES.window[0], focus: [540, 860, 520, 640], spot: '#FFF1C8', world: (t) => (
    <g><PlaceMorningWindow tone={TONES.window[0]} t={t} /><Reflect floor={HZ} op={0.3} depth={300}>{C('s4', 540, 0.95, 'throwing_curtains_open', 'hopeful', '#FFE7A6', 0.85)}</Reflect>
      <g transform="translate(680,520) scale(0.7)"><MorningFlare t={t} k={0.8} /></g></g>)},
  {name: 'ONE SHOT · meja belajar malam (awal, kuning hangat)', frame: 150, tone: TONES.study[0], focus: [540, 900, 520, 640], spot: '#FFD27A', world: (t) => (
    <g><PlaceStudyDesk tone={TONES.study[0]} t={t} />
      <g transform="translate(860,640) scale(0.55)"><DayPlanBoard t={t} k={0.5} /></g>
      <Reflect floor={HZ} op={0.22} depth={300}>{C('s5', 560, 0.95, 'writing_in_notebook', 'focused', '#FFD27A', 0.5)}</Reflect>
      <g transform="translate(830,1010) scale(0.32)"><StopwatchTd t={t} t0={100} /></g>
      <g transform="translate(220,1020) scale(0.3)"><WaterGlass t={t} /></g></g>)},
  {name: 'BEAT 6-7 · studio gelap (ungu-teal)', frame: 215, tone: TONES.studio[0], focus: [600, 900, 520, 640], spot: '#6FE0D0', world: (t) => (
    <g><PlaceDarkStudio tone={TONES.studio[0]} t={t} /><Reflect floor={HZ} op={0.32} depth={360}>{C('s6', 430, 0.98, 'opening_laptop_reveal', 'confident', '#6FE0D0', 0.9)}</Reflect></g>)},
  {name: 'BEAT 8-10 · ruang tamu pagi (amber-hijau)', frame: 320, tone: TONES.living[0], focus: [540, 900, 520, 640], spot: '#FFF4D0', world: (t) => (
    <g><PlaceSunnyLiving tone={TONES.living[0]} t={t} /><Reflect floor={HZ} op={0.3} depth={360}>{C('s7', 540, 1.0, 'holding_phone_scrolling_product', 'excited', '#FFB648')}</Reflect></g>)},
  {name: 'BEAT 10 · CTA link di bio (frame ditahan)', frame: 455, tone: TONES.living[2], focus: [540, 880, 520, 660], spot: '#FFE7A6', world: (t) => (
    <g><PlaceSunnyLiving tone={TONES.living[2]} t={t} /><Reflect floor={HZ} op={0.3} depth={360}>{C('s8', 330, 0.95, 'tapping_bio_link', 'confident', '#FFB648', 0.5)}</Reflect>
      <g transform="translate(730,820) scale(0.9)"><SocialMockup t={t} k={0.6} /></g></g>)},
];

export const PlaceStills: React.FC = () => {
  const i = useCurrentFrame();
  const s = STILLS[Math.min(i, STILLS.length - 1)];
  const t = s.frame;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>{s.world(t)}</svg>
      <FocusLight cx={s.focus[0]} cy={s.focus[1]} rx={s.focus[2]} ry={s.focus[3]} dim={0.5} color={s.spot} />
      <Vignette strength={0.55} />
      <Grain opacity={0.05} />
      <EdgeShade />
      <Overlay f={t} keyPos={() => [540, 1300]} />
    </AbsoluteFill>
  );
};
