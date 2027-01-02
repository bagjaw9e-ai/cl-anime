// Cek semua tulisan: teks hook (2 baris, tersensor, warna neon), teks di aset ≤ 3 kata, kata terlarang selalu tersensor, "JAV" tidak pernah tampil, tidak ada subtitle / badge fase.
import e from 'esbuild';
import fs from 'fs';
import path from 'path';
const walk = (d) => fs.readdirSync(d, {withFileTypes: true}).flatMap((f) => f.isDirectory() ? walk(path.join(d, f.name)) : /\.tsx?$/.test(f.name) ? [path.join(d, f.name)] : []);
const r = e.buildSync({stdin: {contents: "import {HOOK, HOOK_SIZE, HOOK_Y} from './src/components/HookText'; import {censor} from './src/utils/censor'; import {NEON} from './src/theme'; console.log(JSON.stringify({L: HOOK.map((l) => l.map((w) => censor(w.t)).join('')), H: HOOK.flat().filter((w) => w.hi).map((w) => censor(w.t)), z: HOOK_SIZE, y: HOOK_Y, n: NEON, c: ['bokep', 'onani', 'coli', 'crot', 'pornografi'].map(censor)}))", resolveDir: process.cwd(), loader: 'tsx'}, bundle: true, write: false, platform: 'node', jsx: 'automatic', external: ['remotion'], loader: {'.woff2': 'empty'}, logLevel: 'error'});
const log = console.log; let o; console.log = (x) => { o = JSON.parse(x); }; const {createRequire} = await import('module'); const require = createRequire(path.join(process.cwd(), 'x.js')); new Function('require', 'module', 'exports', r.outputFiles[0].text)(require, {exports: {}}, {}); console.log = log;
let bad = 0; const ok = (c, m) => { log(`${c ? 'OK   ' : 'GAGAL'} ${m}`); if (!c) bad++; };
ok(o.L.join(' / ') === 'Efek nobar bok*p / walaupun sudah nikah' && o.H.join() === 'bok*p,nikah' && o.n === '#F5FF3B' && o.z >= 88 && o.z <= 96 && o.y === 360, `teks hook: ${o.L.join(' / ')} | kuning neon ${o.n}: ${o.H.join(', ')} | ${o.z} px, pusat y ${o.y}`);
ok(o.c.join() === 'bok*p,on*ni,c*li,cr*t,p*rnogr*fi', `sensor kata: ${o.c.join(' ')}`);
const src = walk('src').filter((f) => !/CharSheet|catalog|censor/.test(f)).map((f) => [f, fs.readFileSync(f, 'utf8')]), txt = [];
for (const [, q] of src) { for (const m of q.matchAll(/<(?:T|text|AskBubble)\b[^>]*?>([^<>{}]+)<\//g)) txt.push(m[1].trim()); for (const m of q.matchAll(/(?:label=|\btext=)"([^"]+)"/g)) txt.push(m[1]); }
const u = [...new Set(txt)].filter((x) => /[A-Za-z]/.test(x)); ok(u.every((x) => x.split(/\s+/).length <= 3), `teks aset ≤ 3 kata (${u.length}): ${u.join(' | ')}`);
ok(!u.some((x) => /crot|onani|bokep|\bcoli\b|pornografi|\bjav\b/i.test(x)), 'tidak ada kata terlarang tanpa sensor / "JAV" di aset');
ok(!src.some(([, q]) => /WordSubtitle|PhaseBadge|SUBS\b/.test(q)), 'tidak ada subtitle & teks fase di kode'); const mn = fs.readFileSync('src/Main.tsx', 'utf8').split('export const World')[1];
ok(mn.indexOf('<ShotView') < mn.indexOf('<MinimalVignette') && mn.indexOf('<MinimalVignette') < mn.indexOf('<TopVignette') && mn.indexOf('<TopVignette') < mn.indexOf('<HookText'), 'urutan lapisan: adegan → vignette → vignette atas → teks hook (di luar kamera)'); process.exit(bad ? 1 : 0);
