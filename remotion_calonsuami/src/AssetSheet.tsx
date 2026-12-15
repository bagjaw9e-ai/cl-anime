// ASSET SHEET video "calon suami pecandu PMO": (1) UI overlay (chip teks fase, baterai, poin penting coral, contoh subtitle 1 & 2 baris),
// (2) props/papan/layar baru (CalonProps.tsx), (3) strip TONE tiap tempat (tone dasar + tone tiap zoom-in; tempat sama, warna/kontras berubah).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Stage} from './Stage';
import {
  BathCornerCs, BedSeatCs, BlurCs, DiningTableCs, FlyingBlanketCs, GuestChairCs, HeadphonesCs, MirrorCs, PatioTableCs, PhoneCs, PillowCs, PlannerCs,
  RattanChairCs, RingBoxCs, SeserahanCs, TagCs, TeaCupCs, CsPhoneMode,
} from './components/CalonProps';
import {BatteryProgress, KeyPointBox, PhaseChip} from './components/Overlay';
import {PHASE_LABELS} from './phaseLabels';
import {PLACE_CS, PlaceCs, TONES_CS} from './places/PlacesCs';
import {FONT} from './fonts';

export const AS_W = 2400, AS_H = 6020;
const T = (x: number, y: number, s: string, size = 34, fill = '#F2EEE6') => <text x={x} y={y} fontFamily="Poppins" fontWeight={800} fontSize={size} fill={fill}>{s}</text>;

// contoh subtitle (gaya sama dengan components/Subtitle.tsx): putih bold 66 px, kata aktif neon kuning + glow, tanpa tanda baca
const SubSample: React.FC<{lines: string[][]; act: [number, number]; top: number}> = ({lines, act, top}) => (
  <div style={{position: 'absolute', left: 0, top, width: 1080}}>
    {lines.map((ws, li) => (
      <div key={li} style={{display: 'flex', justifyContent: 'center', gap: 24, height: 78, alignItems: 'center'}}>
        {ws.map((w, k) => {
          const a = act[0] === li && act[1] === k;
          return <span key={k} style={{fontFamily: FONT, fontWeight: 700, fontSize: 66, lineHeight: 1, color: a ? '#F5FF3B' : '#FFFFFF',
            textShadow: a ? '0 0 18px rgba(245,255,59,0.85), 0 0 40px rgba(245,255,59,0.45), 0 4px 14px rgba(0,0,0,0.85)' : '0 4px 16px rgba(0,0,0,0.85), 0 0 3px rgba(0,0,0,0.95)'}}>{w}</span>;
        })}
      </div>
    ))}
  </div>
);

type PropCell = [string, number, (f: number) => React.ReactNode];
const PROPS: PropCell[] = [
  ['seserahan (nampan berhias)', 0.9, (f) => <g transform="translate(0,-60)"><SeserahanCs t={f} s={1.3} /></g>],
  ['kotak cincin beludru', 0.9, (f) => <g transform="translate(0,-110)"><RingBoxCs t={f} s={1.8} /></g>],
  ['kursi tamu kayu', 0.9, () => <GuestChairCs s={0.9} />],
  ['tepi kasur duduk', 0.9, () => <g transform="scale(0.8)"><BedSeatCs /></g>],
  ['kursi rotan (belakang+depan)', 0.9, () => <g transform="scale(0.85)"><RattanChairCs /><RattanChairCs front /></g>],
  ['meja makan + sendok loncat', 0.9, (f) => <g transform="scale(0.7)"><DiningTableCs w={420} t={f} jump={0.6} /></g>],
  ['meja teras kecil', 0.9, () => <g transform="scale(0.8)"><PatioTableCs /></g>],
  ['pojok kamar mandi', 0.9, (f) => <g transform="scale(0.62)"><BathCornerCs t={f} /></g>],
  ['headphone + musik bocor', 0.9, (f) => <g transform="translate(0,-170) scale(1.4)"><HeadphonesCs t={f} /></g>],
  ['bantal', 0.9, () => <g transform="translate(0,-120) scale(1.6)"><PillowCs /></g>],
  ['cangkir teh + tatakan', 0.9, (f) => <g transform="translate(0,-110) scale(2)"><TeaCupCs t={f} /></g>],
  ['buku rencana keluarga', 0.9, (f) => <g transform="translate(0,-170) scale(1.3)"><PlannerCs t={f} /></g>],
  ['selimut terbang ditendang', 0.9, (f) => <g transform="translate(0,-220) scale(0.9)"><FlyingBlanketCs t={f} /></g>],
  ['cermin berdiri bingkai kayu', 0.9, (f) => <g transform="scale(0.62)"><MirrorCs t={f} x={0} /></g>],
  ['layar 18+ = blur + sensor + badge', 0.9, (f) => <g transform="translate(0,-170)"><BlurCs w={300} h={190} t={f} badge={1} r={18} /></g>],
  ['label kecil putih (ref-1)', 0.9, () => <g transform="translate(0,-170)"><TagCs x={0} y={-50} text="BULAN 6" s={1.3} /><TagCs x={0} y={40} text="RUTINITAS LAMA" s={1.3} color="#FFFFFF" bg="#14161C" /></g>],
];
const PHONES: CsPhoneMode[] = ['adult', 'search', 'scroll', 'back', 'lock', 'off'];

