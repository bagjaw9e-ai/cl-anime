"""50 beat storyboard -> data/beats.json (start = timestamp kata pertama beat) + chunk subtitle 3 kata (data/subs.json).
Chunk: dipotong di tanda baca / jeda > 0,18 dtk, maks 3 kata, hindari chunk 1 kata & akhir chunk di kata sambung."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(os.path.join(ROOT, 'data/words.json')))
BEATS = [  # (id, bagian, teks awal beat) — storyboard video "suami emosian" (50 beat)
 (1,'HOOK','Punya suami'),(2,'HOOK','dan emosian'),(3,'HOOK','akibat adiksi'),
 (4,'ONESHOT','Dan pernikahan'),
 (5,'A1','Faktor awal'),(6,'A1','ialah lumpuhnya'),(7,'A1','Kebiasaan mengonsumsi'),(8,'A1','menggerus kinerja'),(9,'A1','serta menimbulkan'),
 (10,'A1','yakni melemahnya'),(11,'A1','Sebaliknya, amigdala'),(12,'A1','malah menjadi'),(13,'A1','Wataknya pun'),(14,'A1','mudah tersulut,'),
 (15,'A1','sekaligus kerap'),(16,'A1','Sekadar ditegur'),(17,'A1','maupun diajak'),(18,'A1','ia spontan'),(19,'A1','sampai melempar'),
 (20,'A1','Ini belum'),
 (21,'A2','Alasan kedua,'),(22,'A2','akibat lonjakan'),(23,'A2','Karena reseptor'),(24,'A2','kebahagiaan normal'),(25,'A2','Otaknya kecanduan'),
 (26,'A2','hingga keintiman'),(27,'A2','Sikapnya berubah'),(28,'A2','dan selalu'),(29,'A2','Contoh nyatanya, saat'),(30,'A2','dia malah sibuk'),
 (31,'A2','mengurung diri'),(32,'A2','atau marah'),
 (33,'REHAB','Pernikahan bukan'),(34,'REHAB','untuk pria'),(35,'REHAB','Dengan konsep'),(36,'REHAB','memang bisa'),(37,'REHAB','sebelum terjadi'),
 (38,'A3','Di alasan ketiga'),(39,'A3','Dorongan insting'),(40,'A3','membuat nafsu'),(41,'A3','Dia tak'),(42,'A3','Sikapnya jadi'),(43,'A3','manipulatif,'),
 (44,'A3','dan sering'),(45,'A3','demi menyembunyikan'),(46,'A3','Contoh nyatanya, ponsel'),(47,'A3','hubungan intim'),(48,'A3','dan saat'),
 (49,'A3','dia malah memutar'),(50,'A3','seolah istrilah'),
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
OVR = {
 'Dan pernikahan seperti ini hanya menjadi': [2, 2, 2],
 'Kebiasaan mengonsumsi konten dewasa terus-menerus': [2, 2, 1],
 'yakni melemahnya area nalar sampai akal sehat selalu kalah.': [3, 2, 2, 2],
 'karena di fase kedua ada hal yang lebih ngeri': [2, 2, 3, 2],
 'pasangan tak lagi terasa berarti.': [3, 2],
 'adiksi PMO membuat pria menjadi mesin pemburu fantasi': [2, 3, 3],
 'Dia tak lagi melihat istri': [3, 2],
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
