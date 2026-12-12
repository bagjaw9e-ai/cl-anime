import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {CameraRig} from './three/CameraRig';
import {StudioLights, StudioRoom} from './three/Studio';
import {ToonMan3D} from './three/character/ToonMan3D';

export const Smoke: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#CFC4EA'}}>
      <ThreeCanvas width={1080} height={1920} shadows flat gl={{antialias: true, preserveDrawingBuffer: true}}>
        <color attach="background" args={['#CFC4EA']} />
        <CameraRig cam={{pos: [0.6, 1.5, 4.2 - f * 0.01], target: [0, 1.05, 0], fov: 38}} />
        <StudioLights />
        <StudioRoom />
        <ToonMan3D pose={'rest'} expr={'normal'} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
