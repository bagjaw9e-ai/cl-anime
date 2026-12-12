// Lembar karakter 3D: 1 frame = 1 panel (turnaround 4 sudut, ekspresi, 22 pose baru + props genggam + stand-in perabot abu-lavender).
// Render: npx remotion render src/index.ts CharSheet preview/tmp/sheet --sequence --image-format=png → dirangkai scripts/make_char_sheet.py
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {CameraRig, Cam} from './three/CameraRig';
import {StudioLights, StudioRoom} from './three/Studio';
import {ToonMan3D} from './three/character/ToonMan3D';
import {EXPRESSIONS} from './three/character/expressions';
import {G} from './three/geo';
import {TMesh, deg, r3} from './three/TMesh';
import {Marker3D, Phone3D, Planner3D, Siren3D, TissueBox3D, WindKey3D} from './three/props/HandProps';

export const PANEL_W = 540, PANEL_H = 720;
const SI = '#A79DC9', SI2 = '#8F84B8'; // warna stand-in perabot (netral)
const Block: React.FC<{p: [number, number, number]; s: [number, number, number]; c?: string; r?: [number, number, number]}> = ({p, s, c = SI, r}) => (
  <TMesh geo={G.rbox(0.06, 2)} color={c} outline={2} position={p} scale={s} rotation={r} />
);
const Bed = ({y = 0.42}: {y?: number}) => (<><Block p={[0, y / 2, -0.35]} s={[1.1, y, 2.3]} /><Block p={[0, y + 0.06, -1.25]} s={[0.7, 0.12, 0.35]} c={'#F1EEF8'} /></>);
const Seat = ({back = true}: {back?: boolean}) => (<><Block p={[0, 0.2, -0.05]} s={[1.3, 0.4, 0.7]} />{back ? <Block p={[0, 0.65, -0.42]} s={[1.3, 0.9, 0.2]} c={SI2} /> : null}</>);

type Panel = {label: string; pose: string; expr: string; cam?: Cam; rotY?: number; pos?: [number, number, number]; el?: React.ReactNode;
  rHand?: React.ReactNode; lHand?: React.ReactNode; head?: React.ReactNode; back?: React.ReactNode; messy?: boolean; sweat?: boolean; f?: number};
const FULL: Cam = {pos: [0.0, 1.35, 5.9], target: [0, 1.08, 0], fov: 30};
const FULL34: Cam = {pos: [2.4, 1.65, 5.2], target: [0, 1.02, 0], fov: 30};
const FACE: Cam = {pos: [0, 1.82, 2.7], target: [0, 1.72, 0], fov: 30};
const TOP: Cam = {pos: [2.6, 3.4, 3.2], target: [0, 0.6, -0.4], fov: 34};

