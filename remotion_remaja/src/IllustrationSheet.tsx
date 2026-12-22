// SHEET ilustrasi baru (tanpa karakter) — benda yang di video selalu dipegang / dipakai / ditunjuk karakter.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Glow} from './components/Night';
import {LumenBrain} from './components/BrainModel';
import {Blur18, Bubble, Extinguisher, FadedBook, FoamSpray, FogPuffs, FuelNozzle, FuelPump, GlowIcon, HoseNozzle, JerryCan, KinkedCable, LaptopStand, LimbicMap, LockedWatch, ModulePage, Molecule, PinkJet, PinkSlab, ScaffoldBrain, TallPole, TeenPhoto, TrafficCone} from './components/RemajaProps';
import {TubeLed} from './components/TubeLed';
import {FastLane, FieldHydrant, PinkFlood, RamScreen, SlidingPhone, WorkPile, WorryFire} from './illustrations/rjIll';
import {MirrorScene} from './PlaceStills';
import {MIRROR_G, PriceTotem, TONES} from './places/Places';

const CW = 470, CH = 470, C = 6, X0 = 20;
type It = [string, string, (t: number) => React.ReactNode];
const G = (x: number, y: number, s: number, el: React.ReactNode) => <g transform={`translate(${x},${y}) scale(${s})`}>{el}</g>;
const IT: It[] = [
  ['B1', 'foto lama (seragam + HP blur 18+)', (t) => G(235, 215, 2, <TeenPhoto t={t} />)],
  ['B1', 'otak kaca menyala → retak', (t) => <>{G(125, 220, 1.0, <LumenBrain t={t} s={0.8} />)}{G(345, 220, 1.0, <LumenBrain t={t} s={0.8} crack={1} />)}</>],
  ['B2', 'cermin cembung jalan + pantulan', (t) => G(235, 215, 1.18, <g transform={`translate(${-MIRROR_G.x},${-MIRROR_G.y})`}><MirrorScene t={t} tone={TONES.gang[2]} /></g>)],
  ['B1-2', 'LED umur → tahun', () => <>{G(235, 140, 0.95, <TubeLed text="17" h={78} label="UMUR" />)}{G(235, 320, 0.95, <TubeLed text="2025" h={78} label="TAHUN" />)}</>],
  ['B4', 'otak, prefrontal cortex menyala', (t) => G(245, 240, 1.35, <LumenBrain t={t} s={1} pfc={1} label />)],
  ['B5', 'ikon: rem · peta panjang · target', (t) => <>{G(110, 215, 1.25, <GlowIcon kind="rem" t={t} />)}{G(235, 215, 1.25, <GlowIcon kind="peta" t={t} />)}{G(360, 215, 1.25, <GlowIcon kind="target" t={t} />)}</>],
  ['B6', 'renovasi: perancah + kerucut', (t) => <>{G(270, 275, 1.0, <ScaffoldBrain t={t} />)}{G(68, 400, 1.1, <TrafficCone />)}</>],
  ['B7', 'HP 18+ meluncur di lantai basah', (t) => G(300, 240, 1.35, <SlidingPhone t={t} />)],
  ['B8', 'hidran + selang DOPAMIN BUATAN', (t) => <>{G(110, 375, 1.05, <FieldHydrant t={t} />)}{G(270, 270, 0.9, <g transform="rotate(-24)"><HoseNozzle /><g transform="translate(36,0)"><PinkJet t={t} p={1} len={230} rise={60} /></g></g>)}{G(270, 390, 0.42, <PinkFlood t={t} />)}</>],
  ['B9', 'tongkat ukur, garis NORMAL', () => G(220, 405, 0.62, <TallPole />)],
  ['B10', 'buku pudar', (t) => <>{G(235, 60, 1.05, <FadedBook t={t} k={0} />)}{G(235, 230, 1.05, <FadedBook t={t} k={1} />)}</>],
  ['B11', 'suara telepon panjang', (t) => G(235, 200, 1.7, <Bubble w={214} h={74} tail={[86, 72]} fill="#E9EEF8" stroke="#8FA4C8">{Array.from({length: 17}).map((_, i) => { const h = 8 + 34 * Math.abs(Math.sin(t * 0.17 + i * 1.3)); return <rect key={i} x={-84 + i * 10} y={-h / 2} width={5.5} height={h} rx={2.7} fill="#4A6CB8" />; })}</Bubble>)],
  ['B13', 'jam tangan digembok', (t) => G(235, 180, 1.7, <LockedWatch t={t} />)],
  ['B15', 'peta SIRKUIT LIMBIK, pin bergeser', (t) => G(235, 215, 1.35, <LimbicMap t={t} w={290} pins={0.6} />)],
  ['B16', 'lampu lantai JALUR CEPAT', (t) => G(222, 200, 0.62, <FastLane t={t} n={4} />)],
  ['B18', 'api NGGAK NYAMAN', (t) => G(235, 350, 1.25, <WorryFire t={t} />)],
  ['B18', 'APAR berlabel 18+ (blur)', (t) => <>{G(140, 90, 1.7, <Extinguisher t={t} />)}{G(240, 170, 0.95, <FoamSpray t={t} p={1} />)}</>],
  ['B19', 'tumpukan TUGAS + TAGIHAN', (t) => G(235, 385, 1.2, <WorkPile t={t} />)],
  ['B20', 'dispenser, nozzle, jeriken PMO', (t) => <>{G(130, 415, 0.88, <FuelPump t={t} liters="48.27" />)}{G(300, 160, 1.1, <FuelNozzle color="#FF4FA3" />)}{G(340, 405, 1.05, <JerryCan t={t} />)}</>],
  ['B21', 'papan harga AMBANG BATAS naik', (t) => G(235, -150, 0.68, <g transform="translate(0,-80)"><PriceTotem v={0.6} t={t} tone={TONES.pom[0]} /></g>)],
  ['B22', 'dispenser MAX, layar blur 18+', (t) => <>{G(140, 415, 0.88, <FuelPump t={t} label="MAX" screen18 />)}{G(320, 230, 1.25, <FuelNozzle color="#E3142E" tag="MAX" />)}</>],
  ['B23', 'bubble LEGA, tetap kecil', () => G(235, 210, 1.9, <Bubble w={76} h={38} tail={[-30, 34]} fill="#C9F5D8" stroke="#4EEB8A"><text x={0} y={8} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={20} fill="#0E5A2E">LEGA</text></Bubble>)],
  ['B24', 'otak menumbuhkan kabel cahaya', (t) => G(235, 270, 1.2, <LumenBrain t={t} s={1} crack={0.5} wires={1} />)],
  ['B25', 'plester, retakan menutup', (t) => G(235, 230, 1.35, <LumenBrain t={t} s={1} crack={0.7} heal={0.7} plaster={1} wires={0.4} />)],
  ['B29', 'kabut brain fog', (t) => G(235, 215, 0.95, <FogPuffs t={t} n={14} w={260} h={190} op={0.9} />)],
  ['B30', 'molekul + layar mini 18+', (t) => <>{G(140, 150, 1.8, <Molecule />)}{G(330, 290, 1.8, <Molecule c="#FFC24A" />)}{G(330, 130, 1.7, <Blur18 w={86} h={60} t={t} />)}{G(135, 300, 1.7, <Blur18 w={86} h={60} t={t + 40} />)}</>],
  ['B31', 'sinyal otak macet', (t) => G(235, 215, 1.35, <LumenBrain t={t} s={1} slow={1} tint="rose" />)],
  ['B32', 'RAM 99% + puluhan tab', (t) => G(235, 215, 0.82, <RamScreen t={t} />)],
  ['B33', 'laptop dokumen REVISI', (t) => G(225, 420, 1.15, <LaptopStand t={t} mode="revisi" />)],
  ['B34-35', 'lembar modul, 3 baris distabilo', () => <>{G(135, 215, 1.35, <ModulePage w={140} />)}{G(340, 215, 1.35, <ModulePage w={140} hl={3} />)}</>],
  ['B36', 'chat "Teman" + LED 5:00', (t) => <>{G(130, 240, 1.7, <PinkSlab t={t} w={66} color="#7FB2FF"><g><rect x={-30} y={-64} width={60} height={128} rx={9} fill="#0F1A30" /><rect x={-30} y={-64} width={60} height={22} fill="#1D3260" /><text y={-48} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={13} fill="#fff">Teman</text><rect x={-25} y={-32} width={44} height={24} rx={7} fill="#F4F0E8" /></g></PinkSlab>)}{G(330, 130, 1, <Bubble w={232} h={96} tail={[-90, 90]}><text y={-6} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={25} fill="#1F2430">tadi kita</text><text y={26} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={25} fill="#1F2430">ngomongin apa?</text></Bubble>)}{G(340, 320, 0.95, <TubeLed text="5:00" h={64} />)}</>],
  ['B37', 'bubble ingatan kosong', () => G(235, 200, 1.6, <g><Bubble w={196} h={118} fill="rgba(201,214,236,0.12)" stroke="#C9D6EC" dash /><circle cx={-72} cy={82} r={10} fill="#C9D6EC" /><circle cx={-92} cy={104} r={6} fill="#C9D6EC" /></g>)],
  ['B38', 'ketik → hapus → ulang', (t) => G(225, 420, 1.15, <LaptopStand t={t} mode="type" />)],
  ['B39', 'meter IQ stabil', (t) => G(225, 420, 1.15, <LaptopStand t={t} mode="iq" />)],
  ['B40', 'kabel saraf kusut, sinyal seret', (t) => G(235, 215, 1.45, <KinkedCable t={t} p0={{x: -82, y: 0}} p1={{x: 82, y: 0}} />)],
  ['B42', 'bubble pikiran, layar blur 18+', (t) => G(235, 215, 1.35, <g><g fill="#F2D8E8">{[[-92, 8, 50], [-50, -38, 54], [12, -48, 58], [70, -26, 52], [96, 20, 46], [44, 46, 52], [-34, 48, 52]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + Math.sin(t * 0.1 + i) * 2} />)}<circle cx={74} cy={116} r={14} /></g><Blur18 w={176} h={112} t={t} r={18} /></g>)],
];
export const IS_W = X0 * 2 + C * CW + (C - 1) * 12, IS_H = 110 + Math.ceil(IT.length / C) * (CH + 12) + 10;
export const IllustrationSheet: React.FC = () => {
  const t = useCurrentFrame() + 40;
  return (
    <AbsoluteFill style={{background: '#04050A'}}>
      <svg width={IS_W} height={IS_H}>
        <text x={X0} y={66} fontFamily="Poppins" fontWeight={800} fontSize={38} fill="#F2EEE6">ILUSTRASI BARU · {IT.length} panel · di video selalu dipegang / dipakai / bikin karakter bereaksi</text>
        {IT.map(([b, lb, el], i) => { const x = X0 + (i % C) * (CW + 12), y = 104 + Math.floor(i / C) * (CH + 12); return (
          <g key={i} transform={`translate(${x},${y})`}><defs><clipPath id={`ic${i}`}><rect width={CW} height={CH} rx={18} /></clipPath></defs>
            <g clipPath={`url(#ic${i})`}><rect width={CW} height={CH} fill="#0A1020" /><Glow x={CW / 2} y={CH * 0.45} rx={300} ry={260} color="#FFB070" op={0.13} />{el(t)}<rect y={CH - 46} width={CW} height={46} fill="#05070D" opacity={0.86} /></g>
            <text x={16} y={CH - 15} fontFamily="Poppins" fontWeight={800} fontSize={21} fill="#FFC27A">{b}</text><text x={CW - 16} y={CH - 15} textAnchor="end" fontFamily="Poppins" fontWeight={700} fontSize={20} fill="#D8DCE6">{lb}</text></g>); })}
      </svg>
    </AbsoluteFill>
  );
};
