// FASE F (kalimat 24-26): halaman depan menjelang subuh → fajar emas. Sinar radial = matahari terbit di latar.
import React from 'react';
import {FrontYard, ZF} from '../backgrounds/PlacesDEF';
import {FOOT} from '../backgrounds/tones';
import {BandagedBrainCard, TapFinger, UpArrow} from '../illustrations/big';
import {INK, clamp, popS} from '../theme';
import {ModePanel, RED, Stars4} from '../components/ui';
import {pr, tk} from '../characterTrack';
import {B, TOTAL_FRAMES, W} from '../timeline';
import {Man, Pop, SetProps, Stage, Wife} from './engine';
const y = (s: number) => FOOT - 206 * s;
export const DAWN = (f: number) => tk(f, [[0, 0], [B(25) - 10, 0.12], [B(26) - 4, 0.42], [W(26, 'neuroplasticity'), 0.82], [W(26, 'dan'), 1]], 40);

export const SetF24: React.FC<SetProps> = ({f, cam, p}) => (
  <g><FrontYard cam={cam} f={f} p={p} hx={ZF.gate} dawn={DAWN(f)} /><Stage cam={cam} z={ZF.gate}><Man id="F24" f={f} y={y(1.02)} s={1.02} look={(q) => q > W(24, 'adiksi') ? [0.3, -0.9] : [0, 0]} /></Stage></g>);

export const SetF25: React.FC<SetProps> = ({f, cam, p}) => { const c0 = W(25, 'langsung') - 4, sw = Math.sin(f * 0.06) * 2.4 + Math.sin((f - c0) * 0.3) * 7 * clamp(1 - (f - c0) / 40); return (
  <g><FrontYard cam={cam} f={f} p={p} hx={ZF.tree} dawn={DAWN(f)} />
    <Stage cam={cam} z={ZF.tree}>
      <Wife id="F25" f={f} x={300} y={y(1)} s={1} wind={0.4} look={() => [0, 0]} />
      {/* kartu otak digantung di dahan pohon */}
      {f >= c0 ? <g transform={`rotate(${sw} 776 380)`} opacity={clamp((f - c0) / 4)}><path d="M700,300 L742,590 M852,300 L810,590" stroke={INK} strokeWidth={9} /><g transform="translate(776,866)"><BandagedBrainCard heal={0} f={f} t={f - c0} s={0.96} /></g></g> : null}
      <Pop f={f} a={W(25, 'kalau')} b={W(25, 'yang')} x={540} y={448}><ModePanel title="PERINGATAN" state="ADIKSI MASIH ADA" c={RED} ico="seru" pct={0.5 + 0.5 * Math.abs(Math.sin(f * 0.2))} f={f} w={760} blink /></Pop>
    </Stage></g>); };

export const SetF26: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.96, l0 = W(26, 'link') - 6, l1 = W(26, 'pulihkan') - 14, hl = pr(f, W(26, 'pulihkan') - 6, W(26, 'dan') + 14), cta = f >= l0 && f < l1 + 8 ? clamp((l1 + 8 - f) / 6) * popS(f - l0, 9) : 0; return (
  <g><FrontYard cam={cam} f={f} p={p} hx={ZF.open} dawn={DAWN(f)} />
    <Stage cam={cam} z={ZF.open}>
      {/* papan sandar kartu otak di rumput */}
      <g transform="translate(1104,0)"><path d="M-120,1290 L-40,560 M120,1290 L40,560 M0,1250 V560" stroke={INK} strokeWidth={32} strokeLinecap="round" /><path d="M-120,1290 L-40,560 M120,1290 L40,560 M0,1250 V560" stroke="#8A5B3C" strokeWidth={17} strokeLinecap="round" /><path d="M-150,1150 H150" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M-150,1150 H150" stroke="#A8714A" strokeWidth={18} strokeLinecap="round" /><g transform="translate(0,858)"><BandagedBrainCard heal={hl} f={f} s={0.98} /></g></g>
      <g transform="translate(560,800)"><Stars4 f={f} t={f - B(26)} n={11} w={1200} h={760} c={['#FFF3B0', '#fff', '#FFC24D']} /></g>
      <Wife id="F26" f={f} x={790} y={y(s)} s={s} wind={0.5} look={() => [-0.5, -0.5]} />
      <Man id="F26" f={f} x={470} y={y(s)} s={s} look={(q) => q > W(26, 'dan') + 20 ? [0.4, -0.5] : [-0.1, 0]} />
      {/* CTA terkunci repo: panah ke atas + jari mengetuk di tombol LINK DI BIO */}
      {cta > 0 ? <g opacity={clamp(cta)}><g transform={`translate(330,1118) scale(${cta})`}><TapFinger f={f} s={0.72} /></g><g transform={`translate(66,930) scale(${cta})`}><UpArrow f={f} s={0.74} /></g></g> : null}
    </Stage></g>); };
export const _end = TOTAL_FRAMES;
