// PROPS & FURNITUR 23 POSE BARU video "suami emosian" (rig pria Character, outfit 'tee'). Semua props selalu bergerak (t = frame),
// k = propK (progres aksi; untuk pose ber-`fling`: 0..0,4 ancang-ancang, 0,4..0,55 ayunan, >0,55 hasil akhir).
// Layer: emOuterBack (frame luar, asal = tanah: furnitur di belakang badan), emBack (frame torso, di belakang badan: HP disembunyikan),
// emMid (frame torso, di belakang lengan), emFront (frame torso, paling depan: barang di tangan), emHead (frame kepala),
// emOuterFront (frame luar, paling depan: pintu, meja, selimut, barang terlempar).
import React from 'react';
import {HandsetEm, EmMode} from '../assets/HandsetEm';

type Pt = {x: number; y: number};
type Arm = {sh: Pt; el: Pt; hand: Pt; a2: number};
export type EmGeo = {cur: string; t: number; AR: Arm; AL: Arm; torsoH: number; headY: number; tx: number; pitchDY: number; noProps?: boolean;
  pelvisY: number; k?: number; ex?: string; back?: number};

export const EM_POSES = [
  'throwing_remote_at_sofa', 'slamming_car_door', 'hunched_in_dark_corner_phone', 'sitting_across_silent', 'lost_with_gps_phone',
  'pointing_at_long_excuse_list', 'standing_up_yelling', 'throwing_plastic_chair_to_floor', 'staring_blank_at_album', 'pulling_hand_away_on_bed',
  'setting_ac_remote_cold', 'pulling_blanket_over_head', 'scrolling_back_turned_on_bed', 'shouting_through_door_gap', 'ripping_recovery_form',
  'pressing_start_recovery_on_laptop', 'smiling_mask_hiding_phone_behind_back', 'snapping_laptop_shut', 'offering_flowers_hiding_phone',
  'tapping_own_temple_gaslight', 'pushing_phone_to_wife_insisting', 'frozen_caught_in_doorway', 'pointing_back_accusing',
] as const;
const kOf = (g: EmGeo, def: number) => ((g.k ?? 0) > 0 ? (g.k as number) : def);
const F = 'Poppins';
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
// fase lempar: 0 sebelum lepas, 0..1 setelah lepas (k 0,47 -> 1)
const flight = (k: number) => sm((k - 0.47) / 0.4);
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ======================= komponen props (diekspor untuk scene/ilustrasi) ======================= */
// remote TV hitam panjang: tombol power merah, d-pad, deret tombol angka
export const RemoteTV: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-15} y={-58} width={30} height={116} rx={13} fill="#1C1E24" />
    <rect x={-13} y={-56} width={8} height={110} rx={4} fill="#3A3D46" opacity={0.6} />
    <circle cx={0} cy={-42} r={5.5} fill="#E8343E" />
    <circle cx={0} cy={-18} r={9} fill="#3A3D46" /><circle cx={0} cy={-18} r={3.5} fill="#5A5E6A" />
    {Array.from({length: 9}).map((_, i) => <rect key={i} x={-10 + (i % 3) * 8} y={4 + Math.floor(i / 3) * 10} width={5} height={5} rx={1.5} fill="#5A5E6A" />)}
  </g>
);
// remote AC putih: layar LCD biru (suhu) + dua tombol panah
export const AcRemote: React.FC<{t: number; temp: number; s?: number}> = ({t, temp, s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-20} y={-56} width={40} height={112} rx={14} fill="#EEF1F5" />
    <rect x={-18} y={-54} width={10} height={106} rx={5} fill="#FFFFFF" />
    <rect x={-14} y={-42} width={28} height={22} rx={4} fill="#9FD8FF" />
    <text y={-26} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={13} fill="#0E3A5A">{temp}°</text>
    <path d="M -6 4 L 0 -4 L 6 4 Z" fill="#9AA4B2" /><path d="M -6 14 L 0 22 L 6 14 Z" fill={(t % 10) < 4 ? '#3FA8FF' : '#9AA4B2'} />
    <circle cx={0} cy={40} r={6} fill="#4FB0FF" />
  </g>
);
// kursi plastik monoblok merah (tampak depan): sandaran berlubang, dudukan, 4 kaki menyebar
export const PlasticChair: React.FC<{s?: number; color?: string}> = ({s = 1, color = '#D9443C'}) => (
  <g transform={`scale(${s})`}>
    <path d="M -70 -200 Q 0 -218 70 -200 L 64 -96 L -64 -96 Z" fill={color} />
    {[-30, 0, 30].map((x) => <rect key={x} x={x - 7} y={-186} width={14} height={66} rx={7} fill="#00000040" />)}
    <path d="M -84 -100 L 84 -100 L 76 -76 L -76 -76 Z" fill={color} />
    <path d="M -84 -100 L 84 -100" stroke="#FFFFFF" strokeWidth={3} opacity={0.25} />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 70} -78 L ${sd * 92} 0 L ${sd * 76} 0 L ${sd * 56} -78 Z`} fill={color} />)}
    {[-1, 1].map((sd) => <path key={`b${sd}`} d={`M ${sd * 36} -78 L ${sd * 44} -6 L ${sd * 32} -6 L ${sd * 24} -78 Z`} fill="#00000030" />)}
  </g>
);
// kursi makan kayu (tampak sandaran di belakang orang duduk)
export const DiningChairEm: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-88} y={-420} width={20} height={420} rx={6} fill="#5A3A26" />
    <rect x={68} y={-420} width={20} height={420} rx={6} fill="#5A3A26" />
    {[0, 1, 2].map((i) => <rect key={i} x={-74} y={-404 + i * 46} width={148} height={20} rx={6} fill="#6E4830" />)}
    <rect x={-100} y={-160} width={200} height={26} rx={8} fill="#7A5236" />
  </g>
);
// tepi ranjang (kasur + sprei + rangka kayu), tampak depan; w = setengah lebar
export const BedEdge: React.FC<{w?: number; top?: number; sheet?: string}> = ({w = 340, top = -140, sheet = '#C8D2E4'}) => (
  <g>
    <rect x={-w - 30} y={top - 260} width={90} height={260 + -top} rx={10} fill="#4A3426" />
    <rect x={-w} y={top} width={w * 2} height={-top - 26} rx={18} fill={sheet} />
    <rect x={-w} y={top} width={w * 2} height={22} rx={11} fill="#FFFFFF" opacity={0.35} />
    <path d={`M ${-w} ${top + 50} Q 0 ${top + 70} ${w} ${top + 46}`} stroke="#00000025" strokeWidth={6} fill="none" />
    <rect x={-w - 10} y={-40} width={w * 2 + 20} height={40} rx={6} fill="#5A3E2C" />
  </g>
);
// sofa kecil (dudukan + sandaran + lengan)
export const SofaSeat: React.FC<{w?: number; color?: string}> = ({w = 300, color = '#5B4A6E'}) => (
  <g>
    <rect x={-w} y={-330} width={w * 2} height={190} rx={40} fill={color} />
    <rect x={-w + 20} y={-320} width={w * 2 - 40} height={14} rx={7} fill="#FFFFFF" opacity={0.12} />
    <rect x={-w - 40} y={-230} width={80} height={200} rx={30} fill={color} />
    <rect x={w - 40} y={-230} width={80} height={200} rx={30} fill={color} />
    <rect x={-w + 20} y={-176} width={w * 2 - 40} height={120} rx={24} fill={color} />
    <rect x={-w + 20} y={-176} width={w * 2 - 40} height={120} rx={24} fill="#00000022" />
    <rect x={-w} y={-40} width={w * 2} height={30} rx={8} fill="#2A2234" />
  </g>
);
// pintu mobil (sedan gelap, tampak samping), engsel di kiri; open 0 = tertutup rapat, 1 = terbuka (memendek perspektif)
export const CarDoor: React.FC<{open: number; t: number}> = ({open, t}) => {
  const sx = 1 - open * 0.62;
  return (
    <g>
      <g transform={`scale(${sx},1)`}>
        <path d="M 0 -560 L 240 -560 Q 300 -556 330 -480 L 340 -330 L 340 -110 Q 338 -86 316 -86 L 0 -86 Z" fill="#2A3142" />
        <path d="M 14 -546 L 232 -546 Q 284 -540 308 -480 L 314 -380 L 14 -380 Z" fill="#7FA6C8" opacity={0.55} />
        <path d="M 40 -540 L 120 -540 L 40 -400 Z" fill="#FFFFFF" opacity={0.14} />
        <rect x={0} y={-372} width={340} height={10} fill="#1A1F2A" />
        <rect x={210} y={-320} width={60} height={14} rx={7} fill="#C9CED8" />
        <path d="M 0 -200 L 340 -200" stroke="#3E4658" strokeWidth={4} />
      </g>
      {/* lampu sein di spion berkedip */}
      <rect x={-40} y={-410} width={46} height={30} rx={8} fill="#1A1F2A" />
      <rect x={-36} y={-404} width={20} height={8} rx={4} fill="#FFB23F" opacity={(t % 20) < 10 ? 1 : 0.2} />
    </g>
  );
};
// pintu kamar mandi kaca buram (frame aluminium), open = sudut celah
export const FrostedDoor: React.FC<{t: number; w?: number; h?: number; sign?: number}> = ({t, w = 260, h = 760, sign = 0}) => (
  <g>
    <rect x={0} y={-h} width={w} height={h} fill="#B8C6D2" stroke="#8C98A6" strokeWidth={10} />
    <rect x={14} y={-h + 14} width={w - 28} height={h - 28} fill="#DDE7EF" opacity={0.75} />
    {Array.from({length: 7}).map((_, i) => <rect key={i} x={20} y={-h + 40 + i * 100 + Math.sin(t * 0.03 + i) * 2} width={w - 40} height={2} fill="#FFFFFF" opacity={0.35} />)}
    <rect x={14} y={-h * 0.52} width={14} height={80} rx={7} fill="#6A7684" />
    {sign > 0 && (
      <g transform={`translate(${w / 2 + 6},${-h * 0.62}) rotate(${-4 + Math.sin(t * 0.08) * 1.5}) scale(${sign})`}>
        <rect x={-96} y={-52} width={192} height={104} rx={4} fill="#FFF6D8" />
        <rect x={-40} y={-62} width={80} height={20} fill="#F2E6B8" opacity={0.85} />
        <text y={-6} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#C0283A">JANGAN</text>
        <text y={30} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#C0283A">GANGGU</text>
      </g>
    )}
  </g>
);
// kusen pintu kamar (kayu gelap) dengan cahaya lorong di belakang
export const DoorFrame: React.FC<{t: number; w?: number; h?: number; glow?: string}> = ({t, w = 380, h = 820, glow = '#FFD9A0'}) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={glow} opacity={0.5 + 0.05 * Math.sin(t * 0.1)} />
    <rect x={-w / 2} y={-h} width={w} height={h} fill="#FFFFFF" opacity={0.15} />
    <rect x={-w / 2 - 26} y={-h - 26} width={26} height={h + 26} fill="#4A3020" />
    <rect x={w / 2} y={-h - 26} width={26} height={h + 26} fill="#4A3020" />
    <rect x={-w / 2 - 26} y={-h - 26} width={w + 52} height={26} fill="#5A3A26" />
    <path d={`M ${w / 2} ${-h} L ${w / 2 + 120} ${-h + 60} L ${w / 2 + 120} 0 L ${w / 2} 0 Z`} fill="#6E4830" />
  </g>
);
// gulungan kertas daftar alasan: menjuntai dari tangan sampai lantai, baris alasan (garis) bergoyang
export const ExcuseScroll: React.FC<{t: number; len: number; w?: number}> = ({t, len, w = 120}) => {
  const n = Math.floor(len / 34);
  return (
    <g>
      <path d={`M ${-w / 2} 0 L ${w / 2} 0 L ${w / 2 + Math.sin(t * 0.07) * 8} ${len} L ${-w / 2 + Math.sin(t * 0.07) * 8} ${len} Z`} fill="#FBF6E8" />
      <rect x={-w / 2 - 8} y={-10} width={w + 16} height={20} rx={10} fill="#E0D6BC" />
      <text x={0} y={30} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={15} fill="#5A4A3A">ALASAN</text>
      {Array.from({length: Math.max(0, n - 1)}).map((_, i) => {
        const yy = 52 + i * 34, sw = Math.sin(t * 0.07) * 8 * (yy / len);
        return <g key={i}>
          <text x={-w / 2 + 10 + sw} y={yy + 5} fontFamily={F} fontWeight={800} fontSize={13} fill="#8A7A66">{i + 1}.</text>
          <rect x={-w / 2 + 30 + sw} y={yy} width={(w - 46) * (0.55 + 0.45 * rnd(i))} height={6} rx={3} fill="#B8AA92" />
        </g>;
      })}
      <ellipse cx={Math.sin(t * 0.07) * 8} cy={len} rx={w / 2 + 10} ry={16} fill="#E8DFC8" />
    </g>
  );
};
// formulir PENDAFTARAN PEMULIHAN (kertas A4); tear 0 utuh -> 1 sobek dua (kiri & kanan menjauh), serpihan
export const RecoveryForm: React.FC<{t: number; tear: number; s?: number}> = ({t, tear, s = 1}) => {
  const jag = 'L 6 -100 L -6 -70 L 6 -40 L -6 -10 L 6 20 L -6 50 L 6 80 L 0 110';
  const half = (sd: -1 | 1) => (
    <g transform={`translate(${sd * tear * 60},${tear * 18}) rotate(${sd * tear * 16})`}>
      <path d={sd < 0 ? `M -90 -130 L 0 -130 ${jag} L -90 110 Z` : `M 90 -130 L 0 -130 ${jag} L 90 110 Z`} fill="#FFFFFF" />
      {sd < 0 && <text x={-80} y={-100} fontFamily={F} fontWeight={800} fontSize={14} fill="#1F7A6A">PENDAFTA</text>}
      {sd > 0 && <text x={8} y={-100} fontFamily={F} fontWeight={800} fontSize={14} fill="#1F7A6A">RAN</text>}
      {sd < 0 && <text x={-80} y={-82} fontFamily={F} fontWeight={800} fontSize={14} fill="#1F7A6A">PEMULI</text>}
      {sd > 0 && <text x={8} y={-82} fontFamily={F} fontWeight={800} fontSize={14} fill="#1F7A6A">HAN</text>}
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={sd < 0 ? -80 : 12} y={-56 + i * 30} width={sd < 0 ? 66 : 60} height={5} rx={2.5} fill="#C9D2DC" />)}
      {[0, 1].map((i) => <rect key={`c${i}`} x={sd < 0 ? -80 : 12} y={-40 + i * 60} width={12} height={12} rx={2} fill="none" stroke="#1F7A6A" strokeWidth={2} />)}
    </g>
  );
  return (
    <g transform={`scale(${s})`}>
      {half(-1)}{half(1)}
      {tear > 0.3 && Array.from({length: 6}).map((_, i) => {
        const ph = ((t + i * 9) % 50) / 50;
        return <rect key={i} x={(rnd(i) - 0.5) * 40} y={-60 + ph * 260} width={10} height={7} fill="#FFFFFF" opacity={(1 - ph) * tear}
          transform={`rotate(${t * 6 + i * 50},${(rnd(i) - 0.5) * 40},${-60 + ph * 260})`} />;
      })}
    </g>
  );
};
// laptop (tampak depan) — screen: 'start' = tombol MULAI PEMULIHAN amber, 'adult' = konten 18+ disensor; open 0 tertutup .. 1 terbuka
export const LaptopEm: React.FC<{t: number; open: number; screen: 'start' | 'adult'; press?: number; s?: number}> = ({t, open, screen, press = 0, s = 1}) => {
  const sy = Math.max(0.04, open);
  return (
    <g transform={`scale(${s})`}>
      <g transform={`scale(1,${sy})`}>
        <rect x={-150} y={-196} width={300} height={196} rx={12} fill="#22262E" />
        <rect x={-138} y={-184} width={276} height={170} rx={6} fill={screen === 'start' ? '#1E1710' : '#1A0A12'} />
        {screen === 'start' ? (
          <g>
            <text y={-146} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={16} fill="#FFD9A0" letterSpacing={2}>NEUROPLASTICITY</text>
            <g transform={`translate(0,-92) scale(${1 - press * 0.08})`}>
              <rect x={-112} y={-30} width={224} height={60} rx={30} fill="#FFB23F" opacity={0.25 + 0.1 * Math.sin(t * 0.2)} />
              <rect x={-104} y={-24} width={208} height={48} rx={24} fill="#FFB23F" />
              <text y={8} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={20} fill="#2A1A08">MULAI PEMULIHAN</text>
            </g>
            <rect x={-100} y={-44} width={200} height={10} rx={5} fill="#3A2E20" />
            <rect x={-100} y={-44} width={200 * Math.min(1, press * 0.6 + ((t / 90) % 1) * press * 0.4)} height={10} rx={5} fill="#FFB23F" />
          </g>
        ) : (
          <g transform="translate(0,-99)">
            <rect x={-138} y={-85} width={276} height={170} fill="#C96A7E" />
            {Array.from({length: 24}).map((_, i) => <rect key={i} x={-138 + (i % 6) * 46} y={-85 + Math.floor(i / 6) * 42.5} width={46} height={42.5}
              fill={['#C96A7E', '#E08C8C', '#B85470', '#F0A8A0', '#8E3A58'][Math.floor(rnd(i + Math.floor(t / 9)) * 5)]} />)}
            <rect x={-160} y={-16} width={320} height={32} fill="#050507" transform="rotate(-10)" />
            <g transform="translate(100,-56)"><circle r={20} fill="#E8202E" stroke="#FFFFFF" strokeWidth={3} /><text y={6} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={15} fill="#FFFFFF">18+</text></g>
          </g>
        )}
      </g>
      <path d="M -170 0 L 170 0 L 186 18 L -186 18 Z" fill="#9AA0AC" />
      <rect x={-40} y={2} width={80} height={6} rx={3} fill="#7A808C" />
    </g>
  );
};
// buket bunga: kertas kraft, mawar merah muda, daun
export const Bouquet: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`scale(${s}) rotate(${Math.sin(t * 0.09) * 3})`}>
    {[[-34, -96], [0, -112], [34, -96], [-18, -70], [18, -72]].map(([x, y], i) => (
      <g key={i}>
        <path d={`M ${x * 0.4} 0 L ${x} ${y + 10}`} stroke="#3F7A3A" strokeWidth={4} />
        <ellipse cx={x + (i % 2 ? 12 : -12)} cy={y + 22} rx={12} ry={6} fill="#4F9A48" transform={`rotate(${i % 2 ? 30 : -30},${x},${y + 22})`} />
        <circle cx={x} cy={y} r={18} fill={i % 2 ? '#F07A9A' : '#E8506E'} />
        <path d={`M ${x - 8} ${y} q 8 -10 16 0 q -8 8 -16 0`} stroke="#B8304E" strokeWidth={2.5} fill="none" />
      </g>
    ))}
    <path d="M -56 -70 L 56 -70 L 18 40 L -18 40 Z" fill="#C9A06A" />
    <path d="M -56 -70 L 0 -40 L 56 -70" stroke="#A8804A" strokeWidth={3} fill="none" />
    <path d="M -14 10 q 14 12 28 0" stroke="#E8506E" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);
// topeng senyum (putih gading, senyum lebar dicat, lubang mata) — dipakai di kepala
export const SmileMask: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${-4 + Math.sin(t * 0.06) * 1.5})`}>
    <path d="M 0 -84 C 58 -84 80 -44 78 0 C 76 46 44 82 0 86 C -44 82 -76 46 -78 0 C -80 -44 -58 -84 0 -84 Z" fill="#F4EEE2" />
    <path d="M 0 -84 C 58 -84 80 -44 78 0" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.7} />
    {[-30, 30].map((x) => <path key={x} d={`M ${x - 18} -8 Q ${x} -26 ${x + 18} -8 Q ${x} 0 ${x - 18} -8 Z`} fill="#1A1416" />)}
    {[-30, 30].map((x) => <path key={`b${x}`} d={`M ${x - 16} -34 Q ${x} -44 ${x + 16} -34`} stroke="#3A2A2A" strokeWidth={4} fill="none" strokeLinecap="round" />)}
    <path d="M -46 24 Q 0 70 46 24 Q 0 50 -46 24 Z" fill="#C0283A" />
    <path d="M -40 28 Q 0 52 40 28" stroke="#FFFFFF" strokeWidth={5} fill="none" />
    {[-52, 52].map((x) => <ellipse key={x} cx={x} cy={22} rx={12} ry={6} fill="#F07A8A" opacity={0.6} />)}
    <path d="M -78 -6 L -96 -10 M 78 -6 L 96 -10" stroke="#2A2A30" strokeWidth={4} />
  </g>
);
// ledakan bentakan: gelembung bergerigi KOSONG + garis suara (tanpa kata kasar)
export const YellBurst: React.FC<{t: number; s?: number; dir?: -1 | 1}> = ({t, s = 1, dir = 1}) => {
  const pulse = 1 + 0.07 * Math.sin(t * 0.9);
  const pts = Array.from({length: 18}).map((_, i) => {
    const a = (i / 18) * Math.PI * 2, r = i % 2 ? 54 : 80 + Math.sin(t * 0.7 + i) * 4;
    return `${Math.cos(a) * r * 1.25},${Math.sin(a) * r}`;
  }).join(' ');
  return (
    <g transform={`scale(${s * dir},${s})`}>
      {[0, 1, 2].map((i) => {
        const ph = ((t / 14) + i / 3) % 1;
        return <path key={i} d={`M ${-150 + ph * 20} ${-30 + i * 30} q 26 ${-10 + i * 10} 52 0`} stroke="#FFE45A" strokeWidth={7} fill="none" strokeLinecap="round" opacity={1 - ph} />;
      })}
      <g transform={`translate(30,-70) scale(${pulse})`}>
        <polygon points={pts} fill="#FFFFFF" stroke="#E8202E" strokeWidth={6} strokeLinejoin="round" />
        <path d="M -40 60 L -70 100 L -10 66 Z" fill="#FFFFFF" stroke="#E8202E" strokeWidth={6} strokeLinejoin="round" />
        <path d="M -42 58 L -12 64" stroke="#FFFFFF" strokeWidth={8} />
      </g>
    </g>
  );
};
// selimut tebal (frame luar): menutup badan rebahan, cover 0..1 menutup sampai kepala
const Blanket: React.FC<{t: number; cover: number}> = ({t, cover}) => {
  // tepi kiri selimut bergerak dari dada (x -150) menutup kepala (x -440) mengikuti cover; tonjolan kepala saat tertutup
  const le = -150 - cover * 290, wob = Math.sin(t * 0.05) * 4;
  return (
    <g>
      <path d={`M 400 -130 L ${le} -130 Q ${le - 24} -230 ${le + 50} ${-270 - cover * 26} Q ${-200} ${-300 - cover * 30 + wob} 0 -282 Q 220 ${-292 + wob} 330 -262 Q 410 -230 400 -130 Z`}
        fill="#7E9AC8" />
      <path d={`M ${le + 50} ${-268 - cover * 26} Q -120 ${-300 - cover * 30 + wob} 320 -258`} stroke="#A9C0E6" strokeWidth={10} fill="none" opacity={0.6} />
      {[-120, 40, 200].map((x, i) => <path key={i} d={`M ${x} -270 q 22 50 0 120`} stroke="#5E7AA8" strokeWidth={5} fill="none" opacity={0.55} />)}
      <path d={`M ${le} -130 Q ${le - 20} -200 ${le + 40} -262`} stroke="#5E7AA8" strokeWidth={6} fill="none" opacity={0.7} />
    </g>
  );
};

