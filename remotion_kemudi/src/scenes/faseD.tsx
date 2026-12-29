// FASE D (kalimat 12-17) · dapur malam. Bentakan (13) cuma suara, ekspresi, dan HP dibanting ke meja: tidak ada kontak fisik.
import React from 'react';
import {MidnightKitchen, ZD} from '../backgrounds/PlacesDEF';
import {BackGlow} from '../backgrounds/kit';
import {CardFly} from '../components/UICard';
import {ChatBubble, ShockWave, ShoutBubble} from '../components/ChatBubble';
import {BrakeWidget, StressColumn} from '../components/ModeWidget';
import {FloorReflection} from '../components/FloorReflection';
import {HeadScanCard, LeadLine, PadlockAlarmCard, ResearchSheetCard} from '../illustrations/cards';
import {AgeDisc, StickyNote} from '../illustrations/props';
import {BarStool, SlimBar} from '../illustrations/furnish';
import {EV, pr, pulse, tk} from '../characterTrack';
import {clamp, eo, io, lerp} from '../theme';
import {B, W} from '../timeline';
import {Man, Pop, Rig0, SetProps, Stage, Wife, gy} from './engine';
const MX = 736, MS = 0.95;
const BarSet: React.FC<{id: string; f: number}> = ({id, f}) => (<><Rig0 x={MX} s={MS}><BarStool /></Rig0><Man id={id} f={f} x={MX} s={MS} shadow={0} calm={0.35} look={() => id === 'D12' ? [0, 1] : [-0.8, 0]} extra={(j, q, i) => id === 'D12' || (id === 'D13' && i === 0) ? {onBody: () => <g transform={`translate(${-j.px},${-j.py})`}><SlimBar w={600} dx={30} /></g>} : {onBody: () => <g transform={`translate(${-j.px},${-j.py})`}><SlimBar w={600} dx={30} /></g>}} /></>);
export const SetD12: React.FC<SetProps> = ({f, cam, p}) => (
  <g><MidnightKitchen cam={cam} f={f} p={p} hr={0.13 + (f - B(12)) * 0.0042} /><Stage cam={cam} z={ZD.bar}><BackGlow x={640} y={840} r={600} c={p.li} o={0.26} id="d12h" />
    <FloorReflection><BarSet id="D12" f={f} /><Wife id="D12" f={f} x={226} s={0.9} look={() => [0.9, 0]} /></FloorReflection>
    <Pop f={f} a={W(12, 'kenapa') - 4} b={B(13) - 6} x={330} y={416}><ChatBubble text={['kok belum tidur?']} size={48} side={-1} f={f} ex={0.12} /></Pop></Stage></g>);
export const SetD13: React.FC<SetProps> = ({f, cam, p}) => { const r = f - EV.slam; return (
  <g><MidnightKitchen cam={cam} f={f} p={p} hr={0.43} shock={r < 0 ? 0 : Math.max(0.35, 1 - r / 50)} /><Stage cam={cam} z={ZD.bar}><BackGlow x={690} y={800} r={620} c={r > 0 ? '#FF3B4A' : p.li} o={r > 0 ? 0.42 : 0.26} id="d13h" />
    <FloorReflection><BarSet id="D13" f={f} /><Wife id="D13" f={f} x={250 - 14 * eo(pr(f, EV.slam, EV.slam + 12))} s={0.9} look={() => [0.9, 0]} /></FloorReflection>
    <g transform="translate(640,700)"><ShockWave t={r} r={760} /></g><Pop f={f} a={EV.slam + 1} x={478} y={424}><ShoutBubble text={['BUKAN', 'URUSANMU!']} size={50} f={f} side={1} rot={-5} /></Pop></Stage></g>); };
export const SetD14: React.FC<SetProps> = ({f, cam, p}) => { const u = io(pr(f, B(14) + 4, W(14, 'mengancam') + 10)), al = pr(f, W(14, 'mengancam') - 4, W(14, 'mengancam') + 4); return (
  <g><MidnightKitchen cam={cam} f={f} p={p} hr={0.45} shock={0.2 * (1 - pr(f, B(14), B(14) + 30))} /><Stage cam={cam} z={ZD.bar}><BackGlow x={690} y={960} r={560} c="#FF4F98" o={0.42} id="d14h" />
    <FloorReflection><BarSet id="D14" f={f} /></FloorReflection>
    <CardFly t={f - B(14) - 12} x={1016} y={716} s={0.8} rot={4 + Math.sin(f * 0.05)} from={[600, 0]}><PadlockAlarmCard f={f} alarm={al} /></CardFly>
    <g transform={`translate(${lerp(384, 484, u)},${lerp(500, 850, u) + Math.sin(f * 0.1) * 6}) scale(${lerp(0.9, 0.7, u)})`}><ChatBubble text={['kok belum tidur?']} size={46} side={1} f={f} ex={0.2} /></g></Stage></g>); };
