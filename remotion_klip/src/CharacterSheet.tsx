// CHARACTER SHEET video klip: 13 pose PRESENTER setengah badan BARU (+ idle) dalam mini-frame 9:16 (crop & posisi final),
// ekspresi presenter, pose suami full-scene untuk adegan reff/kartu, dan istri (rig lama) untuk kartu/foto.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character, Expression, PoseName} from './components/Character';
import {FExpression, FOutfit, FPoseName, FemaleCharacter} from './components/FemaleCharacter';
import {NavyStage} from './components/NavyStage';
import {Presenter} from './components/Presenter';
import {FONT} from './fonts';
import {K} from './klipTheme';

export const SHEET_W = 2400;
export const SHEET_H = 4900;

const Title: React.FC<{y: number; children: React.ReactNode}> = ({y, children}) => (
  <div style={{position: 'absolute', left: 60, top: y, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#F2EEE6'}}>{children}</div>
);
const Label: React.FC<{x: number; y: number; w: number; children: React.ReactNode; star?: boolean}> = ({x, y, w, children, star}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 26, color: star ? K.teal : '#C9D1DC'}}>
    {star ? '★ ' : ''}{children}
  </div>
);

type PP = [PoseName, Expression, string];
const PRES: PP[] = [
  ['presenter_idle', 'neutral', 'presenter_idle (napas+kedip)'],
  ['pointing_at_card', 'serious', 'pointing_at_card'], ['finger_up_idea', 'curious', 'finger_up_idea'],
  ['hands_on_cheeks_shocked', 'shocked', 'hands_on_cheeks_shocked'], ['facepalm', 'guilty', 'facepalm'],
  ['shrug', 'confused', 'shrug'], ['hands_together_please', 'sad', 'hands_together_please'],
  ['magnifier_look', 'serious', 'magnifier_look'], ['arms_crossed_X', 'angry', 'arms_crossed_X'],
  ['stop_hand', 'serious', 'stop_hand'], ['hand_on_heart_sad', 'sad', 'hand_on_heart_sad'],
  ['thumbs_down', 'angry', 'thumbs_down'], ['shush_finger', 'serious', 'shush_finger'], ['nodding_serious', 'serious', 'nodding_serious'],
];
const TS = 0.4, TW = 1080 * TS, TH = 1920 * TS;

const PresenterTile: React.FC<{p: PP; i: number; x: number; y: number}> = ({p, i, x, y}) => (
  <div style={{position: 'absolute', left: x, top: y, width: TW, height: TH, overflow: 'hidden', borderRadius: 18, boxShadow: '0 0 0 3px #2A3446'}}>
    <div style={{position: 'absolute', width: 1080, height: 1920, transform: `scale(${TS})`, transformOrigin: '0 0'}}>
      <NavyStage />
      {/* placeholder caption & kartu */}
      <div style={{position: 'absolute', top: 300, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 68, color: K.textDim}}>
        caption <span style={{color: '#fff', fontWeight: 800, padding: '0 12px', border: `4px solid ${K.teal}`, background: K.tealDark}}>kunci</span>
      </div>
      <div style={{position: 'absolute', left: 150, top: 470, width: 780, height: 640, borderRadius: 26, border: '4px dashed #3E5068',
        transform: 'rotate(-2.5deg)', color: '#5E7390', fontFamily: FONT, fontWeight: 700, fontSize: 46, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>KARTU</div>
      {/* safe area 260 px bawah */}
      <div style={{position: 'absolute', left: 0, top: 1660, width: 1080, height: 260, background: 'repeating-linear-gradient(45deg, rgba(229,72,77,0.10) 0 18px, transparent 18px 36px)', borderTop: '3px dashed rgba(229,72,77,0.5)'}} />
      <Presenter pose={p[0]} expression={p[1]} id={`pt${i}`} />
    </div>
  </div>
);

const HeadTile: React.FC<{e: Expression; i: number; x: number; y: number; star?: boolean}> = ({e, i, x, y, star}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 270, height: 330}}>
    <div style={{position: 'absolute', width: 270, height: 290, borderRadius: 18, overflow: 'hidden', background: `radial-gradient(circle at 50% 40%, #22324A, ${K.bg0})`}}>
      <svg width={270} height={290}><Character x={135} y={150 + 524 * 1.05} scale={1.05} pose="presenter_idle" expression={e} id={`hx${i}`} noShadow /></svg>
    </div>
    <Label x={0} y={294} w={270} star={star}>{e}</Label>
  </div>
);

