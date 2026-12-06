// CHARACTER SHEET video promo "Stop PMO": HANYA karakter pria (rig Character, outfit homewear), 2 ekspresi BARU + 6 ekspresi lama
// yang dipakai, 10 pose BARU (props & furnitur otomatis dari PromoProps.tsx), cek kontras rim light di latar kebiruan.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character, Expression, PoseName} from './components/Character';
import {LitCharacter, Reflect} from './components/Lit';
import {Stage} from './Stage';

export const SHEET_W = 2400;
export const SHEET_H = 3420;
const T = (x: number, y: number, s: string, size = 34, fill = '#F2EEE6') => <text x={x} y={y} fontFamily="Poppins" fontWeight={800} fontSize={size} fill={fill}>{s}</text>;
// [pose, ekspresi, skala, offset x, offset lantai, propK]
type MP = [PoseName, Expression, number, number, number, number];
const POSES: MP[] = [
  ['unplugging_charger', 'determined', 0.72, -60, 0, 0.3], ['locking_phone_box', 'determined', 0.66, -110, 0, 1], ['washing_face_looking_up', 'refreshed', 0.7, 0, 0, 0],
  ['throwing_curtains_open', 'hopeful', 0.6, 0, 0, 0.8], ['writing_in_notebook', 'focused', 0.72, 0, 0, 0.7], ['opening_laptop_reveal', 'confident', 0.64, -120, 0, 0.9],
  ['tapping_skip', 'smirk', 0.72, 0, 0, 0.7], ['holding_phone_scrolling_product', 'excited', 0.72, 0, 0, 0], ['showing_phone_to_camera', 'proud', 0.72, 0, 0, 0],
  ['tapping_bio_link', 'confident', 0.72, 0, 0, 0.5],
];
const EXPRS: Array<[Expression, boolean]> = [['refreshed', true], ['hopeful', true], ['determined', false], ['focused', false], ['confident', false], ['smirk', false], ['excited', false], ['proud', false]];

export const CharacterSheet: React.FC = () => {
  useCurrentFrame();
  const TW = 773, TH = 560, FL = 500;
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={SHEET_W} height={SHEET_H}>
        {T(30, 52, 'PRIA (rig lama, outfit homewear, gelang kayu) — ekspresi ★ BARU (refreshed, hopeful) + 6 ekspresi lama yang dipakai')}
        {EXPRS.map(([e, nw], i) => (
          <Stage key={e} x={20 + (i % 8) * 297} y={80} w={286} h={280} floor={280} label={(nw ? '★ ' : '') + e}>
            <LitCharacter id={`ex${i}`} x={143} y={668} scale={1.0} expression={e} outfit="homewear" blinkSeed={i * 5 + 40} haloColor="#9FB4E0" />
          </Stage>
        ))}
        {T(30, 448, '10 POSE BARU ★ (props & furnitur ikut pose: stop kontak + charger, kotak pengunci berwaktu, wastafel + air, jendela pagi + tirai, meja + buku', 30)}
        {T(30, 486, 'progres, laptop folder RAHASIA, HP BARU PhonePromo [18+ frosted / mati / produk STOP PMO + logo / pemutar SKIP INTRO / profil link]) · berpakaian lengkap', 30)}
        {POSES.map(([p, e, s, dx, dy, k], i) => {
          const col = i % 3, row = Math.floor(i / 3), X0 = 20 + col * (TW + 16), Y0 = 516 + row * (TH + 54);
          return (
            <Stage key={p} x={X0} y={Y0} w={TW} h={TH} floor={FL} label={`★ ${i + 1}. ${p}  ·  ${e}`}>
              <Reflect floor={FL} op={0.16} depth={60}>
                <LitCharacter id={`p${i}`} x={TW / 2 + dx} y={FL + dy} scale={s} pose={p} expression={e} outfit="homewear" blinkSeed={i * 7 + 300} haloColor="#9FB4E0" propK={k} />
              </Reflect>
            </Stage>
          );
        })}
        {T(1600, 2948, 'CEK KONTRAS latar navy:', 28)}
        {T(1600, 2988, 'rim OFF · rim ON (biru) · rim ON (amber)', 26, '#C9CED8')}
        <Stage x={1600} y={3010} w={780} h={340} floor={330} label="">
          <rect x={0} y={0} width={780} height={340} fill="#14203A" opacity={0.9} />
          <g transform="translate(140,330) scale(0.42)"><Character id="nr" x={0} y={0} outfit="homewear" expression="hopeful" /></g>
          <LitCharacter id="wr" x={390} y={330} scale={0.42} outfit="homewear" expression="refreshed" haloColor="#9FB4E0" />
          <LitCharacter id="wr2" x={640} y={330} scale={0.42} outfit="homewear" expression="proud" haloColor="#FFB648" />
        </Stage>
      </svg>
    </AbsoluteFill>
  );
};
