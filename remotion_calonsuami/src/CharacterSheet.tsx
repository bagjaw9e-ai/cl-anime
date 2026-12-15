// CHARACTER SHEET video "kortisol & magnesium": HANYA pria (rig Character + rim light), BAJU TETAP: jaket bomber navy #1F2747 + celana navy
// (outfit 'bomber' rig asli) di semua scene; 16 ekspresi (★ = BARU: routine_blank, tense, disappointed); 21 pose BARU (props ikut pose, KortisolProps.tsx);
// cek kontras rim light + halo di tone tiap tempat (karena baju navy).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character, Expression, PoseName} from './components/Character';
import {LitCharacter, Reflect} from './components/Lit';
import {Stage} from './Stage';

export const SHEET_W = 2400;
export const SHEET_H = 4820;
const T = (x: number, y: number, s: string, size = 34, fill = '#F2EEE6') => <text x={x} y={y} fontFamily="Poppins" fontWeight={800} fontSize={size} fill={fill}>{s}</text>;
const HALO = '#AFC4F0';

// [pose, ekspresi, skala, offset x, propK, tempat]
type MP = [PoseName, Expression, number, number, number, string];
const POSES_K: MP[] = [
  ['brushing_teeth_day_night_montage', 'routine_blank', 0.62, 40, 0, 'HOOK wastafel'], ['plugging_earphones_sneaky', 'sneaky', 0.6, 0, 0, 'HOOK meja kerja'],
  ['laptop_on_lap_dimming_screen', 'hooked', 0.6, 0, 0.6, 'HOOK kasur malam'], ['clutching_neck_tense', 'tense', 0.6, 0, 0, 'ONE SHOT kasur'],
  ['punching_arcade_bag', 'stressed', 0.6, -80, 0, 'F1 arcade'], ['playing_claw_machine', 'tempted', 0.6, -80, 0, 'F1 arcade'],
  ['holding_deflated_prize', 'disappointed', 0.62, 0, 0.6, 'F1 arcade'], ['feeding_coins_repeatedly', 'hooked', 0.6, -80, 0, 'F1 arcade'],
  ['pulling_big_lever_down', 'determined', 0.58, -100, 0.7, 'F1 arcade'], ['opening_pantry_glowing', 'excited', 0.5, -150, 0.85, 'F2 dapur'],
  ['cracking_chocolate_bar', 'excited', 0.62, 0, 0.75, 'F2 dapur'], ['washing_spinach', 'curious', 0.56, -120, 0, 'F2 dapur'],
  ['eating_almonds_relaxed', 'relieved', 0.62, 0, 0, 'F2 dapur'], ['sitting_in_taxi_backseat_stressed', 'stressed', 0.56, 0, 0.6, 'F3 taksi'],
  ['checking_navigation_phone', 'tempted', 0.56, 0, 0.7, 'F3 taksi'], ['venting_steam_from_head', 'frustrated', 0.56, 0, 0.5, 'F3 taksi'],
  ['squeezing_through_fence_gap', 'tempted', 0.52, 0, 0, 'F4 taman'], ['sitting_park_bench_bouncing_leg', 'restless', 0.56, 0, 0, 'F4 taman'],
  ['biting_nails_checking_watch', 'restless', 0.56, 0, 0, 'F4 taman'], ['stopping_jog_reading_signboard', 'hopeful', 0.62, 0, 0, 'F4 taman subuh'],
  ['running_into_sunrise_releasing_balloon', 'confident', 0.5, -40, 0.3, 'F4 fajar'],
];
const EXS: Array<[Expression, boolean]> = [['routine_blank', true], ['sneaky', false], ['hooked', false], ['tense', true], ['stressed', false],
  ['excited', false], ['disappointed', true], ['determined', false], ['curious', false], ['relieved', false], ['calm', false], ['frustrated', false],
  ['tempted', false], ['restless', false], ['hopeful', false], ['confident', false]];
