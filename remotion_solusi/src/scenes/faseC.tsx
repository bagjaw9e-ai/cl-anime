// FASE C (kalimat 7-11): ruang kerja kecil tengah malam. Meja + pintu ke kamar → rak buku → meja lagi → lorong dengan jam digital → sudut jendela.
import React from 'react';
import {WorkRoom, ZC} from '../backgrounds/PlacesABC';
import {FOOT} from '../backgrounds/tones';
import {RoomDoor, WorkBag} from '../illustrations/big';
import {BedBlanket, BedHead, DeskFront} from '../illustrations/furniture';
import {Txt} from '../illustrations/base';
import {BlurLaptop} from '../illustrations/hand';
import {ChatBubble, HeadStack, JagBubble, MINT, ModePanel, ThoughtCloud, Zzz} from '../components/ui';
import {pr, pulse, tk} from '../characterTrack';
import {beat} from '../components/poses';
import {STK, lerp} from '../theme';
import {B, W} from '../timeline';
import {Man, Pop, SetProps, Stage, Wife} from './engine';
const y = (s: number) => FOOT - 206 * s;

export const SetC7: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.96; return (
  <g><WorkRoom cam={cam} f={f} p={p} hx={ZC.desk - 160} />
    <Stage cam={cam} z={ZC.desk}>
      {/* kamar sebelah lewat celah pintu: istri tidur */}
      <g transform="translate(850,1226)"><RoomDoor open={0.86} h={730} w={330} f={f} dir={-1} wood="#7A5236" hole={<g><rect x={-170} y={-760} width={340} height={790} fill="#2B2350" /><circle cx={60} cy={-600} r={150} fill="#FFD9A0" opacity={0.3} style={{filter: 'blur(34px)'}} /><path d="M-170,-80 H170 V20 H-170Z" fill="#1D1838" /><g transform="translate(26,-184) scale(.52)"><BedHead w={640} pillows={[0]} /><Wife id="C7" f={f} x={0} y={24} s={1} layer="under" shadow={0} /><BedBlanket w={680} f={f} humps={[0]} /><Wife id="C7" f={f} x={0} y={24} s={1} layer="over" shadow={0} /></g><rect x={-170} y={-760} width={340} height={790} fill="#141034" opacity={0.2} /></g>} /></g>
      <Zzz x={900} y={690} f={f} s={0.9} />
      <Man id="C7" f={f} x={330} y={y(s)} s={s} shadow={0} look={() => [0.7, 0.6]} />
      <g transform={`translate(330,${y(s)}) scale(${s})`}><DeskFront w={640} dx={76} /><g transform="translate(270,-46)"><BlurLaptop s={0.92} f={f} scroll={Math.floor((f - B(7)) / 26) * 0.4 + beat(f - B(7), 26, 13) * 0.2} /></g></g>
      <Pop f={f} a={W(7, 'merasa')} x={470} y={446}><ModePanel title="STATUS" state="AMAN" c={MINT} ico="gembok" pct={tk(f, [[0, 0.2], [W(7, 'aman') - 4, 1]], 14)} on={pr(f, W(7, 'aman') - 6, W(7, 'aman') + 4)} f={f} w={640} /></Pop>
    </Stage></g>); };

export const SetC8: React.FC<SetProps> = ({f, cam, p}) => { const hit = B(8) + 15, sh = pulse(f, hit, 9) * Math.sin(f * 3) * 8; return (
  <g transform={`translate(0,${sh})`}><WorkRoom cam={cam} f={f} p={p} hx={ZC.shelf} />
    <Stage cam={cam} z={ZC.shelf}><Man id="C8" f={f} x={620} y={y(1.06)} s={1.06} look={() => [0, 0.4]} />
      {f >= hit && f < hit + 16 ? <g transform="translate(560,1296)" opacity={1 - (f - hit) / 16}>{[-1, 1].flatMap((q) => [0, 1, 2].map((i) => <ellipse key={`${q}${i}`} cx={q * (170 + i * 60 + (f - hit) * 9)} cy={-i * 13} rx={40 - i * 6} ry={18} fill="#CFEDEA" opacity={0.5} />))}</g> : null}
    </Stage></g>); };

