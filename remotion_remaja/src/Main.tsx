// RENDERER utama video "sejak remaja": section (tempat) aktif + transisi BESAR hanya saat ganti jebakan/tempat.
// ONE SHOT IN → OUT = satu section, TANPA transisi. ONE → J1: match cut lampu gang → lampu sorot (posisi layar sama). J1 → J2: match cut muka jam → papan LED.
// J2 → J3: lampu kanopi padam → gelap → reveal jembatan. Setelah VO selesai (VO_END_F) dunia DITAHAN sampai BGM habis.
// Vignette sangat tipis, maskot baterai & subtitle TIDAK ikut kamera; maskot terus hidup sampai 100% di frame terakhir.
import React from 'react';
import {AbsoluteFill, Audio, Freeze, staticFile, useCurrentFrame} from 'remotion';
import {SectionDef, SectionWorld} from './scenes/engine';
import {ONE} from './scenes/oneShot';
import {J1} from './scenes/jebakan1';
import {J2} from './scenes/jebakan2';
import {J3} from './scenes/jebakan3';
import {MinimalVignette} from './places/Places';
import {SubtitleView} from './components/Subtitle';
import {BatCue, BatteryMascot} from './components/BatteryMascot';
import {BEATS, TOTAL_FRAMES, VO_END_F, beatF, wordInBeat} from './timeline';

type Trans = {type: 'none' | 'match' | 'dark'; pre: number; post: number; c0?: string; c1?: string; at?: [number, number]};
export const SECTIONS: Array<SectionDef & {trans: Trans}> = [
  {...ONE, trans: {type: 'none', pre: 0, post: 0}},
  {...J1, trans: {type: 'match', pre: 9, post: 14, c0: '169,203,255', c1: '246,240,214', at: [700, 362]}}, // lampu gang → lampu sorot
  {...J2, trans: {type: 'match', pre: 8, post: 12, c0: '255,74,58', c1: '255,74,58', at: [540, 790]}},      // muka jam → angka LED
  {...J3, trans: {type: 'dark', pre: 14, post: 20}},
];
// gestur maskot: melambai tiap ganti fase, tutup mata saat zoom in one shot & "brain fog", tepok jidat di "kok kepala gue berat", jempol di akhir
export const BAT_CUES: BatCue[] = [
  [92, 168, 'cover'], [beatF(3), beatF(3) + 34, 'wave'], [beatF(14), beatF(14) + 34, 'wave'], [beatF(28) + 4, beatF(28) + 40, 'wave'],
  [wordInBeat(28, 'Kok') - 4, wordInBeat(28, 'Kok') + 44, 'palm'], [wordInBeat(29, 'brain') - 4, wordInBeat(29, 'brain') + 46, 'cover'], [TOTAL_FRAMES - 26, TOTAL_FRAMES + 40, 'thumb'],
];

const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const transAt = (f: number) => {
  for (let i = 1; i < SECTIONS.length; i++) {
    const S = SECTIONS[i], tr = S.trans, seam = S.from;
    if (f >= seam - tr.pre && f < seam) return {tr, k: sm((f - (seam - tr.pre) + 1) / tr.pre), side: 0};
    if (f >= seam && f < seam + tr.post) return {tr, k: 1 - sm((f - seam) / tr.post), side: 1};
  }
  return null;
};

export const Scene: React.FC<{f?: number}> = ({f: fo}) => {
  const fr = useCurrentFrame();
  const fs = fo ?? fr;              // frame overlay (subtitle + baterai)
  const f = Math.min(fs, VO_END_F); // frame dunia (ditahan setelah VO)
  let i = SECTIONS.findIndex((s) => f >= s.from && f < s.to);
  if (i < 0) i = SECTIONS.length - 1;
  const S = SECTIONS[i];
  const tr = transAt(f);
  let fx: React.ReactNode = null;
  if (tr && tr.tr.type === 'match') {
    const rgb = tr.side === 0 ? tr.tr.c0 : tr.tr.c1, k = tr.k * 0.95, [ax, ay] = tr.tr.at ?? [540, 790];
    fx = <AbsoluteFill style={{background: `radial-gradient(circle at ${ax}px ${ay}px, rgba(255,255,255,${k}) 0px, rgba(${rgb},${k * 0.96}) 240px, rgba(${rgb},${k * 0.8}) 700px, rgba(${rgb},${k * 0.6}) 1500px)`}} />;
  } else if (tr && tr.tr.type === 'dark') fx = <AbsoluteFill style={{background: '#000', opacity: tr.k}} />;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{background: '#04050A'}}>{fs > VO_END_F ? <Freeze frame={VO_END_F}><SectionWorld s={S} f={f} /></Freeze> : <SectionWorld s={S} f={f} />}</AbsoluteFill>
      {fx}
      <MinimalVignette />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><BatteryMascot f={fs} total={TOTAL_FRAMES} cues={BAT_CUES} /></svg>
      <SubtitleView f={fs} />
    </AbsoluteFill>
  );
};

export const Main: React.FC<{audio?: 'vo' | 'mix' | 'none'}> = ({audio = 'mix'}) => (
  <AbsoluteFill>
    <Scene />
    {audio === 'vo' && <Audio src={staticFile('voiceover.m4a')} />}
    {audio === 'mix' && <Audio src={staticFile('mix_final.wav')} />}
  </AbsoluteFill>
);

// animatic 540x960: semua visual + subtitle + VO (tanpa SFX/BGM)
export const Animatic: React.FC<{audio?: 'vo' | 'mix' | 'none'}> = ({audio = 'vo'}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <div style={{width: 1080, height: 1920, transform: 'scale(0.5)', transformOrigin: '0 0', position: 'absolute'}}><Scene /></div>
    {audio === 'vo' && <Audio src={staticFile('voiceover.m4a')} />}
    {audio === 'mix' && <Audio src={staticFile('mix_final.wav')} />}
  </AbsoluteFill>
);

// cek framing: 2 still per beat (dirangkai jadi contact sheet)
export const BEAT_STILL_FRAMES = [...new Set(BEATS.flatMap((b) => [b.f0 + Math.min(14, Math.round((b.f1 - b.f0) * 0.3)), Math.round(b.f0 + (b.f1 - b.f0) * 0.75)]))]
  .sort((a, b) => a - b).filter((f) => f < TOTAL_FRAMES);
export const BeatStills: React.FC = () => {
  const i = useCurrentFrame();
  const f = BEAT_STILL_FRAMES[Math.min(i, BEAT_STILL_FRAMES.length - 1)];
  return <Freeze frame={f}><Scene f={f} /></Freeze>;
};
