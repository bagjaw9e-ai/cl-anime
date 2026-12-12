// LEMBAR PROPS (langkah 5): 1 render per aset 3D di panggung netral lavender (frame = indeks aset).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Cam, CameraRig} from '../three/CameraRig';
import {PostFx} from '../three/PostFx';
import {BEDROOM_NIGHT} from '../three/environments/Bedroom';
import {withTone} from '../three/Tone';
import {G} from '../three/geo';
import {toon} from '../three/toon';
import {r3} from '../three/TMesh';
import {Book3D, CableSnap3D, ChainMachine3D, MilkGlass3D, Mousetrap3D, PhoneIntruder3D, ReasonBoard3D, TimelineBoard3D, TornCushion3D} from '../three/props/propsHookF1';
import {BlueBeam3D, BodyTempBoard3D, BrainRunner3D, CompareBeds3D, ExhaustDopamine3D, Handlebar3D, HeartDrum3D, HoloBed3D, HormoneButtons3D, MelatoninTap3D,
  naturalTex, ScreenPlane, SunMoonWheel3D, SympSwitch3D} from '../three/props/propsF2F3';
import {Amygdala3D, BigPhone3D, Bolt3D, BrainLounger3D, CrackFx3D, DenialSign3D, FogCloud3D, GoldWave3D, LinkChip3D, LoadingFace, plannerTex, ResetButton3D,
  ResetProgress3D, shortcutTex, sleepAppTex, ThoughtBubble3D} from '../three/props/propsF4F6';
import {Brain3D, Steam3D} from '../three/props/common';
import {Marker3D, Phone3D, Planner3D, Siren3D, TissueBox3D, WindKey3D} from '../three/props/HandProps';
import {DigitalClock} from '../three/environments/LivingRoom';
import {StandingFan} from '../three/environments/KosRoom';
import {Fridge} from '../three/environments/Kitchen';
import {Monitor} from '../three/environments/SleepLab';
import {DeskSet} from '../three/environments/Office';

