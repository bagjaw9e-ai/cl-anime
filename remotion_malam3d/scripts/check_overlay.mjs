// Dump data aturan overlay per frame (tanpa render) untuk QA final: poin penting / subtitle (kata, jumlah) / teks fase / persen baterai,
// batas bagian + daftar transisi. Output JSON ke stdout. Dipakai scripts/check_final_malam.py.
import {build} from 'esbuild';
import {mkdtempSync, writeFileSync} from 'fs';
import {tmpdir} from 'os';
import path from 'path';
import {createRequire} from 'module';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dir = mkdtempSync(path.join(tmpdir(), 'mlqa-'));
const entry = path.join(dir, 'entry.ts');
const imp = (p) => JSON.stringify(path.join(root, p));
writeFileSync(entry, `
import {keyPointAt, chunkAt, cleanWord, KEYPOINTS} from ${imp('src/subtitles')};
import {phaseLabelAt} from ${imp('src/phaseLabels')};
import {TOTAL_FRAMES, WORDS, SECTION_F} from ${imp('src/timeline')};
import {TRANS} from ${imp('src/transitions')};
const frames = [];
for (let f = 0; f < TOTAL_FRAMES; f++) {
  const kp = keyPointAt(f), ch = chunkAt(f), ph = phaseLabelAt(f);
  const words = ch ? ch.words.map((i) => cleanWord(WORDS[i].w)).filter(Boolean) : [];
  frames.push({f, kp: kp ? kp.text : null, kpb: kp ? kp.beat : null, sub: words.join(' '), nsub: words.length, phase: ph ? ph.text : null,
    bat: Math.floor(Math.min(1, Math.max(0, f / (TOTAL_FRAMES - 1))) * 100 + 1e-9)});
}
console.log(JSON.stringify({total: TOTAL_FRAMES, sectionF: SECTION_F, keypoints: KEYPOINTS, trans: TRANS, frames}));
`);
const out = path.join(dir, 'out.cjs');
await build({entryPoints: [entry], bundle: true, platform: 'node', format: 'cjs', outfile: out, loader: {'.json': 'json'}, jsx: 'automatic', logLevel: 'error',
  nodePaths: [path.join(root, 'node_modules')]});
createRequire(import.meta.url)(out);
