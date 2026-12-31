// Mesh singkat: <T g={geo} c="#fff" /> ; ol = tebal garis tepi (hanya tokoh & pakaiannya).
import React from 'react';
import * as THREE from 'three';
import {hull, mat} from './mats';
import {G, rad, V3} from './geo';

export type TP = {g: THREE.BufferGeometry; c?: string; m?: THREE.Material; ol?: number; p?: V3; r?: V3; s?: V3 | number; cast?: boolean; recv?: boolean; ro?: number; children?: React.ReactNode; rough?: number; coat?: number; name?: string; hm?: THREE.Material};
export const T: React.FC<TP> = ({g: g0, c = '#ffffff', m, ol = 0, p, r, s, cast = true, recv = true, ro, children, rough, coat, hm}) => { const g = Array.isArray(s) && g0 === G.box() ? G.boxS(s) : g0; return (
  <group position={p} rotation={r ? [rad(r[0]), rad(r[1]), rad(r[2])] : undefined} scale={s as never}>
    <mesh geometry={g} material={m ?? mat(c, {rough, coat})} castShadow={cast} receiveShadow={recv} renderOrder={ro} />
    {ol > 0 ? <mesh geometry={g} material={hm ?? hull(ol)} renderOrder={ro} /> : null}
    {children}
  </group>
); };
export const Gr: React.FC<{p?: V3; r?: V3; s?: V3 | number; children?: React.ReactNode; visible?: boolean}> = ({p, r, s, children, visible}) => (
  <group position={p} rotation={r ? [rad(r[0]), rad(r[1]), rad(r[2])] : undefined} scale={s as never} visible={visible}>{children}</group>
);
