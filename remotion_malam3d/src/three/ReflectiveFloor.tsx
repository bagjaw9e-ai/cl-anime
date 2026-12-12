// Lantai MENGKILAP: MeshReflectorMaterial (drei) — memantulkan karakter, perabot & lampu (pudar + sedikit buram), dengan tekstur kayu/keramik.
import React from 'react';
import * as THREE from 'three';
import {MeshReflectorMaterial} from '@react-three/drei';

export const ReflectiveFloor: React.FC<{size: [number, number]; position?: [number, number, number]; map?: THREE.Texture; color?: string;
  mirror?: number; blur?: [number, number]; mixStrength?: number; roughness?: number; resolution?: number}> = ({size, position = [0, 0, 0], map, color = '#FFFFFF',
  mirror = 0.55, blur = [260, 80], mixStrength = 1.1, roughness = 0.75, resolution = 512}) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={position} receiveShadow>
    <planeGeometry args={size} />
    <MeshReflectorMaterial map={map} color={color} mirror={mirror} blur={blur} resolution={resolution} mixBlur={0.9} mixStrength={mixStrength}
      roughness={roughness} metalness={0.05} depthScale={0.4} minDepthThreshold={0.6} maxDepthThreshold={1.6} mixContrast={1.05} />
  </mesh>
);
