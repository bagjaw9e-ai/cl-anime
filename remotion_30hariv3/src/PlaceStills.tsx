// 1 STILL PER TEMPAT (1080x1920, frame = indeks tempat): dunia lewat engine asli (SectionWorld + kamera + tone) + overlay di frame contoh
// bagian itu → cek framing panggung (pita tengah), zona ilustrasi y 480-1300, baterai/subtitle/tracker tidak menabrak.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {SectionDef, SectionWorld} from './scenes/engine';
import {ill, man} from './characterTrack';
import {PLACE_TH, PlaceKos, PlaceTh, TONES_TH} from './places/Stages';
import {Overlay} from './components/Overlay';
import {StageChip} from './components/StageChip';
import {beatF} from './timeline';
import {CeilingFanTh, FloodlightRowTh, HoopPoleTh, NightstandTh, SandFootprintsTh, SpotlightTh, WardrobeTh, WasherTh} from './illustrations/thIll';
import {LinkBioChip, NormalCard, UninstallMock} from './assets/thCards';
import {HZ} from './places/Places';

const K = (v: number) => () => v;
const chip = (text: string, x = 540, y = 520) => ill(`chip${text}`, 0, 9999, x, y, 1.15, (t) => <StageChip x={0} y={0} text={text} t={t + 40} />, {enter: 'none', reflect: false, layer: 4});
type PS = {place: PlaceTh; label: string; cam: [number, number, number]; els: SectionDef['els']; of: number; placeFn?: SectionDef['place']};
export const STILLS: PS[] = [
  {place: 'hookJar', label: 'HOOK 1 · meja kamar + toples otak', cam: [540, 900, 1.05], of: beatF(1, 20), els: [man('m', 0, 9999, 400, 'staring_at_brain_jar', 'curious')]},
  {place: 'hookCorner', label: 'HOOK 2 · pojok kamar + tong sampah', cam: [560, 900, 1.05], of: beatF(2, 20), els: [man('m', 0, 9999, 380, 'tossing_tissue_box_in_bin', 'determined', {k: K(0.72)})]},
  {place: 'hookStudy', label: 'HOOK 3 · meja belajar + HP', cam: [560, 890, 1], of: beatF(3, 10), els: [man('m', 0, 9999, 330, 'tapping_uninstall', 'determined'),
    ill('ph', 0, 9999, 780, 860, 0.72, (t) => <UninstallMock t={t} k={0.75} />, {enter: 'none'})]},
  {place: 'hookWall', label: 'HOOK 4 · dinding kamar + whiteboard', cam: [520, 880, 1.05], of: beatF(4, 30), els: [man('m', 0, 9999, 640, 'writing_on_mini_whiteboard', 'determined', {k: K(0.8)})]},
  {place: 'kosNight', label: 'HARI 1-3 · kamar kos malam', cam: [560, 880, 0.88], of: beatF(5, 30), els: [chip('MALAM KE-1', 560, 480),
    man('m', 0, 9999, 280, 'kicking_off_blanket_sweaty', 'sweaty_restless', {k: K(0.55)}), ill('fan', 0, 9999, 280, 440, 0.8, (t) => <CeilingFanTh t={t} rod={80} />, {enter: 'none', reflect: false}),
    ill('ns', 0, 9999, 820, HZ, 0.9, (t) => <NightstandTh t={t} />, {enter: 'none', reflect: true})]},
  {place: 'kosNight', label: 'HARI 1-3 · kos (lemari, zoom-in tone 2)', cam: [900, 900, 1.0], of: beatF(12, 10), els: [
    man('m', 0, 9999, 740, 'leaning_on_shaking_wardrobe', 'sweaty_restless'), ill('wd', 0, 9999, 1000, HZ, 0.95, (t) => <WardrobeTh t={t} shake={1} leak={1} />, {enter: 'none', reflect: true, layer: 0})]},
  {place: 'court', label: 'HARI 7 · lapangan basket malam (basah)', cam: [540, 860, 0.9], of: beatF(13, 40), els: [
    ill('fl', 0, 9999, 540, 470, 0.95, (t) => <FloodlightRowTh t={t} k={1} />, {enter: 'none', reflect: false, layer: 0}),
    man('m', 0, 9999, 420, 'dribbling_basketball', 'excited', {outfit: 'jacket30'}), ill('hp', 0, 9999, 860, HZ, 0.8, (t) => <HoopPoleTh t={t} hot={0.4} />, {enter: 'none', reflect: true, layer: 0})]},
  {place: 'laundry', label: 'MINGGU 2 · laundry koin malam', cam: [560, 880, 0.95], of: beatF(19, 10), els: [chip('MINGGU KE-2', 560, 500),
    man('m', 0, 9999, 340, 'slumped_on_laundry_chair', 'sleepy'), ill('w', 0, 9999, 800, HZ, 1.05, (t) => <WasherTh t={t} glow />, {enter: 'none', reflect: true, layer: 0})]},
  {place: 'cta', label: 'CTA · panggung gelap + spotlight amber', cam: [540, 880, 1], of: beatF(29, 45), els: [
    ill('sp', 0, 9999, 540, 340, 1, (t) => <SpotlightTh t={t} h={910} w={620} />, {enter: 'none', reflect: false, layer: 0}),
    man('m', 0, 9999, 540, 'holding_glowing_card_spotlight', 'confident', {halo: '#FFB23F'}), ill('lk', 0, 9999, 540, 560, 0.85, (t) => <LinkBioChip t={t} k={1} />, {enter: 'none', reflect: false})]},
  {place: 'rooftop', label: 'MINGGU 3-4 · rooftop garden pagi', cam: [560, 880, 0.95], of: beatF(30, 20), els: [chip('MINGGU KE-3', 560, 490),
    man('m', 0, 9999, 380, 'watering_plants', 'peaceful', {outfit: 'jacket30', halo: '#E6D27A'})]},
  {place: 'beach', label: '66 HARI · pantai pagi (pasir basah)', cam: [560, 880, 0.95], of: beatF(38, 40), els: [
    man('m', 0, 9999, 300, 'walking_barefoot_sand', 'determined', {outfit: 'bare30', halo: '#FFE7A6'}),
    ill('fp', 0, 9999, 720, HZ + 60, 0.55, (t) => <SandFootprintsTh t={t} k={1} />, {enter: 'none', reflect: false, layer: 0})]},
  {place: 'kosMorning', label: '66 HARI · callback kamar kos pagi, rapi', cam: [520, 880, 0.92], of: beatF(41, 30), placeFn: (tone, f) => <PlaceKos tone={tone} t={f} morning bed={false} />, els: [
    man('m', 0, 9999, 120, 'stripping_bedsheet_calm', 'calm', {halo: '#FFE7A6'}), ill('nc', 0, 9999, 820, 760, 0.62, (t) => <NormalCard t={t} k={1} />, {enter: 'none', reflect: false})]},
];

export const PlaceStills: React.FC = () => {
  const i = useCurrentFrame();
  const S = STILLS[Math.min(i, STILLS.length - 1)];
  const P = PLACE_TH[S.place];
  const sec: SectionDef = {id: S.place, from: 0, to: 9999, tones: TONES_TH[S.place], cams: [{f: 0, x: S.cam[0], y: S.cam[1], z: S.cam[2]}], els: S.els,
    place: S.placeFn ?? ((tone, f) => <P tone={tone} t={f} />)};
  return (
    <AbsoluteFill style={{background: '#05060A'}}>
      <SectionWorld s={sec} f={60} blur={false} />
      <Overlay f={S.of} />
    </AbsoluteFill>
  );
};
