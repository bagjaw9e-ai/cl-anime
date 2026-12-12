// Kamera 3D deterministik: posisi, target lookAt, FOV, roll di-set SETIAP render dari frame (tanpa useFrame).
import React from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {SIZE} from './outline';

// sy = geser proyeksi (px kanvas 1920): target tampil di y = 960 - sy. Default 115 → pusat zona fokus 3D (y 440-1250 ≈ 845).
export type Cam = {pos: [number, number, number]; target: [number, number, number]; fov: number; roll?: number; sy?: number};
export const FOCUS_SHIFT = 115;
const up = new THREE.Vector3();
export const CameraRig: React.FC<{cam: Cam}> = ({cam}) => {
  const {camera, size, gl} = useThree();
  const c = camera as THREE.PerspectiveCamera;
  c.position.set(...cam.pos);
  c.fov = cam.fov; c.near = 0.05; c.far = 400;
  c.aspect = size.width / size.height;
  // roll: putar vektor up di sekitar arah pandang
  const dir = new THREE.Vector3(...cam.target).sub(c.position).normalize();
  up.set(0, 1, 0).applyAxisAngle(dir, ((cam.roll ?? 0) * Math.PI) / 180);
  c.up.copy(up);
  c.lookAt(...cam.target);
  const sy = ((cam.sy ?? FOCUS_SHIFT) * size.height) / 1920;
  if (Math.abs(sy) > 0.01) c.setViewOffset(size.width, size.height, 0, sy, size.width, size.height); else c.clearViewOffset();
  c.updateProjectionMatrix();
  const dpr = gl.getPixelRatio();
  SIZE.set(size.width * dpr, size.height * dpr);
  return null;
};
