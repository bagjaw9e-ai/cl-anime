// Lembar cek cepat: satu tab per proses dipakai terus, jadi tekstur prosedural tidak dibuat ulang untuk tiap gambar.
// node scripts/cek.mjs <keluar.png> <kolom> <shot[@0..1]>...   env SC (skala gambar, 0.34), RES (resolusi 3D, 0.6), J (proses, 3), BUILD (folder bundle; kosong = bundle baru)
import {bundle} from '@remotion/bundler'; import {renderFrames, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs'; import os from 'os'; import {spawn, execFileSync} from 'child_process';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), [, me, out, cols, ...items] = process.argv, E = process.env;
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell', chromiumOptions = {gl: 'swangle'};
if (E.CEK_KERJA) { // pekerja: gambar daftar shot bagiannya
  const br = await openBrowser('chrome', {browserExecutable, chromiumOptions, logLevel: 'error'}), envVariables = {REMOTION_CEK: items.join(','), REMOTION_RES: E.RES || '0.6', REMOTION_NEAR: E.NEAR || '1', REMOTION_PLIN: E.PLIN || ''}; const composition = await selectComposition({serveUrl: E.CEK_KERJA, id: 'Cek', puppeteerInstance: br, chromiumOptions, envVariables});
  await renderFrames({composition, serveUrl: E.CEK_KERJA, inputProps: {}, outputDir: out, frameRange: [0, items.length - 1], imageFormat: 'png', scale: +(E.SC || 0.34), concurrency: 1, puppeteerInstance: br, chromiumOptions, envVariables, timeoutInMilliseconds: 120000, muted: true, logLevel: 'error', onStart: () => {}, onFrameUpdate: () => {}, onBrowserLog: (l) => { if ((l.type === 'error' || /THREE|ERROR/.test(l.text)) && !/swiftshader|WebGL has been/i.test(l.text)) console.log('[log]', l.text.slice(0, 700)); }});
  await br.close({silent: true}); process.exit(0);
}
const t0 = Date.now(), serveUrl = E.BUILD ? path.resolve(E.BUILD) : await bundle({entryPoint: path.join(root, 'src/index.ts')}); const J = Math.min(+(E.J || 3), items.length), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cek')); const part = Array.from({length: J}, (_, j) => items.slice(Math.floor((items.length * j) / J), Math.floor((items.length * (j + 1)) / J)));
const code = await Promise.all(part.map((p, j) => new Promise((ok) => spawn('node', [me, path.join(tmp, '' + j), '0', ...p], {env: {...E, CEK_KERJA: serveUrl}, stdio: ['ignore', 'inherit', 'ignore']}).on('exit', ok))));
const files = part.flatMap((p, j) => { const d = path.join(tmp, '' + j); const F = fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.png')).sort((a, b) => +a.match(/(\d+)\.png/)[1] - +b.match(/(\d+)\.png/)[1]) : []; return p.map((it, i) => it + '=' + (F[i] ? path.join(d, F[i]) : '')); });
console.log(execFileSync('python3', ['-c', `
import sys
from PIL import Image, ImageDraw, ImageFont
o, c, N = sys.argv[1], int(sys.argv[2]), [x.split('=') for x in sys.argv[3:]]; I = [Image.open(p).convert('RGB') if p else None for _, p in N]; w, h = next(i.size for i in I if i); O = Image.new('RGB', (w * c, h * ((len(I) + c - 1) // c)), 'red'); d = ImageDraw.Draw(O); F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
for k, i in enumerate(I):
    x, y = (k % c) * w, (k // c) * h
    if i: O.paste(i, (x, y))
    d.text((x + w - 72, y + 4), N[k][0], fill='#ff0', font=F, stroke_width=2, stroke_fill='#000')
O.save(o); print(o, O.size)`, out, cols, ...files]).toString().trim(), ((Date.now() - t0) / 1000).toFixed(0) + 's'); fs.rmSync(tmp, {recursive: true}); process.exit(code.some(Boolean) ? 1 : 0);
