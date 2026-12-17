// 1 still per tempat/beat kunci (cek: gelap tapi subjek tersorot, vignette sangat tipis, subjek tengah-atas medium-besar). Frame i = still ke-i.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FLOOR, MinimalVignette, PlaceBuntu, PlaceDermaga, PlacePasar, PlaceTaman, PlaceWarung, TONES, TABLE_W, SWING2, lampFlicker} from './places/Places';
import {SilMan, WetReflect} from './components/Night';
import {CottonCandyMachine, DopaminBucket, FutureSign, NationFolder, NeonQuestion, PinkDrops, PinkPuddle, Snail, ThoughtLights, TissueBox, BulbLoader} from './illustrations/dpIll';
import {LedCounter} from './components/LedCounter';
import {SpongeBrain} from './components/BrainIllustration';
import {CoffeeGlass} from './components/DopaminProps';
import {SubtitleView} from './components/Subtitle';
import {beatF} from './timeline';

export const N_STILLS = 8;
export const STILL_NAMES = ['1_oneshot_in', '2_oneshot_out', '3_f1_pasar', '4_f1_ember', '5_f2_dermaga', '6_f3_buntu', '7_f4_folder', '8_f4_ayunan'];
const Sub: React.FC<{beat: number; off?: number}> = ({beat, off = 20}) => <SubtitleView f={beatF(beat, off)} />;
const PINKC = '#FF4FA3';

