// Lembar komponen UI + ilustrasi lepas + variasi tone tiap tempat (preview/illustration_sheet.png bagian bawah; bagian atas = 21 adegan asli dari Main).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AlarmRing, BigQuestion, ChatBubble, DigitalTimer, GuessCloud, ModeWidget, RadialBurst, RewindIcon, StatusCard, Toggle, WarnTri} from './components/ui';
import {CarFront, CarSide, CycleRing, ExitSign, LoopCounter, OldPathMark, SandPhone, SaviorPhone, SlatBench, UTurnSign} from './illustrations/big';
import {BigLens, CensorCard, CensorPhone, ComicBurst, DopamineBadge, GamePad, GearBrain, Mosaic, RoundCard, StickerLabel, TissuePack, TwinGauge} from './illustrations/props';
import {FONT} from './fonts';
import {HOME} from './places/kit';
import {Beach, Hill, Park, Rooftop, Shops, TONES} from './places/Places';
import {STK} from './theme';
const F = 40;
const IT: [string, number, React.ReactNode, number?][] = [
  ['stiker label', 0.92, <><StickerLabel text="NAFSU BESAR" y={-60} size={50} color={STK.merah} strike={1} /><StickerLabel text="KESEPIAN" y={40} size={50} color={STK.ungu} rot={4} /></>],
  ['widget MODE + toggle', 0.5, <ModeWidget text="FASE REFRAKTER: ON" c="#6CF0A4" fill="#111" size={45} w={742} dx={-74} pct={0.3} barLabel="GAIRAH FISIK" />],
  ['widget peringatan', 0.5, <ModeWidget text="MODE PELARIAN: ON" pct={0.9} size={56} w={690} />], ['lingkaran putus-putus', 0.42, <AlarmRing f={F} r={300} />], ['segitiga & toggle', 1.2, <><WarnTri y={-50} s={1.2} f={F} /><g transform="translate(0,60)"><Toggle on={1} /></g></>],
  ['indikator BADAN', 0.82, <StatusCard title="BADAN" value="SELESAI" ok f={F} />], ['indikator OTAK', 0.82, <StatusCard title="OTAK" value="MASIH JALAN" ok={false} f={F} />], ['bubble chat', 0.8, <ChatBubble text={['kapok ah,', 'terakhir!']} size={58} />], ['bubble pikiran', 0.62, <GuessCloud f={F} />],
  ['timer digital', 0.85, <DigitalTimer text="00:00.3" f={F} c="#FF6B6B" />], ['rewind', 1.2, <RewindIcon f={F} />], ['penghitung', 1.2, <LoopCounter n={99} />], ['tanda tanya', 0.9, <BigQuestion f={F} />], ['ledakan komik', 1.5, <ComicBurst text="NEW" size={48} />], ['ledakan sinar', 0.3, <RadialBurst t={12} f={F} id="shb" />], ['cincin siklus', 0.52, <><CycleRing f={F} rx={268} ry={66} /><StickerLabel text="SIKLUS: ULANG" size={50} color={STK.putih} /></>],
  ['otak roda gigi', 0.95, <GearBrain f={F} />], ['badge dopamin', 1, <DopamineBadge f={F} />], ['dua meteran', 0.52, <TwinGauge f={F} />], ['kartu carousel', 0.78, <CensorCard top label="VIDEO BARU" color={STK.biru} f={F} />], ['kaca pembesar', 0.9, <g transform="translate(-40,-40)"><BigLens r={112} ang={-40}><Mosaic w={260} h={300} id="shl" play={false} f={F} /></BigLens></g>], ['kartu ronde', 0.92, <RoundCard n={3} />], ['stik KENDALI', 1.05, <GamePad />], ['kotak tisu', 1.05, <TissuePack f={F} />, 24],
  ['HP sensor', 0.88, <CensorPhone w={170} h={300} f={F} plus={14} />], ['HP di lantai', 0.85, <SandPhone f={F} />], ['HP tertelungkup', 0.85, <SandPhone f={F} faceDown />], ['rambu putar balik', 0.46, <UTurnSign f={F} on={1} h={330} />, 76], ['rambu JALAN KELUAR', 0.48, <ExitSign f={F} on={1} h={330} />, 76], ['penanda jalur lama', 0.86, <OldPathMark f={F} />, 118], ['profil PMO SAVIOR', 0.44, <SaviorPhone f={F} t={99} />], ['bangku taman', 0.5, <SlatBench f={F} />, -10],
  ['mobil depan', 0.42, <CarFront f={F} />, -20], ['mobil samping', 0.29, <CarSide f={F} />, 0],
];
const PL: [string, React.FC<{cam: typeof HOME; f: number; p: (typeof TONES)['A'][0]}>, 'A' | 'B' | 'C' | 'D' | 'E'][] = [['A taman', Park, 'A'], ['B atap', Rooftop, 'B'], ['C ruko', Shops, 'C'], ['D bukit', Hill, 'D'], ['E pantai', Beach, 'E']];
export const UI_W = 2940, UI_H = 1900;
export const IllustrationSheet: React.FC = () => {
  const cols = 9, cw = (UI_W - 40) / cols, ch = 312; const tones = PL.flatMap(([n, P, k]) => TONES[k].map((p, i) => ({n: `${n} · tone ${i + 1}`, P, p}))), tw = (UI_W - 40) / tones.length;
  return (
    <AbsoluteFill style={{background: '#0B0D18'}}><svg width={UI_W} height={UI_H}>
      <text x={24} y={46} fontFamily={FONT} fontWeight={900} fontSize={38} fill="#F3EFE4">KOMPONEN UI + ILUSTRASI LEPAS (semua gambar baru)</text>
      {IT.map(([n, s, el, dy], i) => { const x = 20 + (i % cols) * cw, y = 70 + Math.floor(i / cols) * (ch + 6); return <g key={i} transform={`translate(${x},${y})`}><clipPath id={`ic${i}`}><rect width={cw - 8} height={ch} rx={22} /></clipPath><rect width={cw - 8} height={ch} rx={22} fill={['#222B56', '#42203F', '#3C281B', '#4E3513', '#14414A'][i % 5]} /><g clipPath={`url(#ic${i})`}><g transform={`translate(${cw / 2 - 4},${ch / 2 - 16 + (dy ?? 0)}) scale(${s * 0.76})`}>{el}</g></g><text x={cw / 2 - 4} y={ch - 16} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={21} fill="#DDE3F6">{n}</text></g>; })}
      <text x={24} y={1382} fontFamily={FONT} fontWeight={900} fontSize={38} fill="#F3EFE4">TEMPAT TETAP, TONE BERUBAH TIAP ZOOM IN</text>
      {tones.map(({n, P, p}, i) => <g key={i} transform={`translate(${20 + i * tw},1404)`}><svg width={tw - 8} height={430} viewBox="0 60 1080 1560" preserveAspectRatio="xMidYMid slice"><P cam={HOME} f={F} p={p} /></svg><text x={tw / 2 - 4} y={458} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={14.5} fill="#DDE3F6">{n}</text></g>)}
    </svg></AbsoluteFill>
  );
};
