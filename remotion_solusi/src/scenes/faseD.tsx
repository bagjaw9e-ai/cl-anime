// FASE D (kalimat 12-17): kamar tidur. Pasangan selalu berbaju lengkap, di balik selimut, tanpa kontak seksual.
import React from 'react';
import {Bedroom, Nightstand, ZD} from '../backgrounds/PlacesDEF';
import {FOOT} from '../backgrounds/tones';
import {DesireGauge, NewVideoCard, PlainCard, ResponseTube} from '../illustrations/big';
import {StickerLabel} from '../illustrations/base';
import {BedBlanket, BedEdge, BedHead} from '../illustrations/furniture';
import {BlurScreen, HusbandPhone, Tag18} from '../illustrations/hand';
import {MarkSticker, ThoughtCloud} from '../components/ui';
import {pr, tk} from '../characterTrack';
import {INK, STK, clamp, eo, io, lerp} from '../theme';
import {B, W} from '../timeline';
import {Man, Pop, SetProps, Stage, Wife} from './engine';
const y = (s: number) => FOOT - 206 * s;

export const SetD12: React.FC<SetProps> = ({f, cam, p}) => (
  <g><Bedroom cam={cam} f={f} p={p} hx={ZD.bed} />
    <Stage cam={cam} z={ZD.bed}>
      <g transform="translate(480,1020) scale(.88)"><BedHead w={860} pillows={[-190, 190]} /></g>
      <Wife id="D12" f={f} x={330} y={1040} s={0.86} layer="under" shadow={0} />
      <g transform="translate(480,1020) scale(.88)"><BedBlanket w={900} f={f} humps={[-172, 210]} /></g>
      <Wife id="D12" f={f} x={330} y={1040} s={0.86} layer="over" shadow={0} look={() => [0.7, 0]} />
      <Man id="D12" f={f} x={744} y={y(0.98)} s={0.98} shadow={0} look={(q) => q > W(12, 'bagaimana') ? [-0.9, -0.1] : [0, 0.8]} flip />
      <MarkSticker x={510} y={446} s={0.86} f={f} t={f - W(12, 'bagaimana') + 4} c={STK.pink} />
    </Stage></g>);

export const SetD13: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.98, fl = W(14, 'malah') - 2, v = tk(f, [[0, 0.12], [W(13, 'terangsang') - 4, 0.42], [W(13, 'makin'), 0.72], [W(13, 'bergairah'), 1]], 14); return (
  <g><Bedroom cam={cam} f={f} p={p} hx={ZD.gauge} />
    <Stage cam={cam} z={ZD.gauge}>
      <g transform="translate(770,776)"><DesireGauge v={v} flip={pr(f, fl, fl + 13)} f={f} hope={pr(f, B(13) + 6, B(13) + 18)} stand={500} />
        <Pop f={f} a={B(14) + 4} x={6} y={-292}><g transform={`rotate(${lerp(0, 180, eo((f - B(14) - 12) / 14))})`}><StickerLabel text="TERBALIK" size={62} color={STK.oranye} rot={-4} /></g></Pop></g>
      <Man id="D13" f={f} x={292} y={y(s)} s={s} look={(q) => q < fl ? [0.8, -0.3] : [0.9, 0]} />
    </Stage></g>); };

