// FASE D (kalimat 15): bukit view point. Stiker rontok, dua jalur (lama gelap ikon HP 18+, baru menyala emas), melangkah, lalu kartu profil PMO SAVIOR + LINK DI BIO.
import React from 'react';
import {HeadStack} from '../components/PoseKit';
import {RadialBurst, Sparks} from '../components/ui';
import {pr, tk} from '../characterTrack';
import {OldPathMark, SaviorPhone} from '../illustrations/big';
import {GearBrain, StickerLabel} from '../illustrations/props';
import {Lyr} from '../places/kit';
import {FOOT, Hill} from '../places/Places';
import {STK} from '../theme';
import {B, W} from '../timeline';
import {Man, Pop, SetProps} from './engine';

export const FaseD: React.FC<SetProps> = ({f, cam, p}) => {
  const s = 0.88, y = FOOT.D - 206 * s, a = B(15), gl = tk(f, [[0, 0.04], [W(15, 'dilatih'), 1]], 16), card = W(15, 'dapetin') - 4, br = W(15, 'neuroplasticity') - 8, s1 = W(15, 'kemampuan'), ch = W(15, 'berubah'), x = tk(f, [[0, 520], [s1 + 22, 552], [W(15, 'kebiasaan') - 10, 604]], 18), link = W(15, 'link');
  const items = [{text: 'STRES', color: STK.merah, t: 99, rot: -6}, {text: 'DEADLINE', color: STK.biru, t: 99, rot: 6}, {text: 'RASA BERSALAH', color: STK.ungu, t: 99, rot: -8}, {text: 'CAPEK', color: STK.oranye, t: 99, rot: 8}].map((q, i) => ({...q, drop: pr(f, a + 10 + (3 - i) * 5, a + 27 + (3 - i) * 5), dx: i % 2 ? 26 : -22}));
  return (
    <g>
      <Hill cam={cam} f={f} p={p} path={gl} />
      <Lyr cam={cam} d={1}>
        <g transform="translate(212,1296)"><OldPathMark f={f} /></g>
        {f >= W(15, 'pola') && f < W(15, 'bisa') + 10 ? <g transform="translate(236,860)"><StickerLabel text="POLA LAMA" size={40} color={STK.merah} rot={-5} t={f - W(15, 'terbentuk')} /></g> : null}
        {f >= W(15, 'dilatih') + 6 && f < card - 6 ? <g transform="translate(868,1090)"><StickerLabel text="POLA BARU" size={40} color={STK.kuning} rot={5} t={f - W(15, 'dilatih') - 6} /></g> : null}
        <g transform={`translate(${x + 40},960)`}><Sparks f={f} t={f - W(15, 'dilatih')} n={10} w={560} h={620} c={[STK.kuning, '#fff', '#FFB84D']} /></g>
        <Man id="D" f={f} x={x} y={y} s={s} look={(q) => q < W(15, 'pola') ? [0, -0.6] : q < W(15, 'bisa') ? [-1, 0.5] : q < br ? [0.8, 0.6] : q < W(15, 'berubah') ? [0.9, -0.6] : q < card ? [0.7, 0.7] : [1, 0]}
          extra={(j) => ({front: () => <g>{f < a + 50 ? <HeadStack j={j} size={46} items={items} /> : null}
            <Pop f={f} a={br} b={card - 12} x={j.Rh[0] + 118} y={j.Rh[1] - 128} s={0.94}>{f >= ch ? <RadialBurst t={f - ch} f={f} c="#FFD84D" r={300} hold={0.42} n={13} id="bD" /> : null}<g transform={`rotate(${Math.sin(f * 0.07) * 4}) scale(${1 + 0.16 * (f >= ch && f < ch + 12 ? Math.sin(((f - ch) / 12) * Math.PI) : 0)})`}><GearBrain f={f} s={0.96} run={2} glow={1.5} mood={f >= ch ? 'grin' : 'wink'} /></g></Pop></g>})} />
        <Pop f={f} a={card} x={1046} y={800} s={0.94}><g transform={`rotate(${3 + Math.sin(f * 0.05) * 1.2}) translate(0,${Math.sin(f * 0.07) * 7})`}><SaviorPhone f={f} t={99} press={f >= link && f < link + 10 ? Math.sin(((f - link) / 10) * Math.PI) : 0} w={450} h={680} /></g></Pop>
      </Lyr>
    </g>
  );
};
