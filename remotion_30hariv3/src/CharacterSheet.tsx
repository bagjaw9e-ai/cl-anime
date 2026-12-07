// CHARACTER SHEET video "30 hari v3": HANYA pria (rig Character + rim light). Outfit BARU 'tee30' (kaos rumah abu muda + training gelap),
// 'jacket30' (jaket olahraga untuk luar ruangan), 'bare30' (pantai, tanpa alas kaki); 17 ekspresi (★ = BARU); 32 pose BARU (props ikut pose,
// ThirtyProps.tsx); siluet abu polos pendukung; cek kontras rim light di 5 tone tempat.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character, Expression, Outfit, PoseName} from './components/Character';
import {LitCharacter, Reflect} from './components/Lit';
import {GreySilhouette} from './components/GreySilhouette';
import {Stage} from './Stage';

export const SHEET_W = 2400;
export const SHEET_H = 6560;
const T = (x: number, y: number, s: string, size = 34, fill = '#F2EEE6') => <text x={x} y={y} fontFamily="Poppins" fontWeight={800} fontSize={size} fill={fill}>{s}</text>;
const HALO = '#9FB4E0';

// [pose, ekspresi, outfit, skala, offset x, propK]
type MP = [PoseName, Expression, Outfit, number, number, number];
const POSES30: MP[] = [
  ['staring_at_brain_jar', 'curious', 'tee30', 0.56, -110, 0], ['tossing_tissue_box_in_bin', 'determined', 'tee30', 0.52, -130, 0.72], ['tapping_uninstall', 'determined', 'tee30', 0.6, 0, 0],
  ['writing_on_mini_whiteboard', 'determined', 'tee30', 0.56, 110, 0.8], ['kicking_off_blanket_sweaty', 'sweaty_restless', 'tee30', 0.5, 10, 0.55], ['reading_body_checklist', 'relieved', 'tee30', 0.6, 0, 0],
  ['following_worn_footpath', 'tempted', 'tee30', 0.58, 0, 0], ['lying_watching_ceiling_fan', 'bored', 'tee30', 0.5, 10, 0], ['sitting_alone_under_bulb', 'lonely', 'tee30', 0.6, 0, 0],
  ['crawling_to_charging_phone', 'tempted', 'tee30', 0.52, -110, 0], ['stuffing_phone_in_wardrobe', 'panicked', 'tee30', 0.56, -90, 0.3], ['leaning_on_shaking_wardrobe', 'sweaty_restless', 'tee30', 0.56, 0, 0],
  ['dribbling_basketball', 'excited', 'jacket30', 0.58, 0, 0], ['reading_tablet_highlighting', 'curious', 'jacket30', 0.6, 20, 0], ['jumping_dunk', 'excited', 'jacket30', 0.44, -90, 0.5],
  ['landing_casual', 'calm', 'jacket30', 0.58, 0, 0], ['slumped_on_laundry_chair', 'sleepy', 'tee30', 0.6, 0, 0], ['staring_at_washer_window', 'flat', 'tee30', 0.58, -60, 0],
  ['pacing_between_washers', 'restless', 'tee30', 0.58, 0, 0], ['holding_glowing_card_spotlight', 'confident', 'tee30', 0.6, 0, 0], ['replugging_patch_cables', 'focused', 'tee30', 0.56, -90, 0],
  ['watering_plants', 'peaceful', 'jacket30', 0.56, -100, 0], ['flipping_phone_under_pot', 'determined', 'jacket30', 0.56, -100, 0], ['pressing_big_choice_button', 'confident', 'jacket30', 0.54, -110, 0.8],
  ['stacking_tall_block_tower', 'focused', 'jacket30', 0.5, -100, 0], ['stepping_out_of_cage', 'proud', 'jacket30', 0.56, 0, 0], ['commanding_dog_sit', 'calm', 'jacket30', 0.56, -80, 0],
  ['raising_flag', 'proud', 'jacket30', 0.54, -70, 0], ['walking_barefoot_sand', 'determined', 'bare30', 0.58, 0, 0], ['passing_small_flag_running', 'confident', 'bare30', 0.58, 0, 0],
  ['paddling_kayak', 'confident', 'bare30', 0.5, 0, 0], ['stripping_bedsheet_calm', 'calm', 'tee30', 0.54, -120, 0],
];
const EXS: Array<[Expression, boolean]> = [['curious', false], ['determined', false], ['sweaty_restless', true], ['tempted', false], ['panicked', false], ['bored', false],
  ['lonely', false], ['focused', false], ['excited', false], ['proud', false], ['flat', false], ['sleepy', false], ['restless', false], ['relieved', false],
  ['confident', false], ['calm', true], ['peaceful', false]];