export const PANELS: Panel[] = [
  {label: 'DEPAN', pose: 'rest', expr: 'normal', cam: FULL},
  {label: '3/4', pose: 'rest', expr: 'normal', cam: FULL, rotY: -38},
  {label: 'SAMPING', pose: 'rest', expr: 'normal', cam: FULL, rotY: -90},
  {label: 'BELAKANG', pose: 'rest', expr: 'normal', cam: FULL, rotY: 180},
  ...Object.keys(EXPRESSIONS).map((e) => ({label: e, pose: 'rest', expr: e, cam: FACE} as Panel)),
  {label: 'wagging_finger_at_mirror', pose: 'wagging_finger_at_mirror', expr: 'serious', cam: FULL,
    el: <Block p={[-0.2, 1.3, -1.0]} s={[1.4, 2.2, 0.08]} c={'#CFE9F5'} />},
  {label: 'tiptoeing_with_phone_and_tissue', pose: 'tiptoeing_with_phone_and_tissue', expr: 'sneaky', cam: FULL34, f: 10,
    rHand: <Phone3D position={[0, -0.06, 0.03]} rotation={r3(-60, 0, 0)} />, lHand: <TissueBox3D position={[0.0, -0.02, 0.06]} rotation={r3(0, 90, 0)} />},
  {label: 'lying_in_bed_phone_glow', pose: 'lying_in_bed_phone_glow', expr: 'hooked', cam: {pos: [3.0, 3.6, 2.4], target: [0, 0.6, -0.5], fov: 34}, pos: [0, -0.06, 0.2], el: <Bed />,
    rHand: <Phone3D position={[0.1, -0.08, 0]} rotation={r3(0, 0, 0)} />},
  {label: 'pushing_away_warm_milk', pose: 'pushing_away_warm_milk', expr: 'half', cam: TOP, pos: [0, -0.02, 0.2], el: <><Bed /><Block p={[-1.0, 0.3, -0.6]} s={[0.5, 0.6, 0.5]} c={SI2} /></>,
    lHand: <Phone3D position={[0, -0.06, 0.03]} rotation={r3(-70, 0, 0)} />},
  {label: 'staring_at_dark_tv_on_sofa', pose: 'staring_at_dark_tv_on_sofa', expr: 'wideTired', cam: FULL34, pos: [0, 0.07, 0], el: <Seat />},
  {label: 'stepping_into_mousetrap', pose: 'stepping_into_mousetrap', expr: 'starShock', cam: FULL34, el: <Block p={[0, 0.05, 0.6]} s={[0.5, 0.06, 0.8]} c={'#D9A866'} />},
  {label: 'stretching_relaxed_on_sofa', pose: 'stretching_relaxed_on_sofa', expr: 'satisfied', cam: FULL34, pos: [0, 0.07, 0], el: <Seat />},
  {label: 'sitting_on_kos_bed_wide_eyed', pose: 'sitting_on_kos_bed_wide_eyed', expr: 'hooked', cam: FULL34, pos: [0, 0.07, 0], el: <Seat back={false} />,
    rHand: <Phone3D position={[-0.06, -0.06, 0.03]} rotation={r3(-80, 0, 0)} />},
  {label: 'twisting_motorbike_throttle', pose: 'twisting_motorbike_throttle', expr: 'star', cam: FULL34,
    el: <TMesh geo={G.cyl(12)} color={'#3B3358'} outline={3} position={[0, 1.02, 0.52]} rotation={[0, 0, Math.PI / 2]} scale={[0.03, 0.7, 0.03]} />},
  {label: 'standing_alert_siren_on_head', pose: 'standing_alert_siren_on_head', expr: 'alert', cam: FULL34, head: <Siren3D spin={40} />},
  {label: 'collapsing_on_lab_bed', pose: 'collapsing_on_lab_bed', expr: 'half', cam: TOP, pos: [0, -0.1, 0.1], el: <Bed />},
  {label: 'winding_down_like_toy', pose: 'winding_down_like_toy', expr: 'spiral', cam: {pos: [-3.2, 1.9, -3.9], target: [0, 1.0, 0], fov: 30}, back: <WindKey3D turn={20} scale={1.4} />},
  {label: 'poking_hologram_bed', pose: 'poking_hologram_bed', expr: 'starShock', cam: FULL34, el: <Block p={[0, 0.25, 0.9]} s={[0.9, 0.5, 0.7]} c={'#8FF0F0'} />},
  {label: 'dragging_feet_into_office', pose: 'dragging_feet_into_office', expr: 'tired', cam: FULL34, messy: true},
  {label: 'joint_creaking_bolt_falling', pose: 'joint_creaking_bolt_falling', expr: 'sweaty', cam: FULL34, f: 6},
  {label: 'foggy_head_at_desk', pose: 'foggy_head_at_desk', expr: 'empty', cam: FULL34, pos: [0, 0.07, 0],
    el: <><Seat back={false} /><Block p={[0, 0.72, 0.62]} s={[1.3, 0.08, 0.6]} c={SI2} /></>},
  {label: 'leaning_on_cubicle_sleepy', pose: 'leaning_on_cubicle_sleepy', expr: 'tired', cam: FULL34, pos: [0.1, 0, 0], el: <Block p={[-0.42, 0.75, 0]} s={[0.08, 1.5, 1.4]} c={SI2} />},
  {label: 'covering_ears_denial', pose: 'covering_ears_denial', expr: 'annoyed', cam: FULL34, f: 4},
  {label: 'staring_into_fridge_midnight', pose: 'staring_into_fridge_midnight', expr: 'tempted', cam: FULL34, el: <Block p={[0.75, 1.0, 0.35]} s={[0.08, 2.0, 0.7]} c={'#E8EEF6'} r={r3(0, 30, 0)} />},
  {label: 'eyelids_springing_open', pose: 'eyelids_springing_open', expr: 'alert', cam: TOP, pos: [0, -0.1, 0.2], el: <Block p={[0, 0.2, -0.35]} s={[0.7, 0.4, 2.1]} c={'#B07A55'} />},
  {label: 'pressing_big_reset_button', pose: 'pressing_big_reset_button', expr: 'determined', cam: FULL34,
    el: <><TMesh geo={G.cyl(24)} color={'#3B2A5C'} outline={3} position={[0, 0.4, 0.62]} scale={[0.4, 0.8, 0.4]} /><TMesh geo={G.cyl(24)} color={'#FF3B5C'} outline={3} position={[0, 0.86, 0.62]} scale={[0.3, 0.12, 0.3]} /></>},
  {label: 'crossing_out_planner', pose: 'crossing_out_planner', expr: 'determined', cam: FULL34,
    lHand: <Planner3D position={[0.05, -0.04, 0.06]} rotation={r3(-70, 40, 0)} />, rHand: <Marker3D position={[0, -0.06, 0.02]} rotation={r3(-30, 0, 0)} />},
];

export const CharSheet: React.FC = () => {
  const f = useCurrentFrame();
  const P = PANELS[Math.min(f, PANELS.length - 1)];
  return (
    <AbsoluteFill style={{background: '#CFC4EA'}}>
      <ThreeCanvas width={PANEL_W} height={PANEL_H} shadows flat gl={{antialias: true, preserveDrawingBuffer: true}}>
        <color attach="background" args={['#CFC4EA']} />
        <CameraRig cam={P.cam ?? FULL} />
        <StudioLights />
        <StudioRoom />
        {P.el}
        <ToonMan3D pose={P.pose} expr={P.expr} frame={P.f ?? 20} position={P.pos} rotY={P.rotY ?? 0} rHand={P.rHand} lHand={P.lHand} head={P.head} back={P.back}
          messyHair={P.messy} sweat={P.sweat} blinkOff />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
export const _unused = deg;
