// 1 STILL PER TEMPAT (1080x1920) video "suami emosian": tempat + subjek di tengah (lighting fokus) + overlay baterai / subtitle /
// poin penting / teks fase pada frame nyata — cek reflection, kontras, posisi tengah, layout.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {LitCharacter, Reflect} from './components/Lit';
import {LitWife} from './components/FemaleCharacterNoHijab';
import {Grain, Vignette} from './components/Bg';
import {Overlay} from './components/UI';
import {EdgeShade, FocusLight} from './screenFx';
import {HZ, PTone, Texture} from './places/Places';
import {PlaceBedroomEm, PlaceCarport, PlaceDarkCorner, PlaceDining, PlaceFamilyEm, PlaceKitchen, PlaceLiving, PlaceRehab, TONES_EM} from './places/PlacesEm';
import {AlbumCountdown, PendantLamp, VaseShelf} from './illustrations/emIll';
import {BioChip} from './assets/emCards';

export type Still = {name: string; frame: number; tone: PTone; focus: [number, number, number, number]; spot: string; world: (t: number) => React.ReactNode};
type MP = Parameters<typeof LitCharacter>[0];
const M = (id: string, x: number, s: number, pose: MP['pose'], expr: MP['expression'], halo: string, k = 0, y = HZ) =>
  <LitCharacter id={id} x={x} y={y} scale={s} pose={pose} expression={expr} outfit="tee" haloColor={halo} propK={k} />;
// meja makan (depan karakter duduk): taplak + kaki
const Table: React.FC<{x: number; w: number; top: number}> = ({x, w, top}) => (
  <g>
    <rect x={x - w / 2} y={top} width={w} height={26} rx={8} fill="#6A4A30" />
    <path d={`M ${x - w / 2 + 30} ${top + 26} L ${x - w / 2 + 50} ${HZ} M ${x + w / 2 - 30} ${top + 26} L ${x + w / 2 - 50} ${HZ}`} stroke="#4A3020" strokeWidth={22} />
    <path d={`M ${x - w * 0.3} ${top} L ${x + w * 0.3} ${top} L ${x + w * 0.26} ${top + 90} L ${x - w * 0.26} ${top + 90} Z`} fill="#E8DCC8" opacity={0.85} />
  </g>
);

