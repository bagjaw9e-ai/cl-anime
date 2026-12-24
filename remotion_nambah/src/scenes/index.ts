// Urutan potongan adegan + transisi masuknya. Transisi besar hanya saat ganti fase/tempat.
import React from 'react';
import {B} from '../timeline';
import {SetProps} from './engine';
import {FaseA} from './faseA';
import {SetB3, SetB4, SetB8, SetB9} from './faseB';
import {SetC10, SetC11} from './faseC';
import {FaseD} from './faseD';
import {SetE16, SetE17, SetE18, SetE19, SetE21} from './faseE';

export type Tr = 'none' | 'flash' | 'dark' | 'burst' | 'blend' | 'cut' | 'rewind';
export type Seg = {id: string; a: number; C: React.FC<SetProps>; tr: Tr; big?: boolean};
export const SEGS: Seg[] = [
  {id: 'A', a: 0, C: FaseA, tr: 'none'}, {id: 'B3', a: B(3), C: SetB3, tr: 'flash', big: true}, {id: 'B4', a: B(4), C: SetB4, tr: 'cut'}, {id: 'B8', a: B(8), C: SetB8, tr: 'blend'}, {id: 'B9', a: B(9), C: SetB9, tr: 'cut'},
  {id: 'C10', a: B(10), C: SetC10, tr: 'dark', big: true}, {id: 'C11', a: B(11), C: SetC11, tr: 'blend'}, {id: 'D', a: B(15), C: FaseD, tr: 'burst', big: true},
  {id: 'E16', a: B(16), C: SetE16, tr: 'dark', big: true}, {id: 'E17', a: B(17), C: SetE17, tr: 'rewind'}, {id: 'E18', a: B(18), C: SetE18, tr: 'cut'}, {id: 'E19', a: B(19), C: SetE19, tr: 'blend'}, {id: 'E21', a: B(21), C: SetE21, tr: 'blend'},
];
export const segAt = (f: number) => { let i = 0; SEGS.forEach((s, n) => { if (f >= s.a) i = n; }); return i; };
