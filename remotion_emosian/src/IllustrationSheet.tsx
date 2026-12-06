// ILLUSTRATION SHEET video promo "Stop PMO": semua ilustrasi BARU (non-kartu) per beat, glow + halo + partikel naik ala ref-1.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Stage} from './Stage';
import {Character} from './components/Character';
import {Halo, Rise} from './components/Lit';
import {BathMirror, DayPlanBoard, MorningFlare, ProgressNotebook, SecretLaptop, StopwatchTd, TimeLockScene, UnplugCloseUp, WaterGlass} from './illustrations/promoIll';

export const ILL_W = 2400;
export const ILL_H = 2060;
const TW = 773, TH = 590;
type Tile = {label: string; halo: string; el: (t: number) => React.ReactNode; warm?: number};
const TILES: Tile[] = [
  {label: 'B1 · UnplugCloseUp — charger dicabut, HP 18+ mati (layar menyusut jadi garis)', halo: '#FF8FBE', warm: 0.4, el: (t) => (
    <g transform="translate(386,300) scale(0.85)"><UnplugCloseUp t={t} k={0.45 + 0.1 * Math.sin(t * 0.05)} /></g>)},
  {label: 'B2 · TimeLockScene — HP masuk kotak, tutup dikunci, timer 02:00:00 jalan', halo: '#3FD67A', el: (t) => (
    <g transform="translate(386,340) scale(0.95)"><TimeLockScene t={t} k={0.8} /></g>)},
  {label: 'B3 · BathMirror — embun hilang, pantulan wajah segar (karakter dicerminkan)', halo: '#9FE8DD', el: (t) => (
    <g transform="translate(386,295) scale(0.8)">
      <BathMirror t={t} fog={0.3}><g transform="translate(0,560) scale(-1.25,1.25)"><Character id="mir" x={0} y={0} pose="washing_face_looking_up" expression="refreshed" outfit="homewear" noProps noShadow /></g></BathMirror>
    </g>)},
  {label: 'B4 · MorningFlare — cahaya pagi + sinar berputar + lens flare + debu cahaya', halo: '#FFE7A6', warm: 0.7, el: (t) => (
    <g transform="translate(330,250) scale(0.85)"><MorningFlare t={t} k={1} /></g>)},
  {label: 'B5 · DayPlanBoard — papan rencana harian, kotak hari dicentang satu-satu', halo: '#3FD67A', el: (t) => (
    <g transform="translate(386,300) scale(1.0)"><DayPlanBoard t={t} k={0.62} /></g>)},
  {label: 'B5 · StopwatchTd + WaterGlass (aset meja belajar)', halo: '#FFB648', warm: 0.5, el: (t) => (
    <g><g transform="translate(250,300) scale(0.95)"><StopwatchTd t={t} run={1} t0={0} /></g><g transform="translate(580,320) scale(1.0)"><WaterGlass t={t} /></g></g>)},
  {label: 'B5 · ProgressNotebook — grafik progres naik pelan (target akhir zoom one shot)', halo: '#1F9E8A', el: (t) => (
    <g transform="translate(386,300) scale(1.15)"><ProgressNotebook t={t} k={0.85} /></g>)},
  {label: 'B6 · SecretLaptop — folder RAHASIA diekstrak, file melompat keluar & berjejer rapi', halo: '#6FE0D0', el: (t) => (
    <g transform="translate(386,300) scale(1.0)"><SecretLaptop t={t} k={0.92} /></g>)},
  {label: 'B6 · SecretLaptop di tengah ekstrak (file masih melompat)', halo: '#B98BFF', el: (t) => (
    <g transform="translate(386,300) scale(1.0)"><SecretLaptop t={t} k={0.5} /></g>)},
];

export const IllustrationSheet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={ILL_W} height={ILL_H}>
        <text x={30} y={56} fontFamily="Poppins" fontWeight={800} fontSize={34} fill="#F2EEE6">ILUSTRASI BARU video promo "Stop PMO" — glow + halo + partikel naik ala ref-1 · semua bergerak · 18+ = buram + sensor + tag</text>
        {TILES.map((tl, i) => {
          const col = i % 3, row = Math.floor(i / 3), X = 20 + col * (TW + 16), Y = 90 + row * (TH + 60);
          return (
            <Stage key={i} x={X} y={Y} w={TW} h={TH} floor={TH - 40} warm={tl.warm ?? 0} label={tl.label}>
              <Halo x={TW / 2} y={TH / 2} rx={360} ry={300} color={tl.halo} op={0.22} />
              <Rise x={TW / 2} y={TH - 60} w={420} h={380} n={7} color={tl.halo} seed={i * 3 + 1} op={0.7} t={f + i * 9} />
              {tl.el(f + i * 13)}
            </Stage>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
