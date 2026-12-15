// ILLUSTRATION SHEET video "calon suami pecandu PMO": ilustrasi utama per kalimat (beat 1-22), beberapa ditampilkan 2 tahap animasi (k).
// Karakter kecil redup hanya sebagai konteks posisi. Dirender 2 bagian (IllSheetA beat 1-11, IllSheetB beat 12-22) lalu digabung.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {LitCharacter} from './components/Lit';
import {LitWifeCs} from './components/WifeCharacter';
import {Stage} from './Stage';
import * as I from './illustrations/csIll';

export const ILL_W = 2400;
const CW = 780, CH = 700, GX = 30, GY = 60, TOP = 90;
type Cell = {lb: string; warm?: number; node: (f: number) => React.ReactNode};

const A: Cell[] = [
  {lb: 'B1 · tamu lamaran = siluet abu-abu dewasa (ayah berpeci, ibu bersanggul) — tanpa anak', warm: 0.8, node: (f) => (
    <g>
      <g transform="translate(390,600) scale(0.9)"><I.GuestSilhouettesCs t={f} /></g>
      <LitCharacter id="a1m" x={170} y={640} scale={0.42} outfit="batik" pose="handing_over_seserahan" expression="polite_fake" haloColor="#FFE0B0" />
      <LitWifeCs id="a1w" x={640} y={640} scale={0.44} outfit="kebaya" pose="holding_wedding_ring_box" expression="hopeful" haloColor="#FFE0B0" />
    </g>)},
  {lb: 'B1 · akhir zoom in: saku celana navy, HP getar bocor glow pink + label 18+', node: (f) => <g transform="translate(390,370) scale(0.95)"><I.PocketPhoneCs t={f} /></g>},
  {lb: 'B1→B2 · SAMBUNGAN one shot: glow HP flare (frame terakhir zoom in = frame pertama zoom out)', node: (f) => <g transform="translate(390,370) scale(0.95)"><I.PocketPhoneCs t={f} flare={0.28} /></g>},
  {lb: 'B2 · otak meluk HP · amigdala di rongga otak NEMPEL (lem) ke HP · retak tipis', node: (f) => <g transform="translate(400,640) scale(1.05)"><I.BrainHugPhoneCs t={f} k={1} /></g>},
  {lb: 'B2 · foto pernikahan utuh di dinding kamar', node: (f) => <g transform="translate(390,340) scale(1.4)"><I.WeddingPhotoCs t={f} lit={1} /></g>},
  {lb: 'B3 · label kecil "BULAN 1" + pasangan ketawa di kasur', node: (f) => (
    <g>
      <LitCharacter id="a3m" x={300} y={640} scale={0.55} outfit="henley" pose="laughing_on_bed_edge_with_wife" expression="laughing" noFurn haloColor="#FFE0B0" />
      <LitWifeCs id="a3w" x={500} y={640} scale={0.55} pose="laughing_with_husband_on_bed" expression="laughing" noFurn haloColor="#FFE0B0" />
      <g transform="translate(640,160)"><I.MonthTagCs t={f} n={1} /></g>
    </g>)},
  {lb: 'B4 · otak mata hati nadah HP, bola "DOPAMIN" ngucur ke mulut, pipi penuh + "BULAN 6"', node: (f) => (
    <g><g transform="translate(360,650) scale(0.95)"><I.DopamineFeedCs t={f} k={0.85} /></g><g transform="translate(110,150)"><I.MonthTagCs t={f} n={6} /></g></g>)},
  {lb: 'B5 · label "OBJEK" turun ke istri (k 0.3) → ditolak silang tangan (k 0.55)', node: (f) => (
    <g>
      <LitWifeCs id="a5a" x={220} y={660} scale={0.5} pose="walking_with_tea_tray" expression="uncomfortable" />
      <g transform="translate(220,330) scale(0.7)"><I.ObjectLabelCs t={f} k={0.3} /></g>
      <LitWifeCs id="a5b" x={570} y={660} scale={0.5} pose="crossing_arms_refusing_label" expression="resolute" />
      <g transform="translate(570,330) scale(0.7)"><I.ObjectLabelCs t={f} k={0.55} /></g>
    </g>)},
  {lb: 'B5 · label berubah jadi hati retak di dada istri (k 0.95)', node: (f) => (
    <g>
      <LitWifeCs id="a5c" x={390} y={660} scale={0.62} pose="standing" expression="hurt" />
      <g transform="translate(390,300) scale(0.8)"><I.ObjectLabelCs t={f} k={0.95} chestDY={250} /></g>
    </g>)},
  {lb: 'B6 · lampu gantung berayun nyala + suami nunjuk HP (blur 18+) menuntut', node: (f) => (
    <g>
      <g transform="translate(520,0) scale(0.9)"><I.PendantLampCs t={f} swing={1} len={150} /></g>
      <LitCharacter id="a6m" x={300} y={640} scale={0.5} outfit="henley" pose="pointing_phone_demanding_on_bed" expression="irritated" />
    </g>)},
  {lb: 'B7 · uring-uringan: tendang selimut + kepulan dengus', node: (f) => (
    <g>
      <LitCharacter id="a7m" x={330} y={640} scale={0.55} outfit="henley" pose="kicking_blanket_angry" expression="angry" />
      <g transform="translate(150,470)"><I.HuffPuffsCs t={f} dir={-1} /></g>
    </g>)},
  {lb: 'B8 · gelembung khayalan (blur 18+) membesar sampai mentok langit-langit + "RUTINITAS LAMA"', node: (f) => (
    <g>
      <rect x={0} y={0} width={CW} height={18} fill="#2A2436" />
      <LitCharacter id="a8m" x={220} y={660} scale={0.46} outfit="henley" pose="sneaking_to_bathroom_with_phone" expression="sneaky" />
      <g transform="translate(220,470) scale(0.62)"><I.FantasyBubbleCs t={f} k={1} ceil={720} /></g>
      <g transform="translate(600,330)"><I.BlinkSignCs t={f} s={0.62} /></g>
      <rect x={520} y={380} width={160} height={280} rx={6} fill="#5A3A26" stroke="#2A1A10" strokeWidth={4} />
    </g>)},
  {lb: 'B9 · lampu "EMPATI" di dada: kedip (k 0.4) → padam + asap (k 1)', node: (f) => (
    <g>
      <g transform="translate(220,330) scale(1.6)"><I.EmpathyBulbCs t={f} k={0.1} /></g>
      <g transform="translate(560,330) scale(1.6)"><I.EmpathyBulbCs t={f} k={0.85} /></g>
    </g>)},
  {lb: 'B9 · cermin dapur: pantulan galak, suami asli kaget nggak sadar', node: (f) => (
    <g>
      <g transform="translate(560,330) scale(0.95)"><I.AngryMirrorCs t={f} /></g>
      <LitCharacter id="a9m" x={290} y={650} scale={0.5} outfit="henley" pose="flinching_from_mirror" expression="blank" noProps />
    </g>)},
  {lb: 'B10 · gebrak meja: garis impact + sendok loncat, istri kaget', node: (f) => (
    <g>
      <LitCharacter id="a10m" x={240} y={650} scale={0.5} outfit="henley" pose="fist_on_dining_table" expression="angry" propK={0.62} />
      <g transform="translate(330,575) scale(0.55)"><I.ImpactBurstCs t={f} k={0.12} /></g>
      <LitWifeCs id="a10w" x={600} y={650} scale={0.5} pose="flinching_at_dining_table" expression="scared" />
    </g>)},
  {lb: 'B11 · otak PFC retak+abu+diperban, tutup kuping geleng (denial) + not "la la la"', node: (f) => <g transform="translate(390,650) scale(1.05)"><I.BrainDenialCs t={f} /></g>},
];

