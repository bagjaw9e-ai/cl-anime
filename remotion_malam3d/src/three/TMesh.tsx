// Mesh toon + outline inverted hull dalam satu komponen.
import React from 'react';
import * as THREE from 'three';
import {hullGeo, outlineMat} from './outline';
import {toon} from './toon';

type V3 = [number, number, number] | number;
export type TMeshProps = {
  geo: THREE.BufferGeometry; color?: string; mat?: THREE.Material; outline?: number; outlineColor?: string;
  position?: [number, number, number]; rotation?: [number, number, number]; scale?: V3;
  cast?: boolean; receive?: boolean; visible?: boolean; renderOrder?: number; children?: React.ReactNode;
  emissive?: string; emissiveIntensity?: number; opacity?: number;
};
export const TMesh: React.FC<TMeshProps> = ({geo, color = '#ffffff', mat, outline = 2, outlineColor = '#1A1226', position, rotation, scale,
  cast = true, receive = true, visible = true, renderOrder, children, emissive, emissiveIntensity, opacity}) => {
  const material = mat ?? toon(color, {emissive, emissiveIntensity, ...(opacity !== undefined && opacity < 1 ? {transparent: true, opacity} : {})});
  return (
    <group position={position} rotation={rotation} scale={scale as never} visible={visible}>
      <mesh geometry={geo} material={material} castShadow={cast} receiveShadow={receive} renderOrder={renderOrder} />
      {outline > 0 ? <mesh geometry={hullGeo(geo)} material={outlineMat(outline, outlineColor)} renderOrder={renderOrder} /> : null}
      {children}
    </group>
  );
};
export const deg = (d: number) => (d * Math.PI) / 180;
export const r3 = (x: number, y: number, z: number): [number, number, number] => [deg(x), deg(y), deg(z)];
