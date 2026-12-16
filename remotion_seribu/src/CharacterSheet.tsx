// CHARACTER SHEET video "seribu adegan": pria SAJA (rig Character, outfit BARU 'nightjacket' = windbreaker navy #1F2747 + celana navy),
// digambar SILUET + RIM LIGHT oranye ala referensi (filter `sil` di Character.tsx), berdampingan dengan 1 frame karakter referensi.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Character, Expression, PoseName} from './components/Character';
import {Glow, LightCone, SilMan, WetReflect} from './components/Night';

export const SHEET_W = 2400;
export const SHEET_H = 3390;
const T = (x: number, y: number, s: string, size = 34, fill = '#F2EEE6', anchor: 'start' | 'middle' = 'start') => (
  <text x={x} y={y} fontFamily="Poppins" fontWeight={800} fontSize={size} fill={fill} textAnchor={anchor}>{s}</text>
);

// panggung malam: gradien gelap + kerucut lampu + lantai basah memantul
const NightStage: React.FC<{x: number; y: number; w: number; h: number; floor: number; lamp: number; label?: string; top?: string; bot?: string;
  children: React.ReactNode; t: number; cold?: boolean}> = ({x, y, w, h, floor, lamp, label, top = '#0C1224', bot = '#05070D', children, t, cold}) => {
  const cid = `ns${x}_${y}`;
  return (
    <g transform={`translate(${x},${y})`}>
      <defs>
        <clipPath id={cid}><rect width={w} height={h} rx={18} /></clipPath>
        <linearGradient id={`${cid}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient>
        <linearGradient id={`${cid}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#121725" /><stop offset="1" stopColor="#06080E" /></linearGradient>
      </defs>
      <g clipPath={`url(#${cid})`}>
        <rect width={w} height={h} fill={`url(#${cid}g)`} />
        {cold && <Glow x={w * 0.85} y={h * 0.35} rx={w * 0.5} ry={h * 0.4} color="#3A6FD8" op={0.25} />}
        <rect y={floor} width={w} height={h - floor} fill={`url(#${cid}f)`} />
        <LightCone x={lamp} y={-10} floor={floor + 30} w0={24} w1={w * 0.85} t={t} dust={10} op={0.26} />
        <Glow x={lamp} y={floor + 14} rx={w * 0.42} ry={34} color="#FFB070" op={0.35} />
        <WetReflect floor={floor} op={0.22} depth={h - floor}>{children}</WetReflect>
      </g>
      {label && <text x={w / 2} y={h - 16} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={19} fill="#C9CEDA">{label}</text>}
    </g>
  );
};

type PP = [PoseName, Expression, number, string, number?, {x: number; y: number}?];
const POSES: PP[] = [
  ['turning_head_following_passerby', 'curious', 0, 'IN · noleh ikut orang lewat', 0.8],
  ['tapping_temple_imagining', 'daydreaming', 0, 'IN · ketuk pelipis'],
  ['reaching_hand_into_empty_air', 'stunned_alone', -40, 'OUT · menggapai udara'],
  ['standing_alone_at_bus_stop', 'stunned_alone', 0, 'OUT · sendirian di halte'],
  ['leaning_on_parked_car_hood', 'serious', 0, 'F1 · bersandar di kap mobil'],
  ['looking_up_at_billboard', 'curious', 0, 'F1 · mendongak ke reklame'],
  ['counting_on_fingers', 'serious', 0, 'F1 · hitung jari (3)', 3],
  ['walking_along_long_road', 'worried', -40, 'F1 · jalan sepanjang garis parkir'],
  ['comparing_two_scans_in_hands', 'horrified', 0, 'F1 · bandingkan 2 scan'],
  ['typing_angry_comment', 'angry', 0, 'F2 · ngetik komentar marah'],
  ['waving_off_hands_dismissive', 'denial', 0, 'F2 · kibas tangan nolak'],
  ['shrugging_whatever', 'smirk_denial', 0, 'F2/F4 · angkat bahu cuek'],
  ['standing_at_gate_yelling', 'yelling_furious', -50, 'F3 · teriak dari pagar'],
  ['kicking_away_small_bicycle', 'angry', -40, 'F3 · tendang sepeda kecil', 0.6],
  ['pacing_outside_bathroom_window', 'worried', 0, 'F3 · mondar-mandir'],
  ['sitting_on_porch_laptop_frozen', 'frozen_blank', -30, 'F3 · laptop membeku'],
  ['standing_hesitant_at_pharmacy_door', 'ashamed_worried', -30, 'F4 · ragu di pintu apotek'],
  ['holding_prescription_paper', 'ashamed_worried', 0, 'F4 · pegang kertas resep'],
];
const EXPR: Array<[Expression, boolean]> = [['stunned_alone', true], ['horrified', true], ['ashamed_worried', true], ['frozen_blank', true], ['yelling_furious', true],
  ['curious', false], ['serious', false], ['denial', false], ['angry', false], ['worried', false]];

export const CharacterSheet: React.FC = () => {
  const t = useCurrentFrame() + 40;
  const yA = 96, hA = 760;
  const yE = yA + hA + 110, hE = 300;
  const yP = yE + hE + 110, TW = 382, TH = 600, FL = 520;
  return (
    <AbsoluteFill style={{background: '#04050A'}}>
      <Img src={staticFile('ref/ref_char.jpg')} style={{position: 'absolute', left: 24, top: yA, height: hA, width: hA * 720 / 1280, objectFit: 'cover', borderRadius: 18}} />
      <svg width={SHEET_W} height={SHEET_H} style={{position: 'absolute', left: 0, top: 0}}>
        {T(24, 60, 'KARAKTER PRIA · rig Character · outfit BARU "nightjacket" (windbreaker NAVY #1F2747 + celana navy) · SILUET + RIM LIGHT oranye ala referensi')}
        {T(24 + hA * 720 / 2560, yA + hA + 40, 'REFERENSI (ref.mp4, 18 dtk)', 24, '#C9CEDA', 'middle')}
        <NightStage x={470} y={yA} w={600} h={hA} floor={hA - 120} lamp={180} t={t} label="KITA · siluet + rim oranye (lampu kiri-atas) · navy kebaca di sisi terang">
          <SilMan id="a0" x={300} y={hA - 120} scale={0.92} expression="serious" blinkSeed={3} light={{x: -0.55, y: -0.83}} />
        </NightStage>
        <NightStage x={1090} y={yA} w={380} h={hA} floor={hA - 120} lamp={300} t={t} cold label="lampu kanan + glow biru">
          <SilMan id="a1" x={190} y={hA - 120} scale={0.78} expression="neutral" blinkSeed={5} light={{x: 0.6, y: -0.8}} />
        </NightStage>
        <NightStage x={1490} y={yA} w={380} h={hA} floor={hA - 120} lamp={190} t={t} top="#1A0F12" label="lampu atas (apotek/halte)">
          <SilMan id="a2" x={190} y={hA - 120} scale={0.78} expression="worried" blinkSeed={7} light={{x: 0, y: -1}} />
        </NightStage>
        <g transform={`translate(1890,${yA})`}>
          <rect width={486} height={hA} rx={18} fill="#2A2F3C" />
          <Character id="a3" x={243} y={hA - 120} scale={0.84} outfit="nightjacket" expression="neutral" blinkSeed={9} />
          {T(243, hA - 60, 'TANPA siluet (cek warna asli):', 19, '#E8ECF4', 'middle')}
          {T(243, hA - 32, 'jaket + celana NAVY, gelang manik kayu', 19, '#E8ECF4', 'middle')}
        </g>
        {T(24, yE - 24, '10 EKSPRESI (★ BARU: stunned_alone, horrified, ashamed_worried, frozen_blank, yelling_furious) · tetap samar kelihatan di wajah siluet', 28)}
        {EXPR.map(([e, nw], i) => {
          const X0 = 24 + i * 236;
          return (
            <g key={e}>
              <NightStage x={X0} y={yE} w={222} h={hE} floor={hE + 600} lamp={30} t={t}>
                <SilMan id={`e${i}`} x={111} y={hE + 560} scale={1.4} expression={e} blinkSeed={i * 5 + 40} light={{x: -0.5, y: -0.86}} sil={0.72} />
              </NightStage>
              {T(X0 + 111, yE + hE + 34, (nw ? '★ ' : '') + e, 19, nw ? '#FFC27A' : '#C9CEDA', 'middle')}
            </g>
          );
        })}
        {T(24, yP - 24, '18 POSE BARU ★ (semua belum pernah dipakai, cek preview/used_assets.md) · selalu bergerak: napas, weight shift, kedip, lirikan + gerak khas tiap pose', 28)}
        {POSES.map(([p, e, dx, lb, k, lt], i) => {
          const col = i % 6, row = Math.floor(i / 6), X0 = 24 + col * (TW + 10), Y0 = yP + row * (TH + 20);
          return (
            <NightStage key={p} x={X0} y={Y0} w={TW} h={TH} floor={FL} lamp={col % 2 ? TW * 0.72 : TW * 0.3} t={t} cold={row === 1}
              label={`★ ${i + 1}. ${p}`}>
              <SilMan id={`p${i}`} x={TW / 2 + dx * 0.5} y={FL} scale={0.62} pose={p} expression={e} blinkSeed={i * 7 + 300} propK={k ?? 0}
                light={lt ?? (col % 2 ? {x: 0.55, y: -0.83} : {x: -0.55, y: -0.83})} />
              <text x={TW / 2} y={TH - 44} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={17} fill="#8E95A6">{lb}</text>
            </NightStage>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
