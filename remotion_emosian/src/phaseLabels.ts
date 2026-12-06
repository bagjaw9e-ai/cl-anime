// TEKS FASE (kiri bawah x 80, y ±1490-1555, pill gelap semi-transparan, slide dari kiri saat ganti bagian). HOOK & ONE SHOT: tidak tampil.
import {SECTION_F} from './timeline';

export type PhaseLabel = {text: string; from: number; to: number};
export const PHASE_LABELS: PhaseLabel[] = [
  {text: 'ALASAN 1 · KONTROL DIRI LUMPUH', from: SECTION_F.A1[0], to: SECTION_F.A1[1]},
  {text: 'ALASAN 2 · DESENSITISASI DOPAMIN', from: SECTION_F.A2[0], to: SECTION_F.A2[1]},
  {text: 'BUKAN PANTI REHAB', from: SECTION_F.REHAB[0], to: SECTION_F.REHAB[1]},
  {text: 'ALASAN 3 · MANIPULASI & GASLIGHTING', from: SECTION_F.A3[0], to: SECTION_F.A3[1]},
];
export const phaseAt = (f: number) => PHASE_LABELS.find((p) => f >= p.from && f < p.to);
