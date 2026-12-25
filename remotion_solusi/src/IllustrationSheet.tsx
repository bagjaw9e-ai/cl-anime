// Lembar komponen: widget & perangkat visual, ilustrasi besar (sebelum → sesudah), 6 tempat x 4 tone kamera.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FrontYard, BackPorch, Bedroom, ZD, ZE, ZF} from './backgrounds/PlacesDEF';
import {LivingRoom, WeddingGarden, WorkRoom, ZA, ZB, ZC} from './backgrounds/PlacesABC';
import {TONES} from './backgrounds/tones';
import {FONT} from './fonts';
import {StickerLabel, Txt} from './illustrations/base';
import {BandagedBrainCard, BuzzPhone, DesireGauge, EqualSign, NewVideoCard, PlainCard, ResponseTube, SamePhone, TapFinger, TimelineBoard, UpArrow, WorkBag} from './illustrations/big';
import {BlurLaptop, CleanPhone, CrackedHeart, DefinitionCard, HeavySticker, SecretFolder, StatusIdCard, WeddingCake} from './illustrations/hand';
import {ChatBubble, DashRing, JagBubble, MINT, MarkSticker, ModePanel, RED, RadialBurst, ThoughtCloud, WarnTri} from './components/ui';
import {STK} from './theme';
import {Phase} from './timeline';
export const ISW = 2940, ISH = 3130;
const f = 214;
const T: React.FC<{x: number; y: number; s: number; children: React.ReactNode; c?: string}> = ({x, y, s, children, c = '#DDE3F6'}) => <text x={x} y={y} fontFamily={FONT} fontWeight={800} fontSize={s} fill={c}>{children}</text>;
type Cell = [string, number, React.ReactNode];
const UIC: Cell[] = [
  ['Kal. 7 · widget STATUS + toggle', 0.62, <ModePanel title="STATUS" state="AMAN" c={MINT} ico="gembok" on={1} f={f} w={640} />], ['Kal. 2 · widget jadi BAHAYA', 0.6, <ModePanel title="RUMAH TANGGA" state="BAHAYA" c={RED} ico="rumah" on={0} f={f} w={660} blink />],
  ['Kal. 4 · widget dicoret', 0.6, <ModePanel title="PENYEBABNYA" state="KURANG SEKS" c="#C9D2EE" ico="tanya" f={f} w={680} noBar strike={1} />], ['Kal. 21 · bar terkuras', 0.58, <ModePanel title="RASA PERCAYA" state="TERKURAS" c={STK.biru} ico="hati" pct={0.3} f={f} w={690} />],
  ['Kal. 3 · bubble janji', 0.9, <ChatBubble f={f} text={['nanti juga', 'hilang sendiri']} size={48} side={-1} />], ['Kal. 10 · bubble bentakan', 0.86, <JagBubble f={f} text={['APAAN SIH!']} size={64} />], ['Kal. 11 · pikiran istri', 0.66, <ThoughtCloud f={f} tail={[-150, 190]}><g transform="translate(-4,-66)"><WorkBag /></g><Txt x={-14} y={16} size={49}>capek kerja</Txt><Txt x={-14} y={74} size={49}>ya...</Txt></ThoughtCloud>],
  ['Kal. 2 · cincin + segitiga', 0.42, <DashRing r={260} f={f} tri={1} />], ['Kal. 12, 18, 6 · tanda tanya', 0.86, <g><MarkSticker x={-150} f={f} c={STK.pink} /><MarkSticker f={f} c={STK.biru} /><MarkSticker x={150} f={f} /></g>], ['Kal. 19, 26 · sinar radial', 0.3, <RadialBurst t={40} f={f} c="#FFDCE8" r={640} hold={0.7} />],
];
const ILL: Cell[] = [
  ['Kal. 2 · HP bergetar + kue', 0.56, <g><g transform="translate(150,170)"><WeddingCake s={0.9} f={f} cut={0.5} /></g><g transform="translate(-200,120)"><BuzzPhone f={f} t={8} s={0.95} /></g></g>], ['Kal. 5 · kartu status', 0.62, <g transform="translate(0,120)"><StatusIdCard s={1.2} st={1} /></g>], ['Kal. 5 · notif identik', 0.62, <g transform="translate(0,30)"><g transform="translate(-170,0)"><SamePhone label="SEBELUM" f={f} ping={20} /></g><EqualSign t={30} f={f} /><g transform="translate(170,0)"><SamePhone label="SESUDAH" f={f} ping={20} /></g></g>],
  ['Kal. 7 & 9 · laptop buram', 0.62, <g transform="translate(-110,110)"><BlurLaptop s={0.9} f={f} /><g transform="translate(330,0)"><BlurLaptop s={0.9} f={f} away={0.86} /></g></g>], ['Kal. 8 · stiker berat', 0.74, <HeavySticker text="RAHASIA" size={76} color={STK.ungu} t={40} />], ['Kal. 11 · folder rahasia', 0.9, <g transform="translate(0,60)"><SecretFolder s={1.2} f={f} open={1} /></g>],
  ['Kal. 13 · gairah diharap naik', 0.44, <g transform="translate(0,-110)"><DesireGauge v={0.95} flip={0} f={f} hope={1} stand={500} /></g>], ['Kal. 14 · malah jatuh', 0.44, <g transform="translate(0,-110)"><DesireGauge v={0.95} flip={1} f={f} stand={500} /></g>], ['Kal. 15 · kartu melesat', 0.74, <g><g transform="translate(-120,60)"><NewVideoCard f={f} seed={1} rot={-8} s={0.8} /></g><g transform="translate(110,-40)"><NewVideoCard f={f} seed={2} rot={8} /></g></g>], ['Kal. 15 · RESPONS turun', 0.46, <g transform="translate(0,340)"><g transform="translate(-190,0)"><ResponseTube lv={0.95} f={f} /></g><g transform="translate(190,0)"><ResponseTube lv={0.12} f={f} dead={1} /></g><g transform="translate(0,-300)"><PlainCard rot={-8} /></g></g>],
  ['Kal. 20 · hati retak', 1.1, <CrackedHeart s={1.5} f={f} crack={1} glow={1} />], ['Kal. 22 · kartu definisi', 0.66, <DefinitionCard s={1} f={f} line={1} />], ['Kal. 23 · garis waktu', 0.46, <TimelineBoard w={880} f={f} a={40} bar={1} b={40} />], ['Kal. 23 · dicoret', 0.9, <StickerLabel text="SALAHKU" size={64} color={STK.biru} strike={1} />], ['Kal. 25 · otak diperban', 0.62, <BandagedBrainCard heal={0} f={f} />],
  ['Kal. 26 · perban lepas', 0.62, <BandagedBrainCard heal={0.36} f={f} />], ['Kal. 26 · otak pulih', 0.62, <BandagedBrainCard heal={1} f={f} />], ['Kal. 26 · profil + CTA', 0.68, <g><CleanPhone w={270} h={470} f={f} /><g transform="translate(40,215)"><TapFinger f={6} s={0.7} /></g><g transform="translate(-220,40)"><UpArrow f={f} s={0.9} /></g></g>],
];
const PL: [string, Phase, React.FC<any>, number[]][] = [['A · taman resepsi (outdoor)', 'A', WeddingGarden, [ZA.altar, ZA.cake, ZA.gate, ZA.altar]], ['B · ruang tamu (indoor)', 'B', LivingRoom, [ZB.sofa, ZB.photo, ZB.door, ZB.sofa]], ['C · ruang kerja (indoor)', 'C', WorkRoom, [ZC.desk, ZC.shelf, ZC.hall, ZC.corner]], ['D · kamar tidur (indoor)', 'D', Bedroom, [ZD.bed, ZD.gauge, ZD.edge, ZD.bed]], ['E · teras hujan (outdoor)', 'E', BackPorch, [ZE.door, ZE.glass, ZE.garden, ZE.door]], ['F · halaman subuh (outdoor)', 'F', FrontYard, [ZF.gate, ZF.tree, ZF.open, ZF.open]]];
const Grid: React.FC<{y: number; cells: Cell[]; cols: number; h: number}> = ({y, cells, cols, h}) => { const w = (ISW - 40) / cols; return <>{cells.map(([n, s, el], i) => { const x = 20 + (i % cols) * w, yy = y + Math.floor(i / cols) * (h + 46); return <g key={n} transform={`translate(${x},${yy})`}><clipPath id={`gc${y}_${i}`}><rect width={w - 12} height={h} rx={22} /></clipPath><rect width={w - 12} height={h} rx={22} fill="#262C4A" /><g clipPath={`url(#gc${y}_${i})`}><g transform={`translate(${(w - 12) / 2},${h / 2}) scale(${s})`}>{el}</g></g><T x={8} y={h + 30} s={23}>{n}</T></g>; })}</>; };
export const IllustrationSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#0B0D18'}}><svg width={ISW} height={ISH} viewBox={`0 0 ${ISW} ${ISH}`}>
    <T x={24} y={48} s={38} c="#F3EFE4">WIDGET & PERANGKAT VISUAL</T><Grid y={74} cells={UIC} cols={5} h={290} />
    <T x={24} y={800} s={38} c="#F3EFE4">ILUSTRASI BARU</T><Grid y={826} cells={ILL} cols={6} h={400} />
    <T x={24} y={2222} s={38} c="#F3EFE4">6 TEMPAT x 4 TONE (warna/kontras ganti tiap zoom, tempatnya tetap)</T>
    {PL.map(([n, ph, C, zs], i) => { const cw = 236, ch = 390, x = 20 + (i % 3) * 976, y = 2250 + Math.floor(i / 3) * (ch + 46); return <g key={n}>{zs.map((z, q) => <svg key={q} x={x + q * (cw + 4)} y={y} width={cw} height={ch} viewBox="0 60 1080 1785" preserveAspectRatio="xMidYMid slice"><C cam={{x: z, y: 838, z: 1, r: 0}} f={f + q * 30} p={TONES[ph][q]} hx={z} lamp={1} storm={0.6} flash={0} doorLit={0.6} spread={q === 2 ? 0.6 : 0} dawn={[0, 0.2, 0.6, 1][q]} /></svg>)}<T x={x + 6} y={y + ch + 30} s={23}>{n}</T></g>; })}
  </svg></AbsoluteFill>
);
