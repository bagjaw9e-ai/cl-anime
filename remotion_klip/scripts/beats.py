"""BPM, beat, downbeat & kick lagu -> src/beats.ts  (librosa, stem instrumental Demucs = drums+bass+other)
Temuan analisis (lihat preview/timing_summary.md):
- librosa.beat_track mengunci ~100 BPM tapi goyah (std IBI 51 ms) karena hi-hat 1/16 rapat.
- Autokorelasi onset terkuat di 0,8 dtk; baris reff berjarak 3,2 dtk (= 1 bar) -> 75,00 BPM, grid 1/16 = 0,2 dtk.
- Profil onset kick yang di-fold per bar: kick di fase 0,25 + 0,8k; semua awal section vokal & re-entry musik
  setelah break jatuh di fase 0,15-0,25 -> downbeat = OFFSET + 3,2k.
Pakai: python3 scripts/beats.py <inst.wav>"""
import sys, json, numpy as np, librosa, scipy.signal as ss
y, sr = librosa.load(sys.argv[1], sr=22050, mono=True)
DUR = len(y) / sr
hop = 110; fr = sr / hop
b, a = ss.butter(4, 120 / (sr / 2), 'low'); low = librosa.onset.onset_strength(y=ss.filtfilt(b, a, y), sr=sr, hop_length=hop)
env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
# tempo: grid search 74-76 BPM pada onset broadband
def sc(e, p, off):
    t = np.arange(off, DUR, p); f = np.round(t * fr).astype(int); f = f[f < len(e) - 3]
    return np.mean([e[max(0, i - 2):i + 3].max() for i in f])
bpm = max(((sc(env, 60 / bb, o), bb) for bb in np.arange(74, 76.01, 0.02) for o in np.arange(0, 0.8, 0.01)))[1]
P = 60 / bpm
# offset beat: kick (low band) di sekitar 0,15-0,35 (fase hasil analisis profil bar)
off = max(((sc(low, P, o), o) for o in np.arange(0.15, 0.351, 0.005)))[1]
beats = np.arange(off, DUR, P)
down = beats[0::4]
# kick: puncak low-band (untuk punch-in reff)
pk, _ = ss.find_peaks(low, height=np.percentile(low, 92), distance=int(0.3 * fr))
kicks = pk / fr
print(f'BPM {bpm:.2f}  beat {P:.4f}s  offset {off:.3f}s  {len(beats)} beat  {len(down)} downbeat  {len(kicks)} kick')
print('downbeat:', ' '.join(f'{x:.2f}' for x in down))
r = lambda a: [round(float(x), 3) for x in a]
ts = ['// AUTO-GENERATED oleh scripts/beats.py (librosa, stem instrumental Demucs). Waktu dalam detik.',
      f'// Tempo konstan {bpm:.2f} BPM (beat {P:.3f} dtk, 1 bar = 4 beat = {4 * P:.2f} dtk). Downbeat = beat ke-0,4,8,...',
      f'export const BPM = {bpm:.2f};', f'export const BEAT = {P:.4f};', f'export const BAR = {4 * P:.4f};', f'export const OFFSET = {off:.3f};',
      f'export const BEATS: number[] = {json.dumps(r(beats))};',
      f'export const DOWNBEATS: number[] = {json.dumps(r(down))};',
      f'export const KICKS: number[] = {json.dumps(r(kicks))};',
      'export const nearest = (arr: number[], t: number) => arr.reduce((b, x) => (Math.abs(x - t) < Math.abs(b - t) ? x : b), arr[0]);',
      '// detik sejak event terakhir (<= t); 1e9 bila belum ada',
      'export const sinceLast = (arr: number[], t: number) => { let v = 1e9; for (const x of arr) { if (x > t) break; v = t - x; } return v; };', '']
open('src/beats.ts', 'w').write('\n'.join(ts))
