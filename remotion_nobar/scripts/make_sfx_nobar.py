"""1 SFX baru (disetujui user) -> public/sfx/bilang_nggak.wav: suara istri bilang "enggak!" pendek & tegas (shot 25). Suara id-ID-GadisNeural (edge-tts), dipotong pas di kata,
48 kHz mono 16-bit, puncak -3 dBFS, sedikit gema kamar. pakai: python3 scripts/make_sfx_nobar.py"""
import asyncio, os, ssl, subprocess, tempfile
import numpy as np
from scipy.io import wavfile
import edge_tts, edge_tts.communicate as ec
SR = 48000; OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public/sfx/bilang_nggak.wav'); CA = '/root/.ccr/ca-bundle.crt'
if os.path.exists(CA): ec._SSL_CTX = ssl.create_default_context(cafile=CA)  # proxy sesi; verifikasi TLS tetap aktif
with tempfile.TemporaryDirectory() as d:
    asyncio.run(edge_tts.Communicate('Enggak!', 'id-ID-GadisNeural', proxy=os.environ.get('HTTPS_PROXY')).save(f'{d}/a.mp3'))
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{d}/a.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float)
e = np.sqrt(np.convolve(x ** 2, np.ones(480) / 480, 'same')); i = np.where(e > e.max() * .04)[0]; x = x[max(0, i[0] - 240):i[-1] + 960]
R = np.random.default_rng(25); ir = R.standard_normal(int(.09 * SR)) * np.exp(-np.arange(int(.09 * SR)) / SR / .018); ir /= np.sqrt((ir ** 2).sum()); y = np.r_[x, np.zeros(2400)]; y = y + .07 * np.convolve(y, ir)[:len(y)]
y[:96] *= np.linspace(0, 1, 96); y[-1920:] *= np.linspace(1, 0, 1920); y *= 10 ** (-3 / 20) / np.abs(y).max(); wavfile.write(OUT, SR, (y * 32767).astype(np.int16)); print(OUT, round(len(y) / SR, 2), 'dtk')
