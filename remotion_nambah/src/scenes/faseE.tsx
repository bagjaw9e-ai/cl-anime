// FASE E (kalimat 16-21): pantai malam. E16 jalan melingkar, E17 gestur berulang (rewind), E18 terseret ke JALAN KELUAR, E19 tangan duluan, E20 sembunyi di balik HP, E21 duduk sendirian.
import React from 'react';
import {HeadStack} from '../components/PoseKit';
import {ChatBubble, DigitalTimer, RewindIcon} from '../components/ui';
import {pr, tk} from '../characterTrack';
import {WALK18} from '../cameraTrack';
import {CycleRing, ExitSign, FootLoop, LoopCounter, PullWaves, SandPhone} from '../illustrations/big';
import {StickerLabel} from '../illustrations/props';
import {Lyr} from '../places/kit';
import {Beach, FOOT} from '../places/Places';
import {STK, io, lerp} from '../theme';
import {B, W} from '../timeline';
import {Man, Pop, SetProps} from './engine';

export const SetE16: React.FC<SetProps> = ({f, cam, p}) => {
  const a = 2.85 - (f - B(16)) * 0.016, rx = 262, ry = 58, x = 540 + Math.cos(a) * rx, fy = FOOT.E - 6 + Math.sin(a) * ry, s = 0.86 * (1 + Math.sin(a) * 0.05), right = Math.sin(a) > 0;
  return (
    <g>
      <Beach cam={cam} f={f} p={p} hx={540} />
      <Lyr cam={cam} d={1}>
        <g transform={`translate(540,${FOOT.E})`}><FootLoop rx={rx} ry={ry} a0={-a} n={30} /></g>
        <g transform={`translate(${lerp(540, x, 0.45)},470)`}><Pop f={f} a={W(16, 'siklus') - 4} b={W(16, 'terdampak') + 8}><g><CycleRing f={f} rx={268} ry={66} /><StickerLabel text="SIKLUS: ULANG" size={50} color={STK.putih} rot={-2} /></g></Pop></g>
        <Man id="E16" f={f} x={x} y={fy - 206 * s} s={s} flip={!right} look={() => [0.2, 1]} noKit={() => true} />
        <g transform={`translate(${x},${fy - 206 * s}) scale(${s})`}><StickerLabel text="WAKTU" x={right ? 6 : -6} y={-150} size={48} color={STK.biru} rot={-5} t={f - W(16, 'waktu')} /><StickerLabel text="PSIKOLOGI" x={right ? 0 : 0} y={-66} size={48} color={STK.pink} rot={4} t={f - W(16, 'psikologinya')} /></g>
      </Lyr>
    </g>
  );
};
export const SetE17: React.FC<SetProps> = ({f, cam, p}) => {
  const t = f - B(17), n = Math.min(99, Math.round(Math.pow(Math.max(0, t) / 44, 2.4) * 98) + 1);
  return (
    <g>
      <Beach cam={cam} f={f} p={p} />
      <Lyr cam={cam} d={1}>
        <Man id="E17" f={f} y={FOOT.E - 200} s={1} shadow={1.3} look={() => [0.2, 0.8]} />
        <g transform="translate(820,566)"><LoopCounter n={n} t={t - 2} s={0.98 + 0.06 * Math.sin(t * 0.9)} /></g>
        <g transform="translate(262,566) rotate(-6)"><RewindIcon f={f} t={t} s={0.92} /></g>
      </Lyr>
    </g>
  );
};
export const SetE18: React.FC<SetProps> = ({f, cam, p}) => {
  const x = 420 + WALK18(f), s = 0.84, y = FOOT.E - 206 * s, on = W(18, 'jalan'), sx = 1340, items = [{text: 'STRES', color: STK.merah, t: f - W(18, 'stres'), rot: -4}, {text: 'BOSAN', color: STK.kuning, t: f - W(18, 'bosan'), rot: 4}, {text: 'KESEPIAN', color: STK.ungu, t: f - W(18, 'kesepian'), rot: -3}];
  return (
    <g>
      <Beach cam={cam} f={f} p={p} hx={x + 100} />
      <Lyr cam={cam} d={1}>
        <g transform={`translate(${sx},${FOOT.E - 40})`}><ExitSign f={f} h={620} on={f < on ? 0 : f < on + 9 ? (f % 4 < 2 ? 0.2 : 1) : 1} /></g>
        <g transform={`translate(${sx - 64},${FOOT.E + 8})`}><SandPhone f={f} s={1.06} glow={1.3} /></g>
        <g transform={`translate(${sx - 90},${FOOT.E - 60})`} opacity={pr(f, W(18, 'maka'), W(18, 'maka') + 10)}><PullWaves f={f} /></g>
        <Man id="E18" f={f} x={x} y={y} s={s} look={() => [1, 0.4]} extra={(j) => ({front: () => <HeadStack j={j} size={54} items={items} />})} />
      </Lyr>
    </g>
  );
};
export const SetE19: React.FC<SetProps> = ({f, cam, p}) => {
  const s = tk(f, [[0, 0.9], [B(20), 0.94]]), y = FOOT.E - 206 * s, tm = W(19, 'dorongannya'), hd = pr(f, W(20, 'menghindari') - 6, W(20, 'menghindari') + 8), b1 = W(20, 'pmo') - 4, b2 = W(20, 'jadi'), ms = Math.min(0.3, Math.max(0, (f - tm) / 30)).toFixed(1);
  const bub = (a: number, bx: number, by: number, txt: string[], side: 1 | -1) => f < a || hd >= 1 ? null : <g transform={`translate(${lerp(bx, 556, io(hd))},${lerp(by, 700, io(hd))}) scale(${1 - 0.75 * io(hd)})`} opacity={1 - hd * 0.7}><ChatBubble text={txt} size={52} t={f - a} side={side} /></g>;
  return (
    <g>
      <Beach cam={cam} f={f} p={p} />
      <Lyr cam={cam} d={1}>
        {f >= B(20) ? <>{bub(b1, 262, 560, ['aku', 'capek…'], -1)}{bub(b2, 852, 600, ['aku', 'sepi…'], 1)}</> : null}
        <Man id="E19" f={f} y={y} s={s} look={(q) => q < W(19, 'sebelum') ? [-0.8, 0.1] : q < B(20) ? [0.9, 0.7] : q < W(20, 'lama-lama') ? [0.7, 0.9] : [0.1, 0.6]} />
        <Pop f={f} a={tm + 2} b={B(20) - 4} x={806} y={1052} s={0.94}><DigitalTimer text={`00:0${ms}`} f={f} size={52} c={f >= tm + 9 ? '#FF6B6B' : '#6CF0A4'} /></Pop>
      </Lyr>
    </g>
  );
};
export const SetE21: React.FC<SetProps> = ({f, cam, p}) => {
  const n = W(21, 'nafsunya'), g = W(21, 'atau'), rk = W(21, 'rasa') + 20;
  return (
    <g>
      <Beach cam={cam} f={f} p={p} />
      <Lyr cam={cam} d={1}>
        <g transform="translate(884,1262)"><SandPhone f={f} faceDown s={0.86} glow={1} /></g>
        <Man id="E21" f={f} y={FOOT.E - 194} s={0.98} shadow={1.3} look={(q) => q < W(21, 'apakah') ? [0.8, -0.35] : q < g ? [0.9, 0.9] : q < W(21, 'selama') ? [-0.3, 0.9] : [0.85, -0.5]} extra={(j) => ({front: () => <g>
          {f >= n && f < g + 18 ? <g transform={`translate(${j.head[0]},${j.head[1] - 470})`} opacity={1 - pr(f, g - 6, g + 16)}><StickerLabel text="NAFSU" size={56} color={STK.merah} rot={-4} t={f - n} /></g> : null}
          {f >= rk ? <g transform={`translate(${j.head[0]},${j.head[1] - 470})`}><StickerLabel text="RASA KOSONG" size={60} color={STK.biru} rot={-3} /></g> : null}</g>})} />
      </Lyr>
    </g>
  );
};

