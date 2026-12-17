// CHARACTER SHEET video "diguyur dopamin": pria SAJA (rig Character, outfit BARU 'rollshirt' = kemeja berkerah NAVY #1F2747 lengan digulung
// + celana gelap + sepatu cokelat tua, gelang manik kayu tangan kanan), SILUET TERSOROT + RIM LIGHT oranye (filter `sil` 0,46: wajah & baju kebaca),
// berdampingan dengan 1 frame karakter referensi.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Character, Expression, PoseName} from './components/Character';
import {Glow, LightCone, SilMan, WetReflect} from './components/Night';

export const SHEET_W = 2400;
export const SHEET_H = 3960;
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

type PP = [PoseName, Expression, number, string, number?, {x: number; y: number}?, string?];
const PINK = '#FF4FA3';
const POSES: PP[] = [
  ['sipping_coffee_at_stall', 'smirk', 0, '1A · seruput kopi di warung'],
  ['holding_phone_low_under_table', 'sneaky_peek', 0, '1A · HP di bawah meja (18+ blur)', 0, undefined, PINK],
  ['raising_hands_asking_what', 'puzzled_what', 0, '1B · "apa yang terjadi?"'],
  ['grinning_guilty_pleasure', 'guilty_grin', 0, 'B2 · "timbul enak"'],
  ['nodding_slowly_hmm', 'curious', 0, 'B3 · "hmm" angguk pelan'],
  ['standing_under_dripping_bucket', 'drenched_bliss', 0, 'B4 · diguyur ember dopamin'],
  ['raising_hands_asking_what', 'puzzled_what', 0, 'B5 · variasi satu tangan', 1],
  ['sitting_slumped_on_wooden_bench', 'heavy_limp', 0, 'B6 · lemas di bangku dermaga'],
  ['chin_on_fist_listening', 'focused', 0, 'B7 · "hmm" dagu di kepalan'],
  ['yawning_stretching_on_dock', 'sleepy', 0, 'B8 · nguap + peregangan'],
  ['holding_head_heavy', 'heavy_limp', 0, 'B9 · kepala berat'],
  ['shrugging_asking_result', 'puzzled_what', 0, 'B10 · "akibatnya apa?"'],
  ['staring_at_blank_map', 'confused', 0, 'B11 · peta kosong'],
  ['nodding_quick_ok', 'agree_soft', 0, 'B12 · "oke"'],
  ['turning_away_from_hurdle', 'bored', 0, 'B13a · lihat rintangan (propK 0,2)', 0.2],
  ['turning_away_from_hurdle', 'bored', 0, 'B13b · balik badan malas (punggung)', 0.8],
  ['scratching_head_slow', 'slow_loading', 0, 'B14 · garuk kepala lemot'],
  ['nodding_twice_agree', 'agree_soft', 0, 'B15 · "iya iya"'],
  ['scrolling_folders_under_streetlight', 'hooked', 0, 'B16 · scroll folder di HP', 0, undefined, '#E04CFF'],
  ['gazing_far_empty_eyes', 'far_gaze', 0, 'B17-18 · menerawang'],
  ['sitting_on_swing_daydreaming', 'far_gaze', 0, 'B19 · melamun di ayunan'],
];
const EXPR: Array<[Expression, boolean]> = [['sneaky_peek', true], ['guilty_grin', true], ['drenched_bliss', true], ['puzzled_what', true], ['heavy_limp', true],
  ['far_gaze', true], ['slow_loading', true], ['agree_soft', true], ['smirk', false], ['sleepy', false]];

