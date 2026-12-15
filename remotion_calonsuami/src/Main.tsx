// RENDERER utama video "kortisol & magnesium": section (tempat) aktif + transisi HANYA saat ganti tempat/fase
// (HOOK quick cut wastafel → meja → kasur = awal ONE SHOT tanpa transisi; zoom-through ke arcade, sapuan cahaya ke dapur,
// gelap ke taksi, slide naik ala editor ke taman). Background full-screen TANPA vignette/edge shade/focus light: fokus lewat cahaya objek
// + DOF blur background. Overlay UI (teks fase, baterai, subtitle, poin penting) tidak ikut kamera.
import React from 'react';
import {AbsoluteFill, Audio, Freeze, staticFile, useCurrentFrame} from 'remotion';
import {SectionDef, SectionWorld} from './scenes/engine';
import {KeyPos, Overlay} from './components/Overlay';
import {HK1, HK2} from './scenes/hook';
import {ONESHOT} from './scenes/oneShot';
import {F1} from './scenes/fase1';
import {F2} from './scenes/fase2';
import {F3} from './scenes/fase3';
import {F4} from './scenes/fase4';
import {BEATS, TOTAL_FRAMES} from './timeline';
import {KEYPOINTS} from './subtitles';

type TransType = 'none' | 'cut' | 'zoom' | 'light' | 'dark' | 'slideUp';
type Trans = {type: TransType; dur: number};
export const SECTIONS: Array<SectionDef & {trans: Trans}> = [
  {...HK1, trans: {type: 'none', dur: 0}},
  {...HK2, trans: {type: 'cut', dur: 0}},        // quick cut
  {...ONESHOT, trans: {type: 'cut', dur: 0}},    // quick cut ke kasur malam = frame pertama ONE SHOT
  {...F1, trans: {type: 'zoom', dur: 14}},       // tembus balon KORTISOL → arcade
  {...F2, trans: {type: 'light', dur: 18}},      // sapuan cahaya siang → dapur
  {...F3, trans: {type: 'dark', dur: 20}},       // gelap → taksi malam hujan
  {...F4, trans: {type: 'slideUp', dur: 14}},    // slide naik ala editor → taman
];

// posisi poin penting (layar) per beat: di pusat subjek, di atas kepala/objek supaya wajah tetap terbaca
const KEY_POS: Record<number, [number, number]> = {
  1: [540, 1180], 3: [540, 1170], 4: [540, 1200], 5: [580, 1180], 7: [540, 1190], 9: [540, 1200], 10: [540, 1200], 11: [540, 1230],
  18: [540, 1190], 19: [540, 1215], 24: [560, 1180], 25: [540, 1190], 26: [540, 1190], 27: [600, 1200], 28: [540, 1190],
};
const keyPos = (beat: number): KeyPos => { const p = KEY_POS[beat] ?? [540, 560]; return {x: p[0], y: p[1]}; };

const World: React.FC<{s: SectionDef; f: number}> = ({s, f}) => (
  <AbsoluteFill style={{background: '#05060A'}}><SectionWorld s={s} f={f} /></AbsoluteFill>
);
const ease = (x: number) => x * x * (3 - 2 * x);

export const Scene: React.FC<{f?: number}> = ({f: fo}) => {
  const fr = useCurrentFrame();
  const f = fo ?? fr;
  let i = SECTIONS.findIndex((s) => f >= s.from && f < s.to);
  if (i < 0) i = SECTIONS.length - 1;
  const S = SECTIONS[i], P = SECTIONS[i - 1];
  const local = f - S.from, tr = S.trans;
  let body: React.ReactNode = <World s={S} f={f} />;
  if (P && local < tr.dur) {
    const p = local / tr.dur, e = ease(p);
    if (tr.type === 'dark') {
      body = p < 0.5
        ? (<><World s={P} f={f} /><AbsoluteFill style={{background: '#000', opacity: Math.min(1, p * 2.2)}} /></>)
        : (<><World s={S} f={f} /><AbsoluteFill style={{background: '#000', opacity: Math.max(0, 1 - (p - 0.5) * 2)}} /></>);
    } else if (tr.type === 'zoom') {
      // zoom-through: tempat lama membesar & memudar (tembus), tempat baru masuk dari sedikit kecil
      body = (<>
        <AbsoluteFill style={{transform: `scale(${0.9 + 0.1 * e})`, transformOrigin: '50% 44%'}}><World s={S} f={f} /></AbsoluteFill>
        <AbsoluteFill style={{transform: `scale(${1 + e * 1.8})`, transformOrigin: '50% 44%', opacity: 1 - e, filter: `blur(${e * 12}px)`}}><World s={P} f={f} /></AbsoluteFill>
      </>);
    } else if (tr.type === 'light') {
      // sapuan cahaya siang kiri → kanan (glow ala ref-1)
      const x = -600 + e * 2300;
      body = (<>
        {p < 0.5 ? <World s={P} f={f} /> : <World s={S} f={f} />}
        <AbsoluteFill style={{background: `linear-gradient(100deg, rgba(240,255,235,0) ${x - 520}px, rgba(240,255,235,0.95) ${x}px, rgba(240,255,235,0) ${x + 520}px)`}} />
        <AbsoluteFill style={{background: '#F4FFF0', opacity: Math.sin(p * Math.PI) * 0.6}} />
      </>);
    } else if (tr.type === 'slideUp') {
      // slide ala editor (ref-2): tempat lama naik keluar, tempat baru naik dari bawah, blur gerak vertikal
      const bl = Math.sin(p * Math.PI) * 14;
      body = (<>
        <AbsoluteFill style={{transform: `translateY(${-1920 * e}px)`, filter: `blur(${bl}px)`}}><World s={P} f={f} /></AbsoluteFill>
        <AbsoluteFill style={{transform: `translateY(${1920 * (1 - e)}px)`, filter: `blur(${bl}px)`}}><World s={S} f={f} /></AbsoluteFill>
      </>);
    }
  }
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {body}
      <Overlay f={f} keyPos={keyPos} />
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

export const Animatic: React.FC<{audio?: 'vo' | 'mix' | 'none'}> = ({audio = 'vo'}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <div style={{width: 1080, height: 1920, transform: 'scale(0.5)', transformOrigin: '0 0', position: 'absolute'}}><Scene /></div>
    {audio === 'vo' && <Audio src={staticFile('voiceover.m4a')} />}
    {audio === 'mix' && <Audio src={staticFile('mix_final.wav')} />}
  </AbsoluteFill>
);

// cek framing: 2 still per beat + frame tiap poin penting (setelah POP), dirangkai jadi contact sheet
export const BEAT_STILL_FRAMES = [...new Set([
  ...BEATS.flatMap((b) => [b.f0 + Math.min(10, Math.round((b.f1 - b.f0) * 0.3)), Math.round(b.f0 + (b.f1 - b.f0) * 0.75)]),
  ...KEYPOINTS.map((c) => Math.round(c.s * 30) + 12),
])].sort((a, b) => a - b).filter((f) => f < TOTAL_FRAMES);
export const BeatStills: React.FC = () => {
  const i = useCurrentFrame();
  const f = BEAT_STILL_FRAMES[Math.min(i, BEAT_STILL_FRAMES.length - 1)];
  // Freeze: rig karakter & overlay membaca useCurrentFrame() = frame absolut
  return <Freeze frame={f}><Scene f={f} /></Freeze>;
};