/** kartu melesat dari HP sepanjang busur di atas kepala, membesar lalu keluar */
const FLY = [0, 1, 2, 3, 4, 5, 6, 7];
export const SetD15: React.FC<SetProps> = ({f, cam, p}) => { const mx = 356, s = 1, t0 = B(15) + 3, off = W(15, 'respons'), hits = [W(15, 'respons') - 4, W(15, 'menurun') + 2, W(15, 'rangsangan', 1), W(15, 'biasa') + 2], lv = tk(f, [[0, 0.95], [hits[0] + 14, 0.66], [hits[1] + 14, 0.4], [hits[2] + 14, 0.2], [hits[3] + 10, 0.05]], 8); return (
  <g><Bedroom cam={cam} f={f} p={p} hx={ZD.edge} />
    <Stage cam={cam} z={ZD.edge}>
      <path d="M262,1120 C262,1330 470,1268 600,1292 S800,1300 872,1262" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M262,1120 C262,1330 470,1268 600,1292 S800,1300 872,1262" fill="none" stroke="#FF8FB1" strokeWidth={10} strokeLinecap="round" strokeDasharray="26 18" strokeDashoffset={-f * 3} />
      <g transform="translate(872,1290)"><ResponseTube lv={lv} f={f} h={640} dead={pr(f, hits[3], hits[3] + 8)} /></g>
      <g transform={`translate(${mx},${y(s)})`}><BedEdge w={560} /></g>
      <Man id="D15" f={f} x={mx} y={y(s)} s={s} shadow={0} look={(q) => q < hits[1] ? [-0.3, 0.9] : [0.8, 0]} />
      {FLY.map((i) => { const a = t0 + i * 15; if (f < a || f > a + 26 || a > off - 8) return null; const u = (f - a) / 26, e = eo(u), sd = i % 2 ? 1 : -1; return <g key={i} transform={`translate(${mx - 90 + sd * e * (i % 2 ? 330 : 60) + e * 40},${lerp(930, 440 + (i % 3) * 40, e)})`} opacity={clamp((1 - u) * 5)}><NewVideoCard f={f} seed={i} s={lerp(0.3, 1.06, e)} rot={sd * (4 + e * 9)} /></g>; })}
      {hits.map((h, i) => { const u = pr(f, h, h + 14); return u <= 0 || u >= 1 ? null : <g key={h} transform={`translate(${lerp(560, 850, io(u))},${lerp(620, 860, u) - Math.sin(u * Math.PI) * 120})`} opacity={clamp((1 - u) * 6)}><PlainCard s={lerp(1, 0.62, u)} rot={-10 + u * 26 + i * 3} /></g>; })}
    </Stage></g>); };

export const SetD16: React.FC<SetProps> = ({f, cam, p}) => { const s = 0.86, by = FOOT - 262, c0 = W(16, 'membayangkan') - 6, mv = io(pr(f, W(17, 'tetapi') - 2, W(17, 'di', 1) + 6)), cx = lerp(470, 940, mv), cy = lerp(494, 846, mv) - Math.sin(mv * Math.PI) * 200, cs = lerp(0.88, 0.16, mv); return (
  <g><Bedroom cam={cam} f={f} p={p} hx={ZD.bed} />
    <Stage cam={cam} z={ZD.bed}>
      <Nightstand x={990} y={1030} s={1} p={p} f={f} lamp={false}><g transform="translate(-16,-112) rotate(9)"><HusbandPhone w={136} h={232} f={f} seed={1} on={0.55 + 0.45 * mv} buzz={mv > 0.9 && f % 40 < 16 ? 0.7 : 0} /></g></Nightstand>
      <g transform={`translate(470,${by}) scale(.92)`}><BedHead w={900} pillows={[-200, 200]} /></g>
      <Wife id="D16" f={f} x={286} y={by + 16} s={s} layer="under" shadow={0} /><Man id="D16" f={f} x={656} y={by} s={s} layer="under" shadow={0} />
      <g transform={`translate(470,${by}) scale(.92)`}><BedBlanket w={940} f={f} humps={[-200, 200]} /></g>
      <Wife id="D16" f={f} x={286} y={by + 16} s={s} layer="over" shadow={0} look={() => [0.7, 0.1]} />
      <Man id="D16" f={f} x={656} y={by} s={s} layer="over" shadow={0} look={(q) => q > B(17) ? [0.9, 0.3] : [-0.1, -0.7]} />
      <Pop f={f} a={W(16, 'sulit')} b={W(16, 'harus')} x={664} y={488}><StickerLabel text="SULIT EREKSI" size={54} color={STK.merah} rot={-3} /></Pop>
      <Pop f={f} a={W(16, 'sulit', 1)} b={W(16, 'harus') + 3} x={680} y={396}><StickerLabel text="SULIT KLIMAKS" size={54} color={STK.oranye} rot={3} /></Pop>
      {f >= c0 && mv < 0.99 ? <ThoughtCloud f={f} x={cx} y={cy} s={cs} t={f - c0} tail={[160 * (1 - mv), 190 * (1 - mv)]}><g transform="translate(-14,-14)"><BlurScreen w={310} h={180} f={f} seed={3} badge={false} rx={26} /><rect x={-155} y={-90} width={310} height={180} rx={26} fill="none" stroke={INK} strokeWidth={7} /><Tag18 x={132} y={70} s={1.02} rot={6} /></g></ThoughtCloud> : null}
    </Stage></g>); };
