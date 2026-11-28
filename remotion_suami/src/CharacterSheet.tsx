// CHARACTER SHEET video "suami pengecut": pose/ekspresi BARU (★) suami & istri + DOKTER baru (gaya figur putih referensi)
// + anak (pose baru chatting_at_table) + cek kontras rim light.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character, Expression, PoseName} from './components/Character';
import {FExpression, FOutfit, FPoseName, FemaleCharacter} from './components/FemaleCharacter';
import {LitCharacter, LitChild, LitFemale, Reflect} from './components/Lit';
import {Doctor, DoctorPose} from './components/Doctor';
import {Stage} from './Stage';

export const SHEET_W = 2400;
export const SHEET_H = 5700;

const T = (x: number, y: number, s: string, size = 34) => <text x={x} y={y} fontFamily="Poppins" fontWeight={800} fontSize={size} fill="#F2EEE6">{s}</text>;

type Ctx = 'none' | 'doorFront' | 'mirror' | 'bathDoor' | 'bed' | 'bedBag' | 'toiletSide' | 'chair' | 'table' | 'tableStand' | 'sofa' | 'bin' | 'window' | 'bedEdge' | 'doorway';
// konteks properti ruangan sederhana (hanya untuk sheet): b = di belakang karakter, f = di depan
const ctxBack = (c: Ctx, w: number, fl: number) => {
  switch (c) {
    case 'mirror': return <g><rect x={w / 2 - 150} y={fl - 560} width={300} height={220} rx={14} fill="#2A4A56" stroke="#9FB8C2" strokeWidth={6} /><path d={`M ${w / 2 - 100} ${fl - 520} l 60 -0 M ${w / 2 - 110} ${fl - 500} l 40 0`} stroke="#DDEFF5" strokeWidth={4} opacity={0.5} /></g>;
    case 'bathDoor': return <g><rect x={w - 150} y={fl - 470} width={140} height={470} fill="#C9D2DA" /><rect x={w - 160} y={fl - 480} width={14} height={480} fill="#8A96A2" /><circle cx={w - 134} cy={fl - 236} r={10} fill="#D9B46A" /><rect x={w - 144} y={fl - 206} width={16} height={22} rx={4} fill="#8A96A2" /></g>;
    case 'bed': case 'bedBag': return <g><rect x={14} y={fl - 120} width={w - 28} height={120} rx={16} fill="#3A4462" /><rect x={14} y={fl - 140} width={w - 28} height={36} rx={14} fill="#E8E2D6" /><rect x={8} y={fl - 300} width={34} height={300} rx={10} fill="#5A4A3A" /><ellipse cx={86} cy={fl - 160} rx={56} ry={24} fill="#F4EFE6" /></g>;
    case 'toiletSide': return <g transform={`translate(${w - 120},${fl})`}><rect x={-10} y={-300} width={110} height={120} rx={12} fill="#E9EDF2" stroke="#9AA4B2" strokeWidth={4} /><rect x={-24} y={-200} width={14} height={10} rx={4} fill="#B8C0CC" /><path d="M -40 -180 Q -60 -120 -10 -110 L 30 -10 L 80 -10 L 90 -180 Z" fill="#F2F5F9" stroke="#9AA4B2" strokeWidth={4} /></g>;
    case 'chair': return <g><rect x={w / 2 - 80} y={fl - 330} width={20} height={330} fill="#4A3E36" /><rect x={w / 2 - 90} y={fl - 150} width={190} height={20} rx={6} fill="#5A4A40" /><rect x={w / 2 + 80} y={fl - 150} width={14} height={150} fill="#4A3E36" /></g>;
    case 'table': case 'tableStand': return <g><rect x={w / 2 - 70} y={fl - 330} width={18} height={330} fill="#4A3E36" /><rect x={w / 2 - 80} y={fl - 150} width={170} height={18} rx={6} fill="#5A4A40" /></g>;
    case 'sofa': return <g><rect x={20} y={fl - 150} width={w - 40} height={150} rx={26} fill="#5A3F5E" /><rect x={14} y={fl - 230} width={80} height={230} rx={30} fill="#6E4C72" /><rect x={w - 94} y={fl - 200} width={80} height={200} rx={30} fill="#6E4C72" /></g>;
    case 'window': return <g><rect x={w / 2 - 200} y={fl - 520} width={400} height={280} fill="#FFD27A" opacity={0.9} /><rect x={w / 2 - 200} y={fl - 520} width={400} height={280} fill="none" stroke="#6A4A36" strokeWidth={12} /><line x1={w / 2} y1={fl - 520} x2={w / 2} y2={fl - 240} stroke="#6A4A36" strokeWidth={10} /></g>;
    case 'bedEdge': return <g><rect x={20} y={fl - 150} width={w - 40} height={150} rx={18} fill="#4A5578" /><rect x={20} y={fl - 170} width={w - 40} height={34} rx={14} fill="#E8E2D6" /></g>;
    case 'doorway': return <g><rect x={w / 2 - 110} y={fl - 520} width={220} height={520} fill="#FFD9A0" opacity={0.55} /><rect x={w / 2 - 126} y={fl - 530} width={16} height={530} fill="#4A3426" /><rect x={w / 2 + 110} y={fl - 530} width={16} height={530} fill="#4A3426" /><rect x={w / 2 - 126} y={fl - 540} width={252} height={16} fill="#4A3426" /></g>;
    default: return null;
  }
};
const ctxFront = (c: Ctx, w: number, fl: number) => {
  switch (c) {
    case 'doorFront': return <g><rect x={w / 2 - 20} y={fl - 520} width={w / 2 - 10} height={520} fill="#7A5A44" /><rect x={w / 2 - 28} y={fl - 520} width={14} height={520} fill="#5A3E2E" /><circle cx={w / 2 + 50} cy={fl - 250} r={10} fill="#D9B46A" /></g>;
    case 'mirror': return <g><rect x={w / 2 - 170} y={fl - 220} width={340} height={30} rx={10} fill="#E9EDF2" /><path d={`M ${w / 2 - 150} ${fl - 190} L ${w / 2 + 150} ${fl - 190} L ${w / 2 + 120} ${fl - 120} L ${w / 2 - 120} ${fl - 120} Z`} fill="#D6DDE6" /><rect x={w / 2 - 20} y={fl - 120} width={40} height={120} fill="#B8C0CC" /></g>;
    case 'bedBag': return <g transform={`translate(${w - 110},${fl})`}><rect x={-56} y={-80} width={112} height={80} rx={10} fill="#3A2E28" stroke="#7A6250" strokeWidth={3} /><path d="M -26 -80 Q 0 -112 26 -80" stroke="#7A6250" strokeWidth={8} fill="none" /></g>;
    case 'chair': return <g><rect x={w / 2 - 230} y={fl - 260} width={150} height={18} rx={6} fill="#C9B59A" /><rect x={w / 2 - 222} y={fl - 242} width={14} height={242} fill="#9A8670" /></g>;
    case 'table': case 'tableStand': return <g><rect x={20} y={fl - 230} width={w - 40} height={20} rx={8} fill="#8A5A3A" /><rect x={10} y={fl - 214} width={w - 20} height={14} rx={6} fill="#F2E8D8" opacity={0.9} /><ellipse cx={w / 2 + 150} cy={fl - 236} rx={50} ry={12} fill="#FFFFFF" /><rect x={40} y={fl - 210} width={16} height={210} fill="#6A4430" /><rect x={w - 56} y={fl - 210} width={16} height={210} fill="#6A4430" /></g>;
    case 'bin': return <g transform={`translate(${w - 100},${fl})`}><path d="M -60 -170 L 60 -170 L 50 0 L -50 0 Z" fill="#4A5A50" stroke="#2E3A34" strokeWidth={4} /><rect x={-68} y={-184} width={136} height={18} rx={6} fill="#5A6A60" /></g>;
    default: return null;
  }
};

