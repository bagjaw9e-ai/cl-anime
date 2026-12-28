// FASE E (kalimat 18-22) · ruang keluarga malam, hujan di jendela.
import React from 'react';
import {FamilyRoom, ZE} from '../backgrounds/PlacesDEF';
import {BackGlow} from '../backgrounds/kit';
import {CardFly} from '../components/UICard';
import {ChatBubble} from '../components/ChatBubble';
import {LIME, ModeWidget} from '../components/ModeWidget';
import {PinnedNote} from '../components/PinnedNote';
import {FloorReflection} from '../components/FloorReflection';
import {CorkWallBoard, DotPlanCard, FlipWallCalendar, HistoryBrowserCard, StuckLoadCard, TornScraps} from '../illustrations/cards';
import {FamilySofaBack, FamilySofaSeat} from '../illustrations/furnish';
import {VowNote} from '../illustrations/props';
import {EV, pr, pulse, tk} from '../characterTrack';
import {eo, io, lerp} from '../theme';
import {B, W} from '../timeline';
import {Man, Pop, Rig0, SetProps, Stage, Wife, gy} from './engine';
const SHADE = 'brightness(0.13) saturate(1.4) drop-shadow(0 0 10px #FF7FB8)';
export const SetE18: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.96; return (
  <g><FamilyRoom cam={cam} f={f} p={p} glow={0.8 + 0.2 * Math.sin(f * 0.1)} husband={<Man id="E18" f={f} x={30} y={-206 * 0.74} s={0.74} sil={SHADE} shadow={0} calm={0.5} />} /><Stage cam={cam} z={ZE.sofa}><BackGlow x={420} y={860} r={600} c={p.li} o={0.24} id="e18h" />
    <FloorReflection><Rig0 x={310} s={s}><FamilySofaBack w={760} /><FamilySofaSeat w={760} /></Rig0></FloorReflection>
    <CardFly t={f - B(18) - 8} x={764} y={716} s={0.94} rot={1.4 + Math.sin(f * 0.035)} from={[700, 0]}><DotPlanCard f={f} touch={pulse(f, W(18, 'serumah') + 8, 26) + 0.3 * pr(f, W(18, 'serumah') + 8, W(18, 'serumah') + 20)} /></CardFly>
    <Wife id="E18" f={f} x={352} s={s} shadow={0} calm={0.35} bare look={(q) => q > W(18, 'hidup') ? [0.9, 0.1] : [0, 0.7]} /></Stage></g>); };
export const SetE19: React.FC<SetProps> = ({f, cam, p}) => { const g = eo(pr(f, B(19) + 4, B(19) + 18)), mx = lerp(960, 1100, io(pr(f, EV.kneel - 4, EV.kneel + 12))), o = f > EV.kneel - 14 ? Math.max(0, 1 - pr(f, EV.kneel - 14, EV.kneel - 4)) : 1; return (
  <g><FamilyRoom cam={cam} f={f} p={p} /><Stage cam={cam} z={ZE.plea}><BackGlow x={760} y={820} r={660} c={p.li} o={0.28} id="e19h" />
    <FloorReflection><Wife id="E19" f={f} x={590} s={0.95} look={(q) => q > EV.kneel - 8 ? [0.9, 0.3] : [-0.8, 0.5]} /><Man id="E19" f={f} x={mx} s={0.95} look={() => [-0.8, -0.2]} /></FloorReflection>
    {g > 0 && o > 0 ? <g transform={`translate(${lerp(430, 214, g)},${lerp(940, 640, g)}) scale(${lerp(0.14, 0.76, g) * lerp(0.6, 1, o)}) rotate(${-2 + Math.sin(f * 0.05)})`} opacity={o}><HistoryBrowserCard f={f} rows={tk(f, [[B(19) + 6, 0], [B(19) + 9, 5]], 18)} /></g> : null}
    <Pop f={f} a={EV.kneel + 10} x={1150} y={474}><ChatBubble text={['aku janji', 'berhenti']} size={48} side={1} f={f} ex={0.06} /></Pop>
    <PinnedNote x={824} y={384} t={f - EV.paper + 9} f={f} s={0.86} len={110} /></Stage></g>); };
