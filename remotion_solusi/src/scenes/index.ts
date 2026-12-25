// Urutan potongan adegan + transisi masuknya. Transisi BESAR (flash / dark / burst) hanya saat ganti fase/tempat; di dalam fase pakai cut, blend, whip.
import React from 'react';
import {B} from '../timeline';
import {SetProps} from './engine';
import {SetA1, SetA2, SetA3} from './faseA';
import {SetB4, SetB5, SetB6} from './faseB';
import {SetC10, SetC11, SetC7, SetC8, SetC9} from './faseC';
import {SetD12, SetD13, SetD15, SetD16} from './faseD';
import {SetE18, SetE20, SetE21, SetE22, SetE23} from './faseE';
import {SetF24, SetF25, SetF26} from './faseF';
export type Tr = 'none' | 'flash' | 'dark' | 'burst' | 'blend' | 'cut' | 'whip';
export type Seg = {id: string; a: number; C: React.FC<SetProps>; tr: Tr; big?: boolean};
export const SEGS: Seg[] = [
  {id: 'A1', a: 0, C: SetA1, tr: 'none'}, {id: 'A2', a: B(2), C: SetA2, tr: 'whip'}, {id: 'A3', a: B(3), C: SetA3, tr: 'blend'},
  {id: 'B4', a: B(4), C: SetB4, tr: 'flash', big: true}, {id: 'B5', a: B(5), C: SetB5, tr: 'cut'}, {id: 'B6', a: B(6), C: SetB6, tr: 'whip'},
  {id: 'C7', a: B(7), C: SetC7, tr: 'dark', big: true}, {id: 'C8', a: B(8), C: SetC8, tr: 'cut'}, {id: 'C9', a: B(9), C: SetC9, tr: 'blend'}, {id: 'C10', a: B(10), C: SetC10, tr: 'cut'}, {id: 'C11', a: B(11), C: SetC11, tr: 'whip'},
  {id: 'D12', a: B(12), C: SetD12, tr: 'flash', big: true}, {id: 'D13', a: B(13), C: SetD13, tr: 'whip'}, {id: 'D15', a: B(15), C: SetD15, tr: 'cut'}, {id: 'D16', a: B(16), C: SetD16, tr: 'blend'},
  {id: 'E18', a: B(18), C: SetE18, tr: 'dark', big: true}, {id: 'E20', a: B(20), C: SetE20, tr: 'whip'}, {id: 'E21', a: B(21), C: SetE21, tr: 'blend'}, {id: 'E22', a: B(22), C: SetE22, tr: 'cut'}, {id: 'E23', a: B(23), C: SetE23, tr: 'blend'},
  {id: 'F24', a: B(24), C: SetF24, tr: 'burst', big: true}, {id: 'F25', a: B(25), C: SetF25, tr: 'whip'}, {id: 'F26', a: B(26), C: SetF26, tr: 'blend'},
];
export const segAt = (f: number) => { let i = 0; SEGS.forEach((s, n) => { if (f >= s.a) i = n; }); return i; };
