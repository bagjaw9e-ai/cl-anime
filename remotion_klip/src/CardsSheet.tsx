// CARDS SHEET (langkah 4): semua kartu + adegan reff/interlude/transisi, masing-masing frame KOMPOSISI FINAL
// (caption + presenter + kartu) dibekukan di momen kunci scene-nya.
import React from 'react';
import {AbsoluteFill, Freeze} from 'remotion';
import {Scene} from './Main';
import {FONT} from './fonts';

type Cell = [number, string];
export const CELLS: Cell[] = [
  [0.2, 'intro · titik merah'], [1.9, '1 HP 18+ blur + 1.000+ SUAMI'], [3.7, '2 KARTU SUAMI · PENGECUT'], [6.2, '3 pintu kamar mandi dikunci'],
  [8.9, '4 chat WA dibaca, tak dibalas'], [12.2, '5 "capek kerja" Sen-Min'], [14.9, '6 riwayat browser'], [18.5, '7 polaroid 05.00'],
  [22.4, '8 kloset di-flush'], [24.0, '9 layar HP mati'], [25.5, 'transisi → papan gabus'],
  [28.3, 'R1 papan gabus + benang'], [31.2, 'R1 foto nikah robek 2'], [33.9, 'R1 gebrak meja'], [37.9, 'R1 hati tinta merah'],
  [40.5, '14 HASIL KONSULTASI'], [42.6, '15 diagnosis distabilo'], [44.6, '16 saraf putus'], [48.2, '17 scan otak'],
  [50.6, '18 grafik reaksi'], [54.9, '19 foto nikah + DOPAMIN'], [58.0, '20 COOLIDGE EFFECT'], [60.5, '21 split RANJANG'],
  [63.0, '22 split LAYAR'], [63.95, 'transisi → papan reff 2'],
  [66.5, 'R2 papan + dokumen medis'], [70.0, 'R2 foto robek 4'], [72.3, 'R2 gebrak meja (merah)'], [76.0, 'R2 hati 2 pin'],
  [80.0, 'interlude · pull-out, lampu kedip'], [86.3, 'interlude · lampu mati'], [87.6, 'interlude · presenter dari gelap'],
  [91.4, '23 SEBELUM/SESUDAH'], [95.4, '24 Kartu Keluarga memudar'], [97.9, '25 OKSITOSIN RENDAH'], [101.5, '26 3 stempel'],
  [102.35, 'transisi → papan reff 3'], [104.8, 'R3 papan penuh'], [108.0, 'R3 foto robek'], [110.7, 'R3 gebrak meja'],
  [112.6, 'R3 finale · dekat hati'], [113.8, 'R3 finale · pull-out'], [115.0, 'outro · titik merah'],
];
const S = 0.3, CW = 1080 * S, CH = 1920 * S, COLS = 7, GX = 20, GY = 70;
export const CS_W = 60 + COLS * CW + (COLS - 1) * GX + 60;
export const CS_H = 110 + Math.ceil(CELLS.length / COLS) * (CH + GY) + 20;

export const CardsSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#090C12'}}>
    <div style={{position: 'absolute', left: 60, top: 32, fontFamily: FONT, fontWeight: 800, fontSize: 38, color: '#F2EEE6'}}>
      CARDS SHEET — semua kartu & adegan reff (frame komposisi final, angka = detik lagu)
    </div>
    {CELLS.map(([T, label], i) => {
      const x = 60 + (i % COLS) * (CW + GX), y = 110 + Math.floor(i / COLS) * (CH + GY);
      return (
        <div key={i} style={{position: 'absolute', left: x, top: y, width: CW, height: CH + GY}}>
          <div style={{position: 'absolute', width: CW, height: CH, overflow: 'hidden', borderRadius: 10, boxShadow: '0 0 0 2px #253040'}}>
            <div style={{position: 'absolute', width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: '0 0'}}>
              <Freeze frame={Math.round(T * 30)}><Scene T={T} /></Freeze>
            </div>
          </div>
          <div style={{position: 'absolute', top: CH + 8, width: CW, fontFamily: FONT, fontWeight: 700, fontSize: 19, color: '#C9D1DC', lineHeight: 1.2}}>
            <span style={{color: '#2EC4B6'}}>{T.toFixed(1)}s</span> {label}
          </div>
        </div>
      );
    })}
  </AbsoluteFill>
);