const B: Cell[] = [
  {lb: 'B12 · otak tengah angkat barbel 18+ (awal, k 0.15)', node: (f) => <g transform="translate(390,650) scale(0.95)"><I.MidbrainGrowCs t={f} k={0.15} /></g>},
  {lb: 'B12 · otak tengah MEMBESAR, otak utama mengecil keringetan (k 1)', node: (f) => <g transform="translate(390,660) scale(0.85)"><I.MidbrainGrowCs t={f} k={1} /></g>},
  {lb: 'B13 · piring "BIASA" disodorin → ditolak bosan "BLEH" (k 0.35)', node: (f) => <g transform="translate(390,640) scale(0.95)"><I.PlateTasteCs t={f} k={0.35} /></g>},
  {lb: 'B13 · tudung "BARU & LEBIH BARBAR" (blur 18+) → mata hati ngiler (k 0.9)', node: (f) => <g transform="translate(390,640) scale(0.95)"><I.PlateTasteCs t={f} k={0.9} /></g>},
  {lb: 'B14 · panggung terbagi: istri nunggu terang | suami di pojok kamar mandi gelap + keran netes', node: (f) => (
    <g>
      <rect x={390} y={0} width={390} height={CH} fill="#000" opacity={0.45} />
      <LitWifeCs id="b14w" x={200} y={650} scale={0.5} pose="waiting_in_kitchen_smiling" expression="patient" />
      <LitCharacter id="b14m" x={590} y={650} scale={0.5} outfit="henley" pose="sitting_alone_in_bathroom_corner_phone" expression="hooked" noFurn />
      <g transform="translate(700,260) scale(0.8)"><I.FaucetDripCs t={f} /></g>
    </g>)},
  {lb: 'B15 · perban otak dibuka pelan (k 0.3) — cahaya kuning hangat', node: (f) => <g transform="translate(390,640) scale(0.92)"><I.BrainHealCs t={f} k={0.3} /></g>},
  {lb: 'B15 · retak nyambung + chip menyala "PMO SAVIOR · LINK DI BIO" (k 1)', node: (f) => <g transform="translate(390,650) scale(0.92)"><I.BrainHealCs t={f} k={1} /></g>},
  {lb: 'B15 · lampu meredup → jam dinding + tanda seru kecil (pengantar fase 3)', node: (f) => <g transform="translate(390,350) scale(1.5)"><I.WallClockAlertCs t={f} /></g>},
  {lb: 'B16 · bubble chat istri mantul balik dari kepala suami', node: (f) => (
    <g>
      <LitCharacter id="b16m" x={220} y={650} scale={0.5} outfit="henley" pose="nodding_without_listening" expression="absent" noFurn />
      <LitWifeCs id="b16w" x={580} y={650} scale={0.5} pose="sitting_beside_husband_talking" expression="patient" noFurn />
      <g transform="translate(390,330)"><I.BounceBubbleCs t={f} k={0.5} from={{x: 140, y: 0}} to={{x: -120, y: -20}} /></g>
    </g>)},
  {lb: 'B17 · headphone + musik bocor, ngangguk asal; istri megang teh', node: () => (
    <g>
      <LitCharacter id="b17m" x={240} y={650} scale={0.5} outfit="henley" pose="wearing_headphones_at_patio" expression="absent" />
      <LitWifeCs id="b17w" x={570} y={650} scale={0.5} pose="holding_tea_cup_alone" expression="frustrated" />
    </g>)},
  {lb: 'B18 · ikon rumah/celengan/toga masuk telinga kiri → keluar kanan → jatuh', node: (f) => (
    <g>
      <LitCharacter id="b18m" x={390} y={980} scale={1.1} outfit="henley" expression="blank" noProps />
      <g transform="translate(390,330)"><I.EarPassCs t={f} earL={{x: -84, y: 0}} earR={{x: 84, y: 0}} floor={320} /></g>
    </g>)},
  {lb: 'B19 · otak duduk ngetik pencarian (blur) di laptop mini, melotot fokus', node: (f) => <g transform="translate(390,640) scale(1.05)"><I.BrainSearchCs t={f} /></g>},
  {lb: 'B20 · AMIGDALA ngamuk hentak kaki, nadah tangan minta HP + suami sakau', node: (f) => (
    <g>
      <LitCharacter id="b20m" x={250} y={650} scale={0.5} outfit="henley" pose="shaking_restless_on_rattan_chair" expression="sakau_shaking" />
      <g transform="translate(560,600) scale(1.6)"><I.AmygdalaTantrumCs t={f} /></g>
    </g>)},
  {lb: 'B21 · jendela malam: pantulan suami janji + bubble "BESOK BERHENTI"', node: (f) => <g transform="translate(390,350) scale(1.05)"><I.WindowPromiseCs t={f} /></g>},
  {lb: 'B21 · kalender dinding: lingkaran "BESOK" terus geser maju', node: (f) => <g transform="translate(390,360) scale(1.4)"><I.SlidingCalendarCs t={f + 30} /></g>},
  {lb: 'B22 · otak dikerubungi seribu layar blur 18+ mengorbit + counter "1.000"', node: (f) => <g transform="translate(390,660) scale(0.88)"><I.ThousandScreensCs t={f} k={1} /></g>},
  {lb: 'B22 · rak: bingkai foto keluarga KOSONG + lampu berdiri satu-satunya meredup', node: (f) => (
    <g>
      <rect x={120} y={420} width={420} height={18} fill="#5A361E" />
      <g transform="translate(330,420) scale(0.9)"><I.EmptyFramesCs t={f} /></g>
      <g transform="translate(660,660) scale(0.85)"><I.FloorLampCs t={f} on={0.55} /></g>
    </g>)},
];

