// cek data overlay per frame: subtitle (maks 3 kata, tanpa tanda baca, sensor, tidak dobel dengan poin penting), kostum, baterai, zoom-in = ganti tone/kontras
import {KEYS, chunkAt, cleanWord, keyAt} from '../src/subtitles';
import {TOTAL_FRAMES, VO_END_F, WORDS, B} from '../src/timeline';
import {CAM, camAt} from '../src/cameraTrack';
import {costume} from '../src/characterTrack';
let maxW = 0, dbl = 0, covered = 0, zin = 0; const bad: string[] = [], shown = new Set<number>(), same: string[] = [], shortK: string[] = [], RAW = /crot|onani|bokep|pornografi/i;
for (let f = 0; f < TOTAL_FRAMES; f++) { const c = chunkAt(Math.min(f, VO_END_F)), k = keyAt(f); if (c && k) dbl++; if (c) { const w = c.words.map((i) => cleanWord(WORDS[i].w)).join(' ').split(/\s+/); maxW = Math.max(maxW, w.length); c.words.forEach((i) => shown.add(i)); for (const x of w) if (!/^[\p{L}\p{N}*]+$/u.test(x) || RAW.test(x)) bad.push(x); } }
WORDS.forEach((w, i) => { if (!shown.has(i)) { const k = KEYS.find((q) => w.s >= q.s - 0.4 && w.s < q.e + 0.1); if (k) covered++; else bad.push('HILANG:' + w.w); } });
KEYS.forEach((k) => { if (RAW.test(k.text) || k.text.split(' ').length > 3) bad.push('KEY:' + k.text); });
for (const [id, tr] of Object.entries(CAM)) tr.keys.forEach((k, i) => { if (!i) return; const d = k.ease === 'lin' ? k.dur ?? 14 : Math.max(10, k.dur ?? 14), a = camAt(tr, k.f - 1), b = camAt(tr, k.f + d + 1); if ((k.dur ?? 14) < 10) shortK.push(id + i); if (b.cam.z > a.cam.z * 1.03) { zin++; if (JSON.stringify(a.p) === JSON.stringify(b.p)) same.push(id + i); } });
let wed = 0, home = 0, wrong = 0; for (let f = 0; f < TOTAL_FRAMES; f++) { const c = costume(f), w = c.m === 'beskap' && c.f === 'gown', h = c.m === 'hoodie' && c.f === 'dress'; if (w) wed++; if (h) home++; if (w !== f < B(4)) wrong++; }
const pct = (f: number) => Math.floor((f / (TOTAL_FRAMES - 1)) * 100 + 1e-6);
console.log(`subtitle maks ${maxW} kata | dobel ${dbl} f | kata ${WORDS.length}: subtitle ${shown.size}, lewat stiker ${covered} | bermasalah: ${[...new Set(bad)].join(', ') || '-'}`);
console.log('poin penting:', KEYS.map((k) => `${k.beat}:${k.text}`).join(' | '));
console.log(`baterai f0=${pct(0)}% f${TOTAL_FRAMES - 2}=${pct(TOTAL_FRAMES - 2)}% f${TOTAL_FRAMES - 1}=${pct(TOTAL_FRAMES - 1)}%`);
console.log(`kostum pengantin ${wed} f (kal. 1-3 saja), hoodie + dress kuning ${home} f, salah ${wrong} f`);
console.log(`zoom-in ${zin}x, tanpa ganti tone/kontras: ${same.join(',') || '-'}, gerak < 10 frame: ${shortK.join(',') || '-'}`);
