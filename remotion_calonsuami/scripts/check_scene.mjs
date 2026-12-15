// Cek aturan scene (tanpa render): maks 3 elemen kelihatan bareng per frame (tint malam montase tidak dihitung).
// Jalankan: node scripts/check_scene.mjs
import {build} from 'esbuild';
import {mkdtempSync, writeFileSync} from 'fs';
import {tmpdir} from 'os';
import path from 'path';
import {createRequire} from 'module';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dir = mkdtempSync(path.join(tmpdir(), 'ktchk-'));
const entry = path.join(dir, 'entry.ts');
writeFileSync(entry, `
import {SECTIONS} from ${JSON.stringify(path.join(root, 'src/Main'))};
import {elVisible} from ${JSON.stringify(path.join(root, 'src/scenes/engine'))};
let bad = 0;
for (const s of SECTIONS) for (let f = s.from; f < s.to; f++) {
  const v = s.els.filter((e) => elVisible(e, f) && e.id !== 'h1nt');
  if (v.length > 3) { bad++; if (bad <= 20) console.log('  >3 elemen', s.id, f, v.map((e) => e.id).join(',')); }
}
console.log(bad ? 'GAGAL: ' + bad + ' frame > 3 elemen' : 'OK: maks 3 elemen per frame');
`);
const out = path.join(dir, 'out.cjs');
await build({entryPoints: [entry], bundle: true, platform: 'node', format: 'cjs', outfile: out, loader: {'.json': 'json'}, jsx: 'automatic', logLevel: 'error',
  nodePaths: [path.join(root, 'node_modules')]});
createRequire(import.meta.url)(out);
