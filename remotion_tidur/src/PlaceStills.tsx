// 1 STILL PER TEMPAT (1080x1920): tempat + subjek di tengah (lighting fokus) + overlay baterai / subtitle / poin penting / teks fase
// pada frame nyata dari timeline — untuk cek reflection, kontras, posisi tengah, layout.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {LitCharacter, Reflect} from './components/Lit';
import {Grain, Vignette} from './components/Bg';
import {Overlay} from './components/UI';
import {EdgeShade, FocusLight} from './screenFx';
import {HZ, PlaceHighriseApt, PlaceBalcony, PlaceBedTop, PlaceBedroom, PlaceDeskClock, PlaceNightstand, PlaceStudy, TONES, Texture, PTone} from './places/Places';
import {IconCarousel, TwinBellClock} from './illustrations/hookIll';
import {ArmLampTd, BillStack} from './illustrations/fase2Ill';

export type Still = {name: string; frame: number; tone: PTone; focus: [number, number, number, number]; spot: string; world: (t: number) => React.ReactNode};
export const STILLS: Still[] = [
  {name: 'HOOK a · nakas samping kasur', frame: 14, tone: TONES.nightstand[0], focus: [640, 960, 460, 560], spot: '#FFB648', world: (t) => (
    <g><PlaceNightstand tone={TONES.nightstand[0]} t={t} /><Texture tone={TONES.nightstand[0]} t={t} />
      <Reflect floor={HZ} op={0.22} depth={300}><LitCharacter id="s1" x={430} y={HZ} scale={1.05} pose="reaching_for_tissue_box" expression="tempted" outfit="homewear" haloColor="#FFB648" /></Reflect></g>)},
  {name: 'HOOK b · kasur dari atas', frame: 44, tone: TONES.bedtop[0], focus: [540, 900, 480, 640], spot: '#FF8FBE', world: (t) => (
    <g><PlaceBedTop tone={TONES.bedtop[0]} t={t} />
      <LitCharacter id="s2" x={540} y={1260} scale={1.0} pose="phone_under_blanket" expression="hooked" outfit="homewear" haloColor="#FF8FBE" halo={0.6} phoneColor="#FF5FA2" /></g>)},
  {name: 'HOOK c · meja kaca + jam weker', frame: 70, tone: TONES.deskclock[0], focus: [540, 940, 420, 520], spot: '#FF8A5A', world: (t) => (
    <g><PlaceDeskClock tone={TONES.deskclock[0]} t={t} /><Reflect floor={1180} op={0.35} depth={260}><g transform="translate(540,960) scale(0.95)"><TwinBellClock t={t} minutes={58} /></g></Reflect></g>)},
  {name: 'ONE SHOT · kamar tidur malam (awal: kuning hangat)', frame: 110, tone: TONES.bedroom[0], focus: [540, 950, 520, 640], spot: '#FFD27A', world: (t) => (
    <g><PlaceBedroom tone={TONES.bedroom[0]} t={t} />
      <g transform="translate(540,560) scale(0.5)" opacity={0.55}><IconCarousel t={t} ang={t * 0.6} glow={0.6} /></g>
      <Reflect floor={HZ} op={0.2} depth={300}><LitCharacter id="s4" x={540} y={HZ} scale={0.95} pose="slumped_on_bed_phone_on_chest" expression="drowsy" outfit="homewear" haloColor="#FFD27A" /></Reflect></g>)},
  {name: 'FASE 1 · apartemen lantai atas, jendela kota, marmer', frame: 266, tone: TONES.apartment[0], focus: [540, 940, 520, 640], spot: '#C9B0FF', world: (t) => (
    <g><PlaceHighriseApt tone={TONES.apartment[0]} t={t} />
      <Reflect floor={HZ} op={0.3} depth={360}><LitCharacter id="s5" x={540} y={HZ} scale={0.95} pose="slumped_on_bed_phone_on_chest" expression="sated_blank" outfit="homewear" haloColor="#B98BFF" /></Reflect></g>)},
  {name: 'FASE 2 · ruang kerja rumah (tagihan, lampu meja)', frame: 1408, tone: TONES.study[0], focus: [600, 930, 520, 640], spot: '#FFB648', world: (t) => (
    <g><PlaceStudy tone={TONES.study[0]} t={t} />
      <Reflect floor={HZ} op={0.22} depth={300}>
        <g transform="translate(260,1010) scale(0.55)"><BillStack t={t} n={8} /></g>
        <g transform="translate(400,1010) scale(0.7)"><ArmLampTd t={t} on={1} /></g>
        <LitCharacter id="s6" x={700} y={HZ} scale={0.9} pose="rubbing_temples_stressed" expression="stressed" outfit="homewear" haloColor="#FFB648" />
      </Reflect></g>)},
  {name: 'FASE 3 · balkon habis hujan (malam)', frame: 2800, tone: TONES.balcony[0], focus: [600, 940, 520, 640], spot: '#9FD0FF', world: (t) => (
    <g><PlaceBalcony tone={TONES.balcony[0]} t={t} />
      <Reflect floor={HZ} op={0.38} depth={380}><LitCharacter id="s7" x={600} y={HZ} scale={0.95} pose="sitting_on_balcony_chair_scrolling" expression="hooked" outfit="homewear" haloColor="#6FB4FF" /></Reflect></g>)},
  {name: 'FASE 3 · balkon menjelang subuh (abu pucat)', frame: 3530, tone: TONES.balcony[3], focus: [600, 940, 520, 640], spot: '#FFE7C8', world: (t) => (
    <g><PlaceBalcony tone={TONES.balcony[3]} t={t} dawn={1} />
      <Reflect floor={HZ} op={0.32} depth={380}><LitCharacter id="s8" x={600} y={HZ} scale={0.95} pose="dozing_off_in_chair" expression="exhausted" outfit="homewear" haloColor="#FFE7C8" /></Reflect></g>)},
];

export const PlaceStills: React.FC = () => {
  const i = useCurrentFrame();
  const s = STILLS[Math.min(i, STILLS.length - 1)];
  const t = s.frame;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>{s.world(t)}</svg>
      <FocusLight cx={s.focus[0]} cy={s.focus[1]} rx={s.focus[2]} ry={s.focus[3]} dim={0.55} color={s.spot} />
      <Vignette strength={0.6} />
      <Grain opacity={0.05} />
      <EdgeShade />
      <Overlay f={t} />
    </AbsoluteFill>
  );
};
