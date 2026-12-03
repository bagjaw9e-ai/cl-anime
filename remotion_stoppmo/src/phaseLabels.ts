// LABEL BAGIAN (pengganti teks fase /style4 — gaya, ukuran, posisi SAMA: kiri bawah x 80, y ±1490-1555, pill gelap, slide dari kiri).
// Beat 6-7 (storyboard "BEAT 5-6") = RAHASIA DIBONGKAR, beat 8-10 (storyboard "BEAT 7-9") = STOP PMO · PMO SAVIOR. HOOK & ONE SHOT: tidak tampil.
import {SECTION_F} from './timeline';

export type PhaseLabel = {text: string; from: number; to: number};
export const PHASE_LABELS: PhaseLabel[] = [
  {text: 'RAHASIA DIBONGKAR', from: SECTION_F.S1[0], to: SECTION_F.S1[1]},
  {text: 'STOP PMO · PMO SAVIOR', from: SECTION_F.S2[0], to: SECTION_F.S2[1] + 30},
];
export const phaseAt = (f: number) => PHASE_LABELS.find((p) => f >= p.from && f < p.to);