export const STILLS: Still[] = [
  {name: 'HOOK 1 · ruang tamu', frame: 24, tone: TONES_EM.living[0], focus: [520, 900, 500, 600], spot: '#FFC27A', world: (t) => (
    <g><PlaceLiving tone={TONES_EM.living[0]} t={t} />
      <Reflect floor={HZ} op={0.22} depth={300}>
        <LitWife id="w1" x={880} y={HZ - 30} scale={0.78} pose="shrinking_against_wall" expression="scared" haloColor="#FFB648" />
        {M('m1', 560, 1.02, 'throwing_remote_at_sofa', 'angry', '#9FB4E0', 0.72)}
      </Reflect></g>)},
  {name: 'HOOK 2 · carport malam', frame: 54, tone: TONES_EM.carport[0], focus: [600, 900, 520, 620], spot: '#FFB648', world: (t) => (
    <g><PlaceCarport tone={TONES_EM.carport[0]} t={t} /><Texture tone={TONES_EM.carport[0]} t={t} />
      <Reflect floor={HZ} op={0.38} depth={380}>{M('m2', 360, 0.98, 'slamming_car_door', 'explosive', '#FFB648', 0.7)}</Reflect></g>)},
  {name: 'HOOK 3 · sudut kamar gelap', frame: 100, tone: TONES_EM.corner[0], focus: [540, 960, 460, 560], spot: '#FF6FB0', world: (t) => (
    <g><PlaceDarkCorner tone={TONES_EM.corner[0]} t={t} />
      <Reflect floor={HZ} op={0.3} depth={300}>{M('m3', 560, 1.15, 'hunched_in_dark_corner_phone', 'sneaky', '#FF6FB0')}</Reflect></g>)},
  {name: 'ONE SHOT · ruang makan malam (wide, kuning)', frame: 150, tone: TONES_EM.dining[0], focus: [540, 950, 520, 640], spot: '#FFD27A', world: (t) => (
    <g><PlaceDining tone={TONES_EM.dining[0]} t={t} />
      <g transform="translate(540,470) scale(0.9)"><PendantLamp t={t} len={300} /></g>
      <Reflect floor={HZ} op={0.22} depth={300}>
        {M('m4', 290, 0.9, 'sitting_across_silent', 'bored', '#FFD27A')}
        <LitWife id="w4" x={800} y={HZ} scale={0.9} pose="opening_bills_notebook" expression="worried" haloColor="#FFB648" noProps />
        <Table x={540} w={560} top={1060} />
      </Reflect>
      <g transform="translate(540,1010) scale(0.34)"><AlbumCountdown t={t} secs={600 - (t - 134) / 2} hot={0.3} /></g></g>)},
  {name: 'ALASAN 1 · ruang makan + dapur (oranye → merah)', frame: 1262, tone: TONES_EM.kitchen[1], focus: [520, 920, 520, 640], spot: '#FF6A3A', world: (t) => (
    <g><PlaceKitchen tone={TONES_EM.kitchen[1]} t={t} /><Texture tone={TONES_EM.kitchen[1]} t={t} />
      <g transform="translate(200,700) scale(0.8)"><VaseShelf t={t} k={0.7} floor={690} /></g>
      <Reflect floor={HZ} op={0.24} depth={300}>
        <LitWife id="w5" x={900} y={HZ} scale={0.85} pose="shrinking_against_wall" expression="scared" haloColor="#FFB648" />
        {M('m5', 560, 0.98, 'throwing_plastic_chair_to_floor', 'explosive', '#FFB648', 0.8)}
      </Reflect></g>)},
  {name: 'ALASAN 2 · kamar tidur (biru dingin)', frame: 2040, tone: TONES_EM.bedroom[1], focus: [520, 960, 500, 600], spot: '#8FB8FF', world: (t) => (
    <g><PlaceBedroomEm tone={TONES_EM.bedroom[1]} t={t} /><Texture tone={TONES_EM.bedroom[1]} t={t} />
      <Reflect floor={HZ} op={0.24} depth={300}>
        <LitWife id="w6" x={640} y={HZ - 30} scale={0.92} pose="hugging_from_behind_on_bed" expression="lonely" haloColor="#BFD8FF" noFurn part="body" />
        {M('m6', 480, 1.0, 'pulling_hand_away_on_bed', 'bored', '#9FB4E0', 1)}
        <LitWife id="w6a" x={640} y={HZ - 30} scale={0.92} pose="hugging_from_behind_on_bed" expression="lonely" haloColor="#BFD8FF" noFurn part="arms" halo={0} />
      </Reflect></g>)},
  {name: 'BUKAN PANTI REHAB · lorong (neon → amber)', frame: 2690, tone: TONES_EM.rehab[1], focus: [560, 900, 520, 620], spot: '#FFB23F', world: (t) => (
    <g><PlaceRehab tone={TONES_EM.rehab[1]} t={t} amber={0.85} />
      <Reflect floor={HZ} op={0.3} depth={340}>{M('m7', 380, 0.98, 'pressing_start_recovery_on_laptop', 'determined', '#FFB23F')}</Reflect>
      <g transform="translate(660,700)"><BioChip t={t} k={1} /></g></g>)},
  {name: 'ALASAN 3 · ruang keluarga (ungu-magenta)', frame: 3330, tone: TONES_EM.family[0], focus: [540, 940, 520, 620], spot: '#E86AD8', world: (t) => (
    <g><PlaceFamilyEm tone={TONES_EM.family[0]} t={t} />
      <Reflect floor={HZ} op={0.3} depth={340}>
        {M('m8', 330, 1.0, 'cold_stare_hands_in_pockets', 'cold', '#C89AF0')}
        <LitWife id="w8" x={760} y={HZ} scale={0.95} pose="hugging_self_uncomfortable" expression="uncomfortable" haloColor="#FFB0E0" />
      </Reflect></g>)},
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
      <Overlay f={t} keyPos={() => [540, 1330]} />
    </AbsoluteFill>
  );
};
