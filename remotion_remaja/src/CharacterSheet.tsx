// CHARACTER SHEET video "sejak remaja": pria SAJA (rig Character, kemeja navy #1F2747 digulung), siluet TERSOROT + rim oranye, 43 pose baru,
// 14 ekspresi baru, + maskot baterai bertangan (semua gestur), berdampingan dengan 1 frame karakter referensi.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Character, Expression, PoseName} from './components/Character';
import {Glow, LightCone, SilMan, WetReflect} from './components/Night';
import {BatGesture, BatteryMascot} from './components/BatteryMascot';

export const SHEET_W = 2904;
const TW = 402, TH = 590, GAP = 10, COLS = 7;
const yA = 96, hA = 760, yB = yA + hA + 124, hB = 250, yE = yB + hB + 100, hE = 260, yP = yE + hE + 110;
export const SHEET_H = yP + 7 * (TH + 16) + 20;
const T = (x: number, y: number, s: string, size = 34, fill = '#F2EEE6', anchor: 'start' | 'middle' = 'start') => (
  <text x={x} y={y} fontFamily="Poppins" fontWeight={800} fontSize={size} fill={fill} textAnchor={anchor}>{s}</text>
);
const Stage: React.FC<{x: number; y: number; w: number; h: number; floor: number; lamp: number; label?: string; sub?: string; top?: string; children: React.ReactNode; t: number; cold?: boolean}> = ({
  x, y, w, h, floor, lamp, label, sub, top = '#0B1326', children, t, cold}) => {
  const cid = `st${x}_${y}`;
  return (
    <g transform={`translate(${x},${y})`}>
      <defs><clipPath id={cid}><rect width={w} height={h} rx={16} /></clipPath>
        <linearGradient id={`${cid}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor="#05070D" /></linearGradient></defs>
      <g clipPath={`url(#${cid})`}>
        <rect width={w} height={h} fill={`url(#${cid}g)`} />
        {cold && <Glow x={w * 0.85} y={h * 0.35} rx={w * 0.5} ry={h * 0.4} color="#3A6FD8" op={0.22} />}
        <rect y={floor} width={w} height={h - floor} fill="#0C101A" />
        <LightCone x={lamp} y={-10} floor={floor + 30} w0={24} w1={w * 0.9} t={t} dust={8} op={0.22} /><Glow x={w / 2} y={floor + 12} rx={w * 0.46} ry={30} color="#FFB070" op={0.32} />
        <WetReflect floor={floor} op={0.2} depth={h - floor}>{children}</WetReflect>
        {sub && <rect y={h - 62} width={w} height={62} fill="#05070D" opacity={0.78} />}
        {sub && <text x={w / 2} y={h - 38} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={16} fill="#A9B0C0">{sub}</text>}
      </g>
      {label && <text x={w / 2} y={h - 14} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={18} fill="#F2D9BF">{label}</text>}
    </g>
  );
};
type PP = [PoseName, Expression, string, number?, number?, number?]; // pose, ekspresi, label, propK, dx (px sel), skala
const POSES: PP[] = [
  ['holding_old_teen_photo', 'torn_anxious', 'B1 · foto lama + otak mulai retak', 0.25], ['cradling_glowing_brain', 'torn_anxious', 'B1 · menatap otak retak', 0.9], ['staring_into_convex_mirror', 'mirror_puzzled', 'B2 · menatap cermin, otak tetap retak', 0.05],
  ['pushing_school_gate_open', 'determined', 'B3 · dorong pagar sekolah', 0.3, -60], ['balancing_brain_on_palm', 'bright_curious', 'B4 · "prefrontal cortex" menyala', 1, -20], ['catching_floating_icons', 'bright_curious', 'B5 · tangkap ikon ke-2', 1.75], ['wearing_hardhat_holding_cone', 'serious', 'B6 · renovasi + kerucut', 1, -80],
  ['picking_up_sliding_phone', 'tempted', 'B7a · memungut HP (k 0)', 0, -30], ['picking_up_sliding_phone', 'tempted', 'B7b · berdiri menatap HP (k 1)', 1], ['gripping_spraying_hose', 'overpowered', 'B8 · dopamin buatan membanjir', 1, -50], ['measuring_with_tall_pole', 'jaw_drop', 'B9 · jauh di atas NORMAL', 0.8, -40],
  ['holding_grey_book_yawning', 'bored', 'B10 · buku pudar + menguap', 1], ['zoning_out_on_bleacher_call', 'vacant_stare', 'B11 · ngobrol tapi melamun', 0, 34], ['chewing_bland_gum', 'tasteless', 'B12 · permen karet hambar', 1], ['staring_at_locked_watch', 'worried', 'B13 · ritme terkunci', 1],
  ['arriving_at_gas_station', 'curious', 'B14 · masuk kanopi terang'], ['unfolding_map_pins_shifting', 'bright_curious', 'B15 · pin bergeser', 1.5], ['legs_walking_on_their_own', 'panicked', 'B16 · kaki jalan sendiri'], ['leaning_on_pump_bored', 'bored', 'B17 · stres & bosen', 0, 30],
  ['spraying_fire_extinguisher', 'sweaty_stressed', 'B18 · padamkan instan (18+)', 1, -60], ['looking_back_at_unsolved_pile', 'guilty', 'B19 · nengok, belum selesai'], ['refueling_nonstop', 'greedy_hooked', 'B20 · isi terus-terusan', 0, 0, 0.45], ['staring_up_at_price_board', 'jaw_drop', 'B21 · ambang batas naik', 0.5],
  ['choosing_highest_nozzle', 'tempted', 'B22 · ambil yang MAX', 1, -40], ['tiny_relief_sigh', 'small_letdown', 'B23 · lega cuma segini'], ['watching_brain_sprout_wires', 'awe_glow', 'B24 · neuroplasticity', 1], ['putting_plaster_on_brain', 'relieved', 'B25 · tempel plester', 0.9],
  ['pointing_at_canopy_sign', 'confident', 'B26 · tunjuk papan PMO SAVIOR'], ['looking_around_lights_off', 'wary_scan', 'B27 · lampu padam, waspada'], ['holding_heavy_wobbling_head', 'dizzy_heavy', 'B28 · kepala berat'], ['walking_into_fog', 'dazed', 'B29 · masuk kabut', 0.5],
  ['getting_zapped_by_sparks', 'zapped', 'B30 · disetrum stimulasi'], ['watching_slow_signal_brain', 'torn_anxious', 'B31 · sinyal macet', 0, 20], ['chasing_runaway_close_buttons', 'annoyed_grit', 'B32 · kejar tombol X', 0, -50], ['sitting_bench_laptop_revision', 'focused', 'B33 · duduk, REVISI', 0, -60, 0.48],
  ['holding_module_page', 'focused', 'B34 · angkat lembar modul', 0, 20], ['eyes_empty_after_three_lines', 'vacant_stare', 'B35 · 3 baris → kosong', 3.6], ['reading_friend_chat', 'puzzled_what', 'B36 · chat Teman', 0, -40], ['blank_memory_bubble', 'confused', 'B37 · bubble ingatan kosong', 0, -20],
  ['hammering_backspace', 'annoyed_grit', 'B38 · ketik-hapus-ulang', 0, -60, 0.48], ['relieved_at_steady_meter', 'relieved', 'B39 · IQ tetap stabil', 0, -60, 0.48], ['untangling_kinked_cable', 'focused', 'B40 · sinyal seret', 0], ['yawning_phone_glow', 'sleepy', 'B41 · capek, HP di saku', 0], ['followed_by_thought_bubble', 'lethargic', 'B42 · terus kepikiran', 0, 30, 0.54],
];
const EXPR: Expression[] = ['torn_anxious', 'mirror_puzzled', 'bright_curious', 'overpowered', 'jaw_drop', 'tasteless', 'greedy_hooked', 'small_letdown', 'awe_glow', 'wary_scan', 'zapped', 'vacant_stare', 'annoyed_grit', 'dizzy_heavy'];
const BAT: Array<[BatGesture, number, string]> = [['idle', 0.04, 'idle · ketuk casing'], ['wave', 0.31, 'wave · tiap ganti fase'], ['cover', 0.55, 'cover · tutup mata (one shot / brain fog)'], ['palm', 0.68, 'palm · tepok jidat ("kepala gue berat")'], ['idle', 0.86, 'idle · 86%'], ['thumb', 1, 'thumb · 100% di frame terakhir']];

export const CharacterSheet: React.FC = () => {
  const t = useCurrentFrame() + 45;
  return (
    <AbsoluteFill style={{background: '#04050A'}}>
      <Img src={staticFile('ref/ref_char.jpg')} style={{position: 'absolute', left: 24, top: yA, height: hA, width: hA * 720 / 1280, objectFit: 'cover', borderRadius: 16}} />
      <svg width={SHEET_W} height={SHEET_H} style={{position: 'absolute', left: 0, top: 0}}>
        {T(24, 60, 'KARAKTER PRIA · kemeja NAVY #1F2747 digulung · SILUET + RIM ORANYE, disorot lebih terang dari video sebelumnya')}
        {T(24 + hA * 720 / 2560, yA + hA + 38, 'REFERENSI (ref.mp4)', 24, '#C9CEDA', 'middle')}
        <Stage x={470} y={yA} w={620} h={hA} floor={hA - 100} lamp={180} t={t} label="KITA · lampu kiri atas (gang / lapangan)"><SilMan id="a0" x={310} y={hA - 100} scale={1.02} expression="serious" blinkSeed={3} light={{x: -0.55, y: -0.83}} /></Stage>
        <Stage x={1110} y={yA} w={560} h={hA} floor={hA - 100} lamp={280} t={t} top="#101B30" label="lampu atas (kanopi pom bensin)"><SilMan id="a2" x={280} y={hA - 100} scale={0.96} expression="neutral" blinkSeed={7} light={{x: 0, y: -1}} /></Stage>
        <Stage x={1690} y={yA} w={560} h={hA} floor={hA - 100} lamp={420} t={t} cold label="lampu kanan + dingin (jembatan)"><SilMan id="a1" x={280} y={hA - 100} scale={0.96} expression="worried" blinkSeed={5} light={{x: 0.6, y: -0.8}} /></Stage>
        <g transform={`translate(2270,${yA})`}><rect width={610} height={hA} rx={16} fill="#2A2F3C" /><Character id="a3" x={305} y={hA - 110} scale={0.96} outfit="rollshirt" expression="neutral" blinkSeed={9} />{T(305, hA - 40, 'tanpa siluet (warna asli) · gelang kayu tangan kanan', 20, '#E8ECF4', 'middle')}</g>
        {T(24, yB - 24, 'MASKOT BATERAI BERTANGAN · overlay atas tengah (y 210-330), tidak ikut kamera', 28)}
        {BAT.map(([g, p, lb], i) => { const w = 468, x = 24 + i * (w + 10); return (
          <g key={i}><rect x={x} y={yB} width={w} height={hB} rx={16} fill="#0A0E1A" /><BatteryMascot f={t + i * 7 + (g === 'idle' ? 1 : 0)} total={3290} force={g} pct={p} x={x + w / 2} y={yB + 128} s={1.12} />{T(x + w / 2, yB + hB - 14, lb, 18, '#F2D9BF', 'middle')}</g>); })}
        {T(24, yE - 24, '14 EKSPRESI BARU', 28)}
        {EXPR.map((e, i) => { const w = 196, X0 = 24 + i * (w + 9.5); return (
          <g key={e}><Stage x={X0} y={yE} w={w} h={hE} floor={hE + 600} lamp={30} t={t}><SilMan id={`e${i}`} x={w / 2} y={yE * 0 + hE + 448} scale={1.12} expression={e} blinkSeed={i * 5 + 43} light={{x: -0.5, y: -0.86}} /></Stage>{T(X0 + w / 2, yE + hE + 30, e, 18, '#FFC27A', 'middle')}</g>); })}
        {T(24, yP - 24, '43 POSE BARU (0 bentrok dengan 456 pose lama) · tiap pose punya gerak khas sendiri + napas, kedip, weight shift', 28)}
        {POSES.map(([p, e, lb, k, dx, sc], i) => { const col = i % COLS, row = Math.floor(i / COLS); return (
          <Stage key={i} x={24 + col * (TW + GAP)} y={yP + row * (TH + 16)} w={TW} h={TH} floor={TH - 76} lamp={col % 2 ? TW * 0.75 : TW * 0.25} t={t} cold={row >= 4} label={p} sub={lb} top={row < 2 ? '#0D1530' : row < 4 ? '#17131F' : '#0A1830'}>
            <SilMan id={`p${i}`} x={TW / 2 + (dx ?? 0)} y={TH - 76} scale={sc ?? 0.62} pose={p} expression={e} blinkSeed={i * 7 + 304} propK={k ?? 0} phoneColor={p === 'picking_up_sliding_phone' ? '#FF4FA3' : '#7FB2FF'} light={col % 2 ? {x: 0.55, y: -0.83} : {x: -0.55, y: -0.83}} />
          </Stage>); })}
      </svg>
    </AbsoluteFill>
  );
};
