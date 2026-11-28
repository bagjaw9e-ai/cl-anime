// 1 STILL PER TEMPAT (langkah 4): tempat + karakter + ilustrasi kunci di framing kamera tengah, strip atas-bawah ala referensi,
// chip label bagian. Dipakai untuk cek gaya, kontras, dan posisi tengah sebelum animatic.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ScreenStrip, ScreenVignette, ShotLayers} from './ShotLayers';
import {Cam} from './kit';
import {FLOOR_Y as F, Tone} from './theme';
import {Halo, LitCharacter, LitChild, LitFemale, Reflect} from './components/Lit';
import {Doctor} from './components/Doctor';
import {ChipPill} from './components/UI';
import {NameTag} from './components/SuamiProps';
import {
  CL, DH, FAM, HF, TONES, DiningChair, DiningTable, DoctorDesk, HideDoor, PatientChair, PlaceBathMirror, PlaceClinic, PlaceComplex,
  PlaceDarkBedroom, PlaceDollhouse, PlaceFamily, PlaceHallway, PlaceHouseFront, SinkFront,
} from './components/PlacesSuami';
import {HandsetNk} from './illustrations/nk/shared';
import {Counter, SmallLabel} from './illustrations/sp/ui';
import {BathDoor, HomeBed, Toilet, WorkBag} from './illustrations/sp/house';
import {DiagnosisBoard} from './illustrations/sp/medical';
import {FallingLabel, FrostZone, PhoneCardPMO, TrashBin, WarmZone} from './illustrations/sp/family';

