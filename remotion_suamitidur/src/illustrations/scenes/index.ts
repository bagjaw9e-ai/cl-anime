import type {Scene} from '../../scenes';
import {SC1} from './s01_10';
import {SC2} from './s11_20';
import {SC3} from './s21_29';
export const SCENES: Record<number, Scene> = {...SC1, ...SC2, ...SC3};
