// still per tempat/beat kunci (cek framing, cahaya, interaksi). Frame i = still ke-i. Kamera = camTransform sungguhan.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {BENCH_X, BLEACH_X, ConvexMirror, FLOOR, GATE_X, HYDRANT_L, LED_G, MIRROR_G, MinimalVignette, PlaceGang, PlaceJembatan, PlaceLapangan, PlacePom, RENO_X, SIGN_P, TONES, Tone} from './places/Places';
import {SilMan, WetReflect} from './components/Night';
import {FastLane, FieldHydrant, PinkFlood, RamScreen, SlidingPhone, WorkPile, WorryFire} from './illustrations/rjIll';
import {LaptopStand} from './components/RemajaProps';
import {LumenBrain} from './components/BrainModel';
import {TubeLed} from './components/TubeLed';
import {SubtitleView} from './components/Subtitle';
import {BatteryMascot} from './components/BatteryMascot';
import {CY} from './cameraTrack';
import {beatF, TOTAL_FRAMES} from './timeline';

const L = {a: {x: 0.35, y: -0.93}, b: {x: -0.4, y: -0.9}, c: {x: 0, y: -1}, d: {x: 0.5, y: -0.86}};
const At: React.FC<{x: number; y?: number; s?: number; children: React.ReactNode}> = ({x, y = FLOOR, s = 1, children}) => <g transform={`translate(${x},${y}) scale(${s})`}>{children}</g>;
type S = {n: string; beat: number; off?: number; cam: [number, number, number]; el: (t: number) => React.ReactNode};
const G = TONES.gang, P = TONES.lapangan, M = TONES.pom, J = TONES.jembatan;
export const MirrorScene: React.FC<{t: number; tone: Tone}> = ({t, tone}) => ( // pantulan: dia berdiri rapi, otaknya kelihatan normal
  <g transform={`translate(${MIRROR_G.x},${MIRROR_G.y})`}><ConvexMirror tone={tone} t={t}>
    <g transform="translate(12,190) scale(-0.35,0.35)"><SilMan id="mir" x={0} y={0} scale={1} pose="staring_into_convex_mirror" expression="neutral" noProps sil={0.02} light={{x: 0.3, y: -0.95}} blinkSeed={3} /></g>
    <g transform="translate(-40,36) scale(0.3)"><LumenBrain t={t} s={1} /></g>
  </ConvexMirror></g>
);
export const STILLS: S[] = [
  {n: '1_gang_oneshot_in', beat: 1, off: 60, cam: [540, 800, 1], el: (t) => <><PlaceGang tone={G[0]} t={t} /><MirrorScene t={t} tone={G[0]} /><At x={LED_G.x} y={LED_G.y} s={0.9}><TubeLed text="16" h={62} label="UMUR" /></At><WetReflect floor={FLOOR}><SilMan id="s1" x={580} y={FLOOR} scale={1.04} pose="holding_old_teen_photo" expression="torn_anxious" propK={0.35} light={L.a} blinkSeed={9} /></WetReflect></>},
  {n: '2_gang_oneshot_out', beat: 2, off: 100, cam: [540, 800, 1], el: (t) => <><PlaceGang tone={G[2]} t={t} /><MirrorScene t={t} tone={G[2]} /><At x={LED_G.x} y={LED_G.y} s={0.72}><TubeLed text="2025" h={62} label="TAHUN" /></At><WetReflect floor={FLOOR}><SilMan id="s2" x={580} y={FLOOR} scale={1.04} pose="staring_into_convex_mirror" expression="mirror_puzzled" propK={0.05} light={L.a} silCold="#A9CBFF" blinkSeed={9} /></WetReflect></>},
  {n: '3_lapangan_gerbang', beat: 3, cam: [GATE_X + 60, 830, 1], el: (t) => <><PlaceLapangan tone={P[0]} t={t} gate={0.55} lights={[1, 0.1, 0.1, 0.1, 0.1]} /><WetReflect floor={FLOOR}><SilMan id="s3" x={GATE_X - 50} y={FLOOR} scale={0.98} pose="pushing_school_gate_open" expression="determined" propK={0.5} noFurn light={L.d} blinkSeed={9} /></WetReflect></>},
  {n: '4_lapangan_otak_pfc', beat: 4, off: 14, cam: [560, 810, 1.06], el: (t) => <><PlaceLapangan tone={P[1]} t={t} /><WetReflect floor={FLOOR}><SilMan id="s4" x={540} y={FLOOR} scale={1.04} pose="balancing_brain_on_palm" expression="bright_curious" propK={1} light={L.a} blinkSeed={9} /></WetReflect></>},
  {n: '5_lapangan_renovasi', beat: 6, cam: [RENO_X + 20, 830, 1], el: (t) => <><PlaceLapangan tone={P[0]} t={t} /><WetReflect floor={FLOOR}><SilMan id="s5" x={RENO_X - 130} y={FLOOR} scale={1} pose="wearing_hardhat_holding_cone" expression="serious" propK={1} light={L.b} blinkSeed={9} /></WetReflect><At x={RENO_X - 330} y={FLOOR + 66}><SlidingPhone t={t} /></At></>},
  {n: '6_lapangan_hidran', beat: 8, off: 40, cam: [2080, 800, 1], el: (t) => <><PlaceLapangan tone={P[2]} t={t} /><At x={2100} y={FLOOR + 30}><PinkFlood t={t} k={0.8} w={470} /></At><At x={HYDRANT_L.x} y={HYDRANT_L.y}><FieldHydrant t={t} /></At><WetReflect floor={FLOOR}><SilMan id="s6" x={2100} y={FLOOR} scale={1} pose="gripping_spraying_hose" expression="overpowered" propK={1} light={L.a} silRim="#FF9CD0" blinkSeed={9} /></WetReflect></>},
  {n: '7_lapangan_tribun', beat: 11, cam: [BLEACH_X - 20, 860, 1.1], el: (t) => <><PlaceLapangan tone={P[3]} t={t} /><WetReflect floor={FLOOR}><SilMan id="s7" x={BLEACH_X} y={FLOOR} scale={1} pose="zoning_out_on_bleacher_call" expression="vacant_stare" noFurn light={L.a} blinkSeed={9} /></WetReflect></>},
  {n: '8_pom_peta', beat: 15, off: 60, cam: [360, 800, 1], el: (t) => <><PlacePom tone={M[1]} t={t} /><WetReflect floor={FLOOR}><SilMan id="s8" x={360} y={FLOOR} scale={1.04} pose="unfolding_map_pins_shifting" expression="bright_curious" propK={1.5} light={L.c} blinkSeed={9} /></WetReflect></>},
  {n: '9_pom_jalur', beat: 16, off: 40, cam: [540, 850, 1], el: (t) => <><PlacePom tone={M[0]} t={t} /><At x={600} y={FLOOR + 40} s={0.86}><FastLane t={t} /></At><WetReflect floor={FLOOR}><SilMan id="s8b" x={500} y={FLOOR + 26} scale={1.02} pose="legs_walking_on_their_own" expression="panicked" light={L.c} silRim="#7DFFD0" blinkSeed={9} /></WetReflect></>},
  {n: '10_pom_apar', beat: 18, off: 60, cam: [1080, 820, 1], el: (t) => <><PlacePom tone={M[2]} t={t} apar={false} /><At x={1262} y={FLOOR + 22}><WorryFire t={t} k={0.85} /></At><WetReflect floor={FLOOR}><SilMan id="s9" x={950} y={FLOOR + 6} scale={1} pose="spraying_fire_extinguisher" expression="sweaty_stressed" propK={1} light={L.d} blinkSeed={9} /></WetReflect></>},
  {n: '11_pom_harga', beat: 21, cam: [-210, 810, 1], el: (t) => <><PlacePom tone={M[0]} t={t} price={0.7} /><WetReflect floor={FLOOR}><SilMan id="s10" x={-370} y={FLOOR} scale={1} pose="staring_up_at_price_board" expression="jaw_drop" propK={0.6} light={L.d} silRim="#FF6A50" blinkSeed={9} /></WetReflect></>},
  {n: '12_pom_nozzle', beat: 22, off: 50, cam: [1690, 810, 1], el: (t) => <><PlacePom tone={M[3]} t={t} scr18={1} nozzleOut={3} /><WetReflect floor={FLOOR}><SilMan id="s11" x={1650} y={FLOOR + 6} scale={1} pose="choosing_highest_nozzle" expression="tempted" propK={1} light={L.c} silRim="#FF9CD0" blinkSeed={9} /></WetReflect></>},
  {n: '13_pom_savior', beat: 26, off: 40, cam: [SIGN_P.x, 790, 1.06], el: (t) => <><PlacePom tone={M[4]} t={t} sign={1} /><WetReflect floor={FLOOR}><SilMan id="s12" x={1230} y={FLOOR + 6} scale={0.96} pose="pointing_at_canopy_sign" expression="confident" light={L.c} blinkSeed={9} /></WetReflect></>},
  {n: '14_jembatan_kabut', beat: 29, cam: [560, 800, 1.05], el: (t) => <><PlaceJembatan tone={J[1]} t={t} mist={1} /><WetReflect floor={FLOOR}><SilMan id="s13" x={560} y={FLOOR} scale={1.04} pose="walking_into_fog" expression="dazed" propK={0.6} light={L.d} blinkSeed={9} /></WetReflect></>},
  {n: '15_jembatan_ram', beat: 32, off: 30, cam: [620, 800, 1], el: (t) => <><PlaceJembatan tone={J[3]} t={t} mist={0.7} /><At x={762} y={622} s={0.94}><RamScreen t={t} /></At><WetReflect floor={FLOOR}><SilMan id="s14" x={480} y={FLOOR} scale={1.04} pose="chasing_runaway_close_buttons" expression="annoyed_grit" light={L.d} blinkSeed={9} /></WetReflect></>},
  {n: '16_jembatan_revisi', beat: 33, off: 40, cam: [BENCH_X + 60, 900, 1.24], el: (t) => <><PlaceJembatan tone={J[0]} t={t} mist={0.6} /><At x={BENCH_X + 150}><LaptopStand t={t} mode="revisi" /></At><WetReflect floor={FLOOR}><SilMan id="s15" x={BENCH_X - 56} y={FLOOR} scale={1} pose="sitting_bench_laptop_revision" expression="focused" noFurn light={L.d} blinkSeed={9} /></WetReflect></>},
  {n: '17_jembatan_bubble', beat: 42, off: 6, cam: [2360, 760, 0.94], el: (t) => <><PlaceJembatan tone={J[0]} t={t} mist={1} /><WetReflect floor={FLOOR}><SilMan id="s16" x={2400} y={FLOOR} scale={1} pose="followed_by_thought_bubble" expression="lethargic" light={L.d} blinkSeed={9} /></WetReflect></>},
];
export const N_STILLS = STILLS.length;
export const PlaceStills: React.FC = () => {
  const s = STILLS[Math.min(N_STILLS - 1, useCurrentFrame())], f = beatF(s.beat, s.off ?? 16), [x, y, z] = s.cam;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}><g transform={`translate(540,${CY}) scale(${z}) translate(${-x},${-y})`}>{s.el(f)}</g></svg>
      <MinimalVignette /><SubtitleView f={f} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}><BatteryMascot f={f} total={TOTAL_FRAMES} cues={[]} /></svg>
    </AbsoluteFill>
  );
};

