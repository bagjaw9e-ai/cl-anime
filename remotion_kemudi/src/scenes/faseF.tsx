// FASE F (kalimat 23) · ruang ganti bercermin bohlam: tarik-menarik HP dengan pantulan sendiri, istri mundur memeluk kemudi. Kamera pull-out SELAMA kalimat, lalu ditahan sampai BGM habis.
import React from 'react';
import {BulbMirror, DressingRoom, MIRROR, ZF} from '../backgrounds/PlacesDEF';
import {BackGlow, mixC} from '../backgrounds/kit';
import {FlatCharacter} from '../components/FlatCharacter';
import {RadialBurst} from '../components/ChatBubble';
import {FloorReflection} from '../components/FloorReflection';
import {SUAMI, fnPoses, pr} from '../characterTrack';
import {TornScraps} from '../illustrations/cards';
import {VowNote} from '../illustrations/props';
import {TONE, ei} from '../theme';
import {B, W} from '../timeline';
import {Man, SetProps, Stage, Wife, gy} from './engine';
const S = 0.92, MXF = 418;
export const SetF23: React.FC<SetProps> = ({f, cam, p}) => { const t = f - B(23), a = SUAMI.F23R, fl = pr(f, W(23, 'cukup') - 6, W(23, 'cukup') + 16), ly = 1206; return (
  <g><DressingRoom cam={cam} f={f} p={p} /><Stage cam={cam} z={ZF.mirror}><BackGlow x={560} y={820} r={700} c={p.li} o={0.34} id="f23h" /><g transform="translate(610,800)"><RadialBurst t={t} f={f} c="#FFC860" r={1100} hold={0.13} /></g>
    <FloorReflection><BulbMirror f={f} id="f23m" p={p}>
      {/* pantulan: ruangan samar + kembaran yang menarik balik */}<rect x={MIRROR.x0} y={1130} width={440} height={200} fill={mixC(p.g0, '#6A7FB0', 0.25)} /><ellipse cx={870} cy={820} rx={260} ry={360} fill="#8FB4FF" opacity={0.2} style={{filter: 'blur(30px)'}} />
      <FlatCharacter f={f} x={2 * (MIRROR.x0 - 6) - MXF + 6} y={gy(S, 1226)} s={S} flip poses={fnPoses(a)} k={a.k} expr={a.expr} rim="#BFD4FF" glow="#7FA0FF" slots={() => ({})} shadow={0} seed={2} look={() => [-0.9, 0]} /><rect x={MIRROR.x0} y={MIRROR.y0} width={440} height={960} fill="#8FA8E8" opacity={0.12} /></BulbMirror>
      {/* kertas JANJI robek jatuh ke lantai, di belakang mereka */}{fl > 0 ? <g transform={`translate(${300 + Math.sin(fl * 7) * 40},${620 + ei(fl) * (ly - 640)}) rotate(${fl < 1 ? fl * 200 : 194}) scale(1,${fl < 1 ? 1 : 0.62})`}><VowNote s={0.62} part="L" pin={false} /></g> : null}{fl > 0.9 ? <g transform="translate(300,1180)"><TornScraps t={f - W(23, 'cukup') - 14} n={4} /></g> : null}
      <Wife id="F23" f={f} x={102} s={0.84} y={gy(0.84, 1236)} look={() => [0.8, 0]} /><Man id="F23" f={f} x={MXF} s={S} look={() => [0.9, 0]} calm={0.5} /></FloorReflection></Stage></g>); };
