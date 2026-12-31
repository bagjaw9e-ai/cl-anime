// Pose dasar bersama. Semua koordinat lokal tokoh (lihat Rig.tsx).
import {V3} from '../geo';
import {Pose} from './Rig';
// duduk di kursi setinggi h; dz = jarak tepi dudukan ke depan
export const sit = (h: number, o: Partial<Pose> & {foot?: number; knee?: number} = {}): Pose => ({root: [0, h - 0.015, 0], lean: [-3, 0, 0], lL: {to: [0.1, 0.075, o.foot ?? 0.3], pole: [o.knee ?? 0.1, 0.8, 1], yaw: 8}, lR: {to: [-0.1, 0.075, o.foot ?? 0.3], pole: [-(o.knee ?? 0.1), 0.8, 1], yaw: -8}, ...o});
// jongkok
export const crouch = (o: Partial<Pose> = {}): Pose => ({root: [0, 0.13, -0.05], lean: [14, 0, 0], lL: {to: [0.13, 0.075, 0.08], pole: [0.75, 0.5, 1], yaw: 24}, lR: {to: [-0.13, 0.075, 0.08], pole: [-0.75, 0.5, 1], yaw: -24}, ...o});
export const kneeHand = (side: 1 | -1, y = 0.36, z = 0.24): {to: V3; f: V3; n: V3; pose: 'relax'} => ({to: [side * 0.17, y, z - 0.05], f: [side * -0.15, -0.35, 1], n: [0, -1, -0.3], pose: 'relax'});
