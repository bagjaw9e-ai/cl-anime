// Jadwal SFX (dibuat scripts/sfx_cues_solusi.py, frame = kejadian animasi). Audio final sudah di-mix jadi public/mix_final.wav (scripts/mix_audio_solusi.py), bukan diputar per cue di Remotion.
import CUES from '../data/sfx_cues.json';
export type SfxCue = {frame: number; event: number; cls: string; file: string; note: string; missing?: string};
export const SFX_CUES = CUES.cues as SfxCue[];
