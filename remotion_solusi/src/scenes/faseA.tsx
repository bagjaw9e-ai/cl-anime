// FASE A (kalimat 1-3): taman resepsi malam. Pelaminan → meja kue → gapura bunga. Baju pengantin.
import React from 'react';
import {WeddingGarden, ZA} from '../backgrounds/PlacesABC';
import {FOOT} from '../backgrounds/tones';
import {BuzzPhone} from '../illustrations/big';
import {CakeTable} from '../illustrations/furniture';
import {WeddingCake} from '../illustrations/hand';
import {ChatBubble, DashRing, HeadStack, MINT, ModePanel, RED, Stars4, WarnTri} from '../components/ui';
import {pr} from '../characterTrack';
import {STK} from '../theme';
import {B, W} from '../timeline';
import {Man, Pop, SetProps, Stage, Wife} from './engine';
const y = (s: number) => FOOT - 206 * s;

export const SetA1: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.97, x1 = W(1, 'bukanlah'); return (
  <g><WeddingGarden cam={cam} f={f} p={p} hx={ZA.altar} />
    <Stage cam={cam} z={ZA.altar}>
      <Wife id="A1" f={f} x={712} y={y(s)} s={s} look={() => [-0.5, 0]} />
      <Man id="A1" f={f} x={372} y={y(s)} s={s} look={(q) => q > 54 ? [-0.4, 0.8] : [0, 0]} extra={(j) => ({front: () => f > 52 ? null : <g opacity={1 - pr(f, 45, 52)}><HeadStack j={j} f={f} size={50} top={336} items={[{text: 'MENIKAH = SOLUSI', color: STK.kuning, t: f + 20, strike: pr(f, x1, x1 + 9)}]} /></g>})} />
      <g transform="translate(540,620)"><Stars4 f={f} t={f + 40} n={7} w={860} h={420} /></g>
    </Stage></g>); };

export const SetA2: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.9, bad = W(2, 'menjadi'), s0 = W(2, 'itu'), red = f >= bad ? 1 : 0, k0 = W(2, 'kecanduan'); return (
  <g><WeddingGarden cam={cam} f={f} p={p} hx={ZA.cake} />
    <Stage cam={cam} z={ZA.cake}>
      <Man id="A2" f={f} x={262} y={y(s)} s={s} shadow={0} look={(q) => q > B(2) + 14 ? [0.7, 0.9] : [0.2, 0]} />
      <Wife id="A2" f={f} x={838} y={y(s)} s={s} shadow={0} look={() => [-0.4, 0.6]} />
      {f >= W(2, 'malapetaka') - 3 ? <g transform="translate(540,1010)"><DashRing f={f} r={430} t={f - W(2, 'malapetaka') + 3} fill={0.2} /></g> : null}
      <g transform={`translate(560,${y(1)})`}><CakeTable w={700} /></g>
      <g transform={`translate(618,${y(1) - 46})`}><WeddingCake s={0.86} f={f} cut={0.55} /></g>
      <g transform={`translate(396,${y(1) - 26})`}><BuzzPhone f={f} t={f - k0 + 6} s={0.84} red={red} /></g>
      {[[116, 990, 0], [966, 1000, 3], [150, 1236, 6], [936, 1240, 9]].map(([x, yy, d]) => <WarnTri key={d} x={x} y={yy} f={f} t={f - W(2, 'membawa') - d} s={1.1} />)}
      <Pop f={f} a={s0} x={540} y={446} s={0.94}><ModePanel title="RUMAH TANGGA" state={red ? 'BAHAYA' : 'AMAN'} c={red ? RED : MINT} ico="rumah" pct={red ? 1 : 0.5} on={red ? 0 : 1} f={f} t={red ? f - bad + 5 : 99} w={660} blink={!!red} /></Pop>
    </Stage></g>); };

export const SetA3: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.92; return (
  <g><WeddingGarden cam={cam} f={f} p={p} hx={ZA.gate} />
    <Stage cam={cam} z={ZA.gate}>
      <Wife id="A3" f={f} x={770} y={y(s)} s={s} look={() => [-0.8, -0.1]} />
      <Man id="A3" f={f} x={372} y={y(s)} s={s} look={(q) => q > W(3, 'dan') ? [-0.7, 0.6] : [0.7, 0]} />
      <ChatBubble f={f} text={['nanti juga', 'hilang sendiri']} x={520} y={450} size={54} t={f - W(3, 'yakin')} side={-1} tail={0.2} />
      <g transform="translate(620,820)"><Stars4 f={f} t={f - W(3, 'hilang')} n={6} w={360} h={500} /></g>
    </Stage></g>); };