const sheetH = (n: number) => TOP + Math.ceil(n / 3) * (CH + GY) + 20;
export const ILL_H_A = sheetH(A.length);
export const ILL_H_B = sheetH(B.length);

const Sheet: React.FC<{cells: Cell[]; title: string; h: number}> = ({cells, title, h}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={ILL_W} height={h}>
        <text x={30} y={56} fontFamily="Poppins" fontWeight={800} fontSize={34} fill="#F2EEE6">{title}</text>
        {cells.map((c, i) => (
          <Stage key={i} x={20 + (i % 3) * (CW + GX)} y={TOP + Math.floor(i / 3) * (CH + GY)} w={CW} h={CH} floor={CH - 40} warm={c.warm ?? 0} label={`★ ${c.lb}`}>
            {c.node(f + i * 13)}
          </Stage>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
export const IllSheetA: React.FC = () => <Sheet cells={A} h={ILL_H_A} title="ILUSTRASI BARU ★ beat 1-11 (ONE SHOT IN/OUT + FASE 1 + awal FASE 2) · objek penting menyala kuning · 18+ = blur + sensor + badge" />;
export const IllSheetB: React.FC = () => <Sheet cells={B} h={ILL_H_B} title="ILUSTRASI BARU ★ beat 12-22 (FASE 2 + FASE 3 + PENUTUP) · semua otak = karakter otak bermata-mulut-tangan-kaki" />;
