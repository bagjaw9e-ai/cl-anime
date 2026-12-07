// ILLUSTRATION SHEET video "30 hari v3": semua ilustrasi BARU per beat (src/illustrations/thIll.tsx), beberapa ditampilkan dalam
// 2 state progres (k) supaya animasinya kebaca. Objek penting menyala kuning + label putih kecil (gaya ref-1).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Stage} from './Stage';
import {Reflect} from './components/Lit';
import {
  CeilingFanTh, ChoiceButtonsTh, DryingRackTh, FlagPoleTh, FloodlightRowTh, HangingBulbTh, HeadPatchPanelTh, HoopPoleTh, IronCageTh,
  NightstandTh, ReceiptPrinterTh, RedDogTh, SandFlag30Th, SandFootprintsTh, SeaWavesTh, ShatterIcon18, ShotClockTh, SpotlightTh,
  WardrobeTh, WasherLcdTh, WasherTh, WornPathTh,
} from './illustrations/thIll';

export const ILL_W = 2400;
const TW = 580, TH = 480, FL = 430, G = 16, RH = TH + 60, Y0 = 110;
type Cell = [string, number, (t: number) => React.ReactNode, boolean?];
const g = (x: number, y: number, s: number, n: React.ReactNode) => <g transform={`translate(${x},${y}) scale(${s})`}>{n}</g>;

