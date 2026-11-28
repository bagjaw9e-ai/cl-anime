// ILLUSTRATION SHEET video "suami pengecut": semua ilustrasi per beat (literal, aman TikTok/IG) + perangkat visual ala referensi.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Stage} from './Stage';
import {TONES} from './components/PlacesSuami';
import {NameTag} from './components/SuamiProps';
import {LitCharacter, LitFemale} from './components/Lit';
import {HandsetNk} from './illustrations/nk/shared';
import {Counter, MeterBar, PhoneBlack, SmallLabel, SplitPanel, ThoughtBubble, WallClock} from './illustrations/sp/ui';
import {BathDoor, HomeBed, Toilet, WorkBag} from './illustrations/sp/house';
import {BrainRewire, BrainSide, CoolidgeGraph, DiagnosisBoard, NerveDiagram, ReactionReal, ReactionScreen} from './illustrations/sp/medical';
import {FallingLabel, FamilyPassers, FrostZone, PhoneCardPMO, ThrownPhone, TrashBin, WarmZone} from './illustrations/sp/family';

export const ILL_W = 2400;
export const ILL_H = 4300;
const TW = 580, TH = 560;
const T = (x: number, y: number, s: string, size = 34) => <text x={x} y={y} fontFamily="Poppins" fontWeight={800} fontSize={size} fill="#F2EEE6">{s}</text>;