type Still = {name: string; cam: Cam; tone: Tone; chip?: string; blur?: number; dim?: number; bg: (t: number, tone: Tone) => React.ReactNode; fg: (t: number, tone: Tone) => React.ReactNode; front?: (t: number, tone: Tone) => React.ReactNode};
export const STILLS: Still[] = [
  {name: 'hook1_kamar_gelap', cam: {x: 560, y: 900, s: 1.08}, tone: TONES.hkRoom, blur: 2,
    bg: (t, tone) => <PlaceDarkBedroom tone={tone} t={t} />,
    fg: (t) => (
      <g>
        <Halo x={560} y={950} rx={300} ry={300} color="#FF4FA8" op={0.25} />
        <LitCharacter id="s1" x={540} y={F} scale={0.95} pose="sitting_on_toilet_lid_with_phone" expression="hooked" noProps phoneColor="#FF4FA8" haloColor="#FF4FA8" />
        <g transform="translate(600,1020) rotate(8)"><HandsetNk t={t} w={84} h={158} badge={1} /></g>
      </g>
    )},
  {name: 'hook2_kompleks_malam', cam: {x: 540, y: 960, s: 0.78}, tone: TONES.hkStreet, blur: 0,
    bg: (t, tone) => <PlaceComplex tone={tone} t={t} lit={0.75} />,
    fg: () => <g />,
    front: () => <Counter x={540} y={600} label="SUAMI" value={1000} suffix="+" size={80} w={520} color="#FF7AC0" />},
  {name: 'hook3_lorong', cam: {x: 520, y: 920, s: 1.05}, tone: TONES.hkHall, blur: 1.5,
    bg: (t, tone) => <PlaceHallway tone={tone} t={t} />,
    fg: () => (
      <g>
        <LitFemale id="s3w" x={260} y={F} scale={0.9} pose="standing_still" expression="neutral" haloColor="#FFC98A" halo={0.5} />
        <LitCharacter id="s3m" x={700} y={F} scale={0.95} pose="hiding_behind_door" expression="shifty" haloColor="#FFC98A" />
      </g>
    ),
    front: (t, tone) => <g transform={`translate(640,${F})`}><HideDoor tone={tone} /></g>},
  {name: 'hook4_cermin_kamar_mandi', cam: {x: 540, y: 880, s: 1.1}, tone: TONES.hkBath, blur: 1.5,
    bg: (t, tone) => <PlaceBathMirror tone={tone} t={t} />,
    fg: () => <LitCharacter id="s4" x={540} y={F} scale={0.95} pose="peeling_off_badge" expression="guilty" propK={0.7} haloColor="#CFF4FF" />,
    front: (t, tone) => <g><g transform={`translate(540,${F})`}><SinkFront tone={tone} t={t} /></g><g transform="translate(560,1000) rotate(16)"><NameTag s={0.7} /></g></g>},
  {name: 'oneshot_potongan_rumah', cam: {x: 545, y: 860, s: 0.68}, tone: TONES.dhNavy, blur: 0,
    bg: (t, tone) => <PlaceDollhouse tone={tone} t={t} />,
    fg: (t, tone) => (
      <g>
        <g transform={`translate(${DH.toilet},${F})`}><Toilet t={t} tone={tone} s={0.6} /></g>
        <g transform={`translate(${DH.bed},${F})`}><HomeBed tone={tone} /></g>
        <LitCharacter id="s5m" x={220} y={F} scale={0.95} pose="locking_bathroom_door" expression="sneaky" phoneColor="#FF4FA8" haloColor="#DFF8FF" />
        <LitFemale id="s5w" x={780} y={F} scale={0.95} pose="reaching_out_hand" expression="hopeful" haloColor="#FFC870" />
        <g transform={`translate(${DH.doorX},${F})`}><BathDoor t={t} tone={tone} lock={1} glow={1} /></g>
        <g transform={`translate(${DH.bag + 40},${F})`}><WorkBag t={t} /></g>
      </g>
    ),
    front: (t, tone) => <g><g transform={`translate(${DH.doorX},${F})`}><BathDoor t={t} tone={tone} labelOnly labelK={1} /></g><SmallLabel x={DH.bag + 40} y={F - 190} text="TAS KERJA" size={26} /></g>},
  {name: 'bagian2_klinik', cam: {x: 600, y: 900, s: 0.95}, tone: TONES.clinic, chip: 'DI DUNIA MEDIS', blur: 1.5,
    bg: (t, tone) => <PlaceClinic tone={tone} t={t} />,
    fg: (t, tone) => (
      <g>
        <g transform="translate(300,800)"><DiagnosisBoard t={t} k={1} w={470} /></g>
        <Doctor x={600} y={F} scale={0.92} pose="pointing_board" />
        <g transform={`translate(980,${F})`}><PatientChair tone={tone} /></g>
        <LitCharacter id="s6" x={980} y={F} scale={0.9} pose="sitting_at_doctor_desk" expression="embarrassed" haloColor="#E6FFF6" />
      </g>
    ),
    front: (t, tone) => <g transform={`translate(800,${F + 10})`}><DoctorDesk tone={tone} w={300} /></g>},
  {name: 'bagian3_ruang_makan_keluarga', cam: {x: 260, y: 900, s: 0.92}, tone: TONES.famWarm, chip: 'KEPALA KELUARGA', blur: 1.5,
    bg: (t, tone) => <PlaceFamily tone={tone} t={t} />,
    fg: (t, tone) => (
      <g>
        <g transform="translate(-40,950)"><FrostZone t={t} k={1} w={420} h={600} /></g>
        <g transform="translate(470,950)"><WarmZone t={t} k={1} w={480} h={600} /></g>
        <g transform={`translate(-60,${F})`}><DiningChair tone={tone} /></g>
        <LitCharacter id="s7m" x={-60} y={F} scale={0.9} pose="frosty_at_dinner" expression="cold" haloColor="#BFE0FF" rimColor2="#9FD0FF" />
        <LitFemale id="s7w" x={380} y={F} scale={0.9} pose="hands_folded_front" expression="happy" haloColor="#FFC070" />
        <LitChild id="s7c" x={560} y={F} scale={0.9} pose="chatting_at_table" expression="happy" haloColor="#FFC070" />
      </g>
    ),
    front: (t, tone) => <g><g transform={`translate(${FAM.table + 30},${F + 20})`}><DiningTable tone={tone} w={720} t={t} /></g><g transform="translate(-175,1020)"><FallingLabel text="KEPALA KELUARGA" fall={0} size={20} /></g></g>},
  {name: 'cta_rumah_subuh', cam: {x: 620, y: 880, s: 0.82}, tone: TONES.ctaWarm, chip: 'PMO SAVIOR', blur: 0,
    bg: (t, tone) => <PlaceHouseFront tone={tone} t={t} lights={[1, 1, 0.6, 0]} dawn={0.4} />,
    fg: (t) => (
      <g>
        <g transform={`translate(${HF.bin},${F})`}><TrashBin t={t} lid={0.6} label={1} /></g>
        <LitCharacter id="s8" x={880} y={F} scale={0.9} pose="tossing_phone_in_trash" expression="determined" haloColor="#FFD27A" />
        <g transform="translate(620,560)"><PhoneCardPMO t={t} k={1} w={200} /></g>
      </g>
    )},
];
void CL;

export const PlaceStills: React.FC = () => {
  const f = useCurrentFrame();
  const S = STILLS[f];
  const t = 300 + f * 7;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <ShotLayers cam={S.cam} blur={S.blur ?? 1.5} dim={S.dim ?? 0.12} bg={S.bg(t, S.tone)}
        fg={<g><Reflect floor={F} op={0.2} depth={300}>{S.fg(t, S.tone)}</Reflect>{S.front?.(t, S.tone)}</g>} />
      <ScreenStrip />
      <ScreenVignette strength={0.5} />
      {S.chip && <ChipPill text={S.chip} />}
    </AbsoluteFill>
  );
};
export const PLACES = STILLS;
void SmallLabel;
