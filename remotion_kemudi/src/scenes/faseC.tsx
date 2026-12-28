// FASE C (kalimat 9-11) · lorong pintu depan, malam.
import React from 'react';
import {EntryHall, ZC} from '../backgrounds/PlacesABC';
import {BackGlow} from '../backgrounds/kit';
import {CardFly} from '../components/UICard';
import {ChatBubble} from '../components/ChatBubble';
import {DashedOrbit, ModeWidget} from '../components/ModeWidget';
import {FloorReflection} from '../components/FloorReflection';
import {NeuroLinkCard} from '../illustrations/cards';
import {EV, pr, pulse, tk} from '../characterTrack';
import {INK, io, lerp} from '../theme';
import {B, W} from '../timeline';
import {Man, Pop, SetProps, Stage, Wife, gy} from './engine';
export const SetC9: React.FC<SetProps> = ({f, cam, p}) => { const lit = pr(f, W(9, 'lewat', 1) - 4, W(9, 'link')), press = pulse(f, EV.tap, 12); return (
  <g><EntryHall cam={cam} f={f} p={p} /><Stage cam={cam} z={ZC.rack}><BackGlow x={730} y={760} r={620} c="#34E2C3" o={0.26 + 0.2 * lit} id="c9h" />
    <CardFly t={f - B(9) + 3} x={784} y={724} rot={1 + Math.sin(f * 0.035)} s={0.98} from={[0, -300]} d={16}><NeuroLinkCard p={tk(f, [[B(9) + 6, 0.05], [W(9, 'bisa'), 0.5], [W(9, 'neuroplasticity'), 1]], 34)} lit={lit} press={press} f={f} /></CardFly>
    <FloorReflection><Man id="C9" f={f} x={232} s={0.95} look={() => [0.9, 0.1]} /></FloorReflection></Stage></g>); };
export const SetC10: React.FC<SetProps> = ({f, cam, p}) => { const t = f - B(10), dim = io(pr(f, B(10) + 24, B(10) + 46)), a = W(10, 'ada') - 2; return (
  <g><EntryHall cam={cam} f={f} p={p} dim={dim} /><Stage cam={cam} z={ZC.hall}><BackGlow x={740} y={650} r={600} c={f > a ? '#FF3B4A' : p.li} o={0.36} id="c10h" />
    {t < 40 ? <CardFly t={99} out={26 - t} to={[-820, 120]} x={250} y={650} s={0.8} rot={-4}><NeuroLinkCard p={1} lit={1} f={f} /></CardFly> : null}
    {f > a ? <g transform="translate(762,650)"><DashedOrbit r={262} f={f} t={f - a} /></g> : null}<Pop f={f} a={a + 4} x={762} y={666} s={0.92}><ModeWidget title="FASE 2" state="MODE BAHAYA" on={1} f={f} w={600} alert /></Pop>
    <FloorReflection><Wife id="C10" f={f} x={196} s={0.95} flip still calm={0} o={() => ({wall: 460})} look={() => [-0.9, -0.1]} />
      {t < 60 ? <Man id="C10" f={f} x={lerp(560, 1420, Math.pow(pr(f, B(10) + 8, B(10) + 52), 1.35))} s={0.95} /> : null}</FloorReflection></Stage></g>); };
export const hallX = (f: number) => tk(f, [[B(11) - 1, 120], [B(11), 420], [W(11, 'rumah') - 6, 1010]], 60);
export const SetC11: React.FC<SetProps> = ({f, cam, p}) => { const door = 0.9 * io(pr(f, B(11) - 6, B(11) + 6)) * (1 - io(pr(f, B(11) + 34, B(11) + 48))), kx = pr(f, EV.keys - 10, EV.keys), mx = hallX(f); return (
  <g><EntryHall cam={cam} f={f} p={p} doorOpen={door} hung={kx >= 1 ? 1 : 0} keyAt={EV.keys} /><Stage cam={cam} z={ZC.door}><BackGlow x={mx} y={820} r={560} c={p.li} o={0.3} id="c11h" />
    <FloorReflection><Wife id="C11" f={f} x={640} s={0.9} y={gy(0.9, 1226)} look={(q) => [Math.max(-0.9, Math.min(0.9, (hallX(q) - 640) / 260)), 0]} /><Man id="C11" f={f} x={mx} s={0.95} sock={f > W(11, 'pulang') + 6} /></FloorReflection>
    {kx > 0 && kx < 1 ? <g transform={`translate(${lerp(mx - 90, 530, kx)},${lerp(900, 640, kx) - Math.sin(kx * Math.PI) * 120}) rotate(${kx * 320})`}><circle r={16} fill="none" stroke={INK} strokeWidth={14} /><circle r={16} fill="none" stroke="#FFE08A" strokeWidth={6} /><path d="M0,16 V64 M0,46 h13 M0,60 h10" stroke={INK} strokeWidth={17} strokeLinecap="round" /><path d="M0,16 V64 M0,46 h13 M0,60 h10" stroke="#FFE08A" strokeWidth={8} strokeLinecap="round" /></g> : null}
    <Pop f={f} a={B(11) + 16} b={W(11, 'emosinya') + 6} x={650} y={420}><ChatBubble text={['udah pulang?']} size={48} side={-1} f={f} ex={0.05} /></Pop></Stage></g>); };
