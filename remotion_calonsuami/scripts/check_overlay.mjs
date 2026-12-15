// Dump data aturan video (tanpa render) untuk QA final: batas section + transisi, per frame: poin penting / subtitle (jumlah kata, teks) /
// teks fase, persen baterai, jumlah elemen kelihatan. Output JSON ke stdout. Dipakai scripts/check_final_kortisol.py.
import {build} from 'esbuild';
import {mkdtempSync, writeFileSync} from 'fs';
import {tmpdir} from 'os';
import path from 'path';
import {createRequire} from 'module';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dir = mkdtempSync(path.join(tmpdir(), 'ktqa-'));
const entry = path.join(dir, 'entry.ts');
const imp = (p) => JSON.stringify(path.join(root, p));
writeFileSync(entry, `
import {SECTIONS} from ${imp('src/Main')};
import {elVisible} from ${imp('src/scenes/engine')};
import {keyPointAt, chunkAt, cleanWord, KEYPOINTS} from ${imp('src/subtitles')};
import {phaseLabelAt} from ${imp('src/phaseLabels')};
import {batteryPct} from ${imp('src/components/Overlay')};
import {TOTAL_FRAMES, WORDS, SECTION_F} from ${imp('src/timeline')};
const frames = [];
for (let f = 0; f < TOTAL_FRAMES; f++) {
  const kp = keyPointAt(f), ch = chunkAt(f), ph = phaseLabelAt(f);
  const s = SECTIONS.find((x) => f >= x.from && f < x.to);
  const words = ch ? ch.words.map((i) => cleanWord(WORDS[i].w)).filter(Boolean) : [];
  frames.push({f, kp: kp ? kp.text : null, sub: words.join(' '), nsub: words.length, raw: ch ? ch.words.map((i) => WORDS[i].w).join(' ') : '',
    phase: ph ? ph.text : null, bat: batteryPct(f), sec: s ? s.id : null,
    nel: s ? s.els.filter((e) => elVisible(e, f) && e.id !== 'h1nt').length : 0});
}
console.log(JSON.stringify({total: TOTAL_FRAMES, sectionF: SECTION_F, keypoints: KEYPOINTS,
  sections: SECTIONS.map((s) => ({id: s.id, from: s.from, to: s.to, trans: s.trans})), frames}));
`);
const out = path.join(dir, 'out.cjs');
await build({entryPoints: [entry], bundle: true, platform: 'node', format: 'cjs', outfile: out, loader: {'.json': 'json'}, jsx: 'automatic', logLevel: 'error',
  nodePaths: [path.join(root, 'node_modules')]});
createRequire(import.meta.url)(out);
