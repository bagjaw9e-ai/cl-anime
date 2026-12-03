// RENDERER utama video promo Stop PMO: section (tempat) aktif + transisi saat GANTI TEMPAT (cut, dissolve/match cut, whip),
// efek layar (fokus cahaya, vignette, grain, gradasi atas-bawah), overlay UI (tidak ikut kamera), audio.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {SectionDef, SectionWorld} from './scenes/engine';
import {HOOK_SECTIONS} from './scenes/hook';
import {ONESHOT} from './scenes/oneShot';
import {SEC1} from './scenes/sec1';
import {SEC2} from './scenes/sec2';
import {Overlay} from './components/UI';
import {Grain, Vignette} from './components/Bg';
import {EdgeShade, FocusLight} from './screenFx';
import {KeyPoint} from './subtitles';

type Trans = {type: 'none' | 'cut' | 'dissolve' | 'whip' | 'dark'; dur: number};
export const SECTIONS: Array<SectionDef & {trans: Trans}> = [
  {...HOOK_SECTIONS[0], trans: {type: 'none', dur: 0}},
  {...HOOK_SECTIONS[1], trans: {type: 'cut', dur: 0}},
  {...HOOK_SECTIONS[2], trans: {type: 'cut', dur: 0}},
  {...HOOK_SECTIONS[3], trans: {type: 'cut', dur: 0}},
  {...ONESHOT, trans: {type: 'cut', dur: 0}},
  {...SEC1, trans: {type: 'dissolve', dur: 8}},
  {...SEC2, trans: {type: 'whip', dur: 10}},
];

// posisi teks poin penting per beat (digeser dari pusat subjek ke bawah supaya subjek tetap terbaca)
const KEY_POS: Record<number, [number, number]> = {2: [540, 1330], 4: [540, 1330], 5: [540, 1340], 6: [540, 1330], 8: [540, 1370], 10: [540, 1400]};
const keyPos = (c: KeyPoint): [number, number] => KEY_POS[c.beat] ?? [540, 1330];

const World: React.FC<{s: SectionDef; f: number}> = ({s, f}) => {
  const fc = s.focus ? s.focus(f) : [540, 890, 520, 660];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <SectionWorld s={s} f={f} />
      <FocusLight cx={fc[0]} cy={fc[1]} rx={fc[2]} ry={fc[3]} dim={s.dim ?? 0.5} color={s.spot ?? '#FFE7C8'} />
    </AbsoluteFill>
  );
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  let i = SECTIONS.findIndex((s) => f >= s.from && f < s.to);
  if (i < 0) i = SECTIONS.length - 1;
  const S = SECTIONS[i], P = SECTIONS[i - 1];
  const local = f - S.from, tr = S.trans;
  let body: React.ReactNode = <World s={S} f={f} />;
  if (P && local < tr.dur) {
    const p = local / tr.dur;
    if (tr.type === 'dissolve') {
      body = (<>
        <World s={P} f={f} />
        <AbsoluteFill style={{opacity: p}}><World s={S} f={f} /></AbsoluteFill>
      </>);
    } else if (tr.type === 'whip') {
      const e = interpolate(p, [0, 1], [0, 1], {easing: (x) => x * x * (3 - 2 * x)});
      const bl = Math.sin(p * Math.PI) * 16;
      body = (<>
        <AbsoluteFill style={{transform: `translateX(${-1080 * e}px)`, filter: `blur(${bl}px)`}}><World s={P} f={f} /></AbsoluteFill>
        <AbsoluteFill style={{transform: `translateX(${1080 * (1 - e)}px)`, filter: `blur(${bl}px)`}}><World s={S} f={f} /></AbsoluteFill>
      </>);
    } else if (tr.type === 'dark') {
      body = p < 0.5
        ? (<><World s={P} f={f} /><AbsoluteFill style={{background: '#000', opacity: Math.min(1, p * 2.2)}} /></>)
        : (<><World s={S} f={f} /><AbsoluteFill style={{background: '#000', opacity: Math.max(0, 1 - (p - 0.5) * 2)}} /></>);
    }
  }
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {body}
      <Vignette strength={0.55} />
      <Grain opacity={S.grain ? S.grain(f) : 0.045} />
      <EdgeShade top={0.5} bottom={0.55} />
      <Overlay f={f} keyPos={keyPos} />
    </AbsoluteFill>
  );
};

export const Main: React.FC<{audio?: 'vo' | 'mix' | 'none'}> = ({audio = 'vo'}) => (
  <AbsoluteFill>
    <Scene />
    {audio === 'vo' && <Audio src={staticFile('voiceover.m4a')} />}
    {audio === 'mix' && <Audio src={staticFile('mix_final.wav')} />}
  </AbsoluteFill>
);
// (tanpa BGM: audio 'mix' = VO + SFX)

export const Animatic: React.FC<{audio?: 'vo' | 'mix' | 'none'}> = ({audio = 'vo'}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <div style={{width: 1080, height: 1920, transform: 'scale(0.5)', transformOrigin: '0 0', position: 'absolute'}}><Scene /></div>
    {audio === 'vo' && <Audio src={staticFile('voiceover.m4a')} />}
    {audio === 'mix' && <Audio src={staticFile('mix_final.wav')} />}
  </AbsoluteFill>
);
