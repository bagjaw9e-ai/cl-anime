import {PhaseId} from './theme';
import {SHOTS, TOTAL} from './shots';
export type Phase = {id: PhaseId; mark: string; label: string; from: number; to: number; last?: boolean};
const s = (n: number) => SHOTS[n - 1].start;
/** jadwal badge: muncul di awal fase, bertahan sepanjang fase, keluar 6 frame terakhir */
export const PHASES: Phase[] = [
  {id: 'lepas', mark: 'plug', label: 'LEPAS DARI PMO', from: 0, to: s(4)}, {id: 'ilmiah', mark: 'flask', label: 'METODE ILMIAH', from: s(4), to: s(6)},
  {id: 'langsung', mark: 'bubble', label: 'TANPA BASA-BASI', from: s(6), to: s(8)}, {id: 'bio', mark: 'tap', label: 'CEK LINK DI BIO', from: s(8), to: TOTAL, last: true},
];
export const phaseAt = (n: number): PhaseId => (PHASES.find((p) => SHOTS[n - 1].start < p.to) ?? PHASES[0]).id;
