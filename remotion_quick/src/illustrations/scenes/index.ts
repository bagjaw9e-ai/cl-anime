import type {Scene} from '../../scenes';
import {SHOTS} from '../../shots';
import {SC1} from './a01_09';
import {SC2} from './b10_18';
import {SC3} from './c19_26';
const OWN: Record<number, Scene> = {...SC1, ...SC2, ...SC3}, N = Object.keys(OWN).length;
/** shot yang adegannya belum dibuat sementara memakai adegan contoh yang diputar ulang (supaya project baru langsung bisa dirender) */
export const SCENES: Record<number, Scene> = Object.fromEntries(SHOTS.map((s) => [s.n, OWN[s.n] ?? OWN[((s.n - 1) % N) + 1]]));