/* ======================= LUAR BELAKANG (furnitur) ======================= */
export const emOuterBack = (g: EmGeo) => {
  const {cur, t} = g;
  if (g.noProps) return null;
  switch (cur) {
    case 'throwing_remote_at_sofa':
      return <g transform="translate(-460,0) scale(0.62)"><SofaSeat w={200} color="#6A4E3E" /></g>;
    case 'slamming_car_door': {
      const k = kOf(g, 0.8), shut = sm((k - 0.4) / 0.2);
      return (
        <g>
          {/* badan mobil di belakang (atap, kaca belakang, lampu belakang berkedip) */}
          <path d="M 150 -620 Q 330 -640 560 -600 L 640 -460 L 660 -120 L 150 -120 Z" fill="#1E2432" />
          <rect x={600} y={-420} width={40} height={60} rx={8} fill="#E8343E" opacity={(t % 20) < 10 ? 1 : 0.35} />
          <circle cx={560} cy={-90} r={70} fill="#121418" /><circle cx={560} cy={-90} r={34} fill="#5A606C" />
          <g transform="translate(170,0)"><CarDoor open={1 - shut} t={t} /></g>
          {shut > 0.95 && (k < 0.75) && [0, 1, 2].map((i) => <path key={i} d={`M ${150 - 20 - i * 18} ${-420 + i * 90} l -30 -6`} stroke="#FFE45A" strokeWidth={6} strokeLinecap="round" opacity={0.9} />)}
        </g>
      );
    }
    case 'sitting_across_silent':
      return <DiningChairEm s={0.92} />;
    case 'standing_up_yelling': {
      const k = kOf(g, 0.7), push = sm(k / 0.4);
      return <g transform={`translate(${-60 - push * 90},0) rotate(${-push * 12},-90,0)`}><DiningChairEm s={0.92} /></g>;
    }
    case 'staring_blank_at_album':
    case 'pulling_hand_away_on_bed':
    case 'scrolling_back_turned_on_bed':
      return <BedEdge />;
    case 'pulling_blanket_over_head':
      return (
        <g>
          <BedEdge w={440} top={-140} />
          <rect x={-470} y={-210} width={220} height={84} rx={40} fill="#F2F4F8" />
          <rect x={-460} y={-206} width={200} height={18} rx={9} fill="#FFFFFF" opacity={0.6} />
        </g>
      );
    case 'snapping_laptop_shut':
      return <SofaSeat w={260} color="#4E3A5E" />;
    case 'frozen_caught_in_doorway':
      return <DoorFrame t={t} />;
    default: return null;
  }
};

