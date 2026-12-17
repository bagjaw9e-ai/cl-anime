// RENDERER utama video "diguyur dopamin": section (tempat) aktif + transisi BESAR hanya saat ganti fase/tempat.
// ONE SHOT IN → OUT = satu section (oneShot.tsx), TANPA transisi: frame terakhir zoom in = frame pertama zoom out.
// ONE → F1: match cut bohlam warung → bohlam pasar malam. F1 → F2: fade lewat gelap. F2 → F3: match cut lampu dermaga → lampu jalan.
// F3 → F4: fade lewat gelap → reveal taman. Kamera mendorong ke objek bercahaya sebelum sambungan & mulai dari objek bercahaya sesudahnya;
// flare warna sumber → warna tujuan simetris di sambungan. Setelah VO selesai (VO_END_F) dunia DITAHAN sampai BGM habis.
// Vignette sangat tipis + subtitle TIDAK ikut kamera.
import React from 'react';
import {AbsoluteFill, Audio, Freeze, staticFile, useCurrentFrame} from 'remotion';
import {SectionDef, SectionWorld} from './scenes/engine';
import {ONE} from './scenes/oneShot';
import {F1} from './scenes/fase1';
import {F2} from './scenes/fase2';
import {F3} from './scenes/fase3';
import {F4} from './scenes/fase4';
import {MinimalVignette} from './places/Places';
import {SubtitleView} from './components/Subtitle';
import {BEATS, TOTAL_FRAMES, VO_END_F} from './timeline';
import {CY} from './cameraTrack';

type Trans = {type: 'none' | 'match' | 'dark'; pre: number; post: number; c0?: string; c1?: string};
export const SECTIONS: Array<SectionDef & {trans: Trans}> = [
  {...ONE, trans: {type: 'none', pre: 0, post: 0}},
  {...F1, trans: {type: 'match', pre: 10, post: 14, c0: '255,200,120', c1: '255,214,90'}},   // bohlam warung → bohlam kuning pasar
  {...F2, trans: {type: 'dark', pre: 14, post: 18}},                                          // fade lewat gelap
  {...F3, trans: {type: 'match', pre: 10, post: 14, c0: '255,210,150', c1: '240,240,220'}},   // lampu dermaga → lampu jalan
  {...F4, trans: {type: 'dark', pre: 12, post: 22}},                                          // fade lewat gelap → reveal taman
];

const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
// intensitas efek transisi di frame f (puncak di sambungan)
const transAt = (f: number) => {
  for (let i = 1; i < SECTIONS.length; i++) {
    const S = SECTIONS[i], tr = S.trans, seam = S.from;
    if (tr.type === 'none') continue;
    if (f >= seam - tr.pre && f < seam) return {tr, k: sm((f - (seam - tr.pre)) / tr.pre), side: 0};
    if (f >= seam && f < seam + tr.post) return {tr, k: 1 - sm((f - seam) / tr.post), side: 1};
  }
  return null;
};

export const Scene: React.FC<{f?: number}> = ({f: fo}) => {
  const fr = useCurrentFrame();
  const fs = fo ?? fr;              // frame overlay (subtitle)
  const f = Math.min(fs, VO_END_F); // frame dunia (ditahan setelah VO)
  let i = SECTIONS.findIndex((s) => f >= s.from && f < s.to);
  if (i < 0) i = SECTIONS.length - 1;
  const S = SECTIONS[i];
  const tr = transAt(f);
  let fx: React.ReactNode = null;
  if (tr && tr.tr.type === 'match') {
    const rgb = tr.side === 0 ? tr.tr.c0 : tr.tr.c1, k = tr.k * 0.92;
    fx = <AbsoluteFill style={{background: `radial-gradient(circle at 540px ${CY}px, rgba(255,255,255,${k}) 0px, rgba(${rgb},${k * 0.95}) 260px, rgba(${rgb},${k * 0.7}) 640px, rgba(${rgb},${k * 0.35}) 1200px)`}} />;
  } else if (tr && tr.tr.type === 'dark') {
    fx = <AbsoluteFill style={{background: '#000', opacity: tr.k}} />;
  }
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{background: '#04050A'}}>{fs > VO_END_F ? <Freeze frame={VO_END_F}><SectionWorld s={S} f={f} /></Freeze> : <SectionWorld s={S} f={f} />}</AbsoluteFill>
      {fx}
      <MinimalVignette />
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
