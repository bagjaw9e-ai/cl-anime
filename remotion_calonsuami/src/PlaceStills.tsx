// 1 STILL PER TEMPAT (1080x1920, frame = indeks still): dunia lewat engine (SectionWorld + kamera + tone + pantulan) + overlay
// (teks fase, baterai, subtitle / poin penting) di frame contoh bagian itu → cek: full bleed TANPA vignette, pantulan, kontras subjek,
// subjek di tengah zona ilustrasi (x 140-940, y 440-1250), teks fase/baterai/subtitle tidak menabrak ilustrasi.
import React from 'react';
import {AbsoluteFill, Freeze, useCurrentFrame} from 'remotion';
import {SectionDef, SectionWorld} from './scenes/engine';
import {ill, man, setPiece, wife} from './characterTrack';
import {PLACE_CS, PlaceCs, PlaceKamarCs, PlaceLamaranCs, SHELF, SeserahanTableCs, TONES_CS} from './places/PlacesCs';
import {Overlay} from './components/Overlay';
import {beatF} from './timeline';
import {HZ} from './places/Places';
import {DiningTableCs, PatioTableCs} from './components/CalonProps';
import * as I from './illustrations/csIll';

const K = (v: number) => () => v;
type PS = {place: PlaceCs; label: string; cam: [number, number, number]; tone: number; els: SectionDef['els']; of: number; photo?: boolean; noTable?: boolean};
export const STILLS: PS[] = [
  {place: 'lamaran', label: 'ONE SHOT IN · ruang tamu lamaran sore (wide)', cam: [540, 860, 1], tone: 0, noTable: true, of: beatF(1, 30), els: [
    ill('gs', 0, 9999, 560, HZ - 10, 0.7, (t) => <I.GuestSilhouettesCs t={t} />, {enter: 'none', reflect: false, layer: 0}),
    setPiece('st', 0, 9999, () => <SeserahanTableCs tone={TONES_CS.lamaran[0]} />, 1, false),
    man('m', 0, 9999, 250, 'handing_over_seserahan', 'polite_fake', {outfit: 'batik', s: 0.8, halo: '#FFE0B0'}),
    wife('w', 0, 9999, 850, 'holding_wedding_ring_box', 'shy_happy', {outfit: 'kebaya', s: 0.8, halo: '#FFE0B0'})]},
  {place: 'lamaran', label: 'ONE SHOT IN · akhir zoom ±3x ke saku (merah gelap)', cam: [520, 1105, 3], tone: 4, of: beatF(2, -12), els: [
    man('m', 0, 9999, 540, 'phone_vibrating_in_pocket', 'polite_fake', {outfit: 'batik', s: 0.95, noFurn: true})]},
  {place: 'kamar', label: 'ONE SHOT OUT · kamar pasangan malam (wide)', cam: [540, 860, 1], tone: 0, of: beatF(2, 120), photo: true, els: [
    man('m', 0, 9999, 440, 'lying_in_bed_scrolling_one_hand', 'hooked', {noFurn: true, s: 0.95}),
    wife('w', 0, 9999, 620, 'lying_awake_facing_wall', 'hurt', {noFurn: true, s: 0.95, y: HZ + 40, layer: 2}),
    ill('bh', 0, 9999, 800, 800, 0.62, (t) => <I.BrainHugPhoneCs t={t} k={1} />, {enter: 'none', reflect: false, layer: 3})]},
  {place: 'stage', label: 'FASE 1 · kamar panggung samping (ungu gelap + glow kuning)', cam: [540, 860, 1], tone: 0, of: beatF(3, 30), els: [
    ill('lamp', 0, 9999, 540, 0, 1, (t) => <I.PendantLampCs t={t} swing={0.3} len={150} />, {enter: 'none', reflect: false, layer: 0}),
    man('m', 0, 9999, 430, 'laughing_on_bed_edge_with_wife', 'laughing', {noFurn: true}),
    wife('w', 0, 9999, 620, 'laughing_with_husband_on_bed', 'laughing', {noFurn: true}),
    ill('mt', 0, 9999, 820, 560, 0.9, (t) => <I.MonthTagCs t={t} n={1} />, {enter: 'none', reflect: false, layer: 3})]},
  {place: 'dapur', label: 'FASE 2 · ruang makan + dapur malam (oranye → merah)', cam: [540, 860, 1], tone: 0, of: beatF(10, 40), els: [
    setPiece('tb', 0, 9999, (t) => <g transform={`translate(470,${HZ})`}><DiningTableCs w={430} t={t} jump={0.6} /></g>, 2),
    man('m', 0, 9999, 260, 'fist_on_dining_table', 'angry', {k: K(0.62)}),
    wife('w', 0, 9999, 700, 'flinching_at_dining_table', 'scared'),
    ill('ib', 0, 9999, 380, 1000, 0.6, (t) => <I.ImpactBurstCs t={t} k={0.12} />, {enter: 'none', reflect: false, layer: 4})]},
  {place: 'teras', label: 'FASE 3 · teras belakang senja, lantai basah (teal-ungu)', cam: [540, 860, 1], tone: 0, of: beatF(16, 40), els: [
    man('m', 0, 9999, 330, 'nodding_without_listening', 'absent'),
    setPiece('pt', 0, 9999, () => <g transform={`translate(520,${HZ})`}><PatioTableCs top={-200} /></g>, 2),
    wife('w', 0, 9999, 720, 'sitting_beside_husband_talking', 'patient'),
    ill('bb', 0, 9999, 520, 720, 1, (t) => <I.BounceBubbleCs t={t} k={0.3} from={{x: 140, y: 0}} to={{x: -150, y: -20}} />, {enter: 'none', reflect: false, layer: 3})]},
  {place: 'keluarga', label: 'PENUTUP · ruang keluarga malam sepi (biru gelap + satu cahaya hangat)', cam: [560, 860, 1], tone: 0, of: beatF(22, 150), els: [
    ill('ef', 0, 9999, SHELF.x, SHELF.y, 0.78, (t) => <I.EmptyFramesCs t={t} />, {enter: 'none', reflect: false, layer: 0}),
    ill('fl', 0, 9999, 1010, HZ, 0.85, (t) => <I.FloorLampCs t={t} on={0.8} />, {enter: 'none', reflect: true, layer: 0}),
    wife('w', 0, 9999, 560, 'looking_at_empty_frame', 'sad', {s: 0.95, halo: '#FFC27A'})]},
];
// posisi contoh poin penting di still
const keyPos = () => ({x: 540, y: 480});

export const PlaceStills: React.FC = () => {
  const i = useCurrentFrame();
  const S = STILLS[Math.min(i, STILLS.length - 1)];
  const P = PLACE_CS[S.place];
  const sec: SectionDef = {id: S.place, from: 0, to: 9999, tones: TONES_CS[S.place], cams: [{f: 0, x: S.cam[0], y: S.cam[1], z: S.cam[2], tone: S.tone}], els: S.els,
    place: (tone, f) => S.noTable ? <PlaceLamaranCs tone={tone} t={f} table={false} /> : S.photo ? <PlaceKamarCs tone={tone} t={f} photo={<I.WeddingPhotoCs t={f} lit={0.8} />} /> : <P tone={tone} t={f} />};
  return (
    <AbsoluteFill style={{background: '#05060A'}}>
      <Freeze frame={60}><SectionWorld s={sec} f={60} blur={false} /></Freeze>
      <Freeze frame={S.of}><Overlay f={S.of} keyPos={keyPos} /></Freeze>
    </AbsoluteFill>
  );
};
export const N_STILLS = STILLS.length;
