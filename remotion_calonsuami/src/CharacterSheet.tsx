// CHARACTER SHEET video "calon suami pecandu PMO": 3 bagian (dirender terpisah lalu digabung scripts/stitch_sheet.py):
//  SUAMI  : rig Character, BAJU SELALU NAVY (outfit 'batik' navy di lamaran, 'henley' navy #1F2747 di rumah) + rim light, 12 ekspresi brief, 21 pose BARU
//  ISTRI  : rig BARU WifeCharacter (kebaya krem / tunik dusty rose), 10 ekspresi, 17 pose BARU
//  OTAK   : BrainCharacter (14 ekspresi, pose, PFC sehat/retak/perban), AmygdalaCharacter, MidbrainCharacter (tumbuh)
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Expression, Outfit, PoseName} from './components/Character';
import {LitCharacter, Reflect} from './components/Lit';
import {LitWifeCs, W_POSES, WExpr, WOutfit, WPose} from './components/WifeCharacter';
import {AmygdalaCharacter, BrainCharacter, BrainExpr, BrainPose, MidbrainCharacter, PfcState} from './components/BrainCharacter';
import {Stage} from './Stage';

export const SHEET_W = 2400;
export const SHEET_H_M = 4840;
export const SHEET_H_W = 4300;
export const SHEET_H_B = 2440;
const T = (x: number, y: number, s: string, size = 34, fill = '#F2EEE6') => <text x={x} y={y} fontFamily="Poppins" fontWeight={800} fontSize={size} fill={fill}>{s}</text>;
const HALO = '#AFC4F0';
// tone tempat (latar) → warna halo + rim
const TONES: Array<[string, string, string]> = [['#F3D2B4', 'lamaran sore peach', '#FFF0D8'], ['#1E1A44', 'kamar malam ungu-biru', '#B9B0FF'],
  ['#170E2A', 'F1 kamar ungu gelap', '#FFD86A'], ['#3A1A0C', 'F2 dapur oranye', '#FFB070'], ['#0E2A34', 'F3 teras teal', '#8FF0E0'], ['#0A1330', 'penutup biru', '#FFC27A']];

/* ============================ SUAMI ============================ */
type MP = [PoseName, Expression, number, number, number, string, Outfit];
const POSES_M: MP[] = [
  ['handing_over_seserahan', 'polite_fake', 0.6, -110, 0, 'IN lamaran', 'batik'], ['sitting_proper_at_lamaran', 'polite_fake', 0.62, 0, 0, 'IN lamaran', 'batik'],
  ['phone_vibrating_in_pocket', 'sneaky', 0.62, 0, 0, 'IN lamaran', 'batik'], ['lying_in_bed_scrolling_one_hand', 'hooked', 0.56, -20, 0, 'OUT kamar malam', 'henley'],
  ['laughing_on_bed_edge_with_wife', 'laughing', 0.6, 0, 0, 'F1 awal (ekstra)', 'henley'], ['pointing_phone_demanding_on_bed', 'hooked', 0.58, -70, 0, 'F1 objek (ekstra)', 'henley'],
  ['sitting_on_bed_watching_cold', 'cold', 0.6, -40, 0, 'F1 dingin (ekstra)', 'henley'], ['turning_away_on_bed_sulking', 'sulking', 0.52, 10, 0, 'F1 ngambek', 'henley'],
  ['kicking_blanket_angry', 'angry', 0.52, 10, 0, 'F1 uring-uringan', 'henley'], ['sneaking_to_bathroom_with_phone', 'sneaky', 0.6, -40, 0, 'F1 ke kamar mandi', 'henley'],
  ['flinching_from_mirror', 'denial', 0.6, 20, 0, 'F2 cermin', 'henley'], ['denying_with_both_hands_up', 'denial', 0.6, 0, 0, 'F2 menyangkal', 'henley'],
  ['fist_on_dining_table', 'angry', 0.6, -60, 0.55, 'F2 gebrak meja', 'henley'], ['glaring_at_wife_over_plate', 'irritated', 0.6, -60, 0, 'F2 melotot', 'henley'],
  ['sitting_alone_in_bathroom_corner_phone', 'hooked', 0.6, 0, 0, 'F2 main sendiri', 'henley'], ['promising_with_raised_palm', 'polite_fake', 0.6, 0, 0, 'F2 janji (ekstra)', 'henley'],
  ['nodding_without_listening', 'absent', 0.6, 0, 0, 'F3 ngangguk kosong', 'henley'], ['wearing_headphones_at_patio', 'absent', 0.6, 0, 0, 'F3 headphone', 'henley'],
  ['typing_search_under_table', 'hooked', 0.6, 0, 0, 'F3 cari bacol', 'henley'], ['shaking_restless_on_rattan_chair', 'sakau_shaking', 0.6, 0, 0, 'F3 sakau', 'henley'],
  ['staring_blank_at_family_shelf', 'blank', 0.62, -30, 0, 'END rak foto', 'henley'],
];
const EXM: Array<[Expression, boolean]> = [['polite_fake', true], ['sneaky', false], ['hooked', false], ['sulking', true], ['irritated', false], ['angry', false],
  ['denial', false], ['cold', false], ['absent', true], ['restless', false], ['sakau_shaking', true], ['blank', false]];

