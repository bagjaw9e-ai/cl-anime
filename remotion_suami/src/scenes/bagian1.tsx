// ONE SHOT + BAGIAN 1 "SETIAP MALAM" (beat 5-10): satu ShotDef 'house' di potongan rumah — tanpa cut. Dalam satu tempat fokus
// pindah pakai zoom/tilt/whip; tiap zoom in tone latar bergeser (malam navy -> hangat -> biru -> subuh -> putih kamar mandi).
import React from 'react';
import {ShotDef} from './types';
import {makeTrack} from '../cameraTrack';
import {Vis, pr} from './kit2';
import {bf} from './beats';
import {FLOOR_Y as F} from '../theme';
import {Halo, LitCharacter, LitFemale} from '../components/Lit';
import {DH, PlaceDollhouse} from '../components/PlacesSuami';
import {BathDoor, DawnRays, HomeBed, Toilet, WorkBag} from '../illustrations/sp/house';
import {PhoneBlack, SmallLabel, ThoughtBubble, WallClock} from '../illustrations/sp/ui';
import {HUSBAND, WF, WIFE} from '../characterTrack';
import {OS_A, OS_B, OS_CAM1, husbandOneShotX, oneShotCam, oneShotTone} from './oneShot';

const B6 = bf(6), B7 = bf(7), B8 = bf(8), B9 = bf(9), B10 = bf(10), END = bf(11);
const BED_X = DH.bed, BED_Y = F - 100, WIFE_X = 1190, CLOCK = {x: 1000, y: 740}, BAG_X = 760, BATH_X = -150;
const tr = makeTrack([
  [B6, OS_CAM1.x, OS_CAM1.y, OS_CAM1.s, 'dhRed'],
  [B6 + 15, 760, 920, 0.95, 'b1Night'],            // pull-out
  [B6 + 34, 880, 1000, 1.45, 'b1Warm'],            // zoom ke kasur (tone hangat)
  [B7, 885, 1000, 1.47],
  [B7 + 16, 770, 860, 1.6, 'b1Blue'],              // tilt naik ke thought bubble
  [B8, 775, 865, 1.6],
  [B8 + 18, 1120, 960, 1.65, 'b1Blue'],            // zoom ke istri
  [B9 - 4, 1125, 950, 1.78, 'b1Dawn'],             // push pelan, tone ke biru subuh
  [B9 + 9, 120, 1000, 1.55, 'b1Bath'],             // WHIP ke kiri (kamar mandi)
  [B9 + 30, 10, 1040, 2.05],                       // zoom ke kloset
  [B10, 0, 1030, 2.1],
  [B10 + 14, -112, 950, 3.0, 'b1Void'],            // push ke layar HP
  [END, -114, 950, 3.15],
]);
const lockF = WF.ngunci, glowF = WF.ngunci + 10;
export const shotHouse: ShotDef = {
  id: 'house', from: OS_A, to: END, enter: 'dissolve', trLen: 8,
  cam: (f) => (f < B6 ? oneShotCam(f) : tr.cam(f)),
  tone: (f) => (f < B6 ? oneShotTone(f) : tr.tone(f)),
  blur: () => 1.2, dim: (f) => (f < OS_B ? 0.08 + pr(f, OS_A, OS_B) * 0.1 : f >= B10 ? 0.35 : 0.14),
  bg: (f, tone) => {
    const bathLight = f < B6 + 6 ? 1 : f < B9 ? 0.35 : 1;
    const dawn = pr(f, B8 + 30, B9 - 6);
    return <PlaceDollhouse tone={tone} t={f} bathLight={bathLight} bedLight={f >= B9 ? 0.5 : 1} dawn={f >= B9 ? 0.9 : dawn} fan={1} />;
  },
  fg: (f, tone) => {
    const hour = f < B8 ? 22 + pr(f, B6, B8) * 0.6 : 23 + pr(f, B8 + 12, B9 - 8) * 6;
    const spin = f > B8 + 12 && f < B9 - 8 ? 1 : 0;
    const glow = f < B6 + 8 ? pr(f, glowF, glowF + 14) : 0;
    return (
      <g>
        {/* kamar mandi: kloset (dicerminkan supaya tuas flush di sisi suami) */}
        <g transform={`translate(${DH.toilet},${F}) scale(-1,1)`}><Toilet t={f} tone={tone} s={0.72} flush={pr(f, WF.dibuang, WF.dibuang + 46)} /></g>
        {/* kamar tidur */}
        <g transform={`translate(${BED_X},${F})`}><HomeBed tone={tone} head="left" /></g>
        <g transform={`translate(${DH.window},${DH.ceil + 310})`}><DawnRays k={f >= B8 ? pr(f, B8 + 30, B9 - 6) : 0} /></g>
        <g transform={`translate(${CLOCK.x},${CLOCK.y})`}><WallClock hour={hour} r={44} digital={false} spin={spin} /></g>
        <g transform={`translate(${BAG_X},${F})`}><WorkBag t={f} wob={f > WF.kerja && f < B7 ? 1 : 0} /></g>
        {/* suami: one shot di kamar mandi -> (pull-out) di kasur -> (whip) kamar mandi lagi */}
        <Vis f={f} a={OS_A - 4} b={B6 + 10} fin={1} fout={8}>
          <Halo x={husbandOneShotX(f)} y={980} rx={240} ry={300} color={f > glowF ? '#FF4FA8' : '#DFF8FF'} op={0.22} />
          <LitCharacter id="osm" x={husbandOneShotX(f)} y={F} scale={0.95} pose={HUSBAND.oneShotPose} expression={HUSBAND.oneShotExpr} phoneColor="#FF4FA8" haloColor="#DFF8FF" />
        </Vis>
        <Vis f={f} a={B6 + 4} b={B9 + 4} fin={8} fout={4}>
          <LitCharacter id="b1m" x={BED_X + 20} y={BED_Y} scale={0.95} pose={HUSBAND.b1BedPose} expression={HUSBAND.b1BedExpr} phoneColor="#FF4FA8"
            haloColor={f >= B7 && f < B8 ? '#FF7AC0' : '#9FB4E0'} halo={f >= B8 ? 0.35 : 1} />
        </Vis>
        <Vis f={f} a={B9} b={END + 20} fin={4} fout={1}>
          <Halo x={BATH_X + 60} y={980} rx={260} ry={300} color="#DFF8FF" op={0.25} />
          <LitCharacter id="b1b" x={BATH_X} y={F} scale={0.95} pose={HUSBAND.b1BathPose} expression={HUSBAND.b1BathExpr} phoneColor="#FF4FA8" haloColor="#DFF8FF" />
        </Vis>
        {/* istri */}
        {f < B6 + 8 && <LitFemale id="osw" x={WIFE_X - 60} y={F} scale={0.95} pose={WIFE.oneShotPose} expression={WIFE.oneShotExpr} haloColor="#FFC870" halo={0.9} />}
        {f >= B6 + 8 && <LitFemale id="b1w" x={WIFE_X} y={F} scale={0.95} pose={WIFE.b1Pose} expression={WIFE.b1Expr} haloColor={f >= B8 ? '#9FC4FF' : '#FFC870'}
          halo={f >= B7 && f < B8 ? 0.4 : 1} />}
        {/* pintu kamar mandi: grendel diputar pas "ngunci", glow pink HP bocor dari celah */}
        <g transform={`translate(${DH.doorX},${F})`}><BathDoor t={f} tone={tone} lock={pr(f, lockF, lockF + 12)} glow={glow} /></g>
      </g>
    );
  },
  front: (f) => {
    const bub = f >= B7 - 2 && f < B8 + 6 ? pr(f, B7 + 2, B7 + 16) * (1 - pr(f, B8, B8 + 6)) : 0;
    return (
      <g>
        <g transform={`translate(${DH.doorX},${F})`}><SmallLabelDoor k={f < B6 + 8 ? pr(f, lockF + 4, lockF + 14) : 0} /></g>
        <SmallLabel x={BAG_X} y={F - 60} text="TAS KERJA" size={26} k={pr(f, WF.kerja - 4, WF.kerja + 6) * (1 - pr(f, B7, B7 + 6))} />
        <SmallLabel x={CLOCK.x} y={CLOCK.y + 78} text={`${Math.floor(f < B8 ? 22 : (23 + pr(f, B8 + 12, B9 - 8) * 6) % 24).toString().padStart(2, '0')}.00`} size={24}
          k={f >= B6 + 20 && f < B9 ? 1 : 0} />
        <SmallLabel x={DH.toilet} y={F - 390} text="KLOSET" size={26} k={f >= B9 + 12 && f < B10 ? pr(f, B9 + 12, B9 + 20) : 0} />
        {bub > 0 && <g transform="translate(760,750)"><ThoughtBubble t={f} k={bub} chains={pr(f, WF.budak, WF.budak + 16)} head={{x: -40, y: 330}} w={380} /></g>}
        {f >= B10 - 2 && <g transform="translate(-114,948) rotate(-6)"><PhoneBlack t={f} off={pr(f, WF.kepuasan, WF.kepuasan + 10)} w={104} h={196} /></g>}
      </g>
    );
  },
};
const SmallLabelDoor: React.FC<{k: number}> = ({k}) => <BathDoor t={0} tone={{} as never} labelOnly labelK={k} />;