type P = {label: string; cam: Cam; el: React.ReactNode; y?: number};
// kamera 3/4 depan-kanan: d = jarak, ty = tinggi target, tx = geser target x
const C = (d: number, ty = 0.5, tx = 0, fov = 32): Cam => ({pos: [tx + d * 0.55, ty + d * 0.42, d], target: [tx, ty, 0], fov, sy: 0});
const t = 1.3;
export const PROPS: P[] = [
  {label: '1 HP 18+ (blur+sensor)', cam: C(0.5, 0.2), y: 0.2, el: <Phone3D screen={'18+'} rotation={r3(-8, 15, 0)} scale={1.6} />},
  {label: '2 Kotak tisu dikepit', cam: C(0.85, 0.12), el: <TissueBox3D scale={1.3} rotation={r3(0, -20, 0)} />},
  {label: '4 Gelas susu hangat', cam: C(0.85, 0.22), el: <MilkGlass3D t={t} s={1.2} />},
  {label: '4 Buku disingkirkan', cam: C(0.75, 0.05), el: <Book3D r={r3(0, 25, 0)} s={1.3} />},
  {label: '4 Papan ALASAN + cap SALAH', cam: C(2.6, 0.75), y: 0.75, el: <ReasonBoard3D t={t} stamp={1} />},
  {label: '5 Jam digital 01.00→02.30', cam: C(1.4, 0.45), el: <DigitalClock p={[0, 0.45, 0]} txt={'02:30'} s={1.1} />},
  {label: '6 Perangkap tikus (terkokang)', cam: C(2.3, 0.1), el: <Mousetrap3D snap={0} r={r3(0, -20, 0)} />},
  {label: '6 Perangkap SNAP!', cam: C(2.3, 0.1), el: <Mousetrap3D snap={0.4} r={r3(0, -20, 0)} />},
  {label: '7 Mesin reaksi berantai', cam: C(2.6, 0.4), el: <ChainMachine3D k={0.5} />},
  {label: '8 Papan timeline KLIMAKS', cam: C(2.6, 0.95), el: <TimelineBoard3D t={t} />},
  {label: '9 Bantal sobek + kapuk + per', cam: C(1.6, 0.35), el: <TornCushion3D t={t} />},
  {label: '10 Uap hangat (di sofa)', cam: C(2.2, 0.5), el: <Steam3D t={t} n={6} height={0.9} spread={0.2} size={0.07} />},
  {label: '11 HP penyusup bertopeng', cam: C(1.5, 0.32, -0.05), el: <PhoneIntruder3D t={t} cut={0.2} s={1.2} r={r3(0, 15, 0)} />},
  {label: '11 Kabel lampu putus', cam: C(0.9, 0.3), y: 0.3, el: <CableSnap3D cut={0.6} />},
  {label: '12 Otak toon (reward nyala)', cam: C(2.0, 0.6), el: <Brain3D p={[0, 0.6, 0]} reward={1} r={r3(0, -30, 0)} />},
  {label: '14 Setang motor (gas)', cam: C(2.6, 0.6), el: <Handlebar3D twist={35} t={t} r={r3(0, -25, 0)} />},
  {label: '14 Knalpot + asap DOPAMIN', cam: C(3.0, 0.35, 0.8), y: 0.3, el: <ExhaustDopamine3D t={t} k={1} />},
  {label: '15 Jantung-drum + BPM', cam: C(3.0, 0.65, 0.2), el: <HeartDrum3D t={0.36} bpm={120} />},
  {label: '16 Saklar SIMPATIK', cam: C(1.7, 0.75), y: 0.75, el: <SympSwitch3D on={1} />},
  {label: '17 Sirene kuning di kepala', cam: C(1.0, 0.18), el: <Siren3D spin={40} scale={1.4} />},
  {label: '18 Papan suhu tubuh 23.00', cam: C(2.1, 0.8), y: 0.8, el: <BodyTempBoard3D cool={0.25} />},
  {label: '19 Keran MELATONIN', cam: C(2.0, 0.9), y: 1.1, el: <MelatoninTap3D t={t} flow={1} />},
  {label: '20 Sinar biru dari HP', cam: C(2.0, 0.55, 0.05), el: <group><Phone3D screen={'18+'} position={[-0.7, 0.3, 0]} rotation={r3(0, 60, 0)} scale={2.2} /><BlueBeam3D a={[-0.6, 0.32, 0]} b={[0.8, 0.75, 0]} /></group>},
  {label: '22 Tombol PROLAKTIN/OKSITOSIN', cam: C(2.6, 0.75), el: <HormoneButtons3D pa={0.8} pb={0.3} />},
  {label: '23 Kunci putar (punggung)', cam: C(1.1, 0.25), y: 0.1, el: <group rotation={r3(90, 0, 0)}><WindKey3D turn={30} scale={1.6} /></group>},
  {label: '24 Kasur hologram', cam: C(3.2, 0.5), el: <HoloBed3D t={t} r={r3(0, -30, 0)} />},
  {label: '25 Monitor NATURAL ✗', cam: C(2.4, 1.45), el: <Monitor p={[0, 0, 0]} r={r3(0, -15, 0)} screen={<ScreenPlane tex={naturalTex(1)} w={0.7} h={0.46} />} />},
  {label: '26 Kasur TELER vs BERKUALITAS', cam: C(3.4, 0.55), el: <CompareBeds3D t={t} stars={1} />},
  {label: '27 Otak lari maraton', cam: C(2.6, 0.6), el: <BrainRunner3D t={0.4} r={r3(0, -25, 0)} />},
  {label: '28 Roda jam matahari-bulan', cam: C(2.0, 0.95), y: 0.95, el: <SunMoonWheel3D angle={30} />},
  {label: '30 Baut copot + krek (siku)', cam: C(0.9, 0.25), el: <group><Bolt3D p={[0.1, 0.15, 0]} spin={40} s={1.6} /><CrackFx3D p={[-0.18, 0.3, 0]} k={0.5} s={0.8} /></group>},
  {label: '31 Kabut brain fog', cam: C(2.4, 0.55), el: <FogCloud3D p={[0, 0.55, 0]} t={t} />},
  {label: '31 Monitor kantor loading', cam: C(2.4, 1.0), el: <DeskSet p={[0, 0, 0]} chair={false} screen={<LoadingFace t={t} w={0.84} h={0.46} />} />},
  {label: '33 Aplikasi tidur SKOR 23', cam: C(2.0, 0.55), el: <BigPhone3D p={[0, 0.55, 0]} tex={sleepAppTex(23)} />},
  {label: '34 Papan DENIAL', cam: C(1.6, 0.4), el: <DenialSign3D swing={-10} />},
  {label: '35 Amigdala almond', cam: C(1.5, 0.45), el: <Amygdala3D p={[0, 0.45, 0]} t={t} />},
  {label: '36 Shortcut MODE TIDUR', cam: C(2.0, 0.55), el: <BigPhone3D p={[0, 0.55, 0]} tex={shortcutTex(3)} />},
  {label: '37 Gelembung pikiran 18+', cam: C(2.2, 0.5), el: <ThoughtBubble3D p={[0, 0.5, 0]} t={1.2} />},
  {label: '37 Kulkas menyala', cam: C(5.2, 1.0, -0.3), el: <Fridge p={[0, 0, 0]} r={r3(0, -20, 0)} open={0.85} practical={0.6} />},
  {label: '39 Tombol RESET raksasa', cam: C(2.6, 0.55), el: <ResetButton3D t={t} r={r3(0, -15, 0)} />},
  {label: '39 Chip LINK DI BIO', cam: C(1.8, 0.4), el: <LinkChip3D p={[0, 0.4, 0]} t={0.3} />},
  {label: '40 Gelombang emas + progres', cam: C(4.0, 0.5), el: <group><GoldWave3D k={0.45} maxR={2.5} /><ResetProgress3D p={[0, 0.9, 0]} k={0.6} s={1.3} /></group>},
  {label: '41 Otak santai kursi pantai', cam: C(2.4, 0.5), el: <BrainLounger3D t={t} sleepy={0.7} r={r3(0, -25, 0)} />},
  {label: '42 Agenda 23.00 WAJIB dicoret', cam: C(0.95, 0.3), y: 0.3, el: <group><Planner3D rotation={r3(-12, 0, 0)} scale={1.6} page={plannerTex(0.7)} /><Marker3D position={[0.36, -0.02, 0.14]} rotation={r3(0, 0, -50)} scale={1.4} /></group>},
  {label: '13 Kipas angin (kamar kos)', cam: C(3.0, 0.75), el: <StandingFan p={[0, 0, 0]} spin={40} />},
];
const TONE = withTone(BEDROOM_NIGHT, {grade: {bright: 0.0, contrast: 0.04, sat: 0}, tint: {amount: 0.02}, bloom: 0.35});
const BG = '#3F3570';
export const PropSheet: React.FC = () => {
  const f = useCurrentFrame();
  const pr = PROPS[f] ?? PROPS[0];
  return (
    <AbsoluteFill style={{background: BG}}>
      <ThreeCanvas width={480} height={480} shadows flat gl={{antialias: false, preserveDrawingBuffer: true}}>
        <color attach="background" args={[BG]} />
        <CameraRig cam={pr.cam} />
        {/* panggung malam: hemi lavender + key hangat + rim ungu (mirip kamar malam di video) */}
        <hemisphereLight args={['#C9BCF2', '#4A3D7A', 1.0]} />
        <ambientLight intensity={0.18} color={'#8C7FD0'} />
        <directionalLight position={[3.5, 6, 4.5]} intensity={1.9} color={'#FFE2C4'} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}
          shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} shadow-bias={-0.0004} shadow-normalBias={0.025} />
        <directionalLight position={[-3, 3, -4]} intensity={1.3} color={'#B9A2FF'} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow geometry={G.plane()} scale={[30, 30, 1]} material={toon('#7465AE')} />
        <group position={[0, pr.y ?? 0, 0]}>{pr.el}</group>
        <PostFx tone={TONE} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
