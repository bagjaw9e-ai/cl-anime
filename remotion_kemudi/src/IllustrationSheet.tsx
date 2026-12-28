// Lembar ilustrasi (langkah 4): kartu UI, widget, bubble, kotak seleksi, props. PlaceShot = 6 tempat x 4 tone kamera (frame = tempat*4 + tone).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {AkadHall, BridalRoom, EntryHall, ZA, ZB, ZC} from './backgrounds/PlacesABC';
import {BulbMirror, DressingRoom, FamilyRoom, MidnightKitchen, ZD, ZE, ZF} from './backgrounds/PlacesDEF';
import {TONES} from './backgrounds/tones';
import {CY, Lyr} from './backgrounds/kit';
import {ChatBubble, RadialBurst, ShockWave, ShoutBubble} from './components/ChatBubble';
import {AskMark, BrakeWidget, ControlBar, DashedOrbit, LIME, ModeWidget, StressColumn} from './components/ModeWidget';
import {PinnedNote} from './components/PinnedNote';
import {SelectionBoxText} from './components/SelectionBoxText';
import {FONT} from './fonts';
import {StickerLabel, Txt} from './illustrations/base';
import {ComfortCheckCard, CorkWallBoard, DotPlanCard, FlipWallCalendar, HeadScanCard, HistoryBrowserCard, LogicChartCard, NeuroLinkCard, PadlockAlarmCard, PeelTag, ResearchSheetCard, StuckLoadCard, TabSwarmBrowser} from './illustrations/cards';
import {FamilySofaBack, FamilySofaSeat, PetalMattress} from './illustrations/furnish';
import {ApologySticker, CrayonFrame, HelmWheel, PhoneFaceDown, SensorPhone, SteamMug, StickyNote, UrgeCloud, VowNote} from './illustrations/props';
import {STK} from './theme';
import {KEYS} from './subtitles';
import type {Phase} from './timeline';
const f = 214;
type Cell = [string, number, React.ReactNode];
const CARDS: Cell[] = [
  ['4 · kartu grafik LOGIKANYA', 0.7, <LogicChartCard p={1} f={f} />], ['5 · KEHANGATAN anjlok', 0.7, <LogicChartCard p={1} drop={1} f={f} />], ['5 · browser, tab beranak', 0.62, <TabSwarmBrowser n={9} f={f} />], ['7 · checklist kosong', 0.86, <ComfortCheckCard f={f} />], ['8 · AMIGDALA disuapi', 0.62, <HeadScanCard focus="amig" f={f} feed={1} />], ['9 · NEUROPLASTICITY', 0.58, <NeuroLinkCard p={1} lit={1} f={f} />],
  ['14 · gembok RAHASIA', 0.95, <PadlockAlarmCard f={f} alarm={1} />], ['15 · STRES & KESENANGAN INSTAN', 0.6, <ResearchSheetCard p={1} f={f} />], ['16 · PREFRONTAL CORTEX', 0.62, <HeadScanCard focus="pfc" f={f} heat={1} />], ['18 · denah titik SATU RUMAH', 0.6, <DotPlanCard f={f} touch={1} />], ['19 & 21 · RIWAYAT disensor', 0.6, <HistoryBrowserCard f={f} mark={1} />], ['22 · macet di 2%', 0.68, <StuckLoadCard f={f} pct={2} />],
  ['20 · papan gabus', 0.66, <CorkWallBoard f={f} note="full" />], ['22 · catatan sobek', 0.66, <CorkWallBoard f={f} note="L" />], ['21 · kalender dibolak-balik', 0.66, <g transform="translate(0,-30)"><FlipWallCalendar p={3.4} f={f} /></g>], ['19 · kertas bertali JANJI', 0.86, <g transform="translate(0,-190)"><PinnedNote x={0} y={0} t={60} f={f} /></g>], ['6 · label dikelupas', 0.95, <g><PeelTag peel={0.36} f={f} /><g transform="translate(0,150)"><PeelTag peel={1} f={f} /></g><g transform="translate(0,-130)"><PeelTag peel={0} f={f} /></g></g>], ['3 · bingkai krayon', 0.95, <CrayonFrame s={1.2} f={f} />],
];
const WIDS: Cell[] = [
  ['1 · DIKENDALIKAN PMO', 0.68, <g transform="translate(0,30)"><ModeWidget title="DIKENDALIKAN" state="PMO" on={1} f={f} w={560} alert /></g>], ['10 · FASE 2', 0.56, <g><DashedOrbit r={270} f={f} t={99} /><g transform="translate(0,20)"><ModeWidget title="FASE 2" state="MODE BAHAYA" on={1} f={f} w={620} alert /></g></g>], ['20 · PERCAYA ON', 0.68, <g transform="translate(0,30)"><ModeWidget title="MODE" state="PERCAYA" c={LIME} on={1} f={f} w={560} /></g>], ['22 · PERCAYA OFF', 0.68, <g transform="translate(0,30)"><ModeWidget title="MODE" state="PERCAYA" c={LIME} on={0} f={f} w={560} /></g>], ['2 · KENDALI DIRI habis', 0.68, <ControlBar f={f} pct={0.06} />], ['16 · rem kepanasan', 0.7, <BrakeWidget f={f} heat={1} />],
  ['15 · meteran stres', 0.6, <g transform="translate(0,110)"><StressColumn v={1} f={f} /></g>], ['8 · bubble sopan', 0.92, <ChatBubble text={['aku lagi', 'nggak nyaman']} size={50} side={-1} f={f} />], ['8 & 13 · bubble bentakan', 0.8, <g><ShockWave t={8} r={330} /><ShoutBubble text={['BUKAN', 'URUSANMU!']} size={60} f={f} /></g>], ['4, 8, 23 · ledakan sinar', 0.42, <RadialBurst t={6} f={f} r={420} hold={0.9} />], ['3 · tanda tanya', 1.1, <AskMark f={f} />], ['1, 14 · HP sensor & telungkup', 0.86, <g><g transform="translate(-110,0)"><SensorPhone f={f} on={1} /></g><g transform="translate(120,60)"><PhoneFaceDown f={f} /></g></g>],
  ['1 & 23 · kemudi rumah tangga', 0.72, <HelmWheel s={1.15} />], ['2 · awan dorongan liar', 0.62, <UrgeCloud f={f} fill={1} />], ['12 · mug teh hangat', 1.05, <SteamMug s={1.1} f={f} />], ['17 · stiker MINTA MAAF diremas', 0.8, <g><g transform="translate(-120,0)"><ApologySticker /></g><g transform="translate(190,0)"><ApologySticker c={1} /></g></g>], ['15 · sticky note', 0.95, <StickyNote s={1.2} f={f} zap={1} />], ['22 & 23 · JANJI sobek dua', 0.9, <g><g transform="translate(-40,0) rotate(-6)"><VowNote part="L" /></g><g transform="translate(60,30) rotate(9)"><VowNote part="R" pin={false} /></g></g>],
];
export const ISW = 2940, ISH = 3430;
const T: React.FC<{x: number; y: number; s: number; children: React.ReactNode; c?: string}> = ({x, y, s, children, c = '#DDE3F6'}) => <text x={x} y={y} fontFamily={FONT} fontWeight={800} fontSize={s} fill={c}>{children}</text>;
const Grid: React.FC<{y: number; cells: Cell[]; cols: number; h: number}> = ({y, cells, cols, h}) => { const w = (ISW - 40) / cols; return <>{cells.map(([n, s, el], i) => { const x = 20 + (i % cols) * w, yy = y + Math.floor(i / cols) * h; return <g key={i}><rect x={x + 5} y={yy + 5} width={w - 10} height={h - 10} rx={18} fill="#1A1E33" stroke="#2C3252" strokeWidth={2} /><clipPath id={`ic${y}${i}`}><rect x={x + 5} y={yy + 5} width={w - 10} height={h - 56} rx={18} /></clipPath><g clipPath={`url(#ic${y}${i})`}><g transform={`translate(${x + w / 2},${yy + (h - 50) / 2}) scale(${s})`}>{el}</g></g><T x={x + 22} y={yy + h - 24} s={23}>{n}</T></g>; })}</>; };
export const IllustrationSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#0B0D18'}}><svg width={ISW} height={ISH} viewBox={`0 0 ${ISW} ${ISH}`}>
    <T x={24} y={52} s={38} c="#F3EFE4">KARTU UI (gaya ref-2) · angka = nomor kalimat</T><Grid y={76} cells={CARDS} cols={6} h={452} />
    <T x={24} y={1490} s={38} c="#F3EFE4">WIDGET, BUBBLE, STIKER, PROPS (gaya ref-1)</T><Grid y={1514} cells={WIDS} cols={6} h={400} />
    <T x={24} y={2772} s={38} c="#F3EFE4">KOTAK SELEKSI · teks poin penting</T>
    {KEYS.map((k, i) => { const cols = 4, w = (ISW - 40) / cols; return <g key={i}><g transform={`translate(${20 + (i % cols) * w + w / 2},${2860 + Math.floor(i / cols) * 112}) scale(.66)`}><SelectionBoxText text={k.text} x={0} y={0} /></g><T x={26 + (i % cols) * w} y={2868 + Math.floor(i / cols) * 112} s={22} c="#8E9AC4">{k.beat}</T></g>; })}
  </svg></AbsoluteFill>
);
const PL: [string, Phase, React.FC<any>, number[]][] = [['A · ruang akad', 'A', AkadHall, [ZA.aisle, ZA.side, ZA.altar, ZA.aisle]], ['B · kamar pengantin', 'B', BridalRoom, [ZB.b4, ZB.b6, ZB.b8, ZB.b5]], ['C · lorong pintu depan', 'C', EntryHall, [ZC.rack, ZC.hall, ZC.door, ZC.rack]], ['D · dapur malam', 'D', MidnightKitchen, [ZD.bar, ZD.fridge, ZD.bath, ZD.bar]], ['E · ruang keluarga hujan', 'E', FamilyRoom, [ZE.sofa, ZE.plea, ZE.board, ZE.sofa]], ['F · ruang ganti', 'F', DressingRoom, [ZF.mirror, ZF.mirror, ZF.mirror, ZF.mirror]]];
export const PlaceShot: React.FC = () => { const n = useCurrentFrame(), [nm, ph, C, zs] = PL[Math.min(5, Math.floor(n / 4))], q = n % 4; return (
  <AbsoluteFill style={{background: '#04050A'}}><svg width="100%" height="100%" viewBox="0 0 1080 1920"><C cam={{x: zs[q], y: CY, z: 1 + q * 0.08, r: 0}} f={f + n * 7} p={TONES[ph][q]} /><Lyr cam={{x: zs[q], y: CY, z: 1 + q * 0.08, r: 0}} d={1}><g transform={`translate(${zs[q] - 540},0)`}>{ph === 'F' ? <BulbMirror f={f + n * 7} id={`ps${n}`} p={TONES.F[q]} /> : ph === 'B' && q ? <g transform="translate(560,1052) scale(.96)"><PetalMattress w={1160} top={36} n={14} /></g> : ph === 'E' && q % 3 === 0 ? <g transform="translate(400,1052) scale(.96)"><FamilySofaBack w={760} /><FamilySofaSeat w={760} /></g> : ph === 'E' && q === 2 ? <g transform="translate(540,690)"><CorkWallBoard f={f} note="full" /></g> : null}</g></Lyr><rect y={1772} width={1080} height={148} fill="#000" opacity={0.5} /><Txt x={540} y={1846} size={66} fill="#FFFFFF">{q ? 'tone ' + (q + 1) : nm}</Txt></svg></AbsoluteFill>); };
