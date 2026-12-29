// FASE B (kalimat 4-8) · kamar pengantin di rumah · hoodie navy & dress kuning. Pasangan cuma duduk/rebah berpakaian lengkap, tanpa sentuhan; penolakan lewat bubble sopan + telapak, istri menjauh aman.
import React from 'react';
import {BridalRoom, ZB} from '../backgrounds/PlacesABC';
import {BackGlow} from '../backgrounds/kit';
import {CardFly} from '../components/UICard';
import {ChatBubble, RadialBurst, ShockWave, ShoutBubble} from '../components/ChatBubble';
import {FloorReflection} from '../components/FloorReflection';
import {ComfortCheckCard, HeadScanCard, LeadLine, LogicChartCard, PeelTag, PovPhoneRim, TabSwarmBrowser} from '../illustrations/cards';
import {BigPillow, PetalMattress} from '../illustrations/furnish';
import {StickerLabel} from '../illustrations/base';
import {EV, pr, tk} from '../characterTrack';
import {STK, eo, io, lerp} from '../theme';
import {B, E, W} from '../timeline';
import {Man, Pop, Rig0, SetProps, Stage, Wife, gy} from './engine';
export const SetB4: React.FC<SetProps> = ({f, cam, p}) => { const u = tk(f, [[B(4) + 10, 0.05], [W(4, 'semakin'), 0.3], [W(4, 'nafsu'), 0.6], [W(4, 'hangat'), 1]], 22); return (
  <g><BridalRoom cam={cam} f={f} p={p} /><Stage cam={cam} z={ZB.b4}><BackGlow x={520} y={800} r={640} c={p.b1} o={0.34} id="b4h" />
    <FloorReflection><Rig0 x={840} s={0.7}><PetalMattress w={720} top={36} seed={1} /></Rig0><Wife id="B4" f={f} x={850} s={0.7} bare shadow={0} calm={0.4} look={() => [-0.5, -0.5]} /></FloorReflection>
    <CardFly t={f - B(4) - 6} x={752} y={544} s={0.84} rot={2 + Math.sin(f * 0.04)} from={[0, -760]}><LogicChartCard p={u} f={f} /></CardFly>
    <FloorReflection><Man id="B4" f={f} x={300} s={0.95} look={() => [0.9, -0.5]} /></FloorReflection></Stage></g>); };
export const SetB5: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.88, n = tk(f, [[B(5) + 40, 0], [W(5, 'terbiasa'), 1.2], [W(5, 'rangsangan'), 2.6], [W(5, 'jauh'), 4], [W(5, 'liar'), 5], [W(5, 'pornografi'), 6], [W(5, 'fantasi'), 9]], 14), g = eo(pr(f, B(5) + 42, B(5) + 62)); return (
  <g><BridalRoom cam={cam} f={f} p={p} dim={0.5} /><Stage cam={cam} z={ZB.b5}><BackGlow x={640} y={800} r={640} c="#FF5FA0" o={0.4 * pr(f, B(5) + 36, B(5) + 60) + 0.12} id="b5h" />
    <FloorReflection><Rig0 x={500} s={s} y={gy(s) - 56}><PetalMattress w={1180} top={-30} front={150} n={18} seed={4} /></Rig0></FloorReflection>
    <Wife id="B5" f={f} x={128} y={gy(0.8) - 190} s={0.8} bare shadow={0} calm={0.3} look={() => [0.9, 0.5]} />
    <Rig0 x={500} s={s} y={gy(s) - 56}><BigPillow x={-170} y={24} w={290} h={150} rot={3} /></Rig0>
    <Man id="B5" f={f} x={706} y={gy(s) - 92} s={s} shadow={0} calm={0} sock />
    {f < B(5) + 52 ? <CardFly t={99} out={B(5) + 50 - f} to={[0, -900]} x={744} y={560} s={0.86} rot={-2}><LogicChartCard p={1} drop={io(pr(f, B(5) + 4, B(5) + 30))} f={f} /></CardFly> : null}
    {g > 0 ? <g transform={`translate(${lerp(850, 792, g)},${lerp(960, 572, g)}) scale(${lerp(0.12, 0.86, g)}) rotate(${lerp(-20, 1.5, g) + Math.sin(f * 0.05)})`} opacity={Math.min(1, g * 3)}><TabSwarmBrowser n={n} f={f} /></g> : null}
    {f > W(5, 'jauh') ? <g transform={`translate(366,${672 + Math.sin(f * 0.12) * 5})`}><StickerLabel text="LEBIH LIAR" size={50} color={STK.pink} t={f - W(5, 'jauh')} rot={-7} /></g> : null}</Stage></g>); };