export const SetD15: React.FC<SetProps> = ({f, cam, p}) => { const cardOut = W(15, 'akan') - 2, v = tk(f, [[cardOut, 0.22], [EV.jolt, 1]], 7), z = pr(f, EV.jolt, EV.jolt + 4); return (
  <g><MidnightKitchen cam={cam} f={f} p={p} hr={0.6} /><Stage cam={cam} z={ZD.fridge}><BackGlow x={480} y={820} r={620} c={z ? '#FF4A3A' : p.li} o={z ? 0.4 : 0.26} id="d15h" />
    <g transform="translate(634,820)"><StickyNote s={1.12} zap={z} f={f} /></g><FloorReflection><Man id="D15" f={f} x={296} s={0.95} look={() => [0.9, 0.1]} /></FloorReflection>
    <CardFly t={f - B(15) - 2} out={cardOut + 10 - f} x={744} y={724} s={0.96} rot={1.6 + Math.sin(f * 0.04)} from={[0, -900]} to={[0, -1000]}><ResearchSheetCard p={tk(f, [[B(15) + 8, 0.03], [B(15) + 12, 0.24], [W(15, 'terbiasa') + 4, 0.44], [W(15, 'stres') - 6, 0.7], [W(15, 'instan') - 8, 1]], 24)} f={f} /></CardFly>
    <Pop f={f} a={cardOut + 6} x={930} y={940} s={1.12}><StressColumn v={v} f={f} /></Pop></Stage></g>); };
export const SetD16: React.FC<SetProps> = ({f, cam, p}) => { const h = tk(f, [[B(16), 0.3], [W(16, 'rem'), 0.7], [W(16, 'makin'), 1]], 20); return (
  <g><MidnightKitchen cam={cam} f={f} p={p} hr={0.7} /><Stage cam={cam} z={ZD.brake}><BackGlow x={330} y={760} r={560} c="#FF6A3A" o={0.2 + 0.24 * h} id="d16h" />
    <CardFly t={f - W(16, 'prefrontal') + 8} x={780} y={624} s={0.86} rot={2 + Math.sin(f * 0.04)} from={[700, -100]}><HeadScanCard focus="pfc" f={f} heat={h} /></CardFly>
    <FloorReflection><Man id="D16" f={f} x={286} s={0.95} /></FloorReflection>{f > W(16, 'prefrontal') + 6 ? <LeadLine a={[396, 560]} b={[620, 560]} f={f} t={f - W(16, 'prefrontal') - 6} c="#34E2C3" /> : null}
    <Pop f={f} a={W(16, 'si') - 2} x={776} y={1052} s={0.98}><BrakeWidget f={f} heat={h} /></Pop></Stage></g>); };
export const bathX = (f: number) => lerp(560, 800, io(pr(f, EV.go, EV.inBath)));
export const SetD17: React.FC<SetProps> = ({f, cam, p}) => { const inside = f >= EV.inBath, open = io(pr(f, EV.go - 4, EV.go + 10)) * (1 - io(pr(f, EV.shut, EV.shut + 10))), glow = pr(f, EV.shut + 4, EV.shut + 16), walk = io(pr(f, EV.go, EV.inBath)), s = lerp(0.95, 0.86, walk);
  const man = <Man id="D17" f={f} x={0} y={0} s={0.86} calm={0} shadow={0} />;
  return (
    <g><MidnightKitchen cam={cam} f={f} p={p} hr={0.8} bath={{open, glow, inside: inside && f < EV.shut + 12 ? <g transform={`translate(0,${-206 * 0.86 + 10}) scale(.98)`}>{man}</g> : null}} /><Stage cam={cam} z={ZD.bath}><BackGlow x={bathX(f)} y={820} r={560} c={glow ? '#FF5FA0' : p.li} o={0.26 + 0.1 * glow} id="d17h" />
      <FloorReflection><Wife id="D17" f={f} x={230} s={0.92} look={() => [0.9, 0]} />{inside ? null : <Man id="D17" f={f} x={bathX(f)} s={s} y={gy(s, lerp(1250, 1150, walk))} />}</FloorReflection>
      {f > EV.shut + 10 ? <g transform={`translate(800,${lerp(1150, 1206, eo(pr(f, EV.shut + 10, EV.shut + 20)))}) rotate(${Math.sin(f * 0.12) * 5})`}><AgeDisc s={1.25 * clamp(pr(f, EV.shut + 10, EV.shut + 18)) + 0.1 * pulse(f, EV.shut + 18, 8)} /></g> : null}</Stage></g>); };
