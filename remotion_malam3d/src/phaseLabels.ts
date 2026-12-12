// TEKS FASE (ATAS TENGAH, y ±220-300) gaya MEDALI referensi: medali bulat emas berisi ikon fase + pill label ungu tua berbingkai emas.
// Ganti fase: medali flip 360° lalu label slide keluar dari belakang medali. TIDAK tampil di HOOK & ONE SHOT.
import {SECTION_F, TOTAL_FRAMES} from './timeline';

export type PhaseIcon = 'moonEye' | 'siren' | 'zz' | 'sunTired' | 'magnet' | 'reset';
export type PhaseLabel = {n: number; text: string; icon: PhaseIcon; from: number; to: number};
export const PHASE_LABELS: PhaseLabel[] = [
  {n: 1, text: 'FASE 1 · JEBAKAN INSOMNIA', icon: 'moonEye', from: SECTION_F.F1[0], to: SECTION_F.F1[1]},
  {n: 2, text: 'FASE 2 · MODE SIAGA', icon: 'siren', from: SECTION_F.F2[0], to: SECTION_F.F2[1]},
  {n: 3, text: 'FASE 3 · ILUSI NGANTUK', icon: 'zz', from: SECTION_F.F3[0], to: SECTION_F.F3[1]},
  {n: 4, text: 'FASE 4 · PAGI RONTOK', icon: 'sunTired', from: SECTION_F.F4[0], to: SECTION_F.F4[1]},
  {n: 5, text: 'FASE 5 · POLA AMIGDALA', icon: 'magnet', from: SECTION_F.F5[0], to: SECTION_F.F5[1]},
  {n: 6, text: 'FASE 6 · RESET OTAK', icon: 'reset', from: SECTION_F.F6[0], to: TOTAL_FRAMES},
];
export const phaseLabelAt = (f: number) => PHASE_LABELS.find((p) => f >= p.from && f < p.to);