export const SetB6: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.96; return (
  <g><BridalRoom cam={cam} f={f} p={p} dim={0.3} /><Stage cam={cam} z={ZB.b6}><BackGlow x={390} y={840} r={560} c={p.li} o={0.34} id="b6h" />
    <FloorReflection><Rig0 x={560} s={s}><PetalMattress w={1160} top={36} n={14} seed={6} /></Rig0><Man id="B6" f={f} x={846} s={s} shadow={0} calm={0.4} look={() => [-0.9, 0.1]} /><Wife id="B6" f={f} x={376} s={s} bare shadow={0} calm={0.4} look={(q) => q > W(6, 'alat') ? [0.8, 0.2] : [0.7, -0.2]} /></FloorReflection>
    <Pop f={f} a={B(6) + 20} x={376} y={436}><PeelTag peel={pr(f, W(6, 'tapi') - 2, W(6, 'alat') + 4)} f={f} /></Pop></Stage>
    <PovPhoneRim f={f} o={io(pr(f, W(6, 'istri') - 6, W(6, 'lagi')))} /></g>); };
export const SetB7: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.92, u = pr(f, EV.flick + 3, EV.flick + 17), x0 = 706; return (
  <g><BridalRoom cam={cam} f={f} p={p} dim={0.35} /><Stage cam={cam} z={ZB.b7}><BackGlow x={620} y={820} r={600} c={p.li} o={0.3} id="b7h" />
    <FloorReflection><Rig0 x={110} s={s}><PetalMattress w={640} top={36} n={8} seed={8} /></Rig0><Wife id="B7" f={f} x={196} s={s} y={gy(s) - 10} bare shadow={0} calm={0.3} /><Man id="B7" f={f} x={626} s={0.95} look={() => [-0.1, 1]} /></FloorReflection>
    {u < 1 ? <g transform={`translate(${x0 + 214 + eo(u) * 900},${840 - Math.sin(u * Math.PI) * 130}) rotate(${4 + Math.sin(f * 0.07) * 1.5 + u * 70})`} style={u > 0 ? {filter: `blur(${(1 - u) * 5}px)`} : undefined}><g transform="scale(.86)"><ComfortCheckCard f={f} /></g></g> : null}</Stage></g>); };
export const SetB8: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.92, r = f - EV.rage; return (
  <g><BridalRoom cam={cam} f={f} p={p} dim={0.25} /><Stage cam={cam} z={ZB.b8}><BackGlow x={640} y={800} r={620} c={r > 0 ? '#FF3B3B' : p.li} o={r > 0 ? 0.42 : 0.28} id="b8h" />
    {r > -2 ? <g transform="translate(650,760)"><RadialBurst t={r + 2} f={f} c="#FF5A3A" c2="#FFD08A" r={980} hold={0.34} /></g> : null}
    <FloorReflection><Rig0 x={150} s={s}><PetalMattress w={640} top={36} n={8} seed={9} /></Rig0><Wife id="B8" f={f} x={240 - 70 * io(pr(f, EV.away, EV.away + 40))} s={s} bare shadow={0} calm={0.4} look={() => [0.8, 0]} /><Man id="B8" f={f} x={690} s={0.95} look={() => [-0.7, 0.1]} /></FloorReflection>
    <Pop f={f} a={EV.no + 5} b={EV.rage - 2} x={300} y={420}><ChatBubble text={['aku lagi', 'nggak nyaman']} size={46} side={-1} f={f} ex={0.06} /></Pop>
    <Pop f={f} a={EV.rage + 2} b={W(8, 'karena') + 2} x={372} y={440}><ShoutBubble text={['KOK NOLAK?!']} size={56} f={f} side={1} /></Pop><g transform="translate(690,760)"><ShockWave t={r - 2} /></g>
    {f > W(8, 'karena') - 2 ? <LeadLine a={[770, 640]} b={[1120, 700]} f={f} t={f - W(8, 'karena') + 2} /> : null}
    <CardFly t={f - W(8, 'karena') + 2} x={1230} y={762} rot={1.5 + Math.sin(f * 0.04)} from={[800, 0]} s={1.02}><HeadScanCard focus="amig" f={f} feed={pr(f, W(8, 'disuapi') - 14, W(8, 'disuapi') + 20)} /></CardFly></Stage></g>); };
export const endB = E(8);
