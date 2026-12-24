// FASE A (kalimat 1-2): taman kota malam. A1 duduk lemas di bangku, jempol masih swipe. A2 berdiri, stiker NAFSU BESAR dicoret & jatuh, model otak diangkat.
import React from 'react';
import {HeadStack} from '../components/PoseKit';
import {BigQuestion} from '../components/ui';
import {pr, tk} from '../characterTrack';
import {SlatBench} from '../illustrations/big';
import {Lyr} from '../places/kit';
import {FOOT, Park} from '../places/Places';
import {STK} from '../theme';
import {B, W} from '../timeline';
import {Man, Pop, SetProps} from './engine';

export const FaseA: React.FC<SetProps> = ({f, cam, p}) => {
  const n1 = W(2, 'nafsu'), n2 = W(2, 'terlalu'), n3 = W(2, 'besar'), x1 = W(2, 'bukan'), s = tk(f, [[0, 1], [B(2), 0.86]], 14);
  const dr = (i: number) => pr(f, x1 + 13 + i * 3, x1 + 27 + i * 3), items = [{text: 'NAFSU BESAR', color: STK.merah, t: f - n1, rot: -3}, {text: 'NAFSU BESAR', color: STK.oranye, t: f - n2, rot: 4}, {text: 'NAFSU BESAR', color: STK.pink, t: f - n3, rot: -4}].map((q, i) => ({...q, strike: pr(f, x1 + i * 2, x1 + 9 + i * 2), drop: dr(2 - i)}));
  return (
    <g>
      <Park cam={cam} f={f} p={p} />
      <Lyr cam={cam} d={1}>
        <g transform={`translate(540,${FOOT.A - 206})`}><SlatBench f={f} tissue={0.7} /></g>
        <Man id="A" f={f} x={tk(f, [[0, 540], [B(2), 520]])} y={FOOT.A - 206 * s} s={s} shadow={f > B(2) ? 1 : 0} look={(q) => q < B(2) ? [0.4, 0.9] : q < x1 ? [0.2, -0.9] : [0.9, -0.5]}
          extra={(j, _f, i) => ({front: () => i === 1 && f < x1 + 40 ? <HeadStack j={j} size={52} items={items} /> : null})} />
        <Pop f={f} a={W(1, 'nambah') + 6} b={B(2) + 2} x={756} y={560} s={0.92}><BigQuestion f={f} /></Pop>
        <Pop f={f} a={W(1, 'lagi') + 1} b={B(2)} x={322} y={616} s={0.62}><g transform="rotate(-16)"><BigQuestion f={f + 20} c={STK.pink} /></g></Pop>
      </Lyr>
    </g>
  );
};