export const SetE20: React.FC<SetProps> = ({f, cam, p}) => { const done = f >= EV.pin, on = pr(f, EV.pin + 2, EV.pin + 8); return (
  <g><FamilyRoom cam={cam} f={f} p={p} /><Stage cam={cam} z={ZE.board}><BackGlow x={640} y={760} r={640} c={p.li} o={0.28} id="e20h" />
    <g transform="translate(690,650)"><CorkWallBoard w={600} h={500} f={f} /></g>
    <FloorReflection><Man id="E20" f={f} x={946} s={0.8} y={gy(0.8, 1216)} look={() => [-0.8, 0]} /><Wife id="E20" f={f} x={330} s={0.95} look={() => [0.7, -0.4]} /></FloorReflection>
    <Pop f={f} a={EV.pin - 2} x={560} y={1120} s={0.94}><ModeWidget title="MODE" state="PERCAYA" c={LIME} on={on} f={f} w={560} /></Pop>{done ? null : null}</Stage></g>); };
export const SetE21: React.FC<SetProps> = ({f, cam, p}) => { const n = tk(f, [[B(21), 0], [B(21) + 8, 1], [B(21) + 17, 2], [B(21) + 25, 3], [B(21) + 32, 4]], 8), g = eo(pr(f, W(21, 'menemukan') + 2, W(21, 'menemukan') + 18)); return (
  <g><FamilyRoom cam={cam} f={f} p={p} /><Stage cam={cam} z={ZE.cal}><BackGlow x={560} y={820} r={620} c={p.li} o={0.28} id="e21h" />
    <g transform="translate(214,440)"><FlipWallCalendar p={n} f={f} /></g>
    <FloorReflection><Rig0 x={1006} s={0.96}><FamilySofaBack w={760} /><FamilySofaSeat w={760} arm="L" /></Rig0><Wife id="E21" f={f} x={500} s={0.96} look={() => [0.8, 0.9]} /></FloorReflection>
    {g > 0 ? <g transform={`translate(${lerp(650, 890, g)},${lerp(960, 640, g)}) scale(${lerp(0.14, 0.8, g)}) rotate(${2 + Math.sin(f * 0.05)})`}><HistoryBrowserCard f={f} mark={pr(f, W(21, 'hal'), W(21, 'sama') + 10)} /></g> : null}</Stage></g>); };
export const SetE22: React.FC<SetProps> = ({f, cam, p}) => { const t = f - EV.tear, torn = t >= 0, u = io(pr(f, EV.tear + 2, EV.tear + 16)), sh = pulse(f, EV.tear - 3, 6) * 9 * Math.sin(f * 3); return (
  <g><FamilyRoom cam={cam} f={f} p={p} /><Stage cam={cam} z={ZE.board}><BackGlow x={560} y={780} r={640} c={torn ? '#E03A4E' : p.li} o={0.28} id="e22h" />
    <g transform={`translate(${690 + sh},650)`}><CorkWallBoard w={600} h={500} f={f} note={torn ? 'L' : 'full'} /></g>
    <FloorReflection><Man id="E22" f={f} x={946} s={0.8} y={gy(0.8, 1216)} look={() => [-0.3, 1]} /><Wife id="E22" f={f} x={310} s={0.95} noKit={u < 1} look={() => [0.1, 0.9]} /></FloorReflection>
    {torn && u < 1 ? <g transform={`translate(${lerp(690, 262, u)},${lerp(660, 1022, u) - Math.sin(u * Math.PI) * 60}) rotate(${Math.sin(u * 6) * 14})`}><VowNote s={lerp(1.05, 0.9, u)} part="R" /></g> : null}<g transform="translate(690,680)"><TornScraps t={t} /></g>
    <Pop f={f} a={B(22) + 1} b={EV.rebuild} x={716} y={1090} s={0.94}><ModeWidget title="MODE" state="PERCAYA" c={LIME} on={1 - pr(f, EV.tear + 6, EV.tear + 12)} f={f} w={560} /></Pop>
    <CardFly t={f - EV.rebuild} x={690} y={1070} s={0.94} rot={-1 + Math.sin(f * 0.04) * 0.6} from={[900, 0]}><StuckLoadCard f={f} pct={tk(f, [[EV.rebuild + 4, 0], [EV.rebuild + 8, 2]], 10)} /></CardFly></Stage></g>); };
