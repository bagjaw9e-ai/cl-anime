// ASSET SHEET video "kortisol & magnesium": semua kartu/mockup BARU (src/assets/ktCards.tsx) gaya ref-2 — miring, bayangan lembut, melayang,
// efek "ditempel" (selotip) & "difoto" (polaroid + flash), klik = lingkaran teal. 18+ hanya blur + sensor bar + badge.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Stage} from './Stage';
import {BodyFactoryCardKt, BrainAmygdalaCardKt, CardShellKt, FoodShotKt, NavMapCardKt, NotifStackKt, PeriodicCardKt, PolaroidKt, Thumb18CardKt} from './assets/ktCards';

export const ASSET_W = 2400;
const TW = 580, TH = 520, FL = 470, G = 16, RH = TH + 60, Y0 = 110;
type Cell = [string, number, (t: number) => React.ReactNode];
const g = (x: number, y: number, s: number, n: React.ReactNode) => <g transform={`translate(${x},${y}) scale(${s})`}>{n}</g>;

const CELLS: Cell[] = [
  ['B3 · thumbnail video 18+ (blur + sensor + badge)', 0, (t) => g(290, 250, 0.95, <Thumb18CardKt t={t} />)],
  ['B11 · kartu tabel periodik Mg · 12 (sapuan cahaya)', 0.6, (t) => g(290, 262, 0.82, <PeriodicCardKt t={t} sweep={0.55} />)],
  ['B12 · siluet tubuh berpakaian + pabrik Mg (buka)', 0.6, (t) => g(290, 262, 0.72, <BodyFactoryCardKt t={t} close={0.15} />)],
  ['B12 · pintu tutup + cap NGGAK PRODUKSI', 0.6, (t) => g(290, 262, 0.72, <BodyFactoryCardKt t={t} close={1} stamp={0.62} />)],
  ['B14-B15 · polaroid "difoto" ALMOND · KACANG', 0.6, (t) => <>{g(160, 270, 0.78, <PolaroidKt t={t} caption="ALMOND" rot={-5}><FoodShotKt t={t} kind="almond" /></PolaroidKt>)}
    {g(420, 260, 0.78, <PolaroidKt t={t + 30} caption="KACANG" rot={5} flash={0.35}><FoodShotKt t={t} kind="kacang" /></PolaroidKt>)}</>],
  ['B16-B17 · polaroid COKELAT · BAYAM (selotip)', 0.6, (t) => <>{g(160, 270, 0.78, <PolaroidKt t={t} caption="COKELAT" rot={-4} bg="#3A2A20"><FoodShotKt t={t} kind="cokelat" /></PolaroidKt>)}
    {g(420, 260, 0.78, <PolaroidKt t={t + 30} caption="BAYAM" rot={6}><FoodShotKt t={t} kind="bayam" /></PolaroidKt>)}</>],
  ['B19 · kartu otak: stiker 18+ nempel di AMIGDALA', 0.2, (t) => g(290, 262, 0.86, <BrainAmygdalaCardKt t={t} />)],
  ['B19 · coba dikelupas (klik teal) → nempel lagi', 0.2, (t) => g(290, 262, 0.86, <BrainAmygdalaCardKt t={t} peel={0.55} />)],
  ['B20 · amigdala menyala + senyum (rasa senang)', 0.2, (t) => g(290, 262, 0.86, <BrainAmygdalaCardKt t={t} glow={1} />)],
  ['B21 · notifikasi menumpuk (macet + stres)', 0.2, (t) => g(290, 110, 0.86, <NotifStackKt t={t} n={4} />)],
  ['B22 · peta HP PULANG – RUTE TERCEPAT (tujuan 18+ blur)', 0.2, (t) => g(290, 262, 0.55, <NavMapCardKt t={t} route={0.85} />)],
  ['efek ditempel: kartu + selotip (dipakai ulang)', 0, (t) => g(290, 262, 0.9, <CardShellKt t={t} w={420} h={300} rot={-5} tape>
    <text x={0} y={-20} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={44} fill="#2A2E38">DITEMPEL</text>
    <text x={0} y={40} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={26} fill="#7A8478">selotip + miring + bayangan</text></CardShellKt>)],
];
export const ASSET_H = Y0 + Math.ceil(CELLS.length / 4) * RH + 30;

export const AssetSheet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={ASSET_W} height={ASSET_H}>
        <text x={30} y={60} fontFamily="Poppins" fontWeight={800} fontSize={32} fill="#F2EEE6">
          KARTU / MOCKUP BARU ★ ala ref-2 · miring ±3-6° · bayangan lembut · melayang · ditempel (selotip) · difoto (polaroid + flash) · klik teal
        </text>
        {CELLS.map(([lb, warm, node], i) => {
          const X = 20 + (i % 4) * (TW + G), Y = Y0 + Math.floor(i / 4) * RH;
          return <Stage key={lb} x={X} y={Y} w={TW} h={TH} floor={FL} warm={warm} label={lb}>{node(f + i * 7)}</Stage>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
