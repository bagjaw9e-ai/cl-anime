import {PhaseId} from './theme';
import {SHOTS, TOTAL} from './shots';
export type Phase = {id: PhaseId; mark: string; label: string; from: number; to: number; last?: boolean};
const s = (n: number) => SHOTS[n - 1].start;
/** jadwal badge: muncul di awal fase, bertahan sepanjang fase, keluar 6 frame terakhir */
export const PHASES: Phase[] = [
  {id: 'intro', mark: 'cal', label: 'STOP PMO 30 HARI', from: 0, to: s(5)}, {id: 'w1', mark: '1', label: 'MINGGU PERTAMA', from: s(5), to: s(14)}, {id: 'w2', mark: '2', label: 'MINGGU KEDUA', from: s(14), to: s(29)},
  {id: 'w3', mark: '3', label: 'MINGGU KETIGA', from: s(29), to: s(39)}, {id: 'w4', mark: '4', label: 'MINGGU KEEMPAT', from: s(39), to: s(46)}, {id: 'after', mark: 'flag', label: 'SETELAH 30 HARI', from: s(46), to: TOTAL, last: true},
];
export const phaseAt = (n: number): PhaseId => (n < 5 ? 'intro' : n < 14 ? 'w1' : n < 29 ? 'w2' : n < 39 ? 'w3' : n < 46 ? 'w4' : 'after');
