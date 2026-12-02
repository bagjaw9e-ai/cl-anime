// CHARACTER SHEET video "sebelum tidur": HANYA karakter pria (rig Character) dengan outfit BARU `homewear` (hoodie rumahan navy +
// celana training bergaris + kaus kaki), 7 ekspresi BARU + 5 ekspresi lama yang dipakai, 21 pose BARU (props & furnitur otomatis
// dari TidurProps.tsx), cek kontras rim light di latar kebiruan.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character, Expression, PoseName} from './components/Character';
import {LitCharacter, Reflect} from './components/Lit';
import {Stage} from './Stage';

export const SHEET_W = 2400;
export const SHEET_H = 5640;

const T = (x: number, y: number, s: string, size = 34, fill = '#F2EEE6') => <text x={x} y={y} fontFamily="Poppins" fontWeight={800} fontSize={size} fill={fill}>{s}</text>;

// [pose, ekspresi, skala, offset x, offset lantai] — lantai tile = FL
type MP = [PoseName, Expression, number, number, number];
const POSES: MP[] = [
  ['reaching_for_tissue_box', 'tempted', 0.62, -70, 0], ['phone_under_blanket', 'hooked', 0.44, 0, 10], ['slumped_on_bed_phone_on_chest', 'drowsy', 0.62, 0, 0],
  ['eyelids_heavy', 'drowsy', 0.66, 0, 0], ['melting_into_mattress', 'sated_blank', 0.52, 30, -40], ['sleep_toggle_tapping', 'frustrated', 0.66, 0, 0],
  ['tossing_turning_in_bed', 'restless', 0.52, 30, -40], ['counting_sheep_fail', 'restless', 0.52, 30, -40], ['holding_clean_phone_showing_profile', 'relieved', 0.7, 0, 0],
  ['cupping_ear_listening', 'alert_wide_eyed', 0.66, -30, 0], ['rubbing_temples_stressed', 'stressed', 0.66, 0, 0], ['sitting_up_wide_awake', 'alert_wide_eyed', 0.62, 0, 0],
  ['checking_smartwatch', 'stressed', 0.7, 0, 0], ['tense_shoulders_rolling', 'stressed', 0.7, 0, 0], ['exhale_relief_lying', 'relieved', 0.5, 40, -50],
  ['nail_hammering', 'guilty', 0.6, -110, 0], ['sitting_on_balcony_chair_scrolling', 'hooked', 0.64, 0, 0], ['typing_search_fast', 'restless', 0.66, 0, 0],
  ['red_eyes_staring', 'alert_wide_eyed', 0.66, 0, 0], ['dozing_off_in_chair', 'exhausted', 0.64, 0, 0], ['zombie_at_desk_with_coffee', 'zombie', 0.64, 0, 0],
];
const EXPRS: Array<[Expression, boolean]> = [
  ['drowsy', true], ['sated_blank', true], ['frustrated', true], ['stressed', true], ['alert_wide_eyed', true], ['exhausted', true], ['zombie', true],
  ['tempted', false], ['hooked', false], ['restless', false], ['relieved', false], ['guilty', false],
];

export const CharacterSheet: React.FC = () => {
  useCurrentFrame();
  const TW = 773, TH = 560, FL = 500;
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={SHEET_W} height={SHEET_H}>
        {T(30, 52, 'PRIA (rig lama) · OUTFIT BARU "homewear": hoodie rumahan navy bertali + kaos tidur abu + celana training bergaris + kaus kaki · gelang kayu tetap')}
        {T(30, 92, 'EKSPRESI ★ BARU (7) + ekspresi lama yang dipakai (5) — kantung mata otomatis di stressed/exhausted/zombie, kulit pucat di zombie', 26, '#9AA0AE')}
        {EXPRS.map(([e, nw], i) => (
          <Stage key={e} x={20 + (i % 6) * 397} y={116 + Math.floor(i / 6) * 330} w={386} h={290} floor={290} label={(nw ? '★ ' : '') + e}>
            <LitCharacter id={`ex${i}`} x={193} y={720} scale={1.05} expression={e} outfit="homewear" blinkSeed={i * 5 + 40} haloColor="#9FB4E0" />
          </Stage>
        ))}
        {T(30, 812, '21 POSE BARU ★ (props & furnitur ikut pose: kotak tisu baru, HP baru HandsetTd [18+ blur + sensor / toggle DEEP SLEEP / profil PMO SAVIOR],', 30)}
        {T(30, 850, 'kasur, quilt, kursi kerja, kursi rotan balkon, sofa, papan POLA, smartwatch BPM, beban kelopak, mata merah) · semua berpakaian lengkap · karakter selalu bergerak', 30)}
        {POSES.map(([p, e, s, dx, dy], i) => {
          const col = i % 3, row = Math.floor(i / 3), X0 = 20 + col * (TW + 16), Y0 = 880 + row * (TH + 54);
          return (
            <Stage key={p} x={X0} y={Y0} w={TW} h={TH} floor={FL} label={`★ ${i + 1}. ${p}  ·  ${e}`}>
              <Reflect floor={FL} op={0.16} depth={60}>
                <LitCharacter id={`p${i}`} x={TW / 2 + dx} y={FL + dy} scale={s} pose={p} expression={e} outfit="homewear" blinkSeed={i * 7 + 300} haloColor="#9FB4E0" />
              </Reflect>
            </Stage>
          );
        })}
        {T(30, 5232, 'CEK KONTRAS di latar navy (jaket navy): tanpa rim (kiri) vs rim light + halo (kanan) ', 28)}
        <Stage x={20} y={5254} w={2360} h={340} floor={330} label="">
          <rect x={0} y={0} width={2360} height={340} fill="#14203A" opacity={0.9} />
          <g transform="translate(260,330) scale(0.46)"><Character id="nr" x={0} y={0} outfit="homewear" expression="drowsy" /></g>
          <LitCharacter id="wr" x={640} y={330} scale={0.46} outfit="homewear" expression="drowsy" haloColor="#9FB4E0" />
          <LitCharacter id="wr2" x={1020} y={330} scale={0.46} outfit="homewear" expression="stressed" haloColor="#FFB648" />
          <LitCharacter id="bk" x={1400} y={330} scale={0.46} outfit="homewear" pose="checking_smartwatch" expression="stressed" haloColor="#7FE0D0" />
          {T(1700, 150, 'kiri → kanan: rim OFF · rim ON (halo biru)', 26, '#C9CED8')}
          {T(1700, 190, '· rim ON (halo amber) · rim ON (halo teal)', 26, '#C9CED8')}
        </Stage>
      </svg>
    </AbsoluteFill>
  );
};