type Tile = [string, (t: number) => React.ReactNode];
export const IllustrationSheet: React.FC = () => {
  const f = useCurrentFrame();
  const t = 200 + f;
  const tn = TONES.b1Night;
  const tiles: Tile[] = [
    ['1 HOOK · HP 18+ (sensor bar, mosaik pink)', () => <g transform="translate(290,280)"><HandsetNk t={t} w={150} h={280} badge={1} /></g>],
    ['2 HOOK · counter 1 → 1.000+', () => <g transform="translate(290,280)"><Counter label="SUAMI" value={1000} suffix="+" size={90} w={500} color="#FF7AC0" /></g>],
    ['4 HOOK · name tag KEPALA KELUARGA jatuh', () => <g><g transform="translate(290,200) rotate(-8)"><NameTag s={2} peel={0.6} /></g><g transform="translate(330,420) rotate(30)"><NameTag s={1.2} /></g></g>],
    ['5 pintu kamar mandi DIKUNCI + glow HP', () => <g transform="translate(260,520)"><BathDoor t={t} tone={tn} lock={1} glow={1} labelK={1} /></g>],
    ['6 jam dinding 22.00 + TAS KERJA', () => <g><g transform="translate(170,230)"><WallClock hour={22} r={90} /></g><g transform="translate(420,470)"><WorkBag t={t} label={1} wob={1} /></g></g>],
    ['7 bubble 18+ blur + rantai ke kepala', () => <g><g transform="translate(330,190)"><ThoughtBubble t={t} k={1} chains={1} head={{x: -170, y: 260}} w={340} /></g><circle cx={150} cy={470} r={50} fill="#F1C9A5" /></g>],
    ['8 time-lapse 23.00 → 05.00 (subuh)', () => <g><g transform="translate(160,250)"><WallClock hour={23} r={80} /></g><g transform="translate(420,250)"><WallClock hour={5} r={80} spin={1} /></g></g>],
    ['9 KLOSET di-flush (air berputar + tisu)', () => <g transform="translate(290,520) scale(0.9)"><Toilet t={t} tone={TONES.b1Bath} flush={0.55} label={1} /></g>],
    ['10 layar HP mati memantulkan wajah kosong', () => <g transform="translate(290,280)"><PhoneBlack t={t} off={1} w={250} h={460} /></g>],
    ['11 papan DIAGNOSIS (PIED di-highlight)', () => <g transform="translate(290,280)"><DiagnosisBoard t={t} k={1} w={520} /></g>],
    ['12 siluet berpakaian + saraf putus-putus', () => <g transform="translate(290,400) scale(0.52)"><NerveDiagram t={t} dmg={0.7} /></g>],
    ['13 counter JAM NONTON / MINGGU', () => <g transform="translate(290,280)"><Counter label="JAM NONTON / MINGGU" value={30} suffix="+" size={78} w={520} color="#FFC23F" /></g>],
    ['14 otak: VISUAL CORTEX + STRIATUM', () => <g transform="translate(290,300) scale(0.85)"><BrainSide t={t} hi={{vc: 1, st: 1}} labels={{vc: 1, st: 1}} /></g>],
    ['15 panel split LAYAR vs DUNIA NYATA', () => <g>
      <SplitPanel x={30} y={20} w={520} h={250} label="LAYAR" warm><g transform="translate(260,140) scale(0.8)"><ReactionScreen t={t} v={1} /></g></SplitPanel>
      <SplitPanel x={30} y={285} w={520} h={250} label="DUNIA NYATA"><g transform="translate(260,140) scale(0.8)"><ReactionReal t={t} v={0.08} /></g></SplitPanel></g>],
    ['17 bar DOPAMIN naik dikit lalu turun', () => <g transform="translate(290,450)"><MeterBar value={0.12} label="DOPAMIN" t={t} h={340} /></g>],
    ['18 grafik Coolidge effect (gergaji)', () => <g transform="translate(290,280) scale(0.72)"><CoolidgeGraph t={t} k={1} /></g>],
    ['19-20 panel RANJANG (loyo) vs LAYAR (beringas)', () => <g>
      <SplitPanel x={30} y={20} w={520} h={250} label="LAYAR" warm>
        <LitCharacter id="il1" x={300} y={240} scale={0.3} pose="gripping_phone_eyes_wide" expression="wide_eyed_obsessed" phoneColor="#FF4FA8" haloColor="#FF4FA8" /></SplitPanel>
      <SplitPanel x={30} y={285} w={520} h={250} label="RANJANG">
        <g transform="translate(300,250) scale(0.5)"><HomeBed tone={tn} /></g>
        <LitCharacter id="il2" x={280} y={218} scale={0.4} pose="lying_limp_on_bed" expression="embarrassed" haloColor="#9FB4E0" />
        <LitFemale id="il3" x={450} y={250} scale={0.4} pose="back_turned_disappointed" expression="disappointed" haloColor="#FFB3C8" /></SplitPanel></g>],
    ['21 otak: PREFRONTAL CORTEX menyusut', () => <g transform="translate(300,320) scale(0.85)"><BrainSide t={t} shrink={0.8} labels={{pfc: 1}} /></g>],
    ['22 label kursi KEPALA KELUARGA jatuh', () => <g><g transform="translate(200,180)"><FallingLabel text="KEPALA KELUARGA" fall={0} size={26} /></g><g transform="translate(330,200)"><FallingLabel text="KEPALA KELUARGA" fall={0.75} size={26} /></g></g>],
    ['23 bar OKSITOSIN turun ke 0', () => <g transform="translate(290,450)"><MeterBar value={0.03} label="OKSITOSIN" color="#FF8AB0" t={t} h={340} /></g>],
    ['24 sisi dingin (suami) vs hangat (istri & anak)', () => <g><g transform="translate(160,280)"><FrostZone t={t} k={1} w={300} h={460} /></g><g transform="translate(430,280)"><WarmZone t={t} k={1} w={300} h={460} /></g>
      <SmallLabel x={160} y={500} text="DINGIN" size={24} /><SmallLabel x={430} y={500} text="HANGAT" size={24} /></g>],
    ['26 keluarga lewat tanpa dia (sofa)', () => <g transform="translate(290,520) scale(0.8)"><FamilyPassers t={t} span={600} /></g>],
    ['27 tong SAMPAH + HP 18+ dibuang', () => <g><g transform="translate(400,520)"><TrashBin t={t} lid={0.7} label={1} /></g><ThrownPhone t={t} u={0.45} from={[100, 300]} to={[400, 280]} /></g>],
    ['28 kartu HP bersih PMO SAVIOR + link', () => <g transform="translate(290,280)"><PhoneCardPMO t={t} k={1} w={260} tap={0.3} /></g>],
    ['29 otak kecil, saraf nyambung lagi (emas)', () => <g transform="translate(290,300)"><BrainRewire t={t} k={0.7} /></g>],
  ];
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={ILL_W} height={ILL_H}>
        {T(30, 52, 'ILUSTRASI per beat (nomor = beat storyboard) — literal tapi aman: berpakaian lengkap, HP cuma glow pink + 18+ + sensor bar, panggul cuma lingkaran glow')}
        {tiles.map(([label, draw], i) => {
          const col = i % 4, row = Math.floor(i / 4);
          return (
            <Stage key={i} x={20 + col * (TW + 14)} y={80 + row * (TH + 60)} w={TW} h={TH} floor={TH - 10} label={label}>
              {draw(t)}
            </Stage>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