// konteks sederhana untuk adegan full scene (hanya untuk sheet)
const Desk: React.FC<{w: number; fl: number}> = ({w, fl}) => (
  <g><rect x={30} y={fl - 262} width={w - 60} height={26} rx={8} fill="#6A4430" /><rect x={50} y={fl - 238} width={20} height={238} fill="#4A3020" />
    <rect x={w - 70} y={fl - 238} width={20} height={238} fill="#4A3020" />
    <rect x={w / 2 + 120} y={fl - 300} width={70} height={50} rx={6} fill="#E8DDC8" transform={`rotate(-8 ${w / 2 + 150} ${fl - 280})`} />
    <rect x={w / 2 - 230} y={fl - 330} width={60} height={44} rx={4} fill="#F3EEE3" transform={`rotate(22 ${w / 2 - 200} ${fl - 310})`} /></g>
);
const Bed: React.FC<{w: number; fl: number}> = ({w, fl}) => (
  <g><rect x={14} y={fl - 130} width={w - 28} height={130} rx={16} fill="#3A4462" /><rect x={14} y={fl - 150} width={w - 28} height={36} rx={14} fill="#E8E2D6" />
    <rect x={8} y={fl - 320} width={34} height={320} rx={10} fill="#5A4A3A" /></g>
);
type Scn = {label: string; star?: boolean; draw: (w: number, h: number, fl: number, id: string) => React.ReactNode; warm?: boolean};
const MALE_SCENES: Scn[] = [
  {label: 'slamming_desk_standing (reff)', star: true, warm: true, draw: (w, h, fl, id) => <>
    <Character x={w / 2} y={fl} scale={0.8} pose="slamming_desk_standing" expression="angry" id={id} rim rimColor="#FFD9A8" rimColor2="#FF8A3D" /><Desk w={w} fl={fl} /></>},
  {label: 'lying_limp_on_bed (split RANJANG)', draw: (w, h, fl, id) => <><Bed w={w} fl={fl} /><Character x={w / 2 + 20} y={fl - 60} scale={0.8} pose="lying_limp_on_bed" expression="embarrassed" id={id} noShadow /></>},
  {label: 'gripping_phone_eyes_wide (split LAYAR)', draw: (w, h, fl, id) => <Character x={w / 2} y={fl} scale={0.8} pose="gripping_phone_eyes_wide" expression="wide_eyed_obsessed" id={id} />},
  {label: 'groom_standing (foto pernikahan)', draw: (w, h, fl, id) => <Character x={w / 2} y={fl} scale={0.8} pose="groom_standing" expression="happy" outfit="groom" id={id} />},
];
type FS = [FPoseName, FExpression, FOutfit, string, 'bed' | 'none'];
const FEMALE: FS[] = [
  ['hugging_pillow_crying', 'crying', 'daily', 'hugging_pillow_crying (polaroid 05.00)', 'bed'],
  ['back_turned_disappointed', 'disappointed', 'daily', 'back_turned_disappointed (split RANJANG)', 'bed'],
  ['sitting_on_bed_waiting', 'waiting', 'daily', 'sitting_on_bed_waiting (avatar/chat)', 'bed'],
  ['standing_smile', 'happy', 'bride', 'standing_smile · bride (foto nikah)', 'none'],
];
const F_EXPR: FExpression[] = ['neutral', 'sad', 'crying', 'disappointed', 'hurt', 'lonely', 'waiting', 'happy'];

