// TEKS FASE (kiri bawah, x ±80, y ±1480-1560): pill gelap semi-transparan, slide dari kiri saat ganti fase. Tidak tampil di HOOK & ONE SHOT.
// Fase 1 = "Di fase pertama..." s/d "...apa yang akan terjadi di fase kedua." (beat 6-19), Fase 2 = beat 20-37, Fase 3 = beat 38-akhir.
import {SECTION_F} from './timeline';

export type PhaseLabel = {text: string; from: number; to: number};
export const PHASE_LABELS: PhaseLabel[] = [
  {text: 'FASE 1 · KETAGIHAN DOPAMIN', from: SECTION_F.F1[0], to: SECTION_F.F1[1]},
  {text: 'FASE 2 · KORTISOL & PELARIAN', from: SECTION_F.F2[0], to: SECTION_F.F2[1]},
  {text: 'FASE 3 · COOLIDGE EFFECT', from: SECTION_F.F3[0], to: SECTION_F.F3[1]},
];
export const phaseAt = (f: number) => PHASE_LABELS.find((p) => f >= p.from && f < p.to);