export const CharacterSheet: React.FC = () => {
  const t = useCurrentFrame() + 40;
  const yA = 96, hA = 760;
  const yE = yA + hA + 110, hE = 300;
  const yP = yE + hE + 110, TW = 386, TH = 620, FL = 548;
  return (
    <AbsoluteFill style={{background: '#04050A'}}>
      <Img src={staticFile('ref/ref_char.jpg')} style={{position: 'absolute', left: 24, top: yA, height: hA, width: hA * 720 / 1280, objectFit: 'cover', borderRadius: 18}} />
      <svg width={SHEET_W} height={SHEET_H} style={{position: 'absolute', left: 0, top: 0}}>
        {T(24, 60, 'KARAKTER PRIA · outfit BARU "rollshirt" (KEMEJA NAVY #1F2747 lengan digulung) · SILUET TERSOROT + RIM oranye')}
        {T(24 + hA * 720 / 2560, yA + hA + 40, 'REFERENSI (ref.mp4, 18 dtk)', 24, '#C9CEDA', 'middle')}
        <NightStage x={470} y={yA} w={600} h={hA} floor={hA - 120} lamp={180} t={t} label="KITA · disorot bohlam kiri-atas: wajah + kemeja navy kebaca, rim oranye">
          <SilMan id="a0" x={300} y={hA - 120} scale={0.92} expression="serious" blinkSeed={3} light={{x: -0.55, y: -0.83}} />
        </NightStage>
        <NightStage x={1090} y={yA} w={380} h={hA} floor={hA - 120} lamp={300} t={t} cold label="lampu kanan + glow biru">
          <SilMan id="a1" x={190} y={hA - 120} scale={0.78} expression="neutral" blinkSeed={5} light={{x: 0.6, y: -0.8}} />
        </NightStage>
        <NightStage x={1490} y={yA} w={380} h={hA} floor={hA - 120} lamp={190} t={t} top="#1A0F12" label="lampu atas (taman/jalan)">
          <SilMan id="a2" x={190} y={hA - 120} scale={0.78} expression="worried" blinkSeed={7} light={{x: 0, y: -1}} />
        </NightStage>
        <g transform={`translate(1890,${yA})`}>
          <rect width={486} height={hA} rx={18} fill="#2A2F3C" />
          <Character id="a3" x={243} y={hA - 120} scale={0.84} outfit="rollshirt" expression="neutral" blinkSeed={9} />
          {T(243, hA - 60, 'TANPA siluet (cek warna asli):', 19, '#E8ECF4', 'middle')}
          {T(243, hA - 32, 'kemeja NAVY digulung, gelang kayu kanan', 19, '#E8ECF4', 'middle')}
        </g>
        {T(24, yE - 24, '10 EKSPRESI (★ 8 BARU) · wajah tetap kebaca jelas di bawah sorot lampu', 28)}
        {EXPR.map(([e, nw], i) => {
          const X0 = 24 + i * 236;
          return (
            <g key={e}>
              <NightStage x={X0} y={yE} w={222} h={hE} floor={hE + 600} lamp={30} t={t}>
                <SilMan id={`e${i}`} x={111} y={hE + 560} scale={1.4} expression={e} blinkSeed={i * 5 + 40} light={{x: -0.5, y: -0.86}} sil={0.4} />
              </NightStage>
              {T(X0 + 111, yE + hE + 34, (nw ? '★ ' : '') + e, 19, nw ? '#FFC27A' : '#C9CEDA', 'middle')}
            </g>
          );
        })}
        {T(24, yP - 24, '19 POSE BARU ★ (0 bentrok dengan 490 pose lama, preview/used_assets.md) · selalu bergerak: napas, weight shift, kedip, lirikan + gerak khas', 28)}
        {POSES.map(([p, e, dx, lb, k, lt, pc], i) => {
          const col = i % 6, row = Math.floor(i / 6), X0 = 24 + col * (TW + 10), Y0 = yP + row * (TH + 20);
          return (
            <NightStage key={i} x={X0} y={Y0} w={TW} h={TH} floor={FL} lamp={col % 2 ? TW * 0.72 : TW * 0.3} t={t} cold={row === 1}
              label={`★ ${p}`}>
              <SilMan id={`p${i}`} x={TW / 2 + dx * 0.5} y={FL} scale={0.62} pose={p} expression={e} blinkSeed={i * 7 + 300} propK={k ?? 0} phoneColor={pc ?? '#20232E'}
                light={lt ?? (col % 2 ? {x: 0.55, y: -0.83} : {x: -0.55, y: -0.83})} />
              <text x={TW / 2} y={TH - 44} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={17} fill="#8E95A6">{lb}</text>
            </NightStage>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
