// FASE A (kalimat 1-3) · ruang akad/resepsi dalam gedung · baju pengantin.
import React from 'react';
import {AkadHall, ZA} from '../backgrounds/PlacesABC';
import {BackGlow} from '../backgrounds/kit';
import {AlertTri, AskMark, ControlBar, ModeWidget} from '../components/ModeWidget';
import {FloorReflection} from '../components/FloorReflection';
import {EV, pr, pulse, tk} from '../characterTrack';
import {B, W} from '../timeline';
import {Man, Pop, SetProps, Stage, Wife} from './engine';
export const SetA1: React.FC<SetProps> = ({f, cam, p}) => { const on = pr(f, W(1, 'masih') + 4, W(1, 'dikendalikan')); return (
  <g><AkadHall cam={cam} f={f} p={p} /><Stage cam={cam} z={ZA.aisle}><BackGlow x={560} y={860} r={620} c={p.li} o={0.34} id="a1h" />
    <FloorReflection><Man id="A1" f={f} x={776} s={0.93} seed={2} /><Wife id="A1" f={f} x={296} s={0.9} look={() => [0.7, 0.05]} /></FloorReflection>
    <Pop f={f} a={W(1, 'yang') - 4} x={776} y={1120} s={0.78}><ModeWidget title="DIKENDALIKAN" state="PMO" on={on} f={f} w={590} alert={on > 0.5} /></Pop></Stage></g>); };
export const SetA2: React.FC<SetProps> = ({f, cam, p}) => { const t = f - B(2), fill = tk(f, [[B(2), 0.45], [B(2) + 14, 0.62], [EV.urge[0], 0.85], [EV.urge[1], 1]], 9); return (
  <g><AkadHall cam={cam} f={f} p={p} /><Stage cam={cam} z={ZA.side}><BackGlow x={620} y={640} r={620} c="#FF6FA8" o={0.3} id="a2h" />
    <FloorReflection><Wife id="A2" f={f} x={196} s={0.8} look={() => [0.8, -0.9]} /><Man id="A2" f={f} x={640} s={0.86} o={() => ({fill})} /></FloorReflection>
    <Pop f={f} a={B(2) + 38} x={640} y={1030} s={0.94}><ControlBar f={f} pct={Math.max(0, tk(f, [[0, 0.3], [EV.urge[1], 0]], 16))} /></Pop>{t > 60 ? <AlertTri x={300} y={560} s={0.9} f={f} t={t - 60} /> : null}</Stage></g>); };
export const SetA3: React.FC<SetProps> = ({f, cam, p}) => (
  <g><AkadHall cam={cam} f={f} p={p} /><Stage cam={cam} z={ZA.altar}><BackGlow x={420} y={860} r={600} c={p.li} o={0.36} id="a3h" />
    <FloorReflection><Man id="A3" f={f} x={806} s={0.92} look={() => [0.35, 1]} /><Wife id="A3" f={f} x={356} s={0.95} look={(q) => q < W(3, 'dia') ? [0.1, 0.4] : [0.9, 0]} /></FloorReflection>
    <Pop f={f} a={W(3, 'mau')} x={596} y={600 + 6 * pulse(f, W(3, 'perjuangkan'), 14)} s={0.86}><AskMark f={f} /></Pop></Stage></g>);
