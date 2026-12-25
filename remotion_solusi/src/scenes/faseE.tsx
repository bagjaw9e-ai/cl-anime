// FASE E (kalimat 18-23): teras belakang malam hujan. Fokus ISTRI; suami samar di balik pintu kaca. Istri selalu dress kuning.
import React from 'react';
import {BackPorch, FrontRain, ZE} from '../backgrounds/PlacesDEF';
import {FOOT} from '../backgrounds/tones';
import {TimelineBoard} from '../illustrations/big';
import {StickerLabel} from '../illustrations/base';
import {HeadStack, MarkSticker, ModePanel, RadialBurst} from '../components/ui';
import {FlatFemale} from '../components/FlatFemale';
import {ISTRI, fnPoses, pr, pulse, tk} from '../characterTrack';
import {STK, clamp, eo, io, lerp} from '../theme';
import {B, W} from '../timeline';
import {Man, Pop, SetProps, Stage, Wife} from './engine';
const y = (s: number) => FOOT - 206 * s;

export const SetE18: React.FC<SetProps> = ({f, cam, p}) => { const l = B(18) + 10, fk = f < l ? 0.04 : f < l + 26 ? ([1, 0, 0, 1, 1, 0, 1][Math.floor((f - l) / 3)] ?? 1) * 0.5 + 0.2 : lerp(0.7, 1, pr(f, l + 26, l + 40)), s = 1.03, r = B(19) + 6; return (
  <g><BackPorch cam={cam} f={f} p={p} hx={ZE.door} lamp={fk} storm={0.5} doorLit={0.34} inside={<g opacity={0.5} style={{filter: 'blur(2.4px)'}}><Man id="E18" f={f} x={196} y={1186 - 206 * 0.7} s={0.7} shadow={0} glow={false} look={() => [0.6, 0.6]} /></g>} />
    <Stage cam={cam} z={ZE.door}>
      {f >= r ? <g transform="translate(540,830)"><RadialBurst t={f - r} f={f} c="#FFDCE8" r={980} hold={0.5} slow={26} /></g> : null}
      <g opacity={lerp(0.5, 1, clamp(fk * 1.4))}><Wife id="E18" f={f} y={y(s)} s={s} wind={0.5} look={(q) => q < r ? [-0.2, 0.7] : [0, 0.9]} /></g>
      <Pop f={f} a={W(18, 'diam-diam')} b={B(19)} x={196} y={610}><MarkSticker s={0.92} f={f} c={STK.biru} /></Pop>
    </Stage><FrontRain f={f} cam={cam} k={0.4} /></g>); };

export const SetE20: React.FC<SetProps> = ({f, cam, p}) => { const s = 1, c = W(20, 'cuma'), h = 1190; return (
  <g><BackPorch cam={cam} f={f} p={p} hx={ZE.glass} storm={tk(f, [[0, 0.4], [W(20, 'merasakannya'), 1]], 30)} doorLit={0.8} glassInside={<Man id="E20" f={f} x={-196} y={h - 206 * 0.9} s={0.9} look={() => [0, -0.2]} />} />
    <Stage cam={cam} z={ZE.glass}>
      <Pop f={f} a={c} b={W(20, 'tapi')} x={372} y={424}><StickerLabel text="CUMA TONTONAN" size={52} color={STK.kuning} rot={-3} /></Pop>
      <Wife id="E20" f={f} x={808} y={y(s)} s={s} wind={0.6} look={(q) => q < W(20, 'merasakannya') ? [-0.8, 0] : [0, 0.6]} />
    </Stage><FrontRain f={f} cam={cam} k={tk(f, [[0, 0.3], [W(20, 'merasakannya'), 1]], 30)} /></g>); };

