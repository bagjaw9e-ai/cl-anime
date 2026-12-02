// ASSET SHEET video "sebelum tidur": semua KARTU / MOCKUP / PROPS BARU gaya ref-2 (miring, bayangan lembut, mengambang, selotip, cap).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Stage} from './Stage';
import {Halo} from './components/Lit';
import {HandsetTd} from './assets/HandsetTd';
import {Card, StampTd} from './assets/Card';
import {ArousalBar, AutoplayQueueCard, BrowserTabsCard, ClipboardFlowCard, CompareSleepCard, HowToSleepCard, MazeShortcutCard, MelatoninBar, NewThumbCard,
  NotifStack, RepeatThumbCards, RoutineChecklistCard, SearchCard, SleepTimelineCard, SleepToggleMockup, TimerCard, TwoNightBars} from './assets/cards';
import {ScissorsTd} from './illustrations/fase3Ill';

export const AS_W = 2400;
export const AS_H = 5010;
const TW = 773, TH = 760;
type Tile = {label: string; el: (t: number) => React.ReactNode; halo?: string; warm?: number};
const TILES: Tile[] = [
  {label: 'B10 · CompareSleepCard — TIDUR ALAMI vs TIDUR PAKSA + cap PAKSA', el: (t) => <g transform="translate(386,380) scale(0.95)"><CompareSleepCard t={t} stamp={1} /></g>},
  {label: 'B13 · SleepToggleMockup — toggle DEEP SLEEP terkunci gembok', halo: '#7FB8FF', el: (t) => <g transform="translate(386,380) scale(1.0)"><SleepToggleMockup t={t} k={0} /></g>},
  {label: 'B14 · HowToSleepCard "CARA TIDUR" — panah nyala berurutan, toggle kebuka', el: (t) => <g transform="translate(386,380) scale(1.0)"><HowToSleepCard t={t} k={0.8} /></g>},
  {label: 'B20 · ClipboardFlowCard STRES → PMO → TIDUR + cap POLA', el: (t) => <g transform="translate(386,400) scale(0.86)"><ClipboardFlowCard t={t} stamp={1} /></g>},
  {label: 'B21 · MazeShortcutCard — dinding labirin disobek jadi jalan pintas ke HP 18+', el: (t) => <g transform="translate(386,380) scale(0.95)"><MazeShortcutCard t={t} k={0.75} /></g>},
  {label: 'B34 · TimerCard 05.00 → 00.00', halo: '#7CF2D6', el: (t) => <g transform="translate(386,380) scale(1.1)"><TimerCard t={t} k={0.6} /></g>},
  {label: 'B35 · NotifStack — tagihan / email deadline / pesan bos bertumpuk', halo: '#6FB4FF', el: (t) => <g transform="translate(386,400) scale(1.05)"><NotifStack t={t} n={6} /></g>},
  {label: 'B37 · RoutineChecklistCard "RUTINITAS MALAM" dicentang otomatis', el: (t) => <g transform="translate(386,380) scale(1.05)"><RoutineChecklistCard t={t} k={0.75} /></g>},
  {label: 'B39 · RepeatThumbCards 1x/2x/3x makin pucat + bar GAIRAH turun', halo: '#FF8FBE', el: (t) => <g transform="translate(330,400) scale(0.95)"><RepeatThumbCards t={t} k={0.9} /></g>},
  {label: 'B40 · NewThumbCard badge BARU + bar GAIRAH melonjak', halo: '#FF5FA2', el: (t) => <g transform="translate(340,380) scale(1.0)"><NewThumbCard t={t} k={0.9} /></g>},
  {label: 'B41 · SearchCard — kolom pencarian diketik ulang terus', el: (t) => <g transform="translate(386,380) scale(1.0)"><SearchCard t={t} /></g>},
  {label: 'B42 · AutoplayQueueCard "PUTAR BERIKUTNYA" tanpa ujung (tilt turun)', halo: '#C62F3E', el: (t) => <g transform="translate(386,390) scale(0.8)"><AutoplayQueueCard t={t} /></g>},
  {label: 'B43 · BrowserTabsCard — tab berlipat', halo: '#FF5FA2', el: (t) => <g transform="translate(386,380) scale(1.0)"><BrowserTabsCard t={t} n={11.5} /></g>},
  {label: 'B44 · MelatoninBar ditahan + B26 · ArousalBar generik', halo: '#B98BFF', el: (t) => (
    <g><g transform="translate(386,230) scale(1.1)"><MelatoninBar t={t} /></g><g transform="translate(386,560) scale(0.75)"><ArousalBar t={t} value={0.6} label="CONTOH BAR" /></g></g>)},
  {label: 'B46 · SleepTimelineCard 8 JAM → digunting → 3 JAM (+ ScissorsTd)', el: (t) => (
    <g><g transform="translate(386,400) scale(1.0)"><SleepTimelineCard t={t} cut={0.6} /></g><g transform="translate(330,250) rotate(70) scale(0.7)"><ScissorsTd open={0.3} /></g></g>)},
  {label: 'B48 · TwoNightBars KEMARIN vs MALAM INI', halo: '#FF5FA2', el: (t) => <g transform="translate(386,390) scale(0.95)"><TwoNightBars t={t} k={1} /></g>},
  {label: 'HandsetTd BARU: blur18 · toggle · profile · search · back (tertelungkup)', halo: '#FF8FBE', el: (t) => (
    <g>{(['blur18', 'toggle', 'profile', 'search', 'back'] as const).map((m, i) => (
      <g key={m} transform={`translate(${90 + i * 148},380) rotate(${(i - 2) * 3})`}><HandsetTd t={t} w={124} h={248} mode={m} k={i === 1 ? 1 : 0} glow={1} /></g>))}</g>)},
  {label: 'Card dasar: kertas + selotip ("ditempel") · kartu gelap · StampTd', el: (t) => (
    <g>
      <g transform="translate(220,330)"><Card w={300} h={220} t={t} tape tilt={-4} label="DITEMPEL"><text x={0} y={10} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={30} fill="#1A1E2A">KARTU</text></Card></g>
      <g transform="translate(560,330)"><Card w={300} h={220} t={t + 30} variant="dark" tilt={3} label="MOCKUP"><text x={0} y={10} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={30} fill="#E8ECF4">GELAP</text></Card></g>
      <g transform="translate(386,600)"><StampTd text="POLA" k={1} r={80} /></g>
    </g>)},
];

export const AssetSheet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={AS_W} height={AS_H}>
        <text x={30} y={56} fontFamily="Poppins" fontWeight={800} fontSize={34} fill="#F2EEE6">ASET BARU — kartu & mockup ala ref-2 (rounded, miring, bayangan lembut, mengambang, selotip, cap) · konten 18+ = blur + sensor + badge</text>
        {TILES.map((tl, i) => {
          const col = i % 3, row = Math.floor(i / 3), X = 20 + col * (TW + 16), Y = 90 + row * (TH + 60);
          return (
            <Stage key={i} x={X} y={Y} w={TW} h={TH} floor={TH - 40} warm={tl.warm ?? 0} label={tl.label}>
              <Halo x={TW / 2} y={TH / 2} rx={380} ry={340} color={tl.halo ?? '#FFB648'} op={0.16} />
              {tl.el(f + i * 11)}
            </Stage>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