const CELLS: Cell[] = [
  ['B3 · ikon 18+ pecah (k 0,3 → 0,7)', 0, (t) => <>{g(150, 230, 0.9, <ShatterIcon18 t={t} k={0.3} />)}{g(430, 230, 0.9, <ShatterIcon18 t={t} k={0.62} />)}</>],
  ['B5/B8 · kipas angkasa berputar', 0, (t) => g(290, 0, 0.95, <CeilingFanTh t={t} rod={140} />)],
  ['B9 · bohlam gantung (nyala · redup)', 0, (t) => <>{g(180, 0, 1, <HangingBulbTh t={t} on={1} />)}{g(420, 0, 1, <HangingBulbTh t={t + 30} on={0.15} />)}</>],
  ['B7 · nakas + HP charging menyala', 0, (t) => g(290, FL, 1.2, <NightstandTh t={t} phone="charge" />), true],
  ['B10 · jejak aus kasur → nakas (k 0,6)', 0, (t) => g(80, 360, 0.66, <WornPathTh t={t} k={0.6} />)],
  ['B11 · lemari: HP dimasukkan (open 0,7)', 0, (t) => g(290, FL, 0.66, <WardrobeTh t={t} open={0.7} />), true],
  ['B12 · lemari bergetar + cahaya bocor', 0, (t) => g(290, FL, 0.66, <WardrobeTh t={t} shake={1} leak={1} />), true],
  ['B12 · pintu dibanting (slam)', 0, (t) => g(290, FL, 0.66, <WardrobeTh t={t} slam={0.4} />), true],
  ['B13 · 7 lampu sorot nyala bertahap (k 0,5)', 0.2, (t) => g(290, 140, 0.72, <FloodlightRowTh t={t} k={0.5} />)],
  ['B13 · 7 lampu sorot penuh (k 1)', 0.2, (t) => g(290, 140, 0.72, <FloodlightRowTh t={t} k={1} />)],
  ['B15 · ring basket bertiang (hot)', 0.2, (t) => g(320, FL, 0.52, <HoopPoleTh t={t} hot={1} />), true],
  ['B16/B17 · shot clock 100 → 145 %', 0.2, (t) => <>{g(150, 300, 0.5, <ShotClockTh t={t} val={100} />)}{g(430, 300, 0.5, <ShotClockTh t={t} val={145} />)}</>],
  ['B18 · deret mesin cuci koin', 0, (t) => <>{[0, 1, 2].map((i) => <React.Fragment key={i}>{g(110 + i * 180, FL, 0.55, <WasherTh t={t + i * 13} spin={0.6 + i * 0.3} glow={i === 1} />)}</React.Fragment>)}</>, true],
  ['B20/B21 · LED turun + pantulan wajah datar', 0, (t) => g(290, FL, 0.9, <WasherTh t={t} bar={0.2} reflect={1} spin={0.3} />), true],
  ['B27 · bilas busa, 18+ memudar', 0, (t) => g(290, FL, 0.9, <WasherTh t={t} rinse={1} fade18={0.5} lcd="BILAS" />), true],
  ['B19 · rak jemuran, kaos melorot', 0, (t) => g(290, FL, 1.05, <DryingRackTh t={t} droop={1} />), true],
  ['B22 · printer struk "MINGGU 2" garis datar', 0, (t) => g(290, FL, 0.9, <ReceiptPrinterTh t={t} k={1} />), true],
  ['B24 · LCD RESET DOPAMIN (k 0,2 · overload)', 0, (t) => g(290, 250, 0.82, <WasherLcdTh t={t} k={0.2} />)],
  ['B24 · LCD RESET DOPAMIN (k 1 · normal)', 0, (t) => g(290, 250, 0.82, <WasherLcdTh t={t} k={1} />)],
  ['B28 · spotlight amber CTA', 1, (t) => g(290, -20, 0.5, <SpotlightTh t={t} />)],
  ['B29 · panel kabel kepala (k 0,4)', 1, (t) => g(270, FL, 0.66, <HeadPatchPanelTh t={t} k={0.4} />), true],
  ['B29 · panel kabel kepala (k 1)', 1, (t) => g(270, FL, 0.66, <HeadPatchPanelTh t={t} k={1} />), true],
  ['B32 · tombol SCROLL vs LARI PAGI', 0.6, (t) => g(290, FL, 0.75, <ChoiceButtonsTh t={t} k={0.3} />), true],
  ['B32 · LARI PAGI ditekan', 0.6, (t) => g(290, FL, 0.75, <ChoiceButtonsTh t={t} k={0.56} />), true],
  ['B35 · kandang besi (tertutup)', 0.6, (t) => g(240, FL, 0.66, <IronCageTh t={t} open={0} />), true],
  ['B35 · kandang besi (terbuka)', 0.6, (t) => g(200, FL, 0.66, <IronCageTh t={t} open={1} />), true],
  ['B36 · anjing merah OTAK TENGAH (gelisah)', 0.6, (t) => g(310, FL, 0.8, <RedDogTh t={t} sit={0} />), true],
  ['B36 · anjing merah duduk patuh', 0.6, (t) => g(310, FL, 0.8, <RedDogTh t={t} sit={1} />), true],
  ['B37 · bendera PFC naik (k 0,3 · 1)', 0.6, (t) => <>{g(180, FL, 0.5, <FlagPoleTh t={t} k={0.3} />)}{g(400, FL, 0.5, <FlagPoleTh t={t + 20} k={1} />)}</>, true],
  ['B38 · jejak pasir 1 → 66 + ombak', 0.8, (t) => <>{g(290, 250, 0.55, <SeaWavesTh t={t} />)}{g(290, 370, 0.6, <SandFootprintsTh t={t} k={1} />)}</>],
  ['B39 · bendera kecil "30" di pasir', 0.8, (t) => <>{g(290, 250, 0.55, <SeaWavesTh t={t} />)}{g(290, FL, 1.1, <SandFlag30Th t={t} />)}</>, true],
];
export const ILL_H = Y0 + Math.ceil(CELLS.length / 4) * RH + 30;

export const IllustrationSheet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={ILL_W} height={ILL_H}>
        <text x={30} y={60} fontFamily="Poppins" fontWeight={800} fontSize={32} fill="#F2EEE6">
          ILUSTRASI BARU ★ per beat · flat outline gelap · objek penting menyala KUNING + label putih kecil · sisanya redup · semua bergerak
        </text>
        {CELLS.map(([lb, warm, node, refl], i) => {
          const X = 20 + (i % 4) * (TW + G), Y = Y0 + Math.floor(i / 4) * RH;
          return (
            <Stage key={lb} x={X} y={Y} w={TW} h={TH} floor={FL} warm={warm} label={lb}>
              {refl ? <Reflect floor={FL} op={0.18} depth={60}>{node(f + i * 7)}</Reflect> : node(f + i * 7)}
            </Stage>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
