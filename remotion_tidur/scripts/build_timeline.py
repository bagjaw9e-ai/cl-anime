"""57 beat storyboard -> data/beats.json (start = timestamp kata pertama beat) + chunk subtitle 3 kata (data/subs.json).
Chunk: dipotong di tanda baca / jeda > 0,18 dtk, maks 3 kata, hindari chunk 1 kata & akhir chunk di kata sambung."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(os.path.join(ROOT, 'data/words.json')))
BEATS = [  # (id, bagian, teks awal beat) — storyboard video "sebelum tidur" (49 beat)
 (1,'HOOK','Jangan pernah onani'),(2,'HOOK','dan nonton bokep'),(3,'HOOK','sebelum tidur,'),
 (4,'ONESHOT','walaupun setelah ejakulasi'),(5,'ONESHOT','tapi berakibat fatal'),
 (6,'F1','Di fase pertama'),(7,'F1','tubuh lo ngelepasin'),(8,'F1','yang bikin mata'),(9,'F1','dan tubuh rileks.'),
 (10,'F1','Masalahnya, rasa ngantuk'),(11,'F1','melainkan efek kelelahan'),(12,'F1','setelah otak dibanjiri'),
 (13,'F1','Otak mulai menganggap'),(14,'F1','lewat lonjakan dopamin'),(15,'F1','Akibatnya, reseptor dopamin'),
 (16,'F1','dan sistem saraf'),(17,'F1','Lama-kelamaan, lo malah'),(18,'F1','Meskipun kerusakan di'),(19,'F1','lo wajib dengerin'),
 (20,'F2','Di fase kedua, otak'),(21,'F2','dan jalan pintas'),(22,'F2','Saat stres, tubuh'),(23,'F2','yaitu jalur yang'),
 (24,'F2','Hormon kortisol dilepas'),(25,'F2','Kortisol ini membuat'),(26,'F2','jantung berdetak lebih'),(27,'F2','pikiran terus berputar,'),
 (28,'F2','dan otot sulit'),(29,'F2','Nah, saat onani'),(30,'F2','tapi mekanismenya bukan'),(31,'F2','Rangsangan seksual mengalihkan'),
 (32,'F2','Oksitosin yang keluar'),(33,'F2','dan menimbulkan rasa'),(34,'F2','tapi onani ini'),(35,'F2','sementara pemicu yang'),
 (36,'F2','Ini malah menancapkan'),(37,'F2','kalau sebelum tidur'),
 (38,'F3','Di fase terakhir,'),(39,'F3','Ketika nonton konten'),(40,'F3','Begitu ada konten'),(41,'F3','Setiap konten baru'),
 (42,'F3','Fenomena ini dikenal'),(43,'F3','Pencarian konten baru'),(44,'F3','sementara cahaya layar'),(45,'F3','Rasa rileks setelah'),
 (46,'F3','tetapi waktu tidur'),(47,'F3','Kurang tidur kemudian'),(48,'F3','dan malam berikutnya'),(49,'F3','dan menjadi pola'),
]
norm = lambda t: re.sub(r'[^\w]', '', t).lower()
NW = [norm(w['w']) for w in W]
k = 0; out = []
for bid, sec, txt in BEATS:
    q = [norm(x) for x in txt.split()]
    while NW[k:k + len(q)] != q: k += 1
    out.append({'id': bid, 'sec': sec, 'w0': k, 'start': 0.0 if bid == 1 else W[k]['s']}); k += len(q)
for i, b in enumerate(out):
    b['w1'] = out[i + 1]['w0'] if i + 1 < len(out) else len(W)
    b['text'] = ' '.join(w['w'] for w in W[b['w0']:b['w1']])
json.dump(out, open(os.path.join(ROOT, 'data/beats.json'), 'w'), ensure_ascii=False, indent=0)
# subtitle chunks (segmentasi optimal per frasa; batas beat juga jadi batas frasa)
STARTERS = {'tapi', 'padahal', 'makanya', 'ditambah', 'bahkan', 'walaupun', 'masalahnya', 'kalau','tapi','karena','dan','atau','jadi','buat','yang','bahkan','sampai','maka','bahwa','walaupun','dibanding','tanpa','tiap','cuma','sebagai','bukan','dari','ke','sama','di'}
ENDBAD = STARTERS | {'otak','fungsi','jalan','masa','human','brain','prefrontal','layar','dalam','pada','insting','sistem','pusat','lewat','per','makin','mulai','lagi','udah','punya','bisa','dia','lo','tahun','jurnal','paling'}
bstart = {b['w0'] for b in out}
phrases, cur = [], []
for i, w in enumerate(W):
    if i in bstart and cur: phrases.append(cur); cur = []
    cur.append(i)
    if re.search(r'[.,?!]$', w['w']) or i == len(W) - 1: phrases.append(cur); cur = []
subs = []
for ph in phrases:
    n = len(ph); best = [0.0] + [1e9] * n; prev = [0] * (n + 1)
    for j in range(1, n + 1):
        for L in (1, 2, 3):
            i0 = j - L
            if i0 < 0: continue
            c = {1: 3.0, 2: 0.5, 3: 0.0}[L]
            if j < n:
                nx, la = W[ph[j]], W[ph[j - 1]]
                if norm(nx['w']) in STARTERS: c -= 0.9
                if nx['s'] - la['e'] > 0.18: c -= 1.0
                if norm(la['w']) in ENDBAD: c += 2.0
            if best[i0] + c < best[j]: best[j] = best[i0] + c; prev[j] = i0
    seg, j = [], n
    while j > 0: seg.append(ph[prev[j]:j]); j = prev[j]
    subs += [{'words': s, 's': W[s[0]]['s'], 'e': W[s[-1]]['e']} for s in seg[::-1]]
# koreksi manual pasangan chunk berurutan: "a|b" -> jumlah kata chunk pertama yang baru
FIX = {}
txt = lambda c: ' '.join(W[i]['w'] for i in c['words'])
for i in range(len(subs) - 1):
    k = FIX.get(txt(subs[i]) + '|' + txt(subs[i + 1]))
    if k:
        ws_ = subs[i]['words'] + subs[i + 1]['words']
        subs[i] = {'words': ws_[:k], 's': W[ws_[0]]['s'], 'e': W[ws_[k - 1]]['e']}
        subs[i + 1] = {'words': ws_[k:], 's': W[ws_[k]]['s'], 'e': W[ws_[-1]]['e']}
# override manual: frasa (urutan kata persis) -> ukuran chunk baru
OVR = {'Meskipun kerusakan di otak bisa dibantu dipulihkan lewat konsep neuroplasticity lewat link di bio,': [2, 2, 3, 2, 1, 2, 2],
       'Ketika nonton konten bokep yang sama berulang kali,': [3, 3, 2],
       'sementara cahaya layar ikut menunda rasa kantuk.': [3, 2, 2],
       'Setiap konten baru memberi dorongan dopamin kecil yang membuat otak terus mencari.': [3, 2, 2, 3, 2]}
for ph, sizes in OVR.items():
    q = ph.split(); n = len(q)
    k0 = next(i for i in range(len(W)) if [w['w'] for w in W[i:i + n]] == q)
    idx = [j for j, c in enumerate(subs) if c['words'][0] >= k0 and c['words'][-1] < k0 + n]
    assert sum(len(subs[j]['words']) for j in idx) == n, ph
    assert sum(sizes) == n, ph
    new, p = [], k0
    for L in sizes: ws_ = list(range(p, p + L)); new.append({'words': ws_, 's': W[ws_[0]]['s'], 'e': W[ws_[-1]]['e']}); p += L
    subs[idx[0]:idx[-1] + 1] = new
json.dump(subs, open(os.path.join(ROOT, 'data/subs.json'), 'w'), ensure_ascii=False, indent=0)
print(len(out), 'beat,', len(subs), 'chunk; durasi VO', W[-1]['e'])
for b in out: print(f"{b['id']:2d} {b['sec']:7s} {b['start']:7.2f}  {b['text'][:70]}")
print(' | '.join(' '.join(W[i]['w'] for i in c['words']) for c in subs))