export const CharacterSheetM: React.FC = () => {
  const EW = 330, EH = 330, TW = 580, TH = 480, FL = 440, G = 16;
  const yEX = 760, yP = yEX + 2 * (EH + 56) + 70;
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={SHEET_W} height={SHEET_H_M}>
        {T(30, 52, 'SUAMI · rig Character · BAJU SELALU NAVY: batik navy (lamaran) / henley navy #1F2747 + celana navy (rumah) · rim + halo')}
        <Stage x={20} y={80} w={330} h={580} floor={540} warm={0.7} label="batik navy · lamaran">
          <LitCharacter id="o0" x={165} y={540} scale={0.66} outfit="batik" expression="polite_fake" haloColor="#FFE0B0" />
        </Stage>
        <Stage x={360} y={80} w={330} h={580} floor={540} label="henley navy · rumah">
          <LitCharacter id="o1" x={165} y={540} scale={0.66} outfit="henley" expression="neutral" haloColor={HALO} />
        </Stage>
        <Stage x={700} y={80} w={330} h={580} floor={540} label="henley · jalan">
          <LitCharacter id="o2" x={165} y={540} scale={0.66} outfit="henley" expression="sneaky" haloColor={HALO} pose="walking" />
        </Stage>
        {TONES.map(([bg, lb, hc], i) => (
          <g key={lb} transform={`translate(${1040 + i * 225},80)`}>
            <rect width={215} height={580} rx={22} fill={bg} />
            <rect y={480} width={215} height={100} fill="#000" opacity={0.2} />
            <LitCharacter id={`ck${i}`} x={108} y={480} scale={0.46} outfit={i === 0 ? 'batik' : 'henley'} expression="neutral" haloColor={hc} rimColor2={hc} />
            <text x={108} y={36} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={17} fill={i === 0 ? '#3A2418' : '#E8ECF4'}>{lb}</text>
            <text x={108} y={556} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={16} fill={i === 0 ? '#5A3A28' : '#9AA1AE'}>rim + halo</text>
          </g>
        ))}
        {T(30, yEX - 26, '12 EKSPRESI SUAMI (★ BARU: polite_fake, sulking, absent, sakau_shaking; lainnya rig lama)', 30)}
        {EXM.map(([e, nw], i) => (
          <Stage key={e} x={20 + (i % 6) * (EW + 64)} y={yEX + Math.floor(i / 6) * (EH + 56)} w={EW + 50} h={EH} floor={EH} label={(nw ? '★ ' : '') + e}>
            <LitCharacter id={`ex${i}`} x={(EW + 50) / 2} y={760} scale={1.1} outfit="henley" expression={e} blinkSeed={i * 5 + 40} haloColor={HALO} />
          </Stage>
        ))}
        {T(30, yP - 30, '21 POSE BARU SUAMI ★ (17 brief + 4 ekstra) · props & furnitur ikut pose · 18+ = blur + sensor bar + badge · selalu bergerak', 30)}
        {POSES_M.map(([p, e, s, dx, k, pl, o], i) => {
          const col = i % 4, row = Math.floor(i / 4), X0 = 20 + col * (TW + G), Y0 = yP + row * (TH + 56);
          return (
            <Stage key={p} x={X0} y={Y0} w={TW} h={TH} floor={FL} warm={o === 'batik' ? 0.7 : 0} label={`★ ${i + 1}. ${p} · ${e} · ${pl}`}>
              <Reflect floor={FL} op={0.16} depth={50}>
                <LitCharacter id={`p${i}`} x={TW / 2 + dx} y={FL} scale={s} pose={p} expression={e} outfit={o} blinkSeed={i * 7 + 300} haloColor={HALO} propK={k} />
              </Reflect>
            </Stage>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/* ============================ ISTRI ============================ */
const WMETA: Record<WPose, [WExpr, number, number, string, WOutfit, number]> = {
  smiling_shy_at_lamaran: ['shy_happy', 0.66, 0, 'IN lamaran', 'kebaya', 0], holding_wedding_ring_box: ['hopeful', 0.66, 0, 'IN cincin', 'kebaya', 0],
  lying_awake_facing_wall: ['hurt', 0.56, 60, 'OUT / F1 terjaga', 'home', 0], standing_up_taking_pillow_leaving: ['resolute', 0.64, -40, 'F1 pergi bawa bantal', 'home', 0],
  flinching_at_dining_table: ['scared', 0.64, 0, 'F2 kaget', 'home', 0], setting_down_plate_carefully: ['uncomfortable', 0.64, 60, 'F2 taruh piring', 'home', 0.5],
  sitting_beside_husband_talking: ['patient', 0.64, 30, 'F3 ngobrol', 'home', 0], showing_planner_to_husband: ['hopeful', 0.64, 40, 'F3 rencana', 'home', 0],
  waving_hand_in_front_of_husband: ['frustrated', 0.64, 50, 'F3 dadah di depan muka', 'home', 0], holding_tea_cup_alone: ['sad', 0.64, 0, 'F3/END sendiri', 'home', 0],
  standing_at_window_thinking: ['sad', 0.64, -30, 'END jendela', 'home', 0], looking_at_empty_frame: ['sad', 0.64, -60, 'END bingkai kosong', 'home', 0],
  laughing_with_husband_on_bed: ['laughing', 0.64, -40, 'F1 awal (ekstra)', 'home', 0], walking_with_tea_tray: ['patient', 0.64, -30, 'F2/F3 (ekstra)', 'home', 0],
  crossing_arms_refusing_label: ['resolute', 0.64, 0, 'END jangan naif (ekstra)', 'home', 0], flicking_light_switch: ['resolute', 0.64, -60, 'F1 nyalakan lampu (ekstra)', 'home', 0.8],
  waiting_in_kitchen_smiling: ['hopeful', 0.64, 0, 'F2 (ekstra)', 'home', 0],
  standing: ['neutral', 0.64, 0, '', 'home', 0],
};
const EXW: WExpr[] = ['shy_happy', 'hopeful', 'uncomfortable', 'hurt', 'scared', 'patient', 'frustrated', 'sad', 'resolute', 'laughing'];

export const CharacterSheetW: React.FC = () => {
  const EW = 400, EH = 330, TW = 580, TH = 480, FL = 440, G = 16;
  const yEX = 760, yP = yEX + 2 * (EH + 56) + 70;
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={SHEET_W} height={SHEET_H_W}>
        {T(30, 52, 'ISTRI · rig BARU WifeCharacter (tanpa hijab, rambut hitam sebahu) · kebaya krem + kain batik (lamaran) / tunik dusty rose (rumah)')}
        <Stage x={20} y={80} w={330} h={580} floor={540} warm={0.7} label="kebaya krem · lamaran">
          <LitWifeCs id="w0" x={165} y={540} scale={0.7} outfit="kebaya" expression="shy_happy" haloColor="#FFE0B0" />
        </Stage>
        <Stage x={360} y={80} w={330} h={580} floor={540} label="tunik dusty rose · rumah">
          <LitWifeCs id="w1" x={165} y={540} scale={0.7} outfit="home" expression="neutral" haloColor={HALO} />
        </Stage>
        <Stage x={700} y={80} w={330} h={580} floor={540} label="jalan (siklus kaki baru)">
          <LitWifeCs id="w2" x={165} y={540} scale={0.7} outfit="home" expression="resolute" haloColor={HALO} pose="standing_up_taking_pillow_leaving" noProps />
        </Stage>
        {TONES.map(([bg, lb, hc], i) => (
          <g key={lb} transform={`translate(${1040 + i * 225},80)`}>
            <rect width={215} height={580} rx={22} fill={bg} />
            <rect y={480} width={215} height={100} fill="#000" opacity={0.2} />
            <LitWifeCs id={`wk${i}`} x={108} y={480} scale={0.48} outfit={i === 0 ? 'kebaya' : 'home'} expression="neutral" haloColor={hc} rimColor2={hc} />
            <text x={108} y={36} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={17} fill={i === 0 ? '#3A2418' : '#E8ECF4'}>{lb}</text>
          </g>
        ))}
        {T(30, yEX - 26, '10 EKSPRESI ISTRI ★ (semua baru: shy_happy, hopeful, uncomfortable, hurt, scared, patient, frustrated, sad, resolute + laughing)', 30)}
        {EXW.map((e, i) => (
          <Stage key={e} x={20 + (i % 5) * (EW + 72)} y={yEX + Math.floor(i / 5) * (EH + 56)} w={EW + 50} h={EH} floor={EH} label={'★ ' + e}>
            <LitWifeCs id={`we${i}`} x={(EW + 50) / 2} y={720} scale={1.15} outfit="home" expression={e} blinkSeed={i * 5 + 40} haloColor={HALO} />
          </Stage>
        ))}
        {T(30, yP - 30, '17 POSE BARU ISTRI ★ (12 brief + 5 ekstra) · props ikut pose (kotak cincin, bantal, piring, buku rencana, teh, saklar)', 30)}
        {W_POSES.map((p, i) => {
          const [e, s, dx, pl, o, k] = WMETA[p];
          const col = i % 4, row = Math.floor(i / 4), X0 = 20 + col * (TW + G), Y0 = yP + row * (TH + 56);
          return (
            <Stage key={p} x={X0} y={Y0} w={TW} h={TH} floor={FL} warm={o === 'kebaya' ? 0.7 : 0} label={`★ ${i + 1}. ${p} · ${e} · ${pl}`}>
              <Reflect floor={FL} op={0.16} depth={50}>
                <LitWifeCs id={`wp${i}`} x={TW / 2 + dx} y={FL} scale={s} pose={p} expression={e} outfit={o} blinkSeed={i * 7 + 300} haloColor={HALO} propK={k} />
              </Reflect>
            </Stage>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/* ============================ OTAK ============================ */
const BEX: BrainExpr[] = ['smile', 'drool', 'panic', 'sweat', 'rage', 'dazed', 'satisfied', 'hooked', 'cry', 'sakau', 'bored', 'focus', 'denial', 'shout'];
const BEX_LB: Record<BrainExpr, string> = {smile: 'senyum polos', drool: 'ngiler', panic: 'panik', sweat: 'keringetan', rage: 'ngamuk', dazed: 'linglung',
  satisfied: 'puas', hooked: 'ketagihan (mata hati)', cry: 'nangis', sakau: 'sakau gemeteran', bored: 'bosan', focus: 'fokus', denial: 'menyangkal', shout: 'teriak'};
const BPOSE: Array<[BrainPose, BrainExpr, string]> = [['hug', 'satisfied', 'peluk'], ['offer', 'smile', 'menyodorkan'], ['coverEars', 'denial', 'tutup telinga'],
  ['reach', 'hooked', 'meraih'], ['type', 'focus', 'ngetik'], ['flex', 'smile', 'pamer'], ['unwrap', 'drool', 'buka bungkus'], ['overwhelm', 'panic', 'kewalahan'],
  ['beg', 'cry', 'memohon'], ['cheer', 'satisfied', 'sorak'], ['shrug', 'dazed', 'angkat bahu']];
const PFC: Array<[PfcState, BrainExpr, string, number]> = [['glow', 'focus', 'PFC SEHAT (kuning menyala)', 0], ['cracked', 'dazed', 'PFC RETAK + abu-abu', 1],
  ['bandaged', 'cry', 'PFC diperban (kasa)', 0.6], ['healing', 'smile', 'PFC pulih (perban lepas)', 0.2]];

export const CharacterSheetB: React.FC = () => {
  const f = useCurrentFrame();
  const CW = 330, CH = 380;
  const y1 = 90, y2 = y1 + 2 * (CH + 50) + 60, y3 = y2 + CH + 110;
  return (
    <AbsoluteFill style={{background: '#07090D'}}>
      <svg width={SHEET_W} height={SHEET_H_B}>
        {T(30, 52, 'KARAKTER OTAK ★ BARU · OTAK UTAMA pink-salmon (lipatan jelas, mata besar, sarung tangan putih, sepatu kecil) · 14 ekspresi')}
        {BEX.map((e, i) => (
          <Stage key={e} x={20 + (i % 7) * (CW + 9)} y={y1 + Math.floor(i / 7) * (CH + 50)} w={CW} h={CH} floor={CH - 40} label={`★ ${e} · ${BEX_LB[e]}`}>
            <g transform={`translate(${CW / 2},${CH - 140})`}><BrainCharacter t={f + i * 9} expr={e} s={0.62} seed={i + 1} /></g>
          </Stage>
        ))}
        {T(30, y2 - 26, 'POSE OTAK UTAMA (11) + STATUS PFC (4) · otak bisa jalan/lari/duduk, memegang barang', 30)}
        {BPOSE.map(([p, e, lb], i) => (
          <Stage key={p} x={20 + i * 214} y={y2} w={206} h={CH} floor={CH - 40} label={`★ ${p}`}>
            <g transform={`translate(103,${CH - 150})`}><BrainCharacter t={f + i * 5} expr={e} pose={p} s={0.42} seed={i + 20} /></g>
            <text x={103} y={CH - 12} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={16} fill="#9AA1AE">{lb}</text>
          </Stage>
        ))}
        {PFC.map(([st, e, lb, cr], i) => (
          <Stage key={st} x={20 + i * 400} y={y3} w={390} h={CH + 40} floor={CH} label={`★ ${lb}`}>
            <g transform={`translate(195,${CH - 120})`}><BrainCharacter t={f + i * 11} expr={e} s={0.6} pfc={st} pfcK={0.6} crack={cr} seed={i + 40} /></g>
          </Stage>
        ))}
        <Stage x={1620} y={y3} w={370} h={CH + 40} floor={CH} label="★ otak sakau jalan + rongga amigdala">
          <g transform={`translate(185,${CH - 120})`}><BrainCharacter t={f} expr="sakau" s={0.55} walk={1} chamber seed={7} /></g>
        </Stage>
        <Stage x={2000} y={y3} w={380} h={CH + 40} floor={CH} label="★ otak duduk + tint merah">
          <g transform={`translate(190,${CH - 120})`}><BrainCharacter t={f} expr="rage" s={0.55} sit={1} tint={0.6} seed={8} /></g>
        </Stage>
        {(() => {
          const y4 = y3 + CH + 140;
          return (
            <g>
              {T(30, y4 - 26, 'AMIGDALA ★ (almond pink tua mungil, tinggal di dalam otak utama) · OTAK TENGAH ★ (merah berotot primitif, alis tebal, taring, makin besar)', 30)}
              {(['idle', 'stuck', 'stomp', 'peek'] as const).map((p, i) => (
                <Stage key={p} x={20 + i * 260} y={y4} w={250} h={CH} floor={CH - 40} label={`★ amigdala · ${p}`}>
                  <g transform={`translate(125,${CH - 70})`}>
                    <AmygdalaCharacter t={f + i * 6} pose={p} expr={(['smile', 'panic', 'rage', 'sweat'] as const)[i]} s={1.05} pullTo={{x: 60, y: 0}} seed={i + 3} />
                  </g>
                </Stage>
              ))}
              <Stage x={1060} y={y4} w={310} h={CH} floor={CH - 40} label="★ otak utama + amigdala di dalam">
                <g transform={`translate(155,${CH - 110})`}>
                  <BrainCharacter t={f} expr="panic" s={0.72} seed={9} chamber inner={<AmygdalaCharacter t={f} pose="peek" expr="sweat" s={0.5} seed={4} label={false} />} />
                </g>
              </Stage>
              {(['idle', 'lift', 'flex', 'roar'] as const).map((p, i) => (
                <Stage key={p} x={1380 + i * 252} y={y4} w={244} h={CH} floor={CH - 40} label={`★ otak tengah · ${p}${i === 3 ? ' · grow 1' : ''}`}>
                  <g transform={`translate(122,${CH - 50})`}>
                    <MidbrainCharacter t={f + i * 8} pose={p} s={0.46} grow={i === 3 ? 1 : i * 0.25} liftK={0.6} seed={i + 11} />
                  </g>
                </Stage>
              ))}
            </g>
          );
        })()}
      </svg>
    </AbsoluteFill>
  );
};
