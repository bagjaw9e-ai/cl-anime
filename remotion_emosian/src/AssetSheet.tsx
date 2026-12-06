// ASSET SHEET video "suami emosian": semua KARTU / MOCKUP / PROPS BARU gaya ref-2 (bingkai PinCard: pin + sudut terlipat + tab teal,
// miring, bayangan lembut, mengambang) + props aksi yang dipakai karakter.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Stage} from './Stage';
import {Halo} from './components/Lit';
import {AlasanCard, AmygdalaAlarmCard, BillsSpread, BioChip, CupSizes, D2Padlock, EegMonitor, HiddenPhoneCloseUp, JoystickBrain, NightCounter, PfcScanCard,
  PhoneMock, ScoreboardEm, TemperSlider} from './assets/emCards';
import {AcRemote, Bouquet, ExcuseScroll, FrostedDoor, PlasticChair, RecoveryForm, RemoteTV, SmileMask, YellBurst} from './components/EmosiProps';
import {BillsNotebook, HouseDoor, VacationAlbum} from './components/FemaleCharacterNoHijab';

export const AS_W = 2400;
export const AS_H = 5300;
const TW = 773, TH = 680;
type Tile = {label: string; el: (t: number) => React.ReactNode; halo?: string; warm?: number};
const TILES: Tile[] = [
  {label: 'B5 · AlasanCard "ALASAN #1" ditempel di dinding (bingkai PinCard BARU)', halo: '#2FD8C4', warm: 0.6, el: (t) => <g transform="translate(386,330)"><AlasanCard t={t} n={1} /></g>},
  {label: 'B6 · PhoneMock peta: panah muter-muter + KEHILANGAN SINYAL', halo: '#4FB0FF', el: (t) => <g transform="translate(386,330) scale(0.95)"><PhoneMock t={t} mode="map" /></g>},
  {label: 'B7 · NightCounter "MALAM KE-" 1 → 365 + HP 18+ (sensor)', halo: '#FF4F9A', el: (t) => <g transform="translate(400,330) scale(0.95)"><NightCounter t={t} k={0.75} /></g>},
  {label: 'B8 · PfcScanCard — PFC terkikis amplas', halo: '#FF6A5A', el: (t) => <g transform="translate(386,330) scale(0.95)"><PfcScanCard t={t} k={0.6} /></g>},
  {label: 'B9 · EegMonitor — kanal FRONTAL makin datar', halo: '#5AE8A0', el: (t) => <g transform="translate(386,330) scale(0.95)"><EegMonitor t={t} k={0.85} /></g>},
  {label: 'B10 · ScoreboardEm NALAR 0 – NAFSU (terus naik)', halo: '#FF3A3A', el: (t) => <g transform="translate(386,320) scale(0.95)"><ScoreboardEm t={t} k={0.55} /></g>},
  {label: 'B11 · AmygdalaAlarmCard — amigdala = tombol alarm merah', halo: '#FF3A3A', el: (t) => <g transform="translate(386,330) scale(0.95)"><AmygdalaAlarmCard t={t} k={1} /></g>},
  {label: 'B13 · TemperSlider WATAK: SABAR → TEMPERAMENTAL', halo: '#E8343E', warm: 0.6, el: (t) => <g transform="translate(386,330) scale(0.95)"><TemperSlider t={t} k={0.95} /></g>},
  {label: 'B17 · BillsSpread tagihan dijejer + BillsNotebook istri', halo: '#FFB23F', warm: 0.6, el: (t) => (
    <g><g transform="translate(386,260) scale(0.85)"><BillsSpread t={t} k={1} /></g><g transform="translate(386,540) scale(0.9)"><BillsNotebook t={t} /></g></g>)},
  {label: 'B21 · CupSizes S → M → L → XL (dosis makin besar, rasa sama)', halo: '#FF6FD0', el: (t) => <g transform="translate(386,330) scale(0.92)"><CupSizes t={t} k={1} /></g>},
  {label: 'B22 · PhoneMock tombol "+" DOPAMIN ditekan berkali-kali', halo: '#FF6FD0', el: (t) => <g transform="translate(386,330) scale(0.95)"><PhoneMock t={t} mode="plus" /></g>},
  {label: 'B23 · D2Padlock — kunci DOPAMIN tidak pas, macet', halo: '#FFB23F', el: (t) => <g transform="translate(386,330) scale(0.95)"><D2Padlock t={t} k={0.8} /></g>},
  {label: 'B24 · VacationAlbum (istri) + B29 PhoneMock pesan "Ibu masuk RS"', halo: '#9FC8FF', el: (t) => (
    <g><g transform="translate(250,340) scale(0.95)"><VacationAlbum t={t} /></g><g transform="translate(600,340) scale(0.6)"><PhoneMock t={t} mode="msg" /></g></g>)},
  {label: 'B35 · BioChip "LINK DI BIO" amber', halo: '#FFB23F', warm: 0.9, el: (t) => <g transform="translate(386,330) scale(1.2)"><BioChip t={t} k={1} /></g>},
  {label: 'B38 · HiddenPhoneCloseUp + SmileMask (topeng senyum)', halo: '#FF4F9A', el: (t) => (
    <g><g transform="translate(250,340) scale(0.8)"><HiddenPhoneCloseUp t={t} /></g><g transform="translate(570,330) scale(1.3)"><SmileMask t={t} /></g></g>)},
  {label: 'B39 · JoystickBrain — midbrain & limbik merebut joystick dari PFC', halo: '#FF3A3A', el: (t) => <g transform="translate(386,330) scale(0.95)"><JoystickBrain t={t} k={0.8} /></g>},
  {label: 'B45 · PhoneMock "Kalkulator" → brankas berisi folder sensor (k 0,2 | 0,8)', halo: '#FF9F1C', el: (t) => (
    <g><g transform="translate(230,340) scale(0.8)"><PhoneMock t={t} mode="vault" k={0.2} tilt={-4} /></g><g transform="translate(560,340) scale(0.8)"><PhoneMock t={t} mode="vault" k={0.8} /></g></g>)},
  {label: 'B46 · PhoneMock layar kunci berlapis: pola + PIN + Face ID → SALAH', halo: '#4FB0FF', el: (t) => <g transform="translate(386,330) scale(0.95)"><PhoneMock t={t} mode="lock" /></g>},
  {label: 'PROPS · RemoteTV · AcRemote 16° · PlasticChair · RecoveryForm sobek', halo: '#9FB4E0', el: (t) => (
    <g><g transform="translate(110,330) rotate(-20) scale(1.6)"><RemoteTV /></g><g transform="translate(240,330) rotate(10) scale(1.5)"><AcRemote t={t} temp={16} /></g>
      <g transform="translate(420,470) scale(1.1)"><PlasticChair /></g><g transform="translate(640,320) scale(0.9)"><RecoveryForm t={t} tear={0.8} /></g></g>)},
  {label: 'PROPS · ExcuseScroll · Bouquet · YellBurst (gelembung kosong bergerigi)', halo: '#FFE45A', el: (t) => (
    <g><g transform="translate(150,90)"><ExcuseScroll t={t} len={500} /></g><g transform="translate(360,420) scale(1.5)"><Bouquet t={t} /></g><g transform="translate(600,330) scale(1.1)"><YellBurst t={t} /></g></g>)},
  {label: 'PROPS · FrostedDoor + stiker "JANGAN GANGGU" · HouseDoor PANTI REHAB dicoret', halo: '#9FC8FF', el: (t) => (
    <g><g transform="translate(70,640) scale(0.75)"><FrostedDoor t={t} w={300} h={800} sign={1} /></g><g transform="translate(420,640) scale(0.8)"><HouseDoor t={t} cross={1} /></g></g>)},
];

export const AssetSheet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={AS_W} height={AS_H}>
        <text x={30} y={56} fontFamily="Poppins" fontWeight={800} fontSize={34} fill="#F2EEE6">ASET BARU video "suami emosian" · kartu PinCard (pin + sudut terlipat + tab teal) · mockup HP · props · semua bergerak</text>
        {TILES.map((tl, i) => {
          const col = i % 3, row = Math.floor(i / 3), X = 20 + col * (TW + 16), Y = 90 + row * (TH + 60);
          return (
            <Stage key={i} x={X} y={Y} w={TW} h={TH} floor={TH - 40} warm={tl.warm ?? 0} label={tl.label}>
              <Halo x={TW / 2} y={TH / 2} rx={380} ry={330} color={tl.halo ?? '#9FB4E0'} op={0.2} />
              {tl.el(f + i * 13)}
            </Stage>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
