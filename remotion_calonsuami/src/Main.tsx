// RENDERER utama video "calon suami pecandu PMO": section (tempat) aktif + transisi HANYA saat ganti tempat/fase.
// ONE SHOT IN → OUT: TANPA transisi — kamera kontinu (zoom in berakhir 3x di HP saku, zoom out mulai 3x di HP tangan), flare pink HP di layar
// simetris di batas frame (frame terakhir IN = frame pertama OUT). OUT → F1 blur dissolve, F1 → F2 whip slide horizontal + motion blur,
// F2 → F3 light sweep, F3 → PENUTUP blur dissolve. Background full-screen TANPA vignette. Overlay (teks fase, baterai, subtitle, poin penting)
// tidak ikut kamera. Setelah VO selesai, dunia ditahan di frame terakhir VO sampai BGM habis (baterai tetap jalan sampai 100%).
import React from 'react';
import {AbsoluteFill, Audio, Freeze, staticFile, useCurrentFrame} from 'remotion';
import {SectionDef, SectionWorld} from './scenes/engine';
import {KeyPos, Overlay} from './components/Overlay';
import {IN} from './scenes/oneShotIn';
import {OUT} from './scenes/oneShotOut';
import {F1} from './scenes/fase1';
import {F2} from './scenes/fase2';
import {F3} from './scenes/fase3';
import {END_S} from './scenes/penutup';
import {BEATS, TOTAL_FRAMES, VO_FRAMES, beatF} from './timeline';
import {KEYPOINTS} from './subtitles';

type TransType = 'none' | 'blur' | 'whip' | 'sweep';
type Trans = {type: TransType; dur: number};
export const SECTIONS: Array<SectionDef & {trans: Trans}> = [
  {...IN, trans: {type: 'none', dur: 0}},
  {...OUT, trans: {type: 'none', dur: 0}},   // ONE SHOT: tanpa transisi
  {...F1, trans: {type: 'blur', dur: 18}},   // blur dissolve → reveal panggung
  {...F2, trans: {type: 'whip', dur: 14}},   // whip slide horizontal + motion blur
  {...F3, trans: {type: 'sweep', dur: 22}},  // light sweep senja
  {...END_S, trans: {type: 'blur', dur: 18}},
];

// flare pink HP (sambungan ONE SHOT): simetris di sekitar batas IN|OUT
const SEAM = beatF(2);
const flareAt = (f: number) => { const d = Math.abs(f + 0.5 - SEAM); return d > 36 ? 0 : 0.9 * (1 - (d / 36) ** 1.6); };
// sapuan cahaya kuning hangat ala ref-1 di dalam fase (B15 pemulihan)
const SWEEPS: Array<[number, number, string]> = [[beatF(15), 26, '255,231,160']];

// posisi poin penting (layar): default di bawah zona ilustrasi (subtitle disembunyikan saat poin tampil) supaya wajah & objek tetap terbaca
const KEY_POS: Record<number, [number, number]> = {};
const keyPos = (beat: number): KeyPos => { const p = KEY_POS[beat] ?? [540, 1330]; return {x: p[0], y: p[1]}; };

const World: React.FC<{s: SectionDef; f: number}> = ({s, f}) => (
  <AbsoluteFill style={{background: '#05060A'}}><SectionWorld s={s} f={f} /></AbsoluteFill>
);
const ease = (x: number) => x * x * (3 - 2 * x);
const Sweep: React.FC<{p: number; rgb: string}> = ({p, rgb}) => {
  const x = -700 + ease(p) * 2500;
  return (<>
    <AbsoluteFill style={{background: `linear-gradient(105deg, rgba(${rgb},0) ${x - 560}px, rgba(${rgb},0.9) ${x}px, rgba(${rgb},0) ${x + 560}px)`}} />
    <AbsoluteFill style={{background: `rgb(${rgb})`, opacity: Math.sin(p * Math.PI) * 0.35}} />
  </>);
};

export const Scene: React.FC<{f?: number}> = ({f: fo}) => {
  const fr = useCurrentFrame();
  const fAll = fo ?? fr;
  const f = Math.min(fAll, VO_FRAMES - 1); // dunia ditahan setelah VO selesai
  let i = SECTIONS.findIndex((s) => f >= s.from && f < s.to);
  if (i < 0) i = SECTIONS.length - 1;
  const S = SECTIONS[i], P = SECTIONS[i - 1];
  const local = f - S.from, tr = S.trans;
  let body: React.ReactNode = <World s={S} f={f} />;
  if (P && local < tr.dur) {
    const p = local / tr.dur, e = ease(p), fp = Math.min(f, P.to - 1);
    if (tr.type === 'blur') {
      body = (<>
        <AbsoluteFill style={{filter: `blur(${(1 - e) * 18}px)`}}><World s={S} f={f} /></AbsoluteFill>
        <AbsoluteFill style={{opacity: 1 - e, filter: `blur(${e * 18}px)`}}><World s={P} f={fp} /></AbsoluteFill>
      </>);
    } else if (tr.type === 'whip') {
      const bl = Math.sin(p * Math.PI) * 22;
      body = (<>
        <AbsoluteFill style={{transform: `translateX(${-1080 * e}px)`, filter: `blur(${bl}px)`}}><World s={P} f={fp} /></AbsoluteFill>
        <AbsoluteFill style={{transform: `translateX(${1080 * (1 - e)}px)`, filter: `blur(${bl}px)`}}><World s={S} f={f} /></AbsoluteFill>
      </>);
    } else if (tr.type === 'sweep') {
      body = (<>
        {p < 0.5 ? <World s={P} f={fp} /> : <World s={S} f={f} />}
        <Sweep p={p} rgb="255,214,170" />
      </>);
    }
  }
  const fl = flareAt(f);
  const sw = SWEEPS.find(([s0, d]) => f >= s0 && f < s0 + d);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {body}
      {fl > 0.001 && <AbsoluteFill style={{background: `radial-gradient(circle at 540px 845px, rgba(255,235,245,${fl}) 0px, rgba(255,150,200,${fl * 0.92}) 300px, rgba(255,79,154,${fl * 0.7}) 640px, rgba(120,10,50,${fl * 0.2}) 1100px)`}} />}
      {sw && <Sweep p={(f - sw[0]) / sw[1]} rgb={sw[2]} />}
      <Overlay f={fAll} keyPos={keyPos} />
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
  return <Freeze frame={f}><Scene f={f} /></Freeze>;
};
