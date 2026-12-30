import {PhaseId} from './theme';
import {SHOTS, TOTAL} from './shots';
export type Phase = {id: PhaseId; mark: string; label: string; from: number; to: number; last?: boolean};
const s = (n: number) => SHOTS[n - 1].start;
/** jadwal badge: muncul di awal fase, bertahan sepanjang fase, keluar 6 frame terakhir */
export const PHASES: Phase[] = [
  {id: 'marah', mark: 'calm', label: 'JANGAN LANGSUNG MARAH', from: 0, to: s(4)}, {id: 'tubuh', mark: 'pulse', label: 'REAKSI TUBUH SUAMI', from: s(4), to: s(8)}, {id: 'segar', mark: 'eye', label: 'KENAPA ISTRI MASIH SEGAR', from: s(8), to: s(16)},
  {id: 'dekat', mark: 'molecule', label: 'HORMON KEDEKATAN', from: s(16), to: s(22)}, {id: 'kecil', mark: 'gift', label: 'HAL KECIL BUAT ISTRI', from: s(22), to: TOTAL, last: true},
];
export const phaseAt = (n: number): PhaseId => (PHASES.find((p) => SHOTS[n - 1].start < p.to) ?? PHASES[0]).id;