// tone tempat per fase (warna latar sheet) + warna halo/rim yang dipakai di video
const TONES: Array<[string, string, string]> = [['#1A1030', 'kamar malam ungu', '#C9A8FF'], ['#2A0F46', 'arcade ungu-neon', '#E0B0FF'],
  ['#E8F2E4', 'dapur siang terang', '#FFFFFF'], ['#3A0E0A', 'taksi merah-oranye', '#FFB070'], ['#0C1630', 'taman malam biru', '#9FC2FF'], ['#5A3A18', 'taman subuh emas', '#FFD58A']];

export const CharacterSheet: React.FC = () => {
  const EW = 250, EH = 300, TW = 580, TH = 480, FL = 440, G = 16;
  const yEX = 772, yP = yEX + 2 * (EH + 56) + 90;
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={SHEET_W} height={SHEET_H}>
        {T(30, 52, 'PRIA SAJA · rig Character · BAJU TETAP: jaket bomber navy #1F2747 + celana navy (semua scene) · rim light + halo wajib di latar gelap/kebiruan')}
        <Stage x={20} y={80} w={380} h={560} floor={520} label="bomber navy · depan">
          <LitCharacter id="o0" x={190} y={520} scale={0.66} expression="calm" haloColor={HALO} />
        </Stage>
        <Stage x={410} y={80} w={380} h={560} floor={520} label="bomber navy · jalan">
          <LitCharacter id="o1" x={190} y={520} scale={0.66} expression="determined" haloColor={HALO} pose="walking" />
        </Stage>
        {TONES.map(([bg, lb, hc], i) => (
          <g key={lb} transform={`translate(${800 + i * 266},80)`}>
            <rect width={256} height={560} rx={22} fill={bg} />
            <rect y={460} width={256} height={100} fill="#000" opacity={0.25} />
            <g transform="translate(66,460) scale(0.4)"><Character id={`ck${i}`} x={0} y={0} expression="neutral" /></g>
            <LitCharacter id={`ckr${i}`} x={186} y={460} scale={0.4} expression="confident" haloColor={hc} />
            <text x={128} y={40} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={21} fill={i === 2 ? '#1A2030' : '#E8ECF4'}>{lb}</text>
            <text x={128} y={540} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={18} fill={i === 2 ? '#3A4250' : '#9AA1AE'}>rim off · rim on</text>
          </g>
        ))}
        {T(30, yEX - 26, '16 EKSPRESI (★ BARU: routine_blank, tense, disappointed)', 30)}
        {EXS.map(([e, nw], i) => (
          <Stage key={e} x={20 + (i % 8) * (EW + 46)} y={yEX + Math.floor(i / 8) * (EH + 56)} w={EW + 36} h={EH} floor={EH} label={(nw ? '★ ' : '') + e}>
            <LitCharacter id={`ex${i}`} x={(EW + 36) / 2} y={720} scale={1.05} expression={e} blinkSeed={i * 5 + 40} haloColor={HALO} />
          </Stage>
        ))}
        {T(30, yP - 30, '21 POSE BARU ★ · props & furnitur ikut pose · objek penting menyala · 18+ = blur + sensor bar + badge · selalu bergerak (napas, kedip, gerak sekunder)', 30)}
        {POSES_K.map(([p, e, s, dx, k, pl], i) => {
          const col = i % 4, row = Math.floor(i / 4), X0 = 20 + col * (TW + G), Y0 = yP + row * (TH + 56);
          return (
            <Stage key={p} x={X0} y={Y0} w={TW} h={TH} floor={FL} warm={pl.startsWith('F2') || pl.includes('fajar') || pl.includes('subuh') ? 0.6 : 0} label={`★ ${i + 1}. ${p} · ${e} · ${pl}`}>
              <Reflect floor={FL} op={0.16} depth={50}>
                <LitCharacter id={`p${i}`} x={TW / 2 + dx} y={FL} scale={s} pose={p} expression={e} blinkSeed={i * 7 + 300} haloColor={HALO} propK={k} />
              </Reflect>
            </Stage>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
