import type {Scene} from '../../scenes';
import {SC1} from './a01_09';
import {SC2} from './b10_18';
import {SC3} from './c19_26';
export const SCENES: Record<number, Scene> = {...SC1, ...SC2, ...SC3};
