// 1 still per tempat (cek gelap tapi kontras, vignette minimalis, subjek tengah-atas ukuran medium-besar). Frame i = tempat ke-i.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FLOOR, MinimalVignette, PlaceApotek, PlaceHalte, PlaceJPO, PlaceKompleks, PlaceParkir, TONES, BILLBOARD, JPO_SCREEN, POLE_COUNTER, PORCH_CLOCK, APOTEK_GLASS_LED} from './places/Places';
import {SilMan, WetReflect} from './components/Night';
import {CheckScreen, CommentBubble, KidBike, LedYears, PasserbyShadow, PharmacyCross, ResearchPage, ScatteredToys, ScreenStack, SensorCard} from './illustrations/sbIll';
import {LedBox, LedMeter} from './components/Led';
import {SubtitleView} from './components/Subtitle';
import {beatF} from './timeline';

export const N_STILLS = 6;
const Sub: React.FC<{beat: number; off?: number}> = ({beat, off = 20}) => <SubtitleView f={beatF(beat, off)} />;

export const PlaceStills: React.FC = () => {
  const i = useCurrentFrame();
  const t = 300 + i * 37;
  const W = (el: React.ReactNode) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>{el}</svg>;
  let world: React.ReactNode = null, beat = 1;
  if (i === 0) { // ONE SHOT IN
    beat = 1;
    world = W(<g>
      <PlaceHalte tone={TONES.halte[1]} t={t} poster={<SensorCard w={220} h={320} t={t} seed={5} label="FILM" glow={0.6} />} />
      <g transform={`translate(0,${FLOOR + 110})`}><PasserbyShadow k={0.62} t={t} /></g>
      <WetReflect floor={FLOOR} op={0.3}><SilMan id="s0" x={560} y={FLOOR} scale={1.05} pose="turning_head_following_passerby" expression="curious" propK={0.75} light={{x: 0.3, y: -0.95}} /></WetReflect>
      <g transform="translate(560,400) scale(0.8)"><ScreenStack n={12} t={t} /></g>
      <g transform="translate(830,610) scale(0.55)"><LedBox text="0640" h={100} /></g>
    </g>);
  } else if (i === 1) { // ONE SHOT OUT
    beat = 2;
    world = W(<g>
      <PlaceHalte tone={TONES.halte[3]} t={t} sign={1} poster={<SensorCard w={220} h={320} t={t} seed={5} label="FILM" glow={0.6} />} />
      <WetReflect floor={FLOOR} op={0.3}><SilMan id="s1" x={560} y={FLOOR} scale={1.05} pose="reaching_hand_into_empty_air" expression="stunned_alone" light={{x: 0.3, y: -0.95}} silCold="#9CC4FF" /></WetReflect>
    </g>);
  } else if (i === 2) { // FASE 1
    beat = 3;
    world = W(<g>
      <PlaceParkir tone={TONES.parkir[0]} t={t} screen={<ResearchPage w={BILLBOARD.w} h={BILLBOARD.h} t={t} k={1} />} />
      <WetReflect floor={FLOOR} op={0.3}><SilMan id="s2" x={600} y={FLOOR} scale={0.98} pose="looking_up_at_billboard" expression="curious" light={{x: -0.1, y: -1}} silRim="#CFE2FF" /></WetReflect>
    </g>);
  } else if (i === 3) { // FASE 2
    beat = 14;
    world = W(<g>
      <PlaceJPO tone={TONES.jpo[0]} t={t} screenOn={1} screen={<CheckScreen w={JPO_SCREEN.w} h={JPO_SCREEN.h} t={t} g={0.35} />} />
      <g transform="translate(880,1010) scale(0.5)"><LedMeter value={0.9} t={t} /></g>
      <g transform="translate(220,980) scale(0.7)" opacity={0.85}><CommentBubble w={260} seed={3} angry /></g>
      <WetReflect floor={FLOOR} op={0.28}><SilMan id="s3" x={540} y={FLOOR} scale={1.0} pose="shrugging_whatever" expression="smirk_denial" light={{x: 0, y: -1}} /></WetReflect>
    </g>);
  } else if (i === 4) { // FASE 3
    beat = 19;
    world = W(<g>
      <PlaceKompleks tone={TONES.kompleks[0]} t={t} off={2}>
        <g transform={`translate(${POLE_COUNTER.x},${POLE_COUNTER.y}) scale(0.5)`}><LedBox text="02" h={100} /></g>
        <g transform={`translate(${PORCH_CLOCK.x},${PORCH_CLOCK.y}) scale(0.4)`}><LedBox text="21:00" h={100} /></g>
        <g transform="translate(800,1196) scale(1.0)"><KidBike fallen={1} /></g>
        <g transform="translate(640,1206) scale(0.7)"><ScatteredToys t={t} /></g>
      </PlaceKompleks>
      <WetReflect floor={FLOOR} op={0.28}><SilMan id="s4" x={430} y={FLOOR} scale={1.0} pose="standing_at_gate_yelling" expression="yelling_furious" light={{x: -0.7, y: -0.7}} /></WetReflect>
    </g>);
  } else { // FASE 4
    beat = 27;
    world = W(<g>
      <PlaceApotek tone={TONES.apotek[0]} t={t} cross={<PharmacyCross s={0.8} t={t} blink={0} />} />
      <g transform={`translate(${APOTEK_GLASS_LED.x},${APOTEK_GLASS_LED.y}) scale(0.6)`}><LedYears v={20} /></g>
      <WetReflect floor={FLOOR} op={0.3}><SilMan id="s5" x={520} y={FLOOR} scale={1.04} pose="standing_hesitant_at_pharmacy_door" expression="ashamed_worried" light={{x: 0.4, y: -0.9}} silRim="#BFFFD8" /></WetReflect>
    </g>);
  }
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {world}
      <MinimalVignette />
      <Sub beat={beat} />
    </AbsoluteFill>
  );
};