/* ======================= TORSO: di belakang badan (tangan disembunyikan) ======================= */
export const emBack = (g: EmGeo) => {
  const {cur, t, AR} = g;
  if (g.noProps) return null;
  if (cur === 'smiling_mask_hiding_phone_behind_back' || cur === 'offering_flowers_hiding_phone') {
    // HP 18+ di tangan kanan di balik punggung: cahaya pink bocor dari balik badan
    return (
      <g transform={`translate(${AR.hand.x - 4},${AR.hand.y - 34}) rotate(-18)`}>
        <HandsetEm t={t} w={62} h={128} mode="adult" glow={1.4} />
      </g>
    );
  }
  return null;
};

/* ======================= TORSO: di belakang lengan ======================= */
export const emMid = (g: EmGeo) => {
  const {cur, t} = g;
  if (g.noProps) return null;
  return null;
};

/* ======================= TORSO: paling depan (barang di tangan) ======================= */
export const emFront = (g: EmGeo) => {
  const {cur, t, AR, AL} = g;
  if (g.noProps) return null;
  const mid = {x: (AR.hand.x + AL.hand.x) / 2, y: (AR.hand.y + AL.hand.y) / 2};
  const phone = (p: Pt, mode: EmMode, w: number, rot = 0, dy = -40, glow = 0.9, k = 0) => (
    <g transform={`translate(${p.x},${p.y + dy}) rotate(${rot})`}><HandsetEm t={t} w={w} h={w * 2.06} mode={mode} glow={glow} k={k} /></g>
  );
  switch (cur) {
    case 'throwing_remote_at_sofa': {
      const k = kOf(g, 0.3);
      return k < 0.47 ? <g transform={`translate(${AR.hand.x},${AR.hand.y - 10}) rotate(${-30})`}><RemoteTV s={0.9} /></g> : null;
    }
    case 'hunched_in_dark_corner_phone':
      return phone(mid, 'adult', 74, 0, -46, 1.2);
    case 'lost_with_gps_phone':
      return (
        <g>
          {phone(AL.hand, 'map', 80, 6, -54, 0.9)}
          {[0, 1, 2].map((i) => {
            const ph = ((t / 30) + i / 3) % 1;
            return <text key={i} x={AL.hand.x + 40 + i * 30} y={AL.hand.y - 150 - ph * 50} fontFamily={F} fontWeight={800} fontSize={40} fill="#4FB0FF" opacity={Math.sin(ph * Math.PI)}>?</text>;
          })}
        </g>
      );
    case 'pointing_at_long_excuse_list': {
      const k = kOf(g, 0.9), len = 60 + sm(k) * (g.pelvisY - AL.hand.y + 40);
      return <g transform={`translate(${AL.hand.x + 10},${AL.hand.y - 6})`}><ExcuseScroll t={t} len={len} /></g>;
    }
    case 'throwing_plastic_chair_to_floor': {
      const k = kOf(g, 0.3);
      return k < 0.47 ? <g transform={`translate(${mid.x},${mid.y + 40}) rotate(180)`}><PlasticChair s={0.72} /></g> : null;
    }
    case 'setting_ac_remote_cold': {
      const k = kOf(g, 1), temp = Math.round(24 - 8 * sm(k));
      return (
        <g>
          <g transform={`translate(${AL.hand.x + 6},${AL.hand.y - 30}) rotate(30)`}><AcRemote t={t} temp={temp} s={0.9} /></g>
          {[0, 1, 2, 3].map((i) => {
            const ph = ((t / 16) + i / 4) % 1;
            return <circle key={i} cx={AL.hand.x + 40 + ph * 120} cy={AL.hand.y - 100 - ph * 110} r={5} fill="#9FD8FF" opacity={1 - ph} />;
          })}
        </g>
      );
    }
    case 'scrolling_back_turned_on_bed':
      return phone(mid, 'adult', 64, 10, -40, 1);
    case 'ripping_recovery_form': {
      const k = kOf(g, 0.8), tear = sm((k - 0.4) / 0.25);
      return <g transform={`translate(${mid.x},${mid.y - 20})`}><RecoveryForm t={t} tear={tear} s={0.62} /></g>;
    }
    case 'snapping_laptop_shut': {
      // laptop di pangkuan, tutup dibanting oleh dua tangan (WIND = tangan di tepi atas layar terbuka)
      const k = kOf(g, 0.8), open = 1 - sm((k - 0.4) / 0.18);
      return <g transform="translate(0,4)"><LaptopEm t={t} open={open} screen="adult" s={0.66} />{open < 0.2 && k < 0.8 && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * 140} -20 l ${sd * 40} -16`} stroke="#FFE45A" strokeWidth={6} strokeLinecap="round" />)}</g>;
    }
    case 'offering_flowers_hiding_phone':
      return <g transform={`translate(${AL.hand.x + 10},${AL.hand.y - 10}) rotate(18)`}><Bouquet t={t} s={0.95} /></g>;
    case 'tapping_own_temple_gaslight': {
      const tap = Math.sin(t * 2 * Math.PI * 2.4 / 30) > 0.3;
      return tap ? <g>{[0, 1, 2].map((i) => <path key={i} d={`M ${AR.hand.x - 30 - i * 10} ${AR.hand.y - 30 + i * 22} l -22 ${-8 + i * 8}`} stroke="#FFE45A" strokeWidth={5} strokeLinecap="round" />)}</g> : null;
    }
    case 'pushing_phone_to_wife_insisting':
      return phone(AL.hand, 'adult', 86, 8, -50, 1);
    default: return null;
  }
};

/* ======================= KEPALA ======================= */
export const emHead = (g: EmGeo) => {
  const {cur, t, tx, pitchDY} = g;
  if ((g.back ?? 0) > 0.5) return null;
  switch (cur) {
    case 'throwing_remote_at_sofa':
      return <g transform={`translate(${-190 + tx},${-40 + pitchDY})`}><YellBurst t={t} s={0.75} dir={-1} /></g>;
    case 'standing_up_yelling':
      return <g transform={`translate(${200 + tx},${-50 + pitchDY})`}><YellBurst t={t} s={0.95} /></g>;
    case 'shouting_through_door_gap':
      return <g transform={`translate(${-200 + tx},${-50 + pitchDY})`}><YellBurst t={t} s={0.8} dir={-1} /></g>;
    case 'smiling_mask_hiding_phone_behind_back':
      return <g transform={`translate(${tx * 0.6 - 10},${pitchDY * 0.5 + 4})`}><SmileMask t={t} /></g>;
    case 'tapping_own_temple_gaslight':
      return (
        <g transform={`translate(${250 + tx},${-150}) rotate(${Math.sin(t * 0.07) * 2})`}>
          <path d="M -150 -54 Q -150 -80 -120 -80 L 120 -80 Q 150 -80 150 -54 L 150 10 Q 150 36 120 36 L -60 36 L -100 76 L -90 36 L -120 36 Q -150 36 -150 10 Z" fill="#FFFFFF" />
          <text y={-12} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill="#2A1A3A">kamu yang</text>
          <text y={24} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill="#C0283A">aneh</text>
        </g>
      );
    case 'frozen_caught_in_doorway':
      return <g>{[-1, 1].map((sd) => [0, 1, 2].map((i) => <path key={`${sd}${i}`} d={`M ${sd * (110 + i * 6)} ${-90 + i * 34} l ${sd * 30} ${-14 + i * 10}`} stroke="#FFE45A" strokeWidth={6} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 0.5 + i)} />))}</g>;
    default: return null;
  }
};

/* ======================= LUAR DEPAN (pintu, meja, selimut, barang terlempar) ======================= */
export const emOuterFront = (g: EmGeo) => {
  const {cur, t, AR, AL, pelvisY} = g;
  if (g.noProps) return null;
  switch (cur) {
    case 'throwing_remote_at_sofa': {
      // remote terlempar membusur dari tangan ke dudukan sofa (kiri), memantul sekali
      const k = kOf(g, 0.3), f = flight(k);
      if (f <= 0) return null;
      const x0 = AR.hand.x, y0 = AR.hand.y - pelvisY, x1 = -440, y1 = -150;
      const bounce = f > 0.85 ? Math.sin(((f - 0.85) / 0.15) * Math.PI) * 30 : 0;
      const x = x0 + (x1 - x0) * Math.min(1, f / 0.85), y = y0 + (y1 - y0) * Math.min(1, f / 0.85) - Math.sin(Math.min(1, f / 0.85) * Math.PI) * 120 - bounce;
      return <g transform={`translate(${x},${y}) rotate(${f * 540})`}><RemoteTV s={0.9} /></g>;
    }
    case 'sitting_across_silent':
      return null;
    case 'throwing_plastic_chair_to_floor': {
      // kursi plastik dibanting ke lantai di KIRI (menjauh), memantul + kaki menyebar, debu
      const k = kOf(g, 0.3), f = flight(k);
      if (f <= 0) return null;
      const x0 = (AR.hand.x + AL.hand.x) / 2 - 60, y0 = -560, x1 = -360;
      const land = Math.min(1, f / 0.6), bounce = f > 0.6 ? Math.sin(((f - 0.6) / 0.4) * Math.PI) * 40 * (1 - (f - 0.6)) : 0;
      const x = x0 + (x1 - x0) * land, y = y0 * (1 - land * land) - bounce;
      return (
        <g>
          <g transform={`translate(${x},${y}) rotate(${-180 + land * 110 + (f > 0.6 ? 0 : 0)})`}><PlasticChair s={0.72} /></g>
          {f > 0.6 && [0, 1, 2, 3, 4].map((i) => {
            const ph = Math.min(1, (f - 0.6) / 0.4);
            return <circle key={i} cx={x1 + (i - 2) * 40 * ph} cy={-10 - ph * 30 * rnd(i)} r={10 + ph * 14} fill="#C9C2B4" opacity={0.4 * (1 - ph)} />;
          })}
        </g>
      );
    }
    case 'pulling_blanket_over_head': {
      const k = kOf(g, 0.9);
      return <Blanket t={t} cover={sm(k)} />;
    }
    case 'shouting_through_door_gap':
      // daun pintu kamar mandi kaca buram menutupi sisi kanan badan (celah di kiri)
      return <g transform="translate(40,0)"><FrostedDoor t={t} w={300} h={820} /></g>;
    case 'pressing_start_recovery_on_laptop': {
      const press = (t % 30) < 8 ? 1 : 0;
      return (
        <g>
          <rect x={60} y={-300} width={420} height={22} rx={6} fill="#5A4636" />
          <rect x={80} y={-278} width={18} height={278} fill="#3A2C22" /><rect x={442} y={-278} width={18} height={278} fill="#3A2C22" />
          <g transform="translate(290,-318)"><LaptopEm t={t} open={1} screen="start" press={press} s={0.95} /></g>
          <ellipse cx={290} cy={-420} rx={260} ry={150} fill="#FFB23F" opacity={0.1 + 0.04 * Math.sin(t * 0.2)} />
        </g>
      );
    }
    case 'frozen_caught_in_doorway':
      return null;
    default: return null;
  }
};
