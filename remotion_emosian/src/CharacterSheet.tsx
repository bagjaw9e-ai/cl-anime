// CHARACTER SHEET video "suami emosian": SUAMI (rig Character, outfit BARU 'tee' = kaos abu tua + training hitam, gelang kayu) 15 ekspresi
// (★ = BARU) + 23 pose BARU (props & furnitur otomatis dari EmosiProps.tsx); ISTRI TANPA HIJAB (rig BARU FemaleCharacterNoHijab)
// 11 ekspresi + 13 pose BARU; panel cek kontras rim light di 3 tone tempat (oranye ruang makan, biru kamar, ungu ruang keluarga).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character, Expression, PoseName} from './components/Character';
import {LitCharacter, Reflect} from './components/Lit';
import {FemaleCharacterNoHijab, LitWife, NHExpression, NHPose} from './components/FemaleCharacterNoHijab';
import {Stage} from './Stage';

export const SHEET_W = 2400;
export const SHEET_H = 7060;
const T = (x: number, y: number, s: string, size = 34, fill = '#F2EEE6') => <text x={x} y={y} fontFamily="Poppins" fontWeight={800} fontSize={size} fill={fill}>{s}</text>;
const HALO_M = '#9FB4E0', HALO_W = '#FFB648';

// [pose, ekspresi, skala, offset x, offset lantai, propK]
type MP = [PoseName, Expression, number, number, number, number];
const M_POSES: MP[] = [
  ['throwing_remote_at_sofa', 'angry', 0.56, 90, 0, 0.72], ['slamming_car_door', 'explosive', 0.5, -130, 0, 0.7], ['hunched_in_dark_corner_phone', 'sneaky', 0.6, 0, 0, 0],
  ['sitting_across_silent', 'bored', 0.58, -20, 0, 0], ['lost_with_gps_phone', 'lost', 0.58, -20, 0, 0], ['pointing_at_long_excuse_list', 'defensive', 0.58, -40, 0, 1],
  ['standing_up_yelling', 'explosive', 0.56, -60, 0, 0.8], ['throwing_plastic_chair_to_floor', 'explosive', 0.54, 110, 0, 0.8], ['staring_blank_at_album', 'blank', 0.58, 0, 0, 0],
  ['pulling_hand_away_on_bed', 'bored', 0.58, 20, 0, 1], ['setting_ac_remote_cold', 'cold', 0.58, -40, 0, 1], ['pulling_blanket_over_head', 'irritated', 0.5, 20, 0, 0.75],
  ['scrolling_back_turned_on_bed', 'sneaky', 0.58, -20, 0, 0], ['shouting_through_door_gap', 'irritated', 0.54, -20, 0, 0], ['ripping_recovery_form', 'defensive', 0.6, 0, 0, 0.9],
  ['pressing_start_recovery_on_laptop', 'determined', 0.54, -100, 0, 0], ['smiling_mask_hiding_phone_behind_back', 'fake_sweet', 0.6, 0, 0, 0], ['snapping_laptop_shut', 'panicked', 0.56, 0, 0, 0.5],
  ['offering_flowers_hiding_phone', 'fake_sweet', 0.58, -40, 0, 0], ['tapping_own_temple_gaslight', 'smug', 0.56, -90, 0, 0], ['pushing_phone_to_wife_insisting', 'smirk', 0.58, -60, 0, 0],
  ['frozen_caught_in_doorway', 'panicked', 0.54, 0, 0, 0], ['pointing_back_accusing', 'accusing', 0.58, -60, 0, 0],
];
type WP = [NHPose, NHExpression, number, number, number];
const W_POSES: WP[] = [
  ['gentle_touch_on_shoulder', 'gentle', 0.66, 60, 0], ['opening_bills_notebook', 'worried', 0.66, 0, 0], ['shrinking_against_wall', 'scared', 0.66, -30, 0],
  ['showing_photo_album', 'hopeful', 0.66, 30, 0], ['hugging_from_behind_on_bed', 'lonely', 0.66, 40, 0], ['sitting_on_bed_edge_crying_with_phone', 'crying', 0.66, 0, 0],
  ['knocking_bathroom_door', 'worried', 0.6, 90, 0], ['standing_with_hand_on_door', 'firm', 0.58, -110, 0], ['hugging_self_uncomfortable', 'uncomfortable', 0.66, 0, 0],
  ['trying_unlock_phone', 'suspicious', 0.66, 0, 0], ['holding_husbands_glowing_phone', 'hurt', 0.66, 40, 0], ['shaking_head_refusing_arms_crossed', 'firm_refusal', 0.66, 0, 0],
  ['under_interrogation_light_confused', 'confused', 0.6, 0, 0],
];
const M_EX: Array<[Expression, boolean]> = [['angry', false], ['explosive', false], ['defensive', false], ['lost', false], ['blank', false], ['cold', false], ['bored', false],
  ['irritated', false], ['sneaky', false], ['fake_sweet', true], ['smug', false], ['panicked', false], ['accusing', true], ['determined', false], ['relieved', false]];
const W_EX: Array<[NHExpression, boolean]> = [['worried', true], ['gentle', true], ['scared', false], ['hurt', false], ['lonely', false], ['crying', false],
  ['uncomfortable', false], ['suspicious', false], ['confused', false], ['firm_refusal', true], ['hopeful', false]];

