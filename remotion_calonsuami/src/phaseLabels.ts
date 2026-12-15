// TEKS FASE (ATAS TENGAH, y ±230-298) gaya CHIP LABEL TIER ala ref_2: kotak kecil warna di kiri berisi nomor fase (font tebal) + pill gelap
// semi-transparan rounded berisi judul fase (putih tebal 38 px). Ganti fase: chip slide turun + pop kecil. TIDAK tampil di ONE SHOT IN/OUT.
import {SECTION_F, TOTAL_FRAMES} from './timeline';

export type PhaseLabel = {n: string; text: string; box: string; from: number; to: number};
export const PHASE_LABELS: PhaseLabel[] = [
  {n: '1', text: 'HUBUNGAN INTIM RUSAK', box: '#FF6FA8', from: SECTION_F.F1[0], to: SECTION_F.F1[1]},
  {n: '2', text: 'EMPATI MATI & ABUSIVE', box: '#FF9A3C', from: SECTION_F.F2[0], to: SECTION_F.F2[1]},
  {n: '3', text: 'SULIT DIAJAK BICARA', box: '#2EC4B6', from: SECTION_F.F3[0], to: SECTION_F.F3[1]},
  {n: '!', text: 'UNTUK PARA ISTRI', box: '#FF3B3B', from: SECTION_F.END[0], to: TOTAL_FRAMES},
];
export const phaseLabelAt = (f: number) => PHASE_LABELS.find((p) => f >= p.from && f < p.to);
