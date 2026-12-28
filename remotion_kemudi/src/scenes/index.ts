// Daftar segmen: 1 adegan per kalimat + transisi masuknya. flash/burst (ref-1), fade gelap (ref-1), blur dissolve & smear vertikal (ref-2), blend kamera, whip samping, potong.
import type React from 'react';
import {B} from '../timeline';
import {SetProps} from './engine';
import {SetA1, SetA2, SetA3} from './faseA';
import {SetB4, SetB5, SetB6, SetB7, SetB8} from './faseB';
import {SetC10, SetC11, SetC9} from './faseC';
import {SetD12, SetD13, SetD14, SetD15, SetD16, SetD17} from './faseD';
import {SetE18, SetE19, SetE20, SetE21, SetE22} from './faseE';
import {SetF23} from './faseF';
export type Trans = 'none' | 'cut' | 'flash' | 'burst' | 'dark' | 'defocus' | 'smear' | 'blend' | 'whip';
export type Seg = {id: string; a: number; tr: Trans; C: React.FC<SetProps>};
export const SEGS: Seg[] = [
  {id: 'A1', a: 0, tr: 'none', C: SetA1}, {id: 'A2', a: B(2), tr: 'whip', C: SetA2}, {id: 'A3', a: B(3), tr: 'blend', C: SetA3},
  {id: 'B4', a: B(4), tr: 'flash', C: SetB4}, {id: 'B5', a: B(5), tr: 'dark', C: SetB5}, {id: 'B6', a: B(6), tr: 'defocus', C: SetB6}, {id: 'B7', a: B(7), tr: 'blend', C: SetB7}, {id: 'B8', a: B(8), tr: 'cut', C: SetB8},
  {id: 'C9', a: B(9), tr: 'defocus', C: SetC9}, {id: 'C10', a: B(10), tr: 'whip', C: SetC10}, {id: 'C11', a: B(11), tr: 'blend', C: SetC11},
  {id: 'D12', a: B(12), tr: 'dark', C: SetD12}, {id: 'D13', a: B(13), tr: 'none', C: SetD13}, {id: 'D14', a: B(14), tr: 'cut', C: SetD14}, {id: 'D15', a: B(15), tr: 'defocus', C: SetD15}, {id: 'D16', a: B(16), tr: 'whip', C: SetD16}, {id: 'D17', a: B(17), tr: 'blend', C: SetD17},
  {id: 'E18', a: B(18), tr: 'smear', C: SetE18}, {id: 'E19', a: B(19), tr: 'flash', C: SetE19}, {id: 'E20', a: B(20), tr: 'blend', C: SetE20}, {id: 'E21', a: B(21), tr: 'whip', C: SetE21}, {id: 'E22', a: B(22), tr: 'defocus', C: SetE22},
  {id: 'F23', a: B(23), tr: 'burst', C: SetF23},
];
export const segAt = (f: number) => { let i = 0; SEGS.forEach((s, n) => { if (f >= s.a) i = n; }); return i; };
