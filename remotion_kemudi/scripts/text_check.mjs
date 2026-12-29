// Cek teks tanpa render: subtitle maks 3 kata & tanpa tanda baca, kata terlarang selalu disensor, subtitle & poin penting tidak pernah barengan, durasi poin penting, persen baterai.
// pakai: node scripts/text_check.mjs
import {createRequire} from 'module'; import fs from 'fs'; import path from 'path';
const req = createRequire(import.meta.url), esb = req('esbuild'), out = path.resolve('preview/_text_check.cjs');
esb.buildSync({stdin: {contents: "export * from './src/subtitles'; export * from './src/timeline';", resolveDir: process.cwd(), loader: 'ts'}, bundle: true, platform: 'node', format: 'cjs', outfile: out, logLevel: 'error'});
const m = req(out); fs.unlinkSync(out);
const words = JSON.parse(fs.readFileSync('data/words.json', 'utf8')); const W = Array.isArray(words) ? words : words.words;
const N = 3284, BAD = /crot|onani|bokep|coli|pornografi/i; let err = 0, both = 0, shown = 0;
const bad = (s) => { err++; console.log('MASALAH', s); };
m.CHUNKS.forEach((c, i) => { const t = c.words.map((w) => m.cleanWord(W[w].w ?? W[w].word ?? W[w].text)).join(' '); if (t.split(/\s+/).length > 3) bad(`chunk ${i} >3 kata: ${t}`); if (BAD.test(t)) bad(`chunk ${i} belum disensor: ${t}`); if (/[^\p{L}\p{N} *]/u.test(t)) bad(`chunk ${i} ada tanda baca: ${t}`); });
for (let f = 0; f < N; f++) { const s = m.chunkAt(f), k = m.keyAt(f); if (s && k) both++; if (s) shown++; }
if (both) bad(`${both} frame subtitle + poin penting barengan`);
m.KEYS.forEach((k) => { const d = (k.f1 - k.f0) / 30; if (d < 0.95 || d > 1.65) bad(`poin "${k.text}" ${d.toFixed(2)} dtk`); if (k.text.split(/\s+/).length > 3) bad(`poin "${k.text}" > 3 kata`); if (BAD.test(k.text)) bad(`poin "${k.text}" belum disensor`); });
const src = fs.readdirSync('src', {recursive: true}).filter((f) => /\.tsx$/.test(f)).map((f) => [f, fs.readFileSync(path.join('src', f), 'utf8')]);
for (const [f, s] of src) for (const x of s.matchAll(/>([^<>{}]{3,60})<\/(?:Txt|MonoTag|text)>|text=\{\[([^\]]+)\]\}/g)) if (BAD.test(x[1] ?? x[2])) bad(`teks layar di ${f}: ${x[0]}`);
console.log('chunk', m.CHUNKS.length, 'poin', m.KEYS.length, 'frame subtitle', shown, 'baterai', Math.round(50 * 0 / (N - 1)) + '% →', Math.round(50 * (N - 1) / (N - 1)) + '%', err ? `${err} MASALAH` : 'OK');
