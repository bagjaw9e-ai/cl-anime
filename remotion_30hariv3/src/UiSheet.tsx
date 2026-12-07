// UI SHEET (langkah 3): gaya overlay LAMA (potongan video sebelumnya) vs BARU (baterai LED segment, label maker, tracker card).
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {FONT, MONO} from './fonts';
import {SegmentBattery} from './components/SegmentBattery';
import {StrokeBolt} from './components/StrokeBolt';
import {LabelTape, printFrames} from './components/LabelMakerText';
import {TrackerCard} from './components/TrackerCard';
import {PHASE_CARDS} from './phaseCards';
import {TOTAL_FRAMES, WORDS} from './timeline';
import {StageChip} from './components/StageChip';
import {SubtitleView} from './components/Subtitle';
import {CHUNKS, KEYPOINTS} from './subtitles';
import {LabelMakerText} from './components/LabelMakerText';

export const UI_W = 2160, UI_H = 3000;
const H: React.FC<{x: number; y: number; t: string; s?: number; c?: string}> = ({x, y, t, s = 40, c = '#FFFFFF'}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontWeight: 800, fontSize: s, color: c, whiteSpace: 'nowrap'}}>{t}</div>
);
const Note: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#8C96A8', whiteSpace: 'nowrap'}}>{t}</div>
);
// potong area overlay pada kanvas 1080 lebar, digeser ke (x, y)
const Clip: React.FC<{x: number; y: number; w: number; h: number; sy: number; children: React.ReactNode}> = ({x, y, w, h, sy, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', borderRadius: 14, background: '#161B24', border: '1px solid #2A3140'}}>
    <div style={{position: 'absolute', left: (w - 1080) / 2, top: -sy, width: 1080, height: 1920}}>{children}</div>
  </div>
);

export const UiSheet: React.FC = () => {
  const fr = useCurrentFrame();
  const LX = 60, RX = 760;
  const batt = [0, 0.37, 0.73, 1].map((p) => Math.round(p * (TOTAL_FRAMES - 1)));
  const tapes: Array<[string, number, {from: number; to: number}?]> = [['WITHDRAWAL', 999], ['NAIK 145%', 999, {from: 100, to: 145}], ['FOKUS LEBIH PANJANG', 999], ['RESET DOPAMIN', 6]];
  const sub = Math.max(0, CHUNKS.findIndex((c) => c.words.some((i) => /testosteron/i.test(WORDS[i].w))));
  const kp = KEYPOINTS.find((c) => c.text === 'LINK DI BIO')!;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #10141B, #0A0D12)'}}>
      <H x={LX} y={40} t="UI SHEET · video 30 hari v3 — LAMA (dilarang) vs BARU" s={52} />
      <div style={{position: 'absolute', left: 700, top: 130, width: 2, height: UI_H - 180, background: '#2A3140'}} />
      <H x={LX} y={140} t="LAMA" s={44} c="#FF6A6A" />
      <H x={RX} y={140} t="BARU" s={44} c="#5BE37A" />

      {/* --- baterai --- */}
      <H x={LX} y={230} t="1 · Baterai" s={34} c="#C9D2E0" />
      <div style={{position: 'absolute', left: LX, top: 290}}><Img src={staticFile('old_ui/old_battery.png')} style={{width: 560, borderRadius: 12}} /></div>
      <Note x={LX} y={400} t="fill bar kontinu + petir statis di tengah" />
      <Note x={LX} y={430} t="% di luar casing (emosian/tidur/suami/...)" />
      <H x={RX} y={230} t="1 · SegmentBattery — LED segment 10 segmen + StrokeBolt" s={34} c="#C9D2E0" />
      {batt.map((f, i) => (
        <React.Fragment key={i}>
          <Clip x={RX + (i % 2) * 700} y={290 + Math.floor(i / 2) * 120} w={660} h={100} sy={180}><SegmentBattery f={f} /></Clip>
          <Note x={RX + 20 + (i % 2) * 700} y={292 + Math.floor(i / 2) * 120} t={`f ${f}`} />
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: RX, top: 540, width: 1360, height: 110, borderRadius: 14, background: '#161B24', border: '1px solid #2A3140'}}>
        <svg width={1360} height={110}>
          {[0, 4, 8, 12, 16, 24, 40].map((k, i) => <StrokeBolt key={i} x={90 + i * 120} y={55} s={1.6} f={k} />)}
        </svg>
        <Note x={900} y={40} t="petir: stroke-draw ulang tiap 45 frame" />
      </div>

      {/* --- poin penting --- */}
      <H x={LX} y={720} t="2 · Teks poin penting" s={34} c="#C9D2E0" />
      <div style={{position: 'absolute', left: LX, top: 780}}><Img src={staticFile('old_ui/old_kp_emosian.png')} style={{width: 580, borderRadius: 12}} /></div>
      <div style={{position: 'absolute', left: LX, top: 900}}><Img src={staticFile('old_ui/old_kp_tidur.png')} style={{width: 580, borderRadius: 12}} /></div>
      <Note x={LX} y={1010} t="kotak mint-cyan rounded + glow, pop" />
      <Note x={LX} y={1040} t="(+ kotak dark/yellow/red, callout poster)" />
      <H x={RX} y={720} t="2 · LabelMakerText — pita label maker, cetak kiri→kanan" s={34} c="#C9D2E0" />
      {tapes.map(([t, k, cnt], i) => (
        <div key={i} style={{position: 'absolute', left: RX, top: 780 + i * 150, width: 1360, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: i % 2 ? '#1B2230' : '#151A22', borderRadius: 14}}>
          <LabelTape text={t} k={k === 999 ? printFrames(t) + 20 : k} tilt={i % 2 ? 3 : -3} count={cnt} />
        </div>
      ))}
      <Note x={RX + 10} y={1385} t="baris 4 = sedang tercetak (frame 6, kepala cetak di tepi); 145% = COUNT 100→145" />

      {/* --- teks kiri bawah --- */}
      <H x={LX} y={1460} t="3 · Teks kiri bawah" s={34} c="#C9D2E0" />
      <div style={{position: 'absolute', left: LX, top: 1520}}><Img src={staticFile('old_ui/old_phase.png')} style={{width: 600, borderRadius: 12}} /></div>
      <Note x={LX} y={1610} t="pill gelap, slide dari kiri" />
      <H x={RX} y={1460} t="3 · TrackerCard — kartu kaca + bar aksen + ikon + 5 titik, ganti fase = flip" s={34} c="#C9D2E0" />
      {PHASE_CARDS.map((p, i) => (
        <Clip key={i} x={RX + (i % 2) * 700} y={1520 + Math.floor(i / 2) * 130} w={660} h={120} sy={1460}>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #3A2E4A, #1D2A36)'}} />
          <div style={{position: 'absolute', left: 150, top: 0}}><TrackerCard f={p.from + 40 + fr} /></div>
        </Clip>
      ))}
      {[2, 5, 9, 13].map((k, i) => (
        <Clip key={i} x={RX + (i % 2) * 700} y={1920 + Math.floor(i / 2) * 130} w={660} h={120} sy={1460}>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #3A2E4A, #1D2A36)'}} />
          <div style={{position: 'absolute', left: 150, top: 0}}><TrackerCard f={PHASE_CARDS[2].from + k} /></div>
          <div style={{position: 'absolute', left: 820, top: 1464, fontFamily: MONO, fontSize: 22, color: '#8C96A8'}}>+{k}</div>
        </Clip>
      ))}
      <Note x={RX} y={2185} t="flip fase 2→3: frame +2, +5 (kartu lama terbalik), +9, +13 (kartu baru muncul dari balik flip)" />

      {/* --- layout 9:16 mini --- */}
      <H x={LX} y={2260} t="4 · Layout 9:16 (skala 0,3) + chip panggung + subtitle / label" s={34} c="#C9D2E0" />
      {[PHASE_CARDS[0].from + 60, PHASE_CARDS[3].from + 40].map((f, i) => (
        <div key={i} style={{position: 'absolute', left: RX + i * 380, top: 2300, width: 324, height: 576, overflow: 'hidden', borderRadius: 10, border: '1px solid #2A3140'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: 'scale(0.3)', transformOrigin: '0 0',
            background: 'linear-gradient(180deg, #0B0D13 0%, #22253A 30%, #2B2C46 62%, #14151F 70%, #0B0D13 100%)'}}>
            <div style={{position: 'absolute', left: 140, top: 480, width: 800, height: 820, border: '4px dashed rgba(255,255,255,0.25)'}} />
            <svg width={1080} height={1920} style={{position: 'absolute'}}><StageChip x={540} y={560} text={i ? 'LINK DI BIO' : 'MALAM KE-1'} t={40} /></svg>
            <SegmentBattery f={f} />
            {i === 0 ? <SubtitleView f={Math.round(CHUNKS[sub].s * 30) + 4} /> : <LabelMakerText c={kp} f={Math.round(kp.s * 30) + 30} cx={540} cy={860} />}
            <TrackerCard f={f} />
          </div>
        </div>
      ))}
      <Note x={LX} y={2320} t="baterai y 205-255 · subtitle y 280-430" />
      <Note x={LX} y={2350} t="zona ilustrasi x 140-940, y 480-1300 (garis putus)" />
      <Note x={LX} y={2380} t="tracker x 80, y 1470-1570 · 260 px bawah kosong" />
      <Note x={LX} y={2410} t="chip panggung = di dalam dunia (ikut kamera)" />
    </AbsoluteFill>
  );
};
