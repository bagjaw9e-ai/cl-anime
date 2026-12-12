"""42 beat storyboard -> data/beats.json (start = timestamp kata pertama beat) + chunk subtitle 3 kata (data/subs.json).
Chunk: dipotong di tanda baca / jeda > 0,18 dtk, maks 3 kata, hindari chunk 1 kata & akhir chunk di kata sambung."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(os.path.join(ROOT, 'data/words.json')))
BEATS = [  # (id, bagian, teks awal beat) — storyboard video "onani malam 3D" (42 beat)
 (1,'HOOK','Jangan pernah'),(2,'HOOK','ngocok atau onani'),(3,'HOOK','di malam hari'),
 (4,'ONE','Apalagi alasan lo'),
 (5,'F1','Banyak orang ngelakuin'),(6,'F1','Tapi justru di'),(7,'F1','Ada satu reaksi'),(8,'F1','yang kejadian bahkan'),
 (9,'F1','Dan efeknya sering'),(10,'F1','Pertanyaannya kok bisa'),(11,'F1','malah diam-diam nyabotase'),(12,'F1','Jawabannya ada di'),
 (13,'F2','Begitu lo mulai'),(14,'F2','otak langsung ngegas'),(15,'F2','detak jantung naik'),(16,'F2','dan sistem saraf'),
 (17,'F2','alias tubuh lo'),(18,'F2','Padahal di jam-jam'),(19,'F2','dan ngelepas melatonin'),(20,'F2','yang makin ketahan'),
 (21,'F3','Setelah klimaks atau'),(22,'F3','tubuh lo emang'),(23,'F3','yang bikin lo mendadak'),(24,'F3','Tapi itu sebenarnya'),
 (25,'F3','dan tubuh lo tidak'),(26,'F3','Teler gara-gara lonjakan'),(27,'F3','karena otak lo baru'),(28,'F3','dan ritme sirkadiannya'),
 (29,'F4','Jangan heran kalau'),(30,'F4','tapi badan tetap'),(31,'F4','otak lemot atau'),(32,'F4','dan gampang capek'),
 (33,'F4','padahal ngerasa udah'),
 (34,'F5','Dan ada satu hal'),(35,'F5','yaitu otak amigdala'),(36,'F5','akan menganggap PMO'),(37,'F5','Akhirnya lo akan'),
 (38,'F5','dan susah merem'),
 (39,'F6','Walaupun sebenarnya lo'),(40,'F6','buat reset kerusakan'),(41,'F6','sebelum otak semakin'),(42,'F6','dan menganggap pornografi'),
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
ENDBAD = STARTERS | {'otak','fungsi','jalan','masa','human','brain','prefrontal','layar','dalam','pada','insting','sistem','kadar','hormon','garis','mimpi','hawa','sama','pusat','lewat','per','makin','mulai','lagi','udah','punya','bisa','dia','lo','tahun','jurnal','paling','blue','detak','saraf','mode','suhu','ritme','link','reset','tengah','alias','sebelum','sesuatu','kerja','cara','konsep','lonjakan','paparan','produksi','kegiatan','hormon','reaksi','kualitas','gampang','susah','cukup','pola','suatu'}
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
OVR = {
 'Dan ada satu hal lagi yang pecandu PMO sering denial,': [3, 2, 3, 2],
 'yaitu otak amigdala kita': [2, 2],
}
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
