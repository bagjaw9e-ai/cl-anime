// ILLUSTRATION SHEET video "suami emosian": semua ilustrasi BARU (non-kartu/mockup) per beat, glow + halo + partikel naik ala ref-1.
// Tile berlabel ganda = keadaan awal vs akhir aksi (k) supaya animasinya terbaca dari still.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Stage} from './Stage';
import {Halo, Rise} from './components/Lit';
import {AcUnit, AlbumCountdown, ArmWrestle, DarkHallway, Door3, GasStove, InterrogationLamp, LockedBathroom, PendantLamp, RecoveryBar, ReverseArrow,
  Seismograph, VaseShelf, VendingMachine} from './illustrations/emIll';

export const ILL_W = 2400;
export const ILL_H = 3370;
const TW = 773, TH = 590;
type Tile = {label: string; halo: string; el: (t: number) => React.ReactNode; warm?: number};
const TILES: Tile[] = [
  {label: 'B4 · AlbumCountdown — album nikah + hitung mundur 10:00 turun (one shot)', halo: '#FFB648', warm: 0.8, el: (t) => (
    <g><g transform="translate(386,120) scale(0.5)"><PendantLamp t={t} len={200} /></g><g transform="translate(386,370) scale(0.85)"><AlbumCountdown t={t} secs={600 - t} hot={0.5} /></g></g>)},
  {label: 'B12 · Seismograph AMIGDALA — jarum liar, kertas penuh coretan', halo: '#FF5A4A', warm: 0.6, el: (t) => (
    <g transform="translate(386,280) scale(0.85)"><Seismograph t={t} k={0.9} /></g>)},
  {label: 'B14 · GasStove — kenop diputar, api langsung menyembur besar', halo: '#FF8A2A', warm: 0.7, el: (t) => (
    <g transform="translate(386,330) scale(0.95)"><GasStove t={t} k={0.9} /></g>)},
  {label: 'B19 · VaseShelf — vas goyah di rak (k 0,15)', halo: '#7FB0E8', warm: 0.5, el: (t) => (
    <g transform="translate(386,160) scale(0.82)"><VaseShelf t={t} k={0.15} floor={420} /></g>)},
  {label: 'B19 · VaseShelf — vas pecah berserakan di lantai (k 0,7)', halo: '#FF4A4A', warm: 0.5, el: (t) => (
    <g transform="translate(386,160) scale(0.82)"><VaseShelf t={t} k={0.7} floor={420} /></g>)},
  {label: 'B20 · PendantLamp berkedip + DarkHallway (dolly ke kamar)', halo: '#6FA8FF', el: (t) => (
    <g><g transform="translate(386,330) scale(0.62)"><DarkHallway t={t} /></g><g transform="translate(160,80) scale(0.6)"><PendantLamp t={t} flicker={1} len={120} /></g></g>)},
  {label: 'B25 · VendingMachine — 1× pencet, HP 18+ (sensor) jatuh ke laci', halo: '#FF4F9A', el: (t) => (
    <g transform="translate(386,280) scale(0.66)"><VendingMachine t={t} k={1} /></g>)},
  {label: 'B27 · AcUnit — suhu 16°, hembusan dingin + kristal es', halo: '#6FD0FF', el: (t) => (
    <g transform="translate(386,190) scale(0.95)"><AcUnit t={t} temp={16} /></g>)},
  {label: 'B31 · LockedBathroom — siluet menunduk ke HP di balik kaca buram + kipas exhaust', halo: '#9FC8FF', el: (t) => (
    <g transform="translate(386,350) scale(0.5)"><LockedBathroom t={t} /></g>)},
  {label: 'B36 · RecoveryBar — bar PEMULIHAN amber terisi + saraf tersambung', halo: '#FFB23F', warm: 0.8, el: (t) => (
    <g transform="translate(386,290) scale(0.95)"><RecoveryBar t={t} k={0.68} /></g>)},
  {label: 'B37 · Door3 — lampu lorong padam satu-satu, pintu "3" bercahaya ungu', halo: '#B86AF0', el: (t) => (
    <g transform="translate(386,330) scale(0.82)"><Door3 t={t} k={0.6} /></g>)},
  {label: 'B40 · ArmWrestle — NAFSU menjatuhkan EMPATI + SETIA (k 0,85)', halo: '#FF3A5A', warm: 0.3, el: (t) => (
    <g transform="translate(386,350) scale(0.82)"><ArmWrestle t={t} k={0.85} /></g>)},
  {label: 'B49 · ReverseArrow — panah memutar balik dari suami ke istri', halo: '#FF3A5A', el: (t) => (
    <g transform="translate(386,330) scale(0.95)"><ReverseArrow t={t} k={1} /></g>)},
  {label: 'B50 · InterrogationLamp + label "TERLALU CURIGA" ditempel', halo: '#FFF0B0', el: (t) => (
    <g transform="translate(330,300) scale(0.6)"><InterrogationLamp t={t} k={1} /></g>)},
];

export const IllustrationSheet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={ILL_W} height={ILL_H}>
        <text x={30} y={56} fontFamily="Poppins" fontWeight={800} fontSize={34} fill="#F2EEE6">ILUSTRASI BARU video "suami emosian" · glow + halo + partikel naik ala ref-1 · semua bergerak · 18+ = mosaik + sensor</text>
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
