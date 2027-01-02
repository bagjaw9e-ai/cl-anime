// Beberapa contact sheet sekaligus, SATU bundle + SATU browser: node scripts/sheets.mjs out.png:kolom:f,f,f[:Komposisi[:lebarSel]] ...  (default: env COMP atau Main, env W atau 360)
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const W = +(process.env.W || 360), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sheets-'));
const sheets = process.argv.slice(2).map((s, i) => { const [out, col, fr, comp, w] = s.split(':'); return {out, col: +col, fr: fr.split(',').map(Number), i, comp: comp || process.env.COMP || 'Main', w: +(w || W)}; });
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), outDir: path.join(tmp, 'bundle')});
const browser = await openBrowser('chrome', {browserExecutable, chromiumOptions: {gl: 'swangle'}});
let bad = 0;
try {
  const comps = {}; for (const id of new Set(sheets.map((s) => s.comp))) comps[id] = await selectComposition({serveUrl, id, browserExecutable, puppeteerInstance: browser});
  const jobs = sheets.flatMap((s) => s.fr.map((f, n) => ({f, composition: comps[s.comp], w: s.w, file: path.join(tmp, `s${s.i}_${String(n).padStart(3, '0')}.png`)})));
  const work = async () => { for (let j = jobs.shift(); j; j = jobs.shift()) { try { await renderStill({composition: j.composition, serveUrl, output: j.file, frame: j.f, scale: Math.min(1, j.w / j.composition.width), browserExecutable, puppeteerInstance: browser, chromiumOptions: {gl: 'swangle'}}); } catch (e) { bad++; console.log('GAGAL frame', j.f, String(e.message).slice(0, 300)); } } };
  await Promise.all([work(), work(), work(), work()]);
} finally { await browser.close({silent: true}); }
if (!bad) for (const s of sheets) execFileSync('python3', ['-c', 'import sys,glob\nfrom PIL import Image\nfs=sorted(glob.glob(sys.argv[1])); c=int(sys.argv[2]); im=[Image.open(f).convert("RGB") for f in fs]; w,h=im[0].size; r=-(-len(im)//c); o=Image.new("RGB",(c*(w+8)-8,r*(h+8)-8))\nfor i,m in enumerate(im): o.paste(m,((i%c)*(w+8),(i//c)*(h+8)))\no.save(sys.argv[3])', path.join(tmp, `s${s.i}_*.png`), String(s.col), s.out]);
fs.rmSync(tmp, {recursive: true, force: true});
console.log(bad ? `${bad} frame gagal` : 'ok ' + sheets.map((s) => s.out).join(' '));
process.exit(bad ? 1 : 0);
