// Panggung netral untuk lembar karakter/aset: lantai krem mengkilap ringan, dinding lavender, cahaya senja hangat + hemisphere lavender + rim.
import React from 'react';
import * as THREE from 'three';
import {G} from './geo';
import {toon} from './toon';

export const StudioLights: React.FC<{shadowSize?: number}> = ({shadowSize = 1024}) => (
  <>
    <hemisphereLight args={['#D9CCF5', '#F1D9C6', 1.1]} />
    <ambientLight intensity={0.25} color={'#B8A9E8'} />
    <directionalLight position={[3.5, 6, 4.5]} intensity={2.2} color={'#FFE2C4'} castShadow
      shadow-mapSize-width={shadowSize} shadow-mapSize-height={shadowSize} shadow-camera-left={-4} shadow-camera-right={4}
      shadow-camera-top={4} shadow-camera-bottom={-4} shadow-camera-near={0.5} shadow-camera-far={20} shadow-bias={-0.0004} shadow-normalBias={0.025} shadow-radius={4} />
    <directionalLight position={[-3, 3, -4]} intensity={1.4} color={'#C9B8FF'} />
  </>
);
export const StudioRoom: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow geometry={G.plane()} scale={[30, 30, 1]} material={toon('#EFE2D3')} />
    <mesh position={[0, 4, -4]} receiveShadow geometry={G.plane()} scale={[30, 8, 1]} material={toon('#B9AEDB')} />
    <mesh position={[0, 0.15, -3.99]} geometry={G.plane()} scale={[30, 0.3, 1]} material={toon('#3B3358')} />
  </group>
);
export const bgColor = new THREE.Color('#CFC4EA');
