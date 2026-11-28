// JADWAL SFX (dibuat scripts/sfx_cues_suami.py -> data/sfx_cues.json, frame = frame kejadian animasi di scene).
// anim = animasi/ilustrasi/gerakan karakter (20% volume VO) | trans = transisi + camera movement + kartu judul (15% volume VO).
// Mixing offline: scripts/mix_audio.py -> public/mix_final.wav (VO 100% + BGM 1% utuh + SFX, maks 3 barengan, limiter -1 dBFS).
import CUES from '../data/sfx_cues.json';
export type SfxCue = {frame: number; cls: 'anim' | 'trans'; file: string; note: string; dur: number | null};
export const SFX_CUES = (CUES as {cues: SfxCue[]}).cues;
