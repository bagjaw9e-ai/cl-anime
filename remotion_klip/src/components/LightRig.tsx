// Cahaya per shot kamera (latar/tempat tetap, cahaya berubah): glow berwarna dari arah sumber, crossfade bareng gerak kamera.
import React from 'react';
import {CamState, LIGHTS, LightName} from '../cameraTrack';

const Glow: React.FC<{name: LightName; op: number; blend: React.CSSProperties['mixBlendMode']; size?: string}> = ({name, op, blend, size = '80% 62%'}) => {
  const L = LIGHTS[name];
  if (op <= 0.001) return null;
  return <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: blend, opacity: op * L.k,
    background: `radial-gradient(ellipse ${size} at ${L.x * 100}% ${L.y * 100}%, ${L.c} 0%, ${L.c}55 38%, transparent 72%)`}} />;
};
export const LightRig: React.FC<{cam: CamState; strength?: number; blend?: React.CSSProperties['mixBlendMode']; size?: string}> = ({cam, strength = 1, blend = 'screen', size}) => (
  <>
    {cam.prevLight !== cam.light && <Glow name={cam.prevLight} op={(1 - cam.lk) * strength} blend={blend} size={size} />}
    <Glow name={cam.light} op={(cam.prevLight !== cam.light ? cam.lk : 1) * strength} blend={blend} size={size} />
  </>
);
