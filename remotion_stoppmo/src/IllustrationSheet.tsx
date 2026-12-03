// ILLUSTRATION SHEET video "sebelum tidur": semua ilustrasi BARU (non-kartu) per beat, dengan glow ala ref-1 (halo + partikel naik).
// Kartu/mockup ala ref-2 menyusul di AssetSheet (langkah 5).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Stage} from './Stage';
import {Halo, Rise} from './components/Lit';
import {TissueBoxTd} from './components/TidurProps';
import {IconCarousel, TwinBellClock} from './illustrations/hookIll';
import {BodySilhouette, DigitalClockTd, DishReceptorNeuron, DopamineMonitor, DropperBottle, HangingBulbTd, NerveChargerIV, SheepJump} from './illustrations/fase1Ill';
import {ArmLampTd, BillIcon, BillStack, BreathWaves, CeilingFanNotes, HpaSubwayMap, NoiseHeadphones, SpotBeam, VesselFlow} from './illustrations/fase2Ill';
import {MoonPushed, NeedsPyramid, ScissorsTd} from './illustrations/fase3Ill';

export const ILL_W = 2400;
export const ILL_H = 4010;
const TW = 773, TH = 590;

type Tile = {label: string; halo: string; el: (t: number) => React.ReactNode; warm?: number};
const TILES: Tile[] = [
  {label: 'B3/B47 · TwinBellClock — 23.58 → loncat 00.00, lonceng berdering (alarm pagi)', halo: '#FFB648', warm: 0.5, el: (t) => (
    <g><g transform="translate(220,330) scale(0.62)"><TwinBellClock t={t} minutes={58} /></g><g transform="translate(560,330) scale(0.62)"><TwinBellClock t={t} minutes={60} ring={1} /></g></g>)},
  {label: 'B5 · IconCarousel — komidi putar ikon pola (HP 18+ → tisu → kasur), makin cepat', halo: '#FF8FBE', el: (t) => (
    <g transform="translate(386,300) scale(0.62)"><IconCarousel t={t} ang={t * 3} /></g>)},
  {label: 'B7 · DropperBottle PROLAKTIN + OKSITOSIN menetes ke BodySilhouette berpakaian', halo: '#B98BFF', el: (t) => (
    <g>
      <g transform="translate(386,390) scale(0.55)"><BodySilhouette t={t} fill={0.55} /></g>
      <g transform="translate(150,180) scale(0.5)"><DropperBottle t={t} label="PROLAKTIN" color="#B98BFF" seed={1} tilt={-8} /></g>
      <g transform="translate(622,180) scale(0.5)"><DropperBottle t={t} label="OKSITOSIN" color="#FF8FBE" seed={2} tilt={8} /></g>
    </g>)},
  {label: 'B11 · HangingBulbTd — nyala → filamen putus + percik → gelap', halo: '#FFD27A', warm: 0.4, el: (t) => (
    <g><g transform="translate(250,300)"><HangingBulbTd t={t} broken={0} cord={300} /></g><g transform="translate(530,300)"><HangingBulbTd t={t} broken={1} cord={300} /></g></g>)},
  {label: 'B12 · DopamineMonitor — counter 100 → 1.000, grafik melonjak tegak', halo: '#7CF2D6', el: (t) => (
    <g transform="translate(386,290) scale(0.95)"><DopamineMonitor t={t} k={0.92} /></g>)},
  {label: 'B15 · DishReceptorNeuron — reseptor antena parabola, sinyal melemah satu-satu', halo: '#9F8CFF', el: (t) => (
    <g transform="translate(420,290) scale(0.95)"><DishReceptorNeuron t={t} weak={0.5} /></g>)},
  {label: 'B16 · NerveChargerIV — jalur saraf dicolok kabel charger ala infus', halo: '#FFD166', el: (t) => (
    <g transform="translate(400,290) scale(0.82)"><NerveChargerIV t={t} k={1} /></g>)},
  {label: 'B17 · DigitalClockTd 01.00 → 02.30 + SheepJump (domba ke-3 nabrak pagar)', halo: '#FF7A5A', el: (t) => (
    <g><g transform="translate(386,140) scale(0.72)"><DigitalClockTd t={t} minutes={60 + ((t * 2) % 90)} /></g><g transform="translate(386,400) scale(0.95)"><SheepJump t={t} count0={1} /></g></g>)},
  {label: 'B22-23 · HpaSubwayMap H→P→A di atas siluet berpakaian + kereta jalan', halo: '#FF9A3C', el: (t) => (
    <g transform="translate(386,300) scale(0.72)"><HpaSubwayMap t={t} lit={3} train={(t / 90) % 1} /></g>)},
  {label: 'B24 · DropperBottle KORTISOL menetes ke VesselFlow (aliran darah jadi oranye)', halo: '#FF9A3C', el: (t) => (
    <g><g transform="translate(386,190) scale(0.5)"><DropperBottle t={t} label="KORTISOL" color="#FF9A3C" seed={3} /></g><g transform="translate(386,450) scale(0.95)"><VesselFlow t={t} tint={0.5} /></g></g>)},
  {label: 'B25/B30/B31 · ArmLampTd + BillStack (tetap utuh) + SpotBeam pindah ke HP', halo: '#FFB648', warm: 0.6, el: (t) => (
    <g>
      <SpotBeam x0={380} y0={40} x1={470} y1={420} w={150} op={0.9} />
      <g transform="translate(160,500) scale(0.8)"><ArmLampTd t={t} on={1} /></g>
      <g transform="translate(470,500) scale(0.85)"><BillStack t={t} n={9} pat={1} /></g>
    </g>)},
  {label: 'B27 · CeilingFanNotes — sticky note TAGIHAN/DEADLINE/CICILAN muter di baling-baling', halo: '#FFE066', el: (t) => (
    <g transform="translate(386,330) scale(0.95)"><CeilingFanNotes t={t} ang={t * 4} /></g>)},
  {label: 'B32 · NoiseHeadphones + ikon tagihan/email/pesan bos jadi buram', halo: '#7CF2D6', el: (t) => (
    <g>
      <g transform="translate(386,300) scale(1.3)"><NoiseHeadphones t={t} on={1} /></g>
      <g transform="translate(140,170)"><BillIcon t={t} kind="bill" blur={5} /></g>
      <g transform="translate(640,200)"><BillIcon t={t} kind="mail" blur={5} /></g>
      <g transform="translate(620,450)"><BillIcon t={t} kind="boss" blur={5} /></g>
      <g transform="translate(150,450)"><BillIcon t={t} kind="bill" blur={0} /></g>
    </g>)},
  {label: 'B33 · BreathWaves — gelombang napas tenang mengembang pelan', halo: '#7CF2D6', el: (t) => (
    <g transform="translate(386,300)"><BreathWaves t={t} R={330} /></g>)},
  {label: 'B44 · MoonPushed — sinar biru layar mendorong bulan menjauh', halo: '#6FB4FF', el: (t) => (
    <g transform="translate(386,320) scale(0.9)"><MoonPushed t={t} k={0.45} /></g>)},
  {label: 'B49 · NeedsPyramid — HP 18+ menyelip ke lantai dasar MAKAN · MINUM · TIDUR', halo: '#FFE7A6', el: (t) => (
    <g transform="translate(386,330) scale(0.82)"><NeedsPyramid t={t} k={0.85} /></g>)},
  {label: 'B46 · ScissorsTd (gunting kartu timeline tidur) · B1/B4 · TissueBoxTd baru', halo: '#C9CED8', el: (t) => (
    <g><g transform="translate(300,260) rotate(-20) scale(0.95)"><ScissorsTd open={0.5 + 0.5 * Math.sin(t * 0.3)} /></g><g transform="translate(590,470)"><TissueBoxTd t={t} s={1.3} pull={0.4} /></g></g>)},
];

export const IllustrationSheet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={ILL_W} height={ILL_H}>
        <text x={30} y={56} fontFamily="Poppins" fontWeight={800} fontSize={34} fill="#F2EEE6">ILUSTRASI BARU video "sebelum tidur" — glow + halo + partikel naik ala ref-1 · semua bergerak (k/t animasi) · aman (18+ = blur + sensor + badge)</text>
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