export const CharacterSheet: React.FC = () => {
  useCurrentFrame();
  const EW = 286, EH = 280, TW = 580, TH = 480, FL = 430, G = 16;
  const yMP = 1500, yWP = yMP + 6 * (TH + 56) + 110, yCK = yWP + 4 * (TH + 56) + 40;
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={SHEET_W} height={SHEET_H}>
        {T(30, 52, 'SUAMI · outfit BARU "tee" (kaos abu tua + training hitam, gelang kayu) · 15 ekspresi (★ BARU)')}
        {M_EX.map(([e, nw], i) => (
          <Stage key={e} x={20 + (i % 8) * (EW + 11)} y={80 + Math.floor(i / 8) * (EH + 56)} w={EW} h={EH} floor={EH} label={(nw ? '★ ' : '') + e}>
            <LitCharacter id={`mx${i}`} x={EW / 2} y={668} scale={1.0} expression={e} outfit="tee" blinkSeed={i * 5 + 40} haloColor={HALO_M} />
          </Stage>
        ))}
        {T(30, 790, 'ISTRI TANPA HIJAB · rig BARU (rambut sebahu setengah diikat, kaos dusty rose + celana krem) · 11 ekspresi')}
        {W_EX.map(([e, nw], i) => (
          <Stage key={e} x={20 + (i % 8) * (EW + 11)} y={818 + Math.floor(i / 8) * (EH + 56)} w={EW} h={EH} floor={EH} label={(nw ? '★ ' : '') + e}>
            <LitWife id={`wx${i}`} x={EW / 2} y={630} scale={1.05} expression={e} blinkSeed={i * 5 + 70} haloColor={HALO_W} />
          </Stage>
        ))}
        {T(30, yMP - 30, '23 POSE BARU SUAMI ★ · props & furnitur ikut pose · benda dilempar menjauh · HP 18+ = mosaik + sensor + badge', 30)}
        {M_POSES.map(([p, e, s, dx, dy, k], i) => {
          const col = i % 4, row = Math.floor(i / 4), X0 = 20 + col * (TW + G), Y0 = yMP + row * (TH + 56);
          return (
            <Stage key={p} x={X0} y={Y0} w={TW} h={TH} floor={FL} label={`★ ${i + 1}. ${p} · ${e}`}>
              <Reflect floor={FL} op={0.16} depth={50}>
                <LitCharacter id={`mp${i}`} x={TW / 2 + dx} y={FL + dy} scale={s} pose={p} expression={e} outfit="tee" blinkSeed={i * 7 + 300} haloColor={HALO_M} propK={k} />
              </Reflect>
            </Stage>
          );
        })}
        {T(30, yWP - 30, '13 POSE BARU ISTRI ★ · buku tagihan, album liburan, HP "Ibu masuk RS", pintu kaca buram, pintu PANTI REHAB', 30)}
        {W_POSES.map(([p, e, s, dx, dy], i) => {
          const col = i % 4, row = Math.floor(i / 4), X0 = 20 + col * (TW + G), Y0 = yWP + row * (TH + 56);
          return (
            <Stage key={p} x={X0} y={Y0} w={TW} h={TH} floor={FL} warm={0.6} label={`★ ${i + 1}. ${p} · ${e}`}>
              <Reflect floor={FL} op={0.16} depth={50}>
                <LitWife id={`wp${i}`} x={TW / 2 + dx} y={FL + dy} scale={s} pose={p} expression={e} blinkSeed={i * 7 + 500} haloColor={HALO_W} propK={1} />
              </Reflect>
            </Stage>
          );
        })}
        {(() => {
          const X0 = 20 + 1 * (TW + G), Y0 = yWP + 3 * (TH + 56);
          const tones: Array<[string, string, string]> = [['#3A1E10', 'oranye ruang makan', '#FFB648'], ['#0E1A30', 'biru kamar', '#9FC8FF'], ['#2A1030', 'ungu ruang keluarga', '#E89AF0']];
          return (
            <g>
              {T(X0, Y0 + TH + 40, 'CEK KONTRAS · kiri rim OFF · kanan rim ON (halo)', 24, '#C9CED8')}
              {tones.map(([bg, lb, hc], i) => (
                <g key={lb} transform={`translate(${X0 + i * 600},${Y0 + 10})`}>
                  <rect width={584} height={TH - 10} rx={22} fill={bg} />
                  <rect y={FL - 10} width={584} height={TH - FL} fill="#000" opacity={0.35} />
                  <g transform={`translate(110,${FL - 10}) scale(0.5)`}><Character id={`ck${i}`} x={0} y={0} outfit="tee" expression="cold" /></g>
                  <g transform={`translate(210,${FL - 10}) scale(0.5)`}><FemaleCharacterNoHijab id={`cw${i}`} x={0} y={0} expression="worried" /></g>
                  <LitCharacter id={`ckr${i}`} x={360} y={FL - 10} scale={0.5} outfit="tee" expression="angry" haloColor={hc} />
                  <LitWife id={`cwr${i}`} x={470} y={FL - 10} scale={0.5} expression="hurt" haloColor={hc} />
                  <text x={292} y={40} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={24} fill="#E8ECF4">{lb}</text>
                </g>
              ))}
            </g>
          );
        })()}
        {T(30, yCK + 10, '', 10)}
      </svg>
    </AbsoluteFill>
  );
};
