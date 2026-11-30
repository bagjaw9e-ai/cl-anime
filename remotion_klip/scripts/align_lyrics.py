"""Forced alignment lirik patokan (data/lyrics.txt) ke vokal hasil Demucs.
Metode: Whisper small (faster-whisper / CTranslate2) — encoder pada jendela audio <=30 dtk, lalu
model.align(): DTW atas cross-attention untuk TOKEN LIRIK YANG SUDAH DIKETAHUI (bukan transkripsi bebas).
Jendela per kelompok baris ditentukan dari anchor transkripsi kasar + peta energi vokal.
Output: data/words.json (kata, start, end, line, section) -> dipakai build_lyrics_ts.py.
Pakai: python3 scripts/align_lyrics.py <voc16.f32> <model_dir>"""
import sys, json, re, numpy as np
from faster_whisper import WhisperModel
from faster_whisper.tokenizer import Tokenizer
from faster_whisper.audio import pad_or_trim

SR = 16000
voc = np.fromfile(sys.argv[1], dtype=np.float32)
model = WhisperModel(sys.argv[2], device='cpu', compute_type='int8', cpu_threads=4)
tok = Tokenizer(model.hf_tokenizer, True, task='transcribe', language='id')

# --- lirik ---
lines, sec = [], None
for raw in open('data/lyrics.txt', encoding='utf8'):
    raw = raw.strip()
    if not raw: continue
    m = re.match(r'\[(\w+)\]', raw)
    if m: sec = m.group(1); continue
    lines.append(dict(sec=sec, text=raw))

# --- jendela (dtk) per kelompok baris: (idx baris awal, idx akhir inklusif, t0, t1) ---
WIN = [
    (0, 3, 0.0, 9.45), (4, 6, 9.3, 19.6), (7, 8, 19.4, 25.15),        # bait1
    (9, 12, 25.0, 38.5),                                              # reff1
    (13, 16, 38.3, 49.3), (17, 18, 48.4, 56.3), (19, 21, 56.0, 64.0), # bait2
    (22, 25, 63.8, 77.4),                                             # reff2
    (26, 27, 88.3, 97.25), (28, 29, 96.9, 102.65),                    # bridge
    (30, 33, 102.4, 115.29),                                          # reff3
]
assert WIN[-1][1] == len(lines) - 1

words = []
for a, b, t0, t1 in WIN:
    seg = voc[int(t0 * SR):int(t1 * SR)]
    nfr = len(seg) // 160  # 100 frame mel/dtk
    feat = model.feature_extractor(pad_or_trim(seg, 30 * SR))[:, :3000]
    enc = model.encode(feat)
    text = ' ' + ' '.join(l['text'] for l in lines[a:b + 1])
    tt = tok.encode(text)
    res = model.find_alignment(tok, [tt], enc, nfr, median_filter_width=7)[0]
    # gabung token-kata whisper -> kata lirik (split di spasi)
    li_words = []
    for li in range(a, b + 1):
        for w in lines[li]['text'].split():
            li_words.append((li, w))
    k = 0; buf = ''; st = None
    out = []
    for r in res:
        if not r['word'].strip(): continue
        if st is None: st = r['start']
        buf += r['word']
        target = li_words[k][1]
        if buf.strip() == target:
            out.append(dict(w=target, s=round(t0 + st, 3), e=round(t0 + r['end'], 3), line=li_words[k][0], p=round(float(r['probability']), 3)))
            k += 1; buf = ''; st = None
    assert k == len(li_words), (a, b, k, len(li_words), buf)
    for o in out: o['sec'] = lines[o['line']]['sec']
    words += out
    print(f'[{t0:6.2f}-{t1:6.2f}] ' + ' '.join(f"{o['w']}@{o['s']:.2f}" for o in out[:6]) + ' ...', flush=True)

# ---- PASS 2: jendela dengan konteks 2 kata sebelum/sesudah dari hasil pass 1 (mencegah kata pertama/terakhir
#      tiap kelompok 'menempel' ke batas jendela), lalu kata konteks dibuang ----
ONSET = {26: 88.6}  # bridge: setelah jeda instrumental, mulai sedikit sebelum onset vokal (88,9 dtk)
gidx = []  # (a,b) -> indeks kata
pos = 0
for a, b, t0, t1 in WIN:
    n = sum(len(lines[li]['text'].split()) for li in range(a, b + 1)); gidx.append((pos, pos + n)); pos += n
final = []
for g, (a, b, t0, t1) in enumerate(WIN):
    i0, i1 = gidx[g]
    pre = [] if g == 0 or a in ONSET else words[max(0, i0 - 2):i0]
    post = [] if g == len(WIN) - 1 or WIN[g + 1][0] in ONSET else words[i1:i1 + 2]
    T0 = ONSET.get(a, pre[0]['s'] - 0.15 if pre else 0.0)
    T1 = min(len(voc) / SR, post[-1]['e'] + 0.15) if post else (words[i1 - 1]['e'] + 0.4)
    T1 = min(T1, T0 + 29.5, len(voc) / SR)
    seg = voc[int(T0 * SR):int(T1 * SR)]
    feat = model.feature_extractor(pad_or_trim(seg, 30 * SR))[:, :3000]
    enc = model.encode(feat)
    allw = [w['w'] for w in pre] + [w['w'] for w in words[i0:i1]] + [w['w'] for w in post]
    res = model.find_alignment(tok, [tok.encode(' ' + ' '.join(allw))], enc, len(seg) // 160, median_filter_width=7)[0]
    k = 0; buf = ''; st = None; tim = []
    for r in res:
        if not r['word'].strip(): continue
        if st is None: st = r['start']
        buf += r['word']
        if buf.strip() == allw[k]:
            tim.append((T0 + st, T0 + r['end'], float(r['probability']))); k += 1; buf = ''; st = None
    assert k == len(allw), (g, k, len(allw))
    for j, w in enumerate(words[i0:i1]):
        s_, e_, p_ = tim[len(pre) + j]
        final.append(dict(w, s=round(s_, 3), e=round(e_, 3), p=round(p_, 3), s1=w['s']))
    print(f'pass2 [{T0:6.2f}-{T1:6.2f}] ' + ' '.join(f"{o['w']}@{o['s']:.2f}" for o in final[i0:i0 + 4]), flush=True)
words = final
json.dump(dict(lines=lines, words=words), open('data/words.json', 'w'), ensure_ascii=False, indent=0)
print(len(words), 'kata')
