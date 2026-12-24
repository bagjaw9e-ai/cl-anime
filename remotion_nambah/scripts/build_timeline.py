"""21 kalimat storyboard -> data/beats.json (batas kalimat dari word-level Whisper) + chunk subtitle maks 3 kata (data/subs.json)
+ jadwal teks poin penting (data/keys.json). Chunk dipotong di tanda baca/jeda, hindari 1 kata & akhir di kata sambung."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(os.path.join(ROOT, 'data/words.json')))
PH = {1: 'A', 2: 'A', **{i: 'B' for i in range(3, 10)}, **{i: 'C' for i in range(10, 15)}, 15: 'D', **{i: 'E' for i in range(16, 22)}}
norm = lambda t: re.sub(r'[^\w]', '', t).lower()
vis = lambda i: len(W[i]['w'].replace('-', ' ').split())
beats, a = [], 0
for i, w in enumerate(W):
    if w['w'][-1] in '.?!':
        n = len(beats) + 1
        beats.append({'id': n, 'ph': PH[n], 'w0': a, 'w1': i + 1, 'start': 0.0 if n == 1 else W[a]['s'], 'text': ' '.join(x['w'] for x in W[a:i + 1])}); a = i + 1
assert len(beats) == 21 and a == len(W)
json.dump(beats, open(os.path.join(ROOT, 'data/beats.json'), 'w'), ensure_ascii=False, indent=0)

# ---------- chunk subtitle ----------
STARTERS = set('tapi padahal melainkan walaupun jadi yang bahkan untuk dari ke di dan atau maka karena kalau yaitu lalu saat setelah sebagai daripada dengan lewat akibat juga cuma malah bisa sebelum selama'.split())
ENDBAD = STARTERS | set('bukan tidak rasa hormon cara konsep paling terlalu sering banyak semakin link jalan ikut belum masih lebih seorang masa fase tubuh pola kemampuan kebiasaan gairah sempat ada hal lagi benar'.split()) - {'juga', 'lagi'}
bstart = {b['w0'] for b in beats}
phrases, cur = [], []
for i, w in enumerate(W):
    if i in bstart and cur: phrases.append(cur); cur = []
    cur.append(i)
    if re.search(r'[.,?!:]$', w['w']) or i == len(W) - 1: phrases.append(cur); cur = []
subs = []
for ph in phrases:
    n = len(ph); best = [0.0] + [1e9] * n; prev = [0] * (n + 1)
    for j in range(1, n + 1):
        for L in (1, 2, 3):
            i0 = j - L
            if i0 < 0: continue
            nv = sum(vis(ph[q]) for q in range(i0, j))
            if nv > 3: continue
            c = {1: 3.0, 2: 0.5, 3: 0.0}[nv]
            if j < n:
                nx, la = W[ph[j]], W[ph[j - 1]]
                if norm(nx['w']) in STARTERS: c -= 0.9
                if nx['s'] - la['e'] > 0.18: c -= 1.0
                if norm(la['w']) in ENDBAD: c += 2.0
            if best[i0] + c < best[j]: best[j] = best[i0] + c; prev[j] = i0
    seg, j = [], n
    while j > 0: seg.append(ph[prev[j]:j]); j = prev[j]
    subs += [{'words': s, 's': W[s[0]]['s'], 'e': W[s[-1]]['e']} for s in seg[::-1]]
OVR = {  # frasa -> ukuran chunk manual (batas chunk disamakan dengan awal teks poin penting, supaya tidak dobel)
 'melainkan di cara kerja otak.': [2, 3], 'tubuh pria sebenarnya masuk ke fase refrakter': [2, 3, 2], 'saat gairah fisik menurun.': [2, 2],
 'otaknya belum tentu ikut berhenti.': [1, 2, 2], 'lebih erat kaitannya dengan rasa ingin daripada rasa puas.': [2, 2, 2, 3], 'tapi pencariannya.': [1, 1],
 'yang paling dikenalnya yaitu PMO lagi.': [2, 2, 2], 'berubah jadi dua,': [2, 1], 'tapi juga psikologinya.': [1, 2], 'menganggap PMO sebagai jalan keluar.': [3, 2],
}
for phr, sizes in OVR.items():
    q = phr.split(); n = len(q); k0 = next(i for i in range(len(W)) if [w['w'] for w in W[i:i + n]] == q)
    idx = [j for j, c in enumerate(subs) if c['words'][0] >= k0 and c['words'][-1] < k0 + n]
    assert sum(len(subs[j]['words']) for j in idx) == n == sum(sizes), phr
    new, p = [], k0
    for L in sizes: ws = list(range(p, p + L)); assert sum(map(vis, ws)) <= 3, ws; new.append({'words': ws, 's': W[ws[0]]['s'], 'e': W[ws[-1]]['e']}); p += L
    subs[idx[0]:idx[-1] + 1] = new
assert all(sum(map(vis, c['words'])) <= 3 for c in subs) and sum(len(c['words']) for c in subs) == len(W)
json.dump(subs, open(os.path.join(ROOT, 'data/subs.json'), 'w'), ensure_ascii=False, indent=0)

# ---------- poin penting: (beat, teks, kata mulai, kata akhir, warna) → muncul di kata kunci, subtitle disembunyikan selama tampil ----------
K = [(1, 'NAMBAH LAGI', 'nambah', 'lagi?', 'oranye'), (2, 'CARA KERJA OTAK', 'cara', 'otak.', 'pink'), (3, 'FASE REFRAKTER', 'fase', 'refrakter', 'biru'),
     (4, 'OTAK BELUM BERHENTI', 'belum', 'berhenti.', 'merah'), (5, 'DOPAMIN', 'dopamin', 'berperan.', 'pink'), (6, 'RASA INGIN', 'rasa', 'ingin', 'oranye'),
     (9, 'PENCARIANNYA', 'pencariannya.', 'pencariannya.', 'biru'), (10, 'RASA BERSALAH', 'rasa', 'bersalah.', 'ungu'), (12, 'PMO LAGI', 'PMO', 'lagi.', 'merah'),
     (13, 'RONDE 3', 'dua,', 'tiga.', 'oranye'), (14, 'STRES BARU', 'stres#1', 'baru.', 'merah'), (15, 'LINK DI BIO', 'lewat#1', 'bio.', 'biru'),
     (16, 'PSIKOLOGI KENA', 'juga', 'psikologinya.', 'pink'), (18, 'JALAN KELUAR', 'jalan', 'keluar.', 'oranye'), (19, 'SEBELUM BERPIKIR', 'sebelum', 'berpikir.', 'merah'),
     (20, 'HINDARI PERASAAN', 'menghindari', 'sendiri.', 'ungu'), (21, 'RASA KOSONG', 'rasa', 'kosong', 'biru')]
keys = []
for bid, text, a, z, col in K:
    b = beats[bid - 1]; rng = range(b['w0'], b['w1'])
    nm, _, nth = a.partition('#'); hits = [i for i in rng if W[i]['w'].lower() == nm.lower()]; i0 = hits[int(nth or 0)]
    i1 = next(i for i in rng if i >= i0 and W[i]['w'].lower() == z.lower())
    nxt = W[i1 + 1]['s'] if i1 + 1 < len(W) else W[i1]['e'] + 1
    keys.append({'beat': bid, 'text': text, 's': W[i0]['s'], 'e': round(max(min(nxt, W[i1]['e'] + 0.35), W[i1]['e']), 3), 'color': col, 'count': bid == 13})
json.dump(keys, open(os.path.join(ROOT, 'data/keys.json'), 'w'), ensure_ascii=False, indent=0)
for b in beats: print(f"{b['id']:2d} {b['ph']} {b['start']:7.2f}  {b['text'][:64]}")
print(len(subs), 'chunk'); print(' | '.join(' '.join(W[i]['w'] for i in c['words']) for c in subs))
print([(k['text'], k['s'], k['e'], round(k['e'] - k['s'], 2)) for k in keys])