export const SetC9: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.92, a = pr(f, W(9, 'tertutup') - 8, W(9, 'menjauh') + 12); const it = [['TERSINGGUNG', 'tersinggung', STK.merah], ['TERTUTUP', 'tertutup', STK.biru], ['MENJAUH', 'menjauh', STK.oranye]] as const; return (
  <g><WorkRoom cam={cam} f={f} p={p} hx={ZC.desk - 80} />
    <Stage cam={cam} z={ZC.desk}>
      <g transform="translate(884,1226)"><RoomDoor open={0.42} h={730} w={300} f={f} dir={-1} wood="#7A5236" hole={<g><rect x={-170} y={-760} width={340} height={790} fill="#F2C680" opacity={0.75} /><path d="M-170,-90 H170 V20 H-170Z" fill="#B98448" /></g>} /></g>
      <Man id="C9" f={f} x={420} y={y(s)} s={s} shadow={0} look={(q) => q < W(9, 'tersinggung') ? [0.9, 0] : [-0.5, 0.3]} extra={(j) => ({front: () => <HeadStack j={j} f={f} size={54} top={340} items={it.map(([t, w, c]) => ({text: t, color: c, t: f - W(9, w)}))} />})} />
      <g transform={`translate(420,${y(s)}) scale(${s})`}><DeskFront w={740} dx={56} /><g transform={`translate(${lerp(262, 300, a)},-46)`}><BlurLaptop s={0.9} f={f} away={lerp(0, 0.88, a)} /></g></g>
    </Stage></g>); };

export const SetC10: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.94, m = W(10, 'malah'), sh = f >= m && f < m + 12 ? Math.sin(f * 2.6) * 9 * (1 - (f - m) / 12) : 0; return (
  <g transform={`translate(${sh},${sh * 0.5})`}><WorkRoom cam={cam} f={f} p={p} hx={ZC.hall} clock="02.13" />
    <Stage cam={cam} z={ZC.hall}>
      <g transform="translate(832,1226)"><RoomDoor open={1} h={760} w={330} f={f} dir={-1} wood="#7A5236" hole={<g><rect x={-170} y={-780} width={340} height={800} fill="#F2C680" opacity={0.85} /><path d="M-170,-90 H170 V20 H-170Z" fill="#B98448" /><path d="M-60,-560 h120 v160 h-120Z" fill="none" stroke="#C99A58" strokeWidth={9} /></g>} /></g>
      <Wife id="C10" f={f} x={818} y={y(0.9) - 12} s={0.9} flip look={() => [-0.5, 0]} />
      <Man id="C10" f={f} x={448} y={y(s)} s={s} flip look={(q) => q > m - 4 ? [0.6, 0] : [-0.4, 0.4]} />
      <Pop f={f} a={W(10, 'bertanya') + 4} b={m - 4} x={716} y={420}><ChatBubble f={f} text={['kok belum', 'tidur?']} size={54} side={1} /></Pop>
      <JagBubble f={f} text={['APAAN SIH!']} x={430} y={410} size={70} t={f - m + 2} side={1} />
    </Stage></g>); };

export const SetC11: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.95; return (
  <g><WorkRoom cam={cam} f={f} p={p} hx={ZC.corner} />
    <Stage cam={cam} z={ZC.corner}>
      <Wife id="C11" f={f} x={262} y={y(s)} s={s} look={(q) => q > W(11, 'padahal') ? [0.6, 0] : [0.5, -0.8]} />
      <Man id="C11" f={f} x={716} y={y(s)} s={s} look={() => [-0.8, 0]} />
      <ThoughtCloud f={f} x={424} y={424} s={0.98} t={f > W(11, 'ada') - 6 ? Math.max(-1, W(11, 'ada') - f) : f - W(11, 'mengira')} tail={[-150, 190]}><g transform="translate(-4,-66)"><WorkBag s={0.92} /></g><Txt x={-14} y={16} size={49}>capek kerja</Txt><Txt x={-14} y={74} size={49}>ya...</Txt></ThoughtCloud>
    </Stage></g>); };
