// TEKS KIRI BAWAH gaya TRACKER CARD (x 80, y 1470-1570): kartu kaca semi-transparan + backdrop blur, bar aksen vertikal tebal di kiri
// (warna per fase), ikon kecil, teks monospace 34-40 px, 5 titik progres di bawah teks menyala sesuai nomor fase.
// Ganti fase: kartu lama flip vertikal, kartu baru muncul dari balik flip. TIDAK tampil di HOOK.
import {SECTION_F, TOTAL_FRAMES} from './timeline';

export type PhaseIcon = 'hourglass' | 'basketball' | 'flatline' | 'plug' | 'flag' | 'footprints';
export type PhaseCard = {n: number; text: string; accent: string; icon: PhaseIcon; from: number; to: number};
export const PHASE_CARDS: PhaseCard[] = [
  {n: 1, text: 'HARI 1–3 · WITHDRAWAL', accent: '#FF4B4B', icon: 'hourglass', from: SECTION_F.H13[0], to: SECTION_F.H13[1]},
  {n: 2, text: 'HARI 7 · TESTOSTERON', accent: '#FF9A2E', icon: 'basketball', from: SECTION_F.H7[0], to: SECTION_F.H7[1]},
  {n: 3, text: 'MINGGU 2 · FLATLINE', accent: '#2FD8C4', icon: 'flatline', from: SECTION_F.M2[0], to: SECTION_F.M2[1]},
  {n: 4, text: 'NEUROPLASTICITY · PMO SAVIOR', accent: '#FFB23F', icon: 'plug', from: SECTION_F.CTA[0], to: SECTION_F.CTA[1]},
  {n: 5, text: 'MINGGU 3–4 · KENDALI BALIK', accent: '#5BE37A', icon: 'flag', from: SECTION_F.M34[0], to: SECTION_F.M34[1]},
  {n: 6, text: '66 HARI · KEBIASAAN BARU', accent: '#FFD24A', icon: 'footprints', from: SECTION_F.H66[0], to: TOTAL_FRAMES},
];
export const phaseCardAt = (f: number) => PHASE_CARDS.find((p) => f >= p.from && f < p.to);
