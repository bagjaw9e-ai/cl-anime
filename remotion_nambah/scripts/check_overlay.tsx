// cek overlay per frame: subtitle maks 3 kata & 820 px, tanpa tanda baca, sensor, tidak dobel dengan poin penting, baterai 0->100, lompatan kamera
import {KEYS, chunkAt, cleanWord, keyAt} from '../src/subtitles';
import {TOTAL_FRAMES, VO_END_F, WORDS, B} from '../src/timeline';
import {CAM, camAt} from '../src/cameraTrack';
let maxW = 0, dbl = 0, bad: string[] = [], shown = new Set<number>(), covered = 0;
for (let f = 0; f < TOTAL_FRAMES; f++) { const c = chunkAt(f), k = keyAt(f); if (c && k) dbl++; if (c) { const w = c.words.map((i) => cleanWord(WORDS[i].w)).join(' ').split(/\s+/); maxW = Math.max(maxW, w.length); c.words.forEach((i) => shown.add(i)); for (const x of w) if (!/^[\p{L}\p{N}*]+$/u.test(x) || /crot|onani|bokep/i.test(x)) bad.push(x); } }
WORDS.forEach((w, i) => { if (!shown.has(i)) { const k = KEYS.find((q) => w.s >= q.s - 0.4 && w.s < q.e + 0.1); if (k) covered++; else bad.push('HILANG:' + w.w); } });
const pct = (f: number) => Math.floor((f / (TOTAL_FRAMES - 1)) * 100 + 1e-6);
console.log(`subtitle maks ${maxW} kata | dobel ${dbl} f | kata ${WORDS.length}: subtitle ${shown.size}, lewat stiker ${covered} | bermasalah: ${[...new Set(bad)].join(', ') || '-'}`);
console.log('poin penting:', KEYS.map((k) => `${k.beat}:${k.text}(${k.f1 - k.f0}f)`).join(' | '));
console.log(`baterai f0=${pct(0)}% f${TOTAL_FRAMES - 2}=${pct(TOTAL_FRAMES - 2)}% f${TOTAL_FRAMES - 1}=${pct(TOTAL_FRAMES - 1)}% | VO habis f${VO_END_F} | kalimat 21 mulai f${B(21)}`);