const SceneTile: React.FC<{x: number; y: number; w: number; h: number; children: React.ReactNode; label: string; star?: boolean; warm?: boolean}> = ({x, y, w, h, children, label, star, warm}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h + 44}}>
    <div style={{position: 'absolute', width: w, height: h, borderRadius: 18, overflow: 'hidden',
      background: warm ? 'radial-gradient(circle at 30% 20%, #6A4426, #1A0F0A 75%)' : `radial-gradient(circle at 50% 30%, #2A3A54, ${K.bg0} 80%)`}}>
      <svg width={w} height={h}>{children}</svg>
    </div>
    <Label x={0} y={h + 8} w={w} star={star}>{label}</Label>
  </div>
);

export const CharacterSheet: React.FC = () => {
  const y0 = 120, gap = 36, col = 5;
  const presRows = Math.ceil(PRES.length / col);
  const yExpr = y0 + presRows * (TH + 70) + 40;
  const yMale = yExpr + 420;
  const yFem = yMale + 720;
  const yFemE = yFem + 720;
  return (
    <AbsoluteFill style={{background: '#0A0E16'}}>
      <Title y={50}>SUAMI = PRESENTER setengah badan (rig Character, bomber navy + gelang kayu) — ★ 13 pose BARU di frame 9:16 final (arsir merah = 260 px bawah kosong)</Title>
      {PRES.map((p, i) => {
        const r = Math.floor(i / col), c = i % col;
        const x = 60 + c * (TW + gap), y = y0 + r * (TH + 70);
        return (
          <React.Fragment key={i}>
            <PresenterTile p={p} i={i} x={x} y={y} />
            <Label x={x} y={y + TH + 10} w={TW} star={i > 0}>{p[2]}</Label>
          </React.Fragment>
        );
      })}
      <Title y={yExpr - 60}>Ekspresi presenter (★ serious baru; lainnya rig lama) — lip-sync mulut dari amplitudo stem vokal Demucs</Title>
      {(['neutral', 'serious', 'shocked', 'sad', 'angry', 'guilty', 'cold', 'blank'] as Expression[]).map((e, i) => (
        <HeadTile key={e} e={e} i={i} x={60 + i * 290} y={yExpr} star={e === 'serious'} />
      ))}
      <Title y={yMale - 60}>SUAMI full scene untuk adegan REFF & isi kartu (★ baru: gebrak meja — telapak ke meja, tanpa memukul orang)</Title>
      {MALE_SCENES.map((s, i) => (
        <SceneTile key={i} x={60 + i * 570} y={yMale} w={540} h={600} label={s.label} star={s.star} warm={s.warm}>{s.draw(540, 600, 560, `ms${i}`)}</SceneTile>
      ))}
      <Title y={yFem - 60}>ISTRI (rig lama FemaleCharacter, hijab dusty rose, gamis rumahan sopan) — dipakai di kartu/foto & adegan</Title>
      {FEMALE.map((p, i) => (
        <SceneTile key={i} x={60 + i * 570} y={yFem} w={540} h={600} label={p[3]}>
          {p[4] === 'bed' && <Bed w={540} fl={560} />}
          <FemaleCharacter x={270} y={p[4] === 'bed' ? 530 : 575} scale={0.82} pose={p[0]} expression={p[1]} outfit={p[2]} />
        </SceneTile>
      ))}
      <Title y={yFemE - 30}>Ekspresi istri</Title>
      {F_EXPR.map((e, i) => (
        <div key={e} style={{position: 'absolute', left: 60 + i * 290, top: yFemE + 30, width: 270, height: 330}}>
          <div style={{position: 'absolute', width: 270, height: 290, borderRadius: 18, overflow: 'hidden', background: `radial-gradient(circle at 50% 40%, #3A2A3A, ${K.bg0})`}}>
            <svg width={270} height={290}><FemaleCharacter x={135} y={170 + 470 * 1.05} scale={1.05} pose="standing_still" expression={e} /></svg>
          </div>
          <Label x={0} y={294} w={270}>{e}</Label>
        </div>
      ))}
    </AbsoluteFill>
  );
};
