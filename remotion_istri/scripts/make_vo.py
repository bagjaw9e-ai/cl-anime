"""Suara per baris (L01..L34) lewat edge-tts + waktu kata dari WordBoundary → public/vo/Lxx.flac FLAC (48k mono) + public/vo/raw.json
Kalau public/vo/Lxx.mp3 dari user ada, baris itu dilewati (pakai scripts/align_user.py). python3 scripts/make_vo.py [L01 ...]"""
import asyncio, json, os, re, ssl, subprocess, sys
import edge_tts, edge_tts.communicate as ec
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); VO = os.path.join(ROOT, 'public/vo')
CA = '/root/.ccr/ca-bundle.crt'
if os.path.exists(CA): ec._SSL_CTX = ssl.create_default_context(cafile=CA)  # proxy sesi; verifikasi TLS tetap aktif
PROXY = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
# fk = skala formant (asetrate + atempo) supaya 4 suara dari satu penyanyi tetap terasa beda badan; pitch akhir ≈ brief
BASE = {'arga': ('id-ID-ArdiNeural', -6, 8, 1.0), 'bimo': ('id-ID-ArdiNeural', 5, 4, 1.06), 'dedi': ('id-ID-ArdiNeural', -11, 6, 0.92), 'nar': ('id-ID-ArdiNeural', 0, 8, 1.0), 'nisa': ('id-ID-GadisNeural', 0, -6, 1.0)}
RATE = {'L19': -4, 'L28': 2, 'L32': -2, 'L29': -6, 'L18': 2, 'L14': 8, 'L17': 8}  # arah suara: pelan & jujur mulai 35, lirih di 55-56, tegas di 22-31
def lines():
    s = open(os.path.join(ROOT, 'src/data/script.ts')).read(); L = {}
    for n, ln, who, tx in re.findall(r"S\((\d+), [\d.]+, '(L\d+)', '(\w+)', '((?:[^'\\]|\\.)*)'", s): L.setdefault(ln, [who, []])[1].append((int(n), tx))
    return L
async def one(ln, who, parts, sem):
    voice, hz, rate, fk = BASE[who]; rate = RATE.get(ln, rate); text = ' '.join(t for _, t in parts); say = text.replace('...', ', ').strip(' ,').replace('HP', 'hape').replace('saya cat!', 'saya catt!').replace('Savior', 'Seivier')  # ejaan ucapan; caption tetap naskah
    async with sem:
        for k in range(4):
            async def get():
                c = edge_tts.Communicate(say, voice, rate=f'{rate:+d}%', pitch=f'{hz:+d}Hz', boundary='WordBoundary', proxy=PROXY); audio = b''; wb = []
                async for ch in c.stream():
                    if ch['type'] == 'audio': audio += ch['data']
                    elif ch['type'] == 'WordBoundary': wb.append([ch['text'], round(ch['offset'] / 1e7, 3), round(ch['duration'] / 1e7, 3)])
                assert audio and wb; return audio, wb
            try: audio, wb = await asyncio.wait_for(get(), 22); break
            except Exception as e:
                if k == 3: raise
                await asyncio.sleep(2 * (k + 1))
    af = 'aresample=48000' + (f',asetrate={round(48000 * fk)},aresample=48000,atempo={1 / fk:.5f}' if fk != 1 else '')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'pipe:0', '-af', af, '-ac', '1', '-ar', '48000', os.path.join(VO, ln + '.flac')], input=audio, check=True)
    return ln, {'who': who, 'say': say, 'parts': parts, 'wb': wb}
async def main():
    L = lines(); pick = sys.argv[1:] or [k for k in L if not os.path.exists(os.path.join(VO, k + '.mp3'))]; sem = asyncio.Semaphore(6); p = os.path.join(VO, 'raw.json'); D = json.load(open(p)) if os.path.exists(p) else {}
    for job in asyncio.as_completed([one(k, L[k][0], L[k][1], sem) for k in pick]):
        ln, r = await job; D[ln] = r; json.dump(dict(sorted(D.items())), open(p, 'w'), ensure_ascii=False, indent=0)
    print(len(L), 'baris di naskah ·', len(pick), 'dibuat')
asyncio.run(main())