export const PlaceStills: React.FC = () => {
  const i = useCurrentFrame();
  const t = 300 + i * 37;
  const W = (el: React.ReactNode) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>{el}</svg>;
  let world: React.ReactNode = null, beat = 1;
  const T = TABLE_W;
  if (i === 0) { // ONE SHOT IN (1A)
    beat = 1;
    world = W(<g>
      <PlaceWarung tone={TONES.warung[0]} t={t} />
      <g transform={`translate(${T.x0 + 150},${T.top}) scale(0.55)`}><LedCounter text="01:12" h={110} label="JAM NONTON" /></g>
      <WetReflect floor={FLOOR} op={0.3}><SilMan id="s0" x={420} y={FLOOR} scale={1.05} pose="holding_phone_low_under_table" expression="sneaky_peek" phoneColor={PINKC} light={{x: 0.3, y: -0.95}} /></WetReflect>
    </g>);
  } else if (i === 1) { // ONE SHOT OUT (1B)
    beat = 1;
    world = W(<g>
      <PlaceWarung tone={TONES.warung[3]} t={t} bulb={0.5} traffic={0} />
      <g transform={`translate(${T.x0 + 110},${T.top})`}><CoffeeGlass t={t} s={1.3} cold level={0.5} /></g>
      <g transform={`translate(${T.x0 + 290},${T.top}) scale(0.8)`}><TissueBox t={t} /></g>
      <WetReflect floor={FLOOR} op={0.3}><SilMan id="s1" x={420} y={FLOOR} scale={1.05} pose="raising_hands_asking_what" expression="puzzled_what" light={{x: 0.3, y: -0.95}} silCold="#9CC4FF" /></WetReflect>
      <g transform="translate(420,330) scale(0.62)"><NeonQuestion t={t} /></g>
    </g>);
  } else if (i === 2) { // FASE 1 pasar (beat 2)
    beat = 2;
    world = W(<g>
      <PlacePasar tone={TONES.pasar[1]} t={t} lit={22} />
      <g transform={`translate(820,${FLOOR - 110}) scale(0.82)`}><CottonCandyMachine t={t} /></g>
      <WetReflect floor={FLOOR} op={0.3}><SilMan id="s2" x={420} y={FLOOR} scale={1.04} pose="grinning_guilty_pleasure" expression="guilty_grin" light={{x: -0.45, y: -0.9}} /></WetReflect>
    </g>);
  } else if (i === 3) { // FASE 1 ember dopamin (beat 4-5)
    beat = 4;
    world = W(<g>
      <PlacePasar tone={TONES.pasar[2]} t={t} lit={30} />
      <g transform={`translate(560,${FLOOR + 10})`}><PinkPuddle t={t} k={0.8} w={380} /></g>
      <g transform="translate(860,980) scale(0.5)"><LedCounter text="MAX" h={110} label="DOPAMIN" /></g>
      <WetReflect floor={FLOOR} op={0.3}><SilMan id="s3" x={520} y={FLOOR} scale={0.92} pose="standing_under_dripping_bucket" expression="drenched_bliss" light={{x: -0.3, y: -0.95}} silRim="#FFB0DA" /></WetReflect>
      <g transform="translate(520,440) scale(0.42)"><SpongeBrain t={t} wet={0.8} drip={0.8} /></g>
      <g transform="translate(410,250) scale(0.45)"><DopaminBucket t={t} tilt={0.8} pour={1} len={330} /></g>
    </g>);
  } else if (i === 4) { // FASE 2 dermaga (beat 9)
    beat = 9;
    world = W(<g>
      <PlaceDermaga tone={TONES.dermaga[2]} t={t} lamp={0.55} mist={1} />
      <WetReflect floor={FLOOR} op={0.3}><SilMan id="s4" x={500} y={FLOOR} scale={1.0} pose="holding_head_heavy" expression="heavy_limp" light={{x: 0.6, y: -0.8}} /></WetReflect>
      <g transform="translate(500,380) scale(0.42)"><SpongeBrain t={t} wet={1} droop={1} drip={1} /></g>
      <g transform="translate(500,250) scale(0.7)"><ThoughtLights t={t} brk={0.6} /></g>
    </g>);
  } else if (i === 5) { // FASE 3 jalan buntu (beat 11/14)
    beat = 14;
    world = W(<g>
      <PlaceBuntu tone={TONES.buntu[0]} t={t} lamp={lampFlicker(t)} />
      <g transform={`translate(860,${FLOOR})`}><FutureSign t={t} /></g>
      <g transform={`translate(260,${FLOOR + 40}) scale(0.7)`}><Snail t={t} /></g>
      <WetReflect floor={FLOOR} op={0.3}><SilMan id="s5" x={540} y={FLOOR} scale={1.04} pose="scratching_head_slow" expression="slow_loading" light={{x: -0.4, y: -0.9}} /></WetReflect>
      <g transform="translate(560,330) scale(0.62)"><BulbLoader t={t} /></g>
    </g>);
  } else if (i === 6) { // FASE 4 folder (beat 16)
    beat = 16;
    world = W(<g>
      <PlaceTaman tone={TONES.taman[1]} t={t} />
      <WetReflect floor={FLOOR} op={0.3}><SilMan id="s6" x={430} y={FLOOR} scale={1.02} pose="scrolling_folders_under_streetlight" expression="hooked" phoneColor="#E04CFF" light={{x: -0.7, y: -0.7}} /></WetReflect>
      <g transform="translate(790,470) scale(0.62)"><NationFolder label="KOREA" t={t} /></g>
      <g transform="translate(860,700) scale(0.62)"><NationFolder label="JEPANG" t={t} /></g>
      <g transform="translate(770,920) scale(0.62)"><NationFolder label="AMERIKA" t={t} /></g>
    </g>);
  } else { // FASE 4 ayunan (beat 19)
    beat = 19;
    world = W(<g>
      <PlaceTaman tone={TONES.taman[3]} t={t} swing2={1} />
      <WetReflect floor={FLOOR} op={0.3}><SilMan id="s7" x={540} y={FLOOR} scale={1.0} pose="sitting_on_swing_daydreaming" expression="far_gaze" light={{x: -0.7, y: -0.7}} /></WetReflect>
      <g transform="translate(540,540) scale(1.7)"><PinkDrops t={t} n={8} fallH={300} /></g>
    </g>);
  }
  void SWING2;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {world}
      <MinimalVignette />
      <Sub beat={beat} />
    </AbsoluteFill>
  );
};
