// RENDERER utama video "30 hari v3": section (tempat) aktif + transisi saat GANTI TEMPAT/FASE (cut quick-cut HOOK, zoom-through,
// whip, gelap/lampu, sapuan cahaya pagi, dissolve match cut), efek layar (fokus cahaya, vignette, grain, gradasi atas-bawah),
// overlay UI (tidak ikut kamera), audio.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {SectionDef, SectionWorld} from './scenes/engine';
import {Overlay} from './components/Overlay';
import {Grain, Vignette} from './components/Bg';
import {EdgeShade, FocusLight} from './screenFx';
import {KeyPoint} from './subtitles';
import {HOOK1, HOOK2, HOOK3, HOOK4} from './scenes/hook';
import {H13} from './scenes/hari1to3';
import {H7} from './scenes/hari7';
import {M2} from './scenes/minggu2';
import {CTA} from './scenes/cta';
import {M34} from './scenes/minggu3to4';
import {H66A, H66B} from './scenes/hari66';

type TransType = 'none' | 'cut' | 'dissolve' | 'whip' | 'dark' | 'zoom' | 'light';
type Trans = {type: TransType; dur: number};
export const SECTIONS: Array<SectionDef & {trans: Trans}> = [
  {...HOOK1, trans: {type: 'none', dur: 0}},
  {...HOOK2, trans: {type: 'cut', dur: 0}},
  {...HOOK3, trans: {type: 'cut', dur: 0}},
  {...HOOK4, trans: {type: 'cut', dur: 0}},
  {...H13, trans: {type: 'zoom', dur: 12}},     // tembus whiteboard -> kamar kos
  {...H7, trans: {type: 'whip', dur: 10}},      // whip keluar kos -> lapangan
  {...M2, trans: {type: 'dark', dur: 20}},      // lampu sorot padam -> laundry menyala
  {...CTA, trans: {type: 'dark', dur: 20}},     // gelap -> spotlight
  {...M34, trans: {type: 'light', dur: 18}},    // sapuan cahaya pagi
  {...H66A, trans: {type: 'zoom', dur: 14}},
  {...H66B, trans: {type: 'dissolve', dur: 14}}, // match cut laut -> jendela pagi
];

// posisi teks poin penting (label maker) per beat: di pusat subjek, digeser supaya wajah/objek utama tetap terbaca
const KEY_POS: Record<number, [number, number]> = {
  1: [540, 1170], 4: [540, 1235], 5: [540, 1180], 7: [540, 720], 12: [540, 1180], 14: [540, 1170], 16: [540, 1120], 22: [540, 1160],
  24: [540, 1180], 27: [540, 1180], 28: [540, 1180], 32: [540, 1230], 34: [540, 1180], 35: [540, 1180], 37: [540, 1235], 38: [540, 1240], 41: [540, 1180],
};
const keyPos = (c: KeyPoint): [number, number] => KEY_POS[c.beat] ?? [540, 1170];

const World: React.FC<{s: SectionDef; f: number}> = ({s, f}) => {
  const fc = s.focus ? s.focus(f) : [540, 880, 520, 660];
  return (
    <AbsoluteFill style={{background: '#05060A'}}>
      <SectionWorld s={s} f={f} />
      <FocusLight cx={fc[0]} cy={fc[1]} rx={fc[2]} ry={fc[3]} dim={s.dim ?? 0.5} color={s.spot ?? '#FFE7C8'} />
    </AbsoluteFill>
  );
};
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
    if (tr.type === 'dissolve') {
      body = (<><World s={P} f={f} /><AbsoluteFill style={{opacity: e}}><World s={S} f={f} /></AbsoluteFill></>);
    } else if (tr.type === 'whip') {
      const bl = Math.sin(p * Math.PI) * 18;
      body = (<>
        <AbsoluteFill style={{transform: `translateX(${-1080 * e}px)`, filter: `blur(${bl}px)`}}><World s={P} f={f} /></AbsoluteFill>
        <AbsoluteFill style={{transform: `translateX(${1080 * (1 - e)}px)`, filter: `blur(${bl}px)`}}><World s={S} f={f} /></AbsoluteFill>
      </>);
    } else if (tr.type === 'dark') {
      body = p < 0.5
        ? (<><World s={P} f={f} /><AbsoluteFill style={{background: '#000', opacity: Math.min(1, p * 2.2)}} /></>)
        : (<><World s={S} f={f} /><AbsoluteFill style={{background: '#000', opacity: Math.max(0, 1 - (p - 0.5) * 2)}} /></>);
    } else if (tr.type === 'zoom') {
      // zoom-through: tempat lama membesar & memudar (tembus), tempat baru masuk dari sedikit kecil
      body = (<>
        <World s={S} f={f} />
        <AbsoluteFill style={{transform: `scale(${1 + e * 1.6})`, transformOrigin: '50% 46%', opacity: 1 - e, filter: `blur(${e * 10}px)`}}><World s={P} f={f} /></AbsoluteFill>
      </>);
    } else if (tr.type === 'light') {
      // sapuan cahaya pagi kiri -> kanan
      const x = -600 + e * 2300;
      body = (<>
        {p < 0.5 ? <World s={P} f={f} /> : <World s={S} f={f} />}
        <AbsoluteFill style={{background: `linear-gradient(100deg, rgba(255,240,200,0) ${x - 500}px, rgba(255,240,200,0.95) ${x}px, rgba(255,240,200,0) ${x + 500}px)`}} />
        <AbsoluteFill style={{background: '#FFF4D8', opacity: Math.sin(p * Math.PI) * 0.55}} />
      </>);
    }
  }
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {body}
      <Vignette strength={0.5} />
      <Grain opacity={0.04} />
      <EdgeShade top={0.5} bottom={0.55} />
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

// cek framing: 2 still per beat (awal+mid... frame dipilih di BEAT_STILL_FRAMES), dirangkai jadi contact sheet
import {BEATS} from './timeline';
export const BEAT_STILL_FRAMES = BEATS.flatMap((b) => [b.f0 + Math.min(10, Math.round((b.f1 - b.f0) * 0.3)), Math.round(b.f0 + (b.f1 - b.f0) * 0.75)]);
export const BeatStills: React.FC = () => {
  const i = useCurrentFrame();
  return <Scene f={BEAT_STILL_FRAMES[Math.min(i, BEAT_STILL_FRAMES.length - 1)]} />;
};
