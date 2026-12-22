"""VO -> data/whisper_words.json [[start, end, word], ...] (faster-whisper small, word timestamps).
Pakai: python3 scripts/transcribe.py <dir_model_small>"""
import json, os, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, 'public/voiceover.m4a'), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'],
                     capture_output=True, check=True).stdout
audio = np.frombuffer(raw, np.float32)
m = WhisperModel(sys.argv[1], device='cpu', compute_type='int8')
prompt = ('Ini yang bakal terjadi pada otak kalau lo terbiasa onani dan nonton bokep sejak remaja. prefrontal cortex, pornografi, sistem reward, dopamin, sirkuit limbik, PMO, neuroplasticity, PMO Savior, brain fog, neurokimia, RAM otak, revisi, modul, IQ, coli.')
segs, _ = m.transcribe(audio, language='id', word_timestamps=True, initial_prompt=prompt, beam_size=5, vad_filter=False)
out = [[round(w.start, 3), round(w.end, 3), w.word] for s in segs for w in s.words]
json.dump(out, open(os.path.join(ROOT, 'data/whisper_words.json'), 'w'), ensure_ascii=False)
print(len(out), 'kata, akhir', out[-1][1])
