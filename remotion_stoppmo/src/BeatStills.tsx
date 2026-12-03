// cek framing: frame ke-i = still beat ke-(i+1) di 1/3 + 2/3 durasi beat (Freeze), skala 0.5
import React from 'react';
import {AbsoluteFill, Freeze, useCurrentFrame} from 'remotion';
import {Scene} from './Main';
import {BEATS} from './timeline';

export const BEAT_STILL_FRAMES = BEATS.flatMap((b) => [Math.round(b.f0 + (b.f1 - b.f0) * 0.3), Math.round(b.f0 + (b.f1 - b.f0) * 0.75)]);
export const BeatStills: React.FC = () => {
  const i = useCurrentFrame();
  const fr = BEAT_STILL_FRAMES[Math.min(i, BEAT_STILL_FRAMES.length - 1)];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <div style={{width: 1080, height: 1920, transform: 'scale(0.5)', transformOrigin: '0 0', position: 'absolute'}}>
        <Freeze frame={fr}><Scene /></Freeze>
      </div>
      <div style={{position: 'absolute', left: 6, top: 4, fontFamily: 'Poppins', fontWeight: 800, fontSize: 22, color: '#0F0', textShadow: '0 0 4px #000'}}>
        B{Math.floor(i / 2) + 1} f{fr}
      </div>
    </AbsoluteFill>
  );
};
