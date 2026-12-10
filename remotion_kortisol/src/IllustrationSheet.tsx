// ILLUSTRATION SHEET video "kortisol & magnesium": semua ilustrasi BARU per beat (src/illustrations/ktIll.tsx), beberapa ditampilkan
// dalam 2 state progres supaya animasinya kebaca. Objek yang dibahas menyala (amber/merah/pink/hijau) + label putih kecil (gaya ref-1).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Stage} from './Stage';
import {Reflect} from './components/Lit';
import {
  AlmondJarKt, ClawMachineKt, DayNightWindowKt, KortisolBalloonBigKt, LongTrackKt, MarqueeBulbsKt, MgFactoryKt, NeuroSignboardKt, ParkLampKt,
  PeanutPourKt, Phone18GroundKt, PunchMachineKt, RubberStampKt, StudyDeskKt, SunriseKt, TissueBinKt, TokenCabinetKt, TrafficJamKt, WatchCloseKt,
} from './illustrations/ktIll';

export const ILL_W = 2400;
const TW = 580, TH = 480, FL = 430, G = 16, RH = TH + 60, Y0 = 110;
type Cell = [string, number, (t: number) => React.ReactNode, boolean?];
const g = (x: number, y: number, s: number, n: React.ReactNode) => <g transform={`translate(${x},${y}) scale(${s})`}>{n}</g>;

const CELLS: Cell[] = [
  ['B1 · jendela kamar mandi siang → malam (montase)', 0, (t) => <>{g(150, 220, 0.72, <DayNightWindowKt t={t} night={0} />)}{g(430, 220, 0.72, <DayNightWindowKt t={t} night={1} />)}</>],
  ['B2 · meja kerja + tong kecil penuh tisu di bawah meja', 0, (t) => g(300, FL, 0.66, <><StudyDeskKt t={t} /><g transform="translate(120,0)"><TissueBinKt t={t} /></g></>), true],
  ['B4 · balon KORTISOL mengembang (0,35 → 1)', 0, (t) => <>{g(150, FL, 0.55, <KortisolBalloonBigKt t={t} inflate={0.35} />)}{g(400, FL, 0.55, <KortisolBalloonBigKt t={t + 20} inflate={1} />)}</>],
  ['B18 · balon KORTISOL kempes (limp 0,8)', 0.6, (t) => g(290, FL, 0.6, <KortisolBalloonBigKt t={t} inflate={1} limp={0.8} string={200} />)],
  ['B5 · mesin tinju STRES → 999 (dipukul)', 0, (t) => g(330, FL, 0.4, <PunchMachineKt t={t} hit={0.45} val={999} />), true],
  ['B6 · mesin capit bola DOPAMIN (capit turun)', 0, (t) => g(290, FL, 0.43, <ClawMachineKt t={t} claw={0.42} />), true],
  ['B6 · capit naik bawa bola DOPAMIN', 0, (t) => g(290, FL, 0.43, <ClawMachineKt t={t} claw={0.8} />), true],
  ['B7 · stempel PALSU (turun · cap)', 0, (t) => <>{g(160, 300, 0.62, <RubberStampKt t={t} k={0.2} />)}{g(430, 260, 0.62, <RubberStampKt t={t} k={0.62} />)}</>],
  ['B8 · kabinet 18+ · koin masuk x50', 0, (t) => g(290, FL, 0.44, <TokenCabinetKt t={t} n={50} />), true],
  ['B9 · lubang koin RESEPTOR penyok + RUSAK', 0, (t) => g(290, FL, 0.44, <TokenCabinetKt t={t} n={50} dent={1} feed={false} />), true],
  ['B10 · lampu ARCADE padam bertahap (1 · 0,35)', 0, (t) => <>{g(290, 140, 0.72, <MarqueeBulbsKt t={t} on={1} />)}{g(290, 340, 0.72, <MarqueeBulbsKt t={t} on={0.35} />)}</>],
  ['B12 · pabrik Mg: pintu gulung menutup', 0.6, (t) => <>{g(150, FL - 40, 0.66, <MgFactoryKt t={t} close={0.2} />)}{g(430, FL - 40, 0.66, <MgFactoryKt t={t} close={1} />)}</>, true],
  ['B14 · toples almond menggelinding', 0.6, (t) => g(300, FL, 1.1, <AlmondJarKt t={t} roll={(t % 90) / 90} />), true],
  ['B15 · kacang dituang ke mangkuk', 0.6, (t) => g(330, FL, 0.72, <PeanutPourKt t={t} k={0.5} />), true],
  ['B21 · macet: lampu rem + klakson', 0.2, (t) => g(290, FL - 20, 0.74, <TrafficJamKt t={t} />), true],
  ['B25 · lintasan lari panjang 5 KM', 0, (t) => g(300, FL, 0.78, <LongTrackKt t={t} />)],
  ['B25 · HP 18+ di rumput balik pagar', 0, (t) => g(270, FL, 1.25, <Phone18GroundKt t={t} />), true],
  ['B26 · jam tangan 23.59 (close-up)', 0, (t) => g(290, 230, 0.66, <WatchCloseKt t={t} />)],
  ['B27 · lampu taman amber (mati · nyala)', 0.4, (t) => <>{g(170, FL, 0.62, <ParkLampKt t={t} on={0} />)}{g(410, FL, 0.62, <ParkLampKt t={t} on={1} />)}</>, true],
  ['B27 · papan NEUROPLASTICITY · LINK DI BIO', 0.8, (t) => g(290, FL, 0.62, <NeuroSignboardKt t={t} k={1} />), true],
  ['B28 · matahari terbit di balik siluet kota', 1, (t) => g(290, FL, 0.56, <SunriseKt t={t} k={0.8} />)],
];
export const ILL_H = Y0 + Math.ceil(CELLS.length / 4) * RH + 30;

export const IllustrationSheet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={ILL_W} height={ILL_H}>
        <text x={30} y={60} fontFamily="Poppins" fontWeight={800} fontSize={32} fill="#F2EEE6">
          ILUSTRASI BARU ★ per beat · flat outline gelap · objek dibahas MENYALA + partikel naik · label putih kecil · 18+ = blur + sensor + badge · semua bergerak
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
