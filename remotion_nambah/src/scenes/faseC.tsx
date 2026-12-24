// FASE C (kalimat 10-14): trotoar depan ruko tutup. C10 duduk di kanstin ketiban stiker, C11 janji palsu + rambu putar balik, C12 mode pelarian, C13 kartu ronde, C14 ketimpa stiker.
import React from 'react';
import {AlarmRing, ChatBubble, ModeWidget} from '../components/ui';
import {HeadStack} from '../components/PoseKit';
import {ROUNDS, pr, tk} from '../characterTrack';
import {SandPhone, UTurnSign} from '../illustrations/big';
import {TissuePack} from '../illustrations/props';
import {Lyr} from '../places/kit';
import {FOOT, Shops} from '../places/Places';
import {INK, OUT, STK, clamp, popS} from '../theme';
import {B, W} from '../timeline';
import {Man, Pop, SetProps} from './engine';

export const SetC10: React.FC<SetProps> = ({f, cam, p}) => (
  <g>
    <Shops cam={cam} f={f} p={p} />
    <Lyr cam={cam} d={1}>
      <g transform="translate(846,1262)"><SandPhone f={f} s={0.72} glow={0.8} /></g>
      <Man id="C10" f={f} y={1302 - 206 * 0.96} s={0.96} shadow={0} look={() => [0, 1]} noKit={() => true} />
    </Lyr>
  </g>
);
/** panah stiker tebal mengikuti path (k 0..1) + kepala panah */
export const PathArrow: React.FC<{d: string; k: number; tip: [number, number, number]; c?: string}> = ({d, k, tip, c = STK.kuning}) => k <= 0 ? null : (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} pathLength={1} stroke={INK} strokeWidth={44} strokeDasharray={`${k} 2`} /><path d={d} pathLength={1} stroke={c} strokeWidth={26} strokeDasharray={`${k} 2`} /><path d={d} pathLength={1} stroke="#fff" strokeWidth={6} opacity={0.6} strokeDasharray={`${k} 2`} transform="translate(-3,-6)" />
    {k > 0.94 ? <g transform={`translate(${tip[0]},${tip[1]}) rotate(${tip[2]}) scale(${popS((k - 0.94) * 160)})`}><path d="M-8,-50 L64,0 L-8,50Z" fill={c} stroke={INK} strokeWidth={OUT + 2} /></g> : null}</g>
);
const Crumple: React.FC<{x: number; y: number; r: number; s?: number}> = ({x, y, r, s = 0.7}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-34,8 C-44,-18 -20,-36 0,-30 C22,-40 44,-16 34,6 C28,24 -26,26 -34,8Z" fill="#F4F7FF" stroke={INK} strokeWidth={OUT} /><path d="M-14,-12 q8,8 2,18 M10,-16 q-6,12 4,20" stroke="#B9C4DC" strokeWidth={6} fill="none" strokeLinecap="round" /></g>;

export const SetC11: React.FC<SetProps> = ({f, cam, p}) => {
  const s = tk(f, [[0, 0.9], [B(14), 0.78]]), x = tk(f, [[0, 392], [B(12), 540]], 13), y = FOOT.C - 206 * s, kp = W(11, 'bikin'), ut = W(11, 'yang') + 2, on = W(11, 'justru'), ar = pr(f, on + 2, on + 20);
  const st = W(12, 'memicu'), pel = W(12, 'pelarian'), pm = W(12, 'pmo'), left = ROUNDS.reduce((v, a, i) => f >= a ? [0.62, 0.3, 0][i] : v, 0.9);
  const S14 = [{text: 'STRES', color: STK.merah, t: f - (B(14) + 12), rot: -3}, {text: 'DEADLINE', color: STK.biru, t: f - W(14, 'dipakai'), rot: 4}, {text: 'RASA BERSALAH', color: STK.ungu, t: f - W(14, 'stres'), rot: -4}, {text: 'CAPEK', color: STK.oranye, t: f - W(14, 'menambah'), rot: 3}];
  const cr = pr(f, W(14, 'stres', 1), W(14, 'stres', 1) + 8);
  return (
    <g>
      <Shops cam={cam} f={f} p={p} hx={x} />
      <Lyr cam={cam} d={1}>
        {/* C12 lingkaran alarm di belakang karakter */}
        <Pop f={f} a={st} b={B(13) - 6} x={540} y={740}><AlarmRing r={318} f={f} c="#FF4757" fill={0.36} /></Pop>
        {/* C11 rambu + HP */}
        <Pop f={f} a={ut} b={B(12) - 2} x={902} y={FOOT.C + 6}><UTurnSign f={f} on={f >= on ? (f < on + 8 && f % 4 < 2 ? 0 : 1) : 0} h={560} /></Pop>
        {f < B(12) + 4 ? <g transform="translate(664,1186)" opacity={clamp((B(12) + 4 - f) / 5)}><SandPhone f={f} s={0.86} glow={f >= on ? 1.3 : 0.5} /></g> : null}
        {/* C13 kotak tisu makin kosong */}
        <Pop f={f} a={B(13)} b={B(14) + 4} x={818} y={FOOT.C - 44} s={0.98}><TissuePack fill={left} f={f} /></Pop>
        {f >= ROUNDS[0] + 4 && f < B(14) + 10 ? <g opacity={clamp((B(14) + 10 - f) / 6)}><Crumple x={250} y={FOOT.C - 14} r={10} />{f >= ROUNDS[1] + 3 ? <><Crumple x={196} y={FOOT.C - 2} r={-30} /><Crumple x={300} y={FOOT.C + 4} r={60} s={0.6} /></> : null}{f >= ROUNDS[2] + 3 ? <><Crumple x={246} y={FOOT.C - 46} r={90} s={0.62} /><Crumple x={156} y={FOOT.C + 8} r={20} s={0.66} /><Crumple x={350} y={FOOT.C - 4} r={-60} s={0.6} /></> : null}</g> : null}
        <Man id="C11" f={f} x={x} y={y} s={s} look={(q) => q < on ? [0.5, -0.2] : q < B(12) ? [0.9, 0.8] : q < B(13) ? [-0.2, 0.9] : [0, 0.5]}
          noKit={(_q, i) => i === 3} o={(q, i) => i === 2 ? {n: q >= ROUNDS[2] ? 3 : q >= ROUNDS[1] ? 2 : 1} : ({} as Record<string, number>)}
          extra={(j, _q, i) => i === 3 ? {front: () => <g transform={`rotate(${cr * 5 * Math.sin(f * 0.9) * (1 - cr * 0.6)})`}><HeadStack j={j} size={52} y0={-430} items={S14.map((q, n) => ({...q, dx: (n % 2 ? 10 : -9) + cr * [0, 16, -14, 26][n], rot: q.rot * (1 + cr * 1.6)}))} /></g>} : {}} />
        {f >= on && f < B(12) - 2 ? <PathArrow d="M790,806 C716,846 640,900 622,1010" k={ar} tip={[616, 1030, 100]} /> : null}
        <Pop f={f} a={kp - 2} b={on - 6} x={764} y={570}><ChatBubble text={['kapok ah,', 'terakhir!']} size={58} side={1} /></Pop>
        {/* C12 widget */}
        <Pop f={f} a={st + 4} b={pm - 7} x={540} y={1102}>{f < pel ? <ModeWidget text="STRES: NAIK" c="#FF4757" size={62} w={560} pct={0.15 + 0.85 * pr(f, W(12, 'stres'), W(12, 'mencari') + 6)} blink f={f} /> : <g transform={`scale(${1 + 0.14 * Math.max(0, 1 - (f - pel) / 6)})`}><ModeWidget text="MODE PELARIAN: ON" c="#FF4757" size={56} w={690} pct={0.3 + 0.7 * pr(f, pel, pel + 26)} blink f={f} /></g>}</Pop>
      </Lyr>
    </g>
  );
};
