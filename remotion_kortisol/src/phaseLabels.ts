// TEKS FASE (ATAS TENGAH, y ±230-300): pill rounded gelap semi-transparan + border tipis warna aksen fase + ikon kecil di kiri teks,
// font tebal 40 px putih, slide dari atas saat ganti fase. TIDAK tampil di HOOK & ONE SHOT.
import {SECTION_F, TOTAL_FRAMES} from './timeline';

export type PhaseIcon = 'coin' | 'leaf' | 'magnet' | 'sign';
export type PhaseLabel = {n: number; text: string; accent: string; icon: PhaseIcon; from: number; to: number};
export const PHASE_LABELS: PhaseLabel[] = [
  {n: 1, text: 'FASE 1 · DOPAMIN PALSU', accent: '#B26BFF', icon: 'coin', from: SECTION_F.F1[0], to: SECTION_F.F1[1]},
  {n: 2, text: 'FASE 2 · MAGNESIUM', accent: '#4BE38A', icon: 'leaf', from: SECTION_F.F2[0], to: SECTION_F.F2[1]},
  {n: 3, text: 'FASE 3 · AMIGDALA NAGIH', accent: '#FF4B4B', icon: 'magnet', from: SECTION_F.F3[0], to: SECTION_F.F3[1]},
  {n: 4, text: 'FASE 4 · JALAN PINTAS', accent: '#FFC53D', icon: 'sign', from: SECTION_F.F4[0], to: TOTAL_FRAMES},
];
export const phaseLabelAt = (f: number) => PHASE_LABELS.find((p) => f >= p.from && f < p.to);