type MP = [PoseName, Expression, Ctx];
const MALE_POSES: MP[] = [
  ['hiding_behind_door', 'shifty', 'doorFront'], ['peeling_off_badge', 'guilty', 'mirror'], ['locking_bathroom_door', 'sneaky', 'bathDoor'],
  ['sitting_on_toilet_lid_with_phone', 'hooked', 'none'], ['lying_turned_away_fake_yawn', 'fake_tired', 'bed'], ['pointing_at_work_bag', 'fake_tired', 'bedBag'],
  ['sleeping_with_phone', 'sleepy', 'bed'], ['flushing_toilet', 'guilty', 'toiletSide'], ['sitting_at_doctor_desk', 'embarrassed', 'chair'],
  ['lying_limp_on_bed', 'embarrassed', 'bed'], ['gripping_phone_eyes_wide', 'wide_eyed_obsessed', 'none'], ['sitting_head_of_table_ignored', 'numb', 'table'],
  ['frosty_at_dinner', 'cold', 'table'], ['shouting_at_table', 'angry', 'tableStand'], ['lying_on_sofa_staring', 'lethargic', 'sofa'],
  ['tossing_phone_in_trash', 'determined', 'bin'], ['hugging_wife_at_window', 'relieved', 'window'],
];
type FP = [FPoseName, FExpression, Ctx, FOutfit?];
const FEMALE_POSES: FP[] = [
  ['sitting_on_bed_waiting', 'waiting', 'bedEdge'], ['reaching_out_hand', 'hopeful', 'bedEdge'], ['hugging_pillow_crying', 'crying', 'bedEdge'],
  ['standing_in_doorway_dressed_up', 'hopeful', 'doorway', 'dressed'], ['back_turned_disappointed', 'disappointed', 'bedEdge'],
  ['warm_hug_unreturned', 'warm', 'none'], ['smiling_at_window', 'happy', 'window'],
];
const M_EXPR: Array<[Expression, boolean]> = [['shifty', true], ['fake_tired', true], ['wide_eyed_obsessed', true], ['numb', true], ['sneaky', false], ['hooked', false],
  ['guilty', false], ['embarrassed', false], ['blank', false], ['lethargic', false], ['cold', false], ['angry', false], ['determined', false], ['relieved', false]];