export const SetE21: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.98, a = ISTRI.E21, lo = W(21, 'lalu'), dr = W(21, 'kehilangan'); return (
  <g><BackPorch cam={cam} f={f} p={p} hx={ZE.glass} storm={0.7} doorLit={0.12} glassInside={<g opacity={0.62} style={{filter: 'blur(1.6px) saturate(.7) brightness(.86)'}}><FlatFemale f={f} x={156} y={1240 - 206 * 0.96 + 6} s={0.96} flip poses={fnPoses(a, true)} k={a.k} expr={a.expr} rim="#9CC4FF" look={[0.4, 0.2]} seed={5} /></g>} />
    <Stage cam={cam} z={ZE.glass}>
      <Wife id="E21" f={f} x={322} y={y(s)} s={s} wind={0.3} look={() => [0.7, 0]} />
      <Pop f={f} a={W(21, 'merasa')} b={lo - 2} x={690} y={446}><StickerLabel text="CUKUP MENARIK?" size={54} color={STK.pink} rot={3} /></Pop>
      <Pop f={f} a={lo + 1} x={540} y={438}><ModePanel title="RASA PERCAYA" state={f < dr + 24 ? 'TERKURAS' : 'KOSONG'} c={f < dr + 24 ? STK.biru : '#FF6B6B'} ico="hati" pct={1 - io(pr(f, dr - 8, dr + 24))} f={f} w={690} /></Pop>
    </Stage><FrontRain f={f} cam={cam} k={0.6} /></g>); };

export const flashE22 = (f: number) => Math.max(...[W(22, 'luka') - 2, W(22, 'yaitu')].map((a) => f < a || f > a + 16 ? 0 : [1, 0.3, 0.8][f - a] ?? 0.7 * (1 - (f - a) / 16)));
export const SetE22: React.FC<SetProps> = ({f, cam, p}) => { const s = 1.02; return (
  <g><BackPorch cam={cam} f={f} p={p} hx={ZE.garden} storm={0.8} flash={flashE22(f)} />
    <Stage cam={cam} z={ZE.garden}><Wife id="E22" f={f} y={y(s)} s={s} wind={0.8} o={(q) => ({line: pr(q, W(22, 'dikhianati') - 4, W(22, 'dikhianati') + 12)})} look={() => [0, 0.7]} /></Stage><FrontRain f={f} cam={cam} k={0.7} /></g>); };

export const SetE23: React.FC<SetProps> = ({f, cam, p}) => { const t0 = W(23, 'padahal') - 2, s = tk(f, [[0, 1.02], [t0, 0.8]], 16), x1 = W(23, 'sudah'), u = io(pr(f, t0, t0 + 14)), sk = W(23, 'menyalahkan'); return (
  <g><BackPorch cam={cam} f={f} p={p} hx={ZE.garden} storm={0.5} />
    <Stage cam={cam} z={ZE.garden}>
      <Wife id="E23" f={f} x={lerp(540, 380, u)} y={y(s)} s={s} wind={0.4} look={(q) => q < t0 ? [0, 0.6] : [0.3, -0.9]} extra={(j) => ({front: () => u < 0.02 ? <HeadStack j={j} f={f} size={60} top={330} items={[{text: 'SALAHKU', color: STK.biru, t: f - sk}]} /> : null})} />
      {u >= 0.02 ? <g transform={`translate(${lerp(540, 796, u)},${lerp(560, 960, u) - Math.sin(u * Math.PI) * 60}) rotate(${u * 5}) scale(${1 + 0.25 * u + pulse(f, x1, 10) * 0.12})`}><StickerLabel text="SALAHKU" size={60} color={STK.biru} rot={-3} strike={pr(f, x1, x1 + 11)} /></g> : null}
      <g transform={`translate(540,${lerp(300, 526, eo((f - t0) / 14))})`} opacity={clamp((f - t0) / 6)}><TimelineBoard w={880} f={f} a={f - W(23, 'adiksi') + 2} bar={pr(f, W(23, 'sudah') - 2, W(23, 'sebelum') + 6)} b={f - W(23, 'dia')} /></g>
    </Stage><FrontRain f={f} cam={cam} k={0.35} /></g>); };
