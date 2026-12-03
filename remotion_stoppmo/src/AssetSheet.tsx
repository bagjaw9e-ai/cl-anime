// ASSET SHEET video promo "Stop PMO": semua MOCKUP / KARTU / PROPS BARU gaya ref-2 (miring, bayangan lembut, mengambang).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Stage} from './Stage';
import {Halo} from './components/Lit';
import {EbookCover, PhonePromo, VideoThumb} from './assets/PhonePromo';
import {PlayerMockup, ProductMockup, SocialMockup} from './assets/mockups';
import {TimeLockBox, WallOutlet} from './components/PromoProps';

export const AS_W = 2400;
export const AS_H = 2290;
const TW = 773, TH = 680;
type Tile = {label: string; el: (t: number) => React.ReactNode; halo?: string};
const TILES: Tile[] = [
  {label: 'B7 · PlayerMockup — SKIP INTRO ditekan (jari), progress loncat ke tengah', halo: '#6FB4FF', el: (t) => <g transform="translate(386,330) scale(0.95)"><PlayerMockup t={t} k={0.3} /></g>},
  {label: 'B7 · PlayerMockup sesudah loncat (Bab 2 · Inti Materi)', halo: '#FF4D6D', el: (t) => <g transform="translate(386,330) scale(0.95)"><PlayerMockup t={t} k={0.55} /></g>},
  {label: 'B8 · ProductMockup — halaman produk STOP PMO (logo + e-book + video), digulir', halo: '#FFB648', el: (t) => <g transform="translate(386,340) scale(0.88)"><ProductMockup t={t} scroll={0.3} /></g>},
  {label: 'B9 · ProductMockup — logo PMO SAVIOR neon flicker (bareng sampul & thumbnail)', halo: '#FFB648', el: (t) => <g transform="translate(386,340) scale(0.88)"><ProductMockup t={t} flick={0.3} /></g>},
  {label: 'B10 · SocialMockup — profil generik fiktif, jari tap teks link di bio + riak', halo: '#FFE7A6', el: (t) => <g transform="translate(386,340) scale(0.88)"><SocialMockup t={t} k={0.55} /></g>},
  {label: 'PhonePromo BARU: adult (18+ frosted) · off · product · player · social', halo: '#FF8FBE', el: (t) => (
    <g>{(['adult', 'off', 'product', 'player', 'social'] as const).map((m, i) => (
      <g key={m} transform={`translate(${90 + i * 148},340) rotate(${(i - 2) * 3})`}><PhonePromo t={t} w={124} h={258} mode={m} k={m === 'player' ? 0.6 : 0.3} /></g>))}</g>)},
  {label: 'EbookCover "STOP PMO" + VideoThumb (hanya di dalam halaman produk)', halo: '#3EE6D0', el: (t) => (
    <g><g transform="translate(250,340) rotate(-4)"><EbookCover w={240} h={340} /></g><g transform="translate(560,340) rotate(3)"><VideoThumb w={300} h={190} t={t} /></g></g>)},
  {label: 'Props: TimeLockBox (tutup terbuka / terkunci) + WallOutlet', halo: '#3FD67A', el: (t) => (
    <g><g transform="translate(230,330) scale(1.1)"><TimeLockBox t={t} lid={0.2} /></g><g transform="translate(540,330) scale(1.1)"><TimeLockBox t={t} lid={1} secs={7140} /></g>
      <g transform="translate(386,560) scale(1.2)"><WallOutlet /></g></g>)},
];

export const AssetSheet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={AS_W} height={AS_H}>
        <text x={30} y={56} fontFamily="Poppins" fontWeight={800} fontSize={34} fill="#F2EEE6">ASET BARU — mockup & props ala ref-2 · logo PMO SAVIOR selalu bareng aset lain · 18+ = buram + sensor + tag</text>
        {TILES.map((tl, i) => {
          const col = i % 3, row = Math.floor(i / 3), X = 20 + col * (TW + 16), Y = 90 + row * (TH + 60);
          return (
            <Stage key={i} x={X} y={Y} w={TW} h={TH} floor={TH - 40} label={tl.label}>
              <Halo x={TW / 2} y={TH / 2} rx={380} ry={340} color={tl.halo ?? '#FFB648'} op={0.16} />
              {tl.el(f + i * 11)}
            </Stage>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