const F_EXPR: Array<[FExpression, boolean]> = [['waiting', true], ['rejected', true], ['lonely', true], ['warm', true], ['hopeful', false], ['crying', false],
  ['disappointed', false], ['happy', false]];
const D_POSES: DoctorPose[] = ['standing', 'pointing_board', 'writing_board', 'explaining', 'arms_crossed'];
const LYING = new Set(['lying_turned_away_fake_yawn', 'pointing_at_work_bag', 'sleeping_with_phone', 'lying_limp_on_bed', 'lying_on_sofa_staring']);
const SEATED = new Set(['sitting_at_doctor_desk', 'sitting_head_of_table_ignored', 'frosty_at_dinner']);

export const CharacterSheet: React.FC = () => {
  useCurrentFrame();
  const TW = 460, TH = 620, FL = 560;
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={SHEET_W} height={SHEET_H}>
        {T(30, 52, 'SUAMI (rig lama: bomber navy, gelang kayu) — ekspresi ★ BARU (shifty, fake_tired, wide_eyed_obsessed, numb) + ekspresi lama yang dipakai')}
        {M_EXPR.map(([e, nw], i) => (
          <Stage key={e} x={20 + (i % 7) * 340} y={76 + Math.floor(i / 7) * 300} w={330} h={260} floor={260} label={(nw ? '★ ' : '') + e}>
            <LitCharacter id={`me${i}`} x={165} y={660} scale={1.0} expression={e} blinkSeed={i * 5 + 40} haloColor="#9FB4E0" />
          </Stage>
        ))}
        {T(30, 712, 'SUAMI — 17 POSE BARU ★ (props otomatis: name tag KEPALA KELUARGA, HP 18+ sensor, anak kunci, kloset, selimut, embun beku, garis suara) · semua berpakaian lengkap')}
        {MALE_POSES.map(([p, e, c], i) => {
          const col = i % 5, row = Math.floor(i / 5), X0 = 20 + col * (TW + 14), Y0 = 736 + row * (TH + 54);
          const lying = LYING.has(p);
          const cx = c === 'doorFront' ? TW / 2 + 40 : c === 'bathDoor' || c === 'toiletSide' || c === 'bin' ? TW / 2 - 60 : c === 'window' ? TW / 2 - 40 : lying ? TW / 2 + 60 : SEATED.has(p) ? TW / 2 + 30 : TW / 2;
          const cy = lying ? FL - (c === 'sofa' ? 40 : 30) : FL;
          return (
            <Stage key={p} x={X0} y={Y0} w={TW} h={TH} floor={FL} label={'★ ' + p}>
              <Reflect floor={FL} op={0.15} depth={60}>
                {ctxBack(c, TW, FL)}
                <LitCharacter id={`mp${i}`} x={cx} y={cy} scale={0.6} pose={p} expression={e} blinkSeed={i * 7 + 300} phoneColor="#FF4FA8" haloColor="#9FB4E0" />
                {p === 'hugging_wife_at_window' && <LitFemale id="hw" x={cx + 150} y={FL} scale={0.6} pose="smiling_at_window" expression="happy" haloColor="#FFD9A0" />}
                {ctxFront(c, TW, FL)}
              </Reflect>
            </Stage>
          );
        })}
        {T(30, 3478, 'ISTRI (rig lama, hijab dusty rose #C98A9B + gamis mauve) — ekspresi ★ BARU (waiting, rejected, lonely, warm) + lama')}
        {F_EXPR.map(([e, nw], i) => (
          <Stage key={e} x={20 + i * 296} y={3502} w={286} h={260} floor={260} label={(nw ? '★ ' : '') + e}>
            <LitFemale id={`fe${i}`} x={143} y={640} scale={1.0} expression={e} blinkSeed={i * 3 + 11} haloColor="#FFB3C8" />
          </Stage>
        ))}
        {T(30, 3840, 'ISTRI — 7 POSE BARU ★ (duduk di tepi kasur, bantal, outfit "dressed" berdandan rapi + bros) · berpakaian lengkap & sopan')}
        {FEMALE_POSES.map(([p, e, c, o], i) => {
          const col = i % 5, row = Math.floor(i / 5), X0 = 20 + col * (TW + 14), Y0 = 3864 + row * (TH + 54);
          return (
            <Stage key={p} x={X0} y={Y0} w={TW} h={TH} floor={FL} label={'★ ' + p + (o ? ` (${o})` : '')}>
              <Reflect floor={FL} op={0.15} depth={60}>
                {ctxBack(c, TW, FL)}
                                {p === 'warm_hug_unreturned' && <LitCharacter id="hu" x={TW / 2 - 50} y={FL} scale={0.6} pose="frosty_at_dinner" expression="numb" noProps haloColor="#9FB4E0" />}
                <LitFemale id={`fp${i}`} x={p === 'reaching_out_hand' ? TW / 2 + 50 : p === 'warm_hug_unreturned' ? TW / 2 + 70 : TW / 2} y={FL} scale={0.6} pose={p} expression={e} outfit={o} blinkSeed={i * 5 + 70} haloColor="#FFB3C8" />
              </Reflect>
            </Stage>
          );
        })}
        {/* DOKTER BARU + ANAK */}
        {T(980, 4580, 'DOKTER ★ BARU (gaya figur putih ref: kepala bulat polos, outline tebal) — jas dokter + stetoskop', 28)}
        {D_POSES.map((p, i) => (
          <Stage key={p} x={980 + i * 280} y={4604} w={270} h={430} floor={400} label={'★ ' + p}>
            <Reflect floor={400} op={0.15} depth={30}>
              {(p === 'pointing_board' || p === 'writing_board') && <rect x={4} y={60} width={60} height={220} rx={6} fill="#E8EEF2" opacity={0.85} />}
              <Doctor x={p === 'pointing_board' || p === 'writing_board' ? 165 : 135} y={400} scale={0.55} pose={p} seed={i * 2 + 1} />
            </Reflect>
          </Stage>
        ))}
        {T(30, 5250, 'ANAK (rig lama) — ★ chatting_at_table + covering_ears', 28)}
        <Stage x={20} y={5270} w={900} h={380} floor={360} label="">
          <Reflect floor={360} op={0.15} depth={30}>
            <LitChild id="ch1" x={200} y={360} scale={0.72} pose="chatting_at_table" expression="happy" haloColor="#FFC56A" />
            <LitChild id="ch2" x={520} y={360} scale={0.72} pose="covering_ears" expression="scared" haloColor="#FFC56A" />
            <LitFemale id="chm" x={760} y={360} scale={0.5} pose="hands_folded_front" expression="happy" haloColor="#FFB3C8" />
          </Reflect>
        </Stage>
        {T(980, 5250, 'CEK KONTRAS: tanpa rim (kiri) vs rim light + halo (kanan)', 28)}
        <Stage x={980} y={5270} w={1400} h={380} floor={360} label="">
          <rect x={0} y={0} width={700} height={380} fill="#16243A" opacity={0.9} />
          <rect x={700} y={0} width={700} height={380} fill="#3A2A16" opacity={0.9} />
          <g transform="translate(170,360) scale(0.5)"><Character id="nr" x={0} y={0} expression="guilty" /></g>
          <LitCharacter id="wr" x={500} y={360} scale={0.5} expression="guilty" haloColor="#9FB4E0" />
          <g transform="translate(870,360) scale(0.52)"><FemaleCharacter id="nf" x={0} y={0} expression="lonely" /></g>
          <LitFemale id="wf" x={1200} y={360} scale={0.52} expression="lonely" haloColor="#FFB3C8" />
        </Stage>
      </svg>
    </AbsoluteFill>
  );
};
