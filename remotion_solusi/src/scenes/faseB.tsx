// FASE B (kalimat 4-6): ruang tamu rumah baru. Sofa → dekat foto pernikahan → pintu ke dalam rumah. Hoodie navy mulai di sini.
import React from 'react';
import {LivingRoom, ZB} from '../backgrounds/PlacesABC';
import {FOOT} from '../backgrounds/tones';
import {EqualSign, RoomDoor, SamePhone} from '../illustrations/big';
import {SofaBack, SofaFront} from '../illustrations/furniture';
import {HeadStack, MarkSticker, ModePanel} from '../components/ui';
import {pr, tk} from '../characterTrack';
import {STK, clamp, io, lerp} from '../theme';
import {B, W} from '../timeline';
import {Man, Pop, SetProps, Stage} from './engine';
const y = (s: number) => FOOT - 206 * s;

export const SetB4: React.FC<SetProps> = ({f, cam, p}) => { const x1 = W(4, 'bukan'), it = [['STRES', 'stres', STK.merah], ['BOSAN', 'bosan', STK.kuning], ['KESEPIAN', 'kesepian', STK.ungu]] as const; return (
  <g><LivingRoom cam={cam} f={f} p={p} hx={ZB.sofa} />
    <Stage cam={cam} z={ZB.sofa}>
      <g transform={`translate(540,${y(1)})`}><SofaBack w={860} /><SofaFront w={860} dip={pr(f, B(4), B(4) + 22)} /></g>
      <Man id="B4" f={f} y={y(1)} shadow={0} look={() => [-0.2, 0.9]} extra={(j) => ({front: () => <HeadStack j={j} f={f} size={58} top={334} items={it.map(([t, w, c]) => ({text: t, color: c, t: f - W(4, w)}))} />})} />
      <Pop f={f} a={W(4, 'sering') - 8} b={W(4, 'melainkan') + 2} x={540} y={450}><ModePanel title="PENYEBABNYA" state="KURANG SEKS" c={f > x1 + 8 ? '#C9D2EE' : STK.oranye} ico="tanya" f={f} w={680} noBar strike={pr(f, x1, x1 + 10)} /></Pop>
    </Stage></g>); };

export const SetB5: React.FC<SetProps> = ({f, cam, p}) => { const p0 = W(5, 'tapi'), pg = W(5, 'tetap'); const mx = tk(f, [[0, 520], [p0 - 2, 474]], 14); return (
  <g><LivingRoom cam={cam} f={f} p={p} hx={ZB.photo} />
    <Stage cam={cam} z={ZB.photo}>
      <Man id="B5" f={f} x={mx} y={y(0.94)} s={0.94} look={(q) => q < p0 ? [-0.6, 0.6] : [0.7, 0.3]} o={(q) => ({st: pr(q, W(5, 'berubah'), W(5, 'berubah') + 14)})}
        extra={() => f >= p0 - 2 ? {heldR: <g transform="translate(0,-96) rotate(2)"><SamePhone label="SESUDAH" f={f} ping={f - pg - 6} w={200} t={f - p0 + 4} /></g>} : {}} />
      <Pop f={f} a={W(5, 'pola') - 2} x={214} y={672}><SamePhone label="SEBELUM" f={f} ping={f - pg} w={200} /></Pop>
      <g transform="translate(474,440)"><EqualSign t={f - pg - 4} f={f} /></g>
    </Stage></g>); };

export const SetB6: React.FC<SetProps> = ({f, cam, p}) => { const u = pr(f, B(6), B(6) + 92), s = lerp(1.02, 0.94, u), sp = io(pr(f, B(6) + 18, B(6) + 90)); return (
  <g><LivingRoom cam={cam} f={f} p={p} hx={ZB.door + 120} spread={sp * 0.7} />
    <Stage cam={cam} z={ZB.door}>
      <g transform="translate(760,1236)"><RoomDoor open={tk(f, [[0, 0.1], [B(6) + 6, 1]], 18)} h={760} w={390} f={f} hole={<g><rect x={-200} y={-780} width={400} height={800} fill="#1A1026" /><path d="M-200,-70 H200 V20 H-200Z" fill="#241632" /><circle cx={-40} cy={-360} r={lerp(120, 520, sp)} fill="#FF5E9C" opacity={0.14 + 0.26 * sp} style={{filter: 'blur(50px)'}} /><path d="M40,-640 h110 v150 h-110Z M60,-470 h70 v90 h-70Z" fill="none" stroke="#5B3A66" strokeWidth={9} /></g>} /></g>
      <Man id="B6" f={f} x={lerp(238, 600, u)} y={FOOT - 6 * u - 206 * s} s={s} look={() => [0.6, 0.6]} />
      <MarkSticker x={760} y={416} s={0.74} f={f} t={f - W(6, 'terjadi')} />
      {[0, 1, 2].map((i) => { const q = ((f - B(6) + i * 15) % 45) / 45; return <circle key={i} cx={lerp(238, 600, u) + 158 * s} cy={y(s) - 200 * s} r={90 + q * 260} fill="none" stroke="#FF8FC0" strokeWidth={8 * (1 - q)} opacity={0.5 * (1 - q) * clamp((f - B(6)) / 10)} />; })}
    </Stage></g>); };