const PLACES: Array<[PlaceCs, string]> = [['lamaran', 'IN lamaran'], ['kamar', 'OUT kamar'], ['stage', 'F1 panggung'], ['dapur', 'F2 dapur'], ['teras', 'F3 teras'], ['keluarga', 'END keluarga']];

export const AssetSheet: React.FC = () => {
  const f = useCurrentFrame();
  const yUI = 80, yP = 1000, PW = 580, PH = 420;
  const yPh = yP + Math.ceil(PROPS.length / 4) * (PH + 56) + 80;
  const yT = yPh + 470;
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={AS_W} height={AS_H} style={{position: 'absolute'}}>
        {T(30, 52, 'ASET BARU ★ · UI overlay (teknis) · props/papan/layar · strip TONE tiap tempat (berubah tiap zoom-in, tempat tetap)')}
        <rect x={20} y={yUI} width={1100} height={860} rx={26} fill="#2A2C5A" />
        <rect x={1140} y={yUI} width={1240} height={860} rx={26} fill="#3A1A0C" />
        {T(30, yP - 30, 'PROPS & PAPAN BARU (CalonProps.tsx) · objek penting menyala kuning, 18+ selalu blur + sensor bar + badge', 30)}
        {PROPS.map(([lb, , node], i) => (
          <Stage key={lb} x={20 + (i % 4) * (PW + 16)} y={yP + Math.floor(i / 4) * (PH + 56)} w={PW} h={PH} floor={PH - 40} label={`★ ${lb}`}>
            <g transform={`translate(${PW / 2},${PH - 40})`}>{node(f + i * 9)}</g>
          </Stage>
        ))}
        {T(30, yPh - 26, 'HP BARU (PhoneCs): adult (blur 18+) · search · scroll · back (glow) · lock · off', 30)}
        {PHONES.map((m, i) => (
          <g key={m} transform={`translate(${200 + i * 380},${yPh + 200})`}>
            <PhoneCs w={140} t={f} mode={m} glow={m === 'back' ? 0.8 : 0.4} glowColor={m === 'back' ? '#FFC93C' : undefined} />
            <text y={190} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={26} fill="#9AA1AE">{m}</text>
          </g>
        ))}
        {T(30, yT - 26, 'STRIP TONE PER TEMPAT · [0] = dasar, [1..] = tone tiap zoom-in (warna/kontras naik), tempat sama', 30)}
        {PLACES.map(([p, lb], r) => {
          const P = PLACE_CS[p], tones = TONES_CS[p];
          return (
            <g key={p} transform={`translate(20,${yT + r * 420})`}>
              <text x={0} y={200} fontFamily="Poppins" fontWeight={800} fontSize={28} fill="#F2EEE6">{lb}</text>
              {tones.map((tn, i) => (
                <g key={i} transform={`translate(${250 + i * 420},0)`}>
                  <svg width={400} height={380} viewBox="40 700 1000 950" style={{overflow: 'hidden'}}>
                    <g filter={undefined} style={{filter: `contrast(${tn.con ?? 1}) saturate(${tn.sat})`}}><P tone={tn} t={f} /></g>
                  </svg>
                  <text x={10} y={404} fontFamily="Poppins" fontWeight={700} fontSize={20} fill="#9AA1AE">{`tone ${i}${(tn.con ?? 1) > 1.01 ? ` · kontras ${tn.con}` : ''}`}</text>
                </g>
              ))}
            </g>
          );
        })}
      </svg>
      {/* UI di kanvas 1080 (skala asli) di panel kiri-atas */}
      <div style={{position: 'absolute', left: 30, top: yUI - 150, width: 1080, height: 1000}}>
        {PHASE_LABELS.map((p, i) => (
          <div key={p.n} style={{position: 'absolute', left: 0, top: i * 100 - 40, width: 1080, height: 100}}><PhaseChip p={p} f={p.from + 30} /></div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 30, top: yUI + 120, width: 1080, height: 400}}>
        {[0, 25, 50, 75, 100].map((v, i) => <div key={v} style={{position: 'absolute', left: 0, top: i * 62 + 60, width: 1080, height: 60}}><BatteryProgress f={f} pctOverride={v} /></div>)}
      </div>
      <div style={{position: 'absolute', left: 1180, top: yUI + 20, width: 1080, height: 840}}>
        <div style={{position: 'absolute', top: 10, left: 40, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: '#F2EEE6'}}>POIN PENTING 💬 coral (pop 0→1,2→1 6 frame) · SUBTITLE maks 3 kata</div>
        <KeyPointBox text="JANGAN PILIH DIA" x={540} y={190} />
        <KeyPointBox text="URING URINGAN" x={540} y={350} />
        <SubSample lines={[['jangan', 'pernah', 'pilih']]} act={[0, 1]} top={480} />
        <SubSample lines={[['sudah', 'mengalami'], ['kerusakan']]} act={[1, 0]} top={620} />
      </div>
    </AbsoluteFill>
  );
};
