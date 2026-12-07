// ASSET SHEET video "30 hari v3": kartu/mockup BARU gaya ref-2 (miring ±3°, bayangan lembut, melayang, ditempel selotip / difoto polaroid + flash),
// masing-masing dalam 2 tahap progres (k) supaya animasinya kebaca. Semua isi fiktif & aman (18+ = blur + sensor + badge).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Stage} from './Stage';
import {AgendaCard, AmygdalaCard, BodyCheckCard, DopaminConfettiCard, LinkBioChip, NormalCard, Notif18Card, OrganikGlassCard, PaksaanCard, UninstallMock,
  ZhejiangTablet} from './assets/thCards';
import {StageChip} from './components/StageChip';

export const ASSET_W = 2400;
const TW = 580, TH = 560, G = 16, RH = TH + 60, Y0 = 110;
type Cell = [string, number, (t: number) => React.ReactNode];
const g = (x: number, y: number, s: number, n: React.ReactNode) => <g transform={`translate(${x},${y}) scale(${s})`}>{n}</g>;
const CELLS: Cell[] = [];
const add = (lb: string, warm: number, A: (t: number, k: number) => React.ReactNode, s: number, k1: number, k2: number) => {
  CELLS.push([`${lb} (k ${k1})`, warm, (t) => g(290, 290, s, A(t, k1))]);
  CELLS.push([`${lb} (k ${k2})`, warm, (t) => g(290, 290, s, A(t, k2))]);
};
add('B3 · HP "Hapus aplikasi?" + klik teal', 0, (t, k) => <UninstallMock t={t} k={k} />, 0.78, 0.3, 0.75);
add('B6 · CEK TUBUH, selotip, stempel AMAN', 0, (t, k) => <BodyCheckCard t={t} k={k} />, 0.85, 0.45, 1);
add('B14 · tablet jurnal Zhejiang di-stabilo', 0.2, (t, k) => <ZhejiangTablet t={t} k={k} />, 0.78, 0.2, 1);
add('B23 · diagram buku: AMIGDALA distabilo', 0, (t, k) => <AmygdalaCard t={t} k={k} />, 0.85, 0.3, 1);
add('B26 · HP 18+ blur → konfeti DOPAMIN', 0, (t, k) => <DopaminConfettiCard t={t} k={k} />, 0.82, 0.2, 0.6);
add('B31 · notifikasi 18+ blur (bergetar → diam)', 0.6, (t, k) => <Notif18Card t={t} k={k} />, 0.85, 0, 1);
add('B33 · agenda: stiker aktivitas ditempel', 0.6, (t, k) => <AgendaCard t={t} k={k} />, 0.8, 0.45, 1);
add('B41 · NORMAL ✓ (polaroid difoto + flash)', 0.8, (t, k) => <NormalCard t={t} k={k} />, 0.9, 0.06, 1);
add('B42 · infografis gelas ORGANIK meluap alami', 0.8, (t, k) => <OrganikGlassCard t={t} k={k} />, 0.8, 0.45, 1);
add('B43 · HP 18+ + tisu, stempel PAKSAAN', 0.8, (t, k) => <PaksaanCard t={t} k={k} />, 0.85, 0.25, 1);
add('B28 · chip LINK DI BIO (amber)', 1, (t, k) => <LinkBioChip t={t} k={k} />, 1, 0.25, 1);
CELLS.push(['chip konteks di atas panggung (diketik)', 0, (t) => <>{g(290, 200, 1.2, <StageChip x={0} y={0} text="MALAM KE-1" t={t} />)}{g(290, 330, 1.2, <StageChip x={0} y={0} text="JAM 23.47" t={8} />)}</>]);
CELLS.push(['chip konteks lain', 0, (t) => <>{g(290, 200, 1.2, <StageChip x={0} y={0} text="MINGGU KE-2" t={t} />)}{g(290, 330, 1.2, <StageChip x={0} y={0} text="MINGGU KE-3" t={t} />)}</>]);
export const ASSET_H = Y0 + Math.ceil(CELLS.length / 4) * RH + 30;

export const AssetSheet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={ASSET_W} height={ASSET_H}>
        <text x={30} y={60} fontFamily="Poppins" fontWeight={800} fontSize={32} fill="#F2EEE6">
          KARTU / MOCKUP BARU ★ gaya ref-2 · miring ±3° · bayangan lembut · melayang · selotip / polaroid + flash · klik = lingkaran teal
        </text>
        {CELLS.map(([lb, warm, node], i) => {
          const X = 20 + (i % 4) * (TW + G), Y = Y0 + Math.floor(i / 4) * RH;
          return <Stage key={lb} x={X} y={Y} w={TW} h={TH} floor={TH - 40} warm={warm} label={lb}>{node(f + i * 5)}</Stage>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