const TONES: Array<[string, string, string]> = [['#1E1A3A', 'kos ungu-navy', '#B9A8FF'], ['#10233A', 'basket biru-oranye', '#FFB066'], ['#123234', 'laundry teal', '#8FF0E0'],
  ['#2A1A08', 'CTA amber', '#FFB23F'], ['#1E2A12', 'rooftop hijau-emas', '#E6D27A']];

export const CharacterSheet: React.FC = () => {
  const f = useCurrentFrame();
  const EW = 250, EH = 280, TW = 580, TH = 480, FL = 430, G = 16;
  const yEX = 740, yP = yEX + 2 * (EH + 56) + 90, ySil = yP + 8 * (TH + 56) + 40;
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={SHEET_W} height={SHEET_H}>
        {T(30, 52, 'PRIA · 3 outfit BARU · rig Character (kulit cerah, rambut belah samping, alis tebal, gelang kayu kanan) · rim light + cek kontras 5 tone')}
        {(['tee30', 'jacket30', 'bare30'] as Outfit[]).map((o, i) => (
          <Stage key={o} x={20 + i * 300} y={80} w={286} h={540} floor={500} label={o === 'tee30' ? '★ tee30 · kaos abu muda + training' : o === 'jacket30' ? '★ jacket30 · luar ruangan' : '★ bare30 · pantai'}>
            <LitCharacter id={`o${i}`} x={143} y={500} scale={0.62} outfit={o} expression={(['calm', 'confident', 'peaceful'] as Expression[])[i]} haloColor={HALO} pose={i === 2 ? 'walking_barefoot_sand' : 'standing_relaxed'} />
          </Stage>
        ))}
        {TONES.map(([bg, lb, hc], i) => (
          <g key={lb} transform={`translate(${940 + i * 290},80)`}>
            <rect width={276} height={540} rx={22} fill={bg} />
            <rect y={440} width={276} height={100} fill="#000" opacity={0.35} />
            <g transform="translate(72,440) scale(0.42)"><Character id={`ck${i}`} x={0} y={0} outfit={i === 1 || i === 4 ? 'jacket30' : 'tee30'} expression="flat" /></g>
            <LitCharacter id={`ckr${i}`} x={200} y={440} scale={0.42} outfit={i === 1 || i === 4 ? 'jacket30' : 'tee30'} expression="confident" haloColor={hc} />
            <text x={138} y={40} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={22} fill="#E8ECF4">{lb}</text>
            <text x={138} y={520} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={18} fill="#9AA1AE">rim off · rim on</text>
          </g>
        ))}
        {T(30, yEX - 26, '17 EKSPRESI (★ BARU: sweaty_restless, calm)', 30)}
        {EXS.map(([e, nw], i) => (
          <Stage key={e} x={20 + (i % 9) * (EW + 10)} y={yEX + Math.floor(i / 9) * (EH + 56)} w={EW} h={EH} floor={EH} label={(nw ? '★ ' : '') + e}>
            <LitCharacter id={`ex${i}`} x={EW / 2} y={668} scale={1.0} expression={e} outfit="tee30" blinkSeed={i * 5 + 40} haloColor={HALO} />
          </Stage>
        ))}
        {T(30, yP - 30, '32 POSE BARU ★ · props & furnitur ikut pose · objek penting menyala kuning + label putih · 18+ = mosaik + sensor + badge', 30)}
        {POSES30.map(([p, e, o, s, dx, k], i) => {
          const col = i % 4, row = Math.floor(i / 4), X0 = 20 + col * (TW + G), Y0 = yP + row * (TH + 56);
          return (
            <Stage key={p} x={X0} y={Y0} w={TW} h={TH} floor={FL} warm={o === 'tee30' ? 0 : 0.5} label={`★ ${i + 1}. ${p} · ${e} · ${o}`}>
              <Reflect floor={FL} op={0.16} depth={50}>
                <LitCharacter id={`p${i}`} x={TW / 2 + dx} y={FL} scale={s} pose={p} expression={e} outfit={o} blinkSeed={i * 7 + 300} haloColor={HALO} propK={k} />
              </Reflect>
            </Stage>
          );
        })}
        {T(30, ySil, 'FIGUR PENDUKUNG (hanya bila perlu): siluet abu polos tanpa identitas', 30)}
        <Stage x={20} y={ySil + 24} w={1200} h={420} floor={380}>
          <GreySilhouette t={f} x={260} y={380} s={0.62} walk={1} />
          <GreySilhouette t={f + 20} x={600} y={380} s={0.62} />
          <GreySilhouette t={f + 40} x={940} y={380} s={0.62} walk={1} op={0.7} />
        </Stage>
      </svg>
    </AbsoluteFill>
  );
};
