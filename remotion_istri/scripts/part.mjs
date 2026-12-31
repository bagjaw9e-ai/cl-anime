// Satu bagian video (satu proses, satu browser, satu tab) dari bundle `build`: node scripts/part.mjs <skala> <a-b> <keluar.mp4> [crf]   → mencetak kemajuan "F <frame selesai> <ms rata-rata>"
import {renderMedia, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const [sc, r, out, crf = '16'] = process.argv.slice(2), [a, b] = r.split('-').map(Number), serveUrl = path.resolve(process.env.BUILD || 'build');
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell', chromiumOptions = {gl: 'swangle'};
const envV = Object.fromEntries(Object.entries(process.env).filter(([k]) => k.startsWith('REMOTION_')));
const br = await openBrowser('chrome', {browserExecutable, chromiumOptions}); const composition = await selectComposition({serveUrl, id: process.env.COMP || 'Main', puppeteerInstance: br, chromiumOptions, envVariables: envV});
let last = 0, t0 = Date.now(); const tmp = out.replace(/\.mp4$/, '.tmp.mp4');
await renderMedia({composition, serveUrl, codec: 'h264', outputLocation: tmp, frameRange: [a, b], scale: +sc, crf: +crf, pixelFormat: 'yuv420p', imageFormat: 'jpeg', jpegQuality: 95, muted: true, concurrency: 1, puppeteerInstance: br, chromiumOptions, timeoutInMilliseconds: 180000, envVariables: envV, logLevel: 'error', onBrowserLog: (l) => { if (/rror/.test(l.text) && !/WebGL has been|swiftshader/i.test(l.text)) console.log(l.text.slice(0, 300)); }, x264Preset: process.env.PRESET || 'medium',
  onProgress: ({renderedFrames: n}) => { if (n - last >= (+process.env.STEP || 15) || (n === b - a + 1 && n !== last)) { console.log('F', n, Math.round((Date.now() - t0) / (n - last))); last = n; t0 = Date.now(); } }});
fs.renameSync(tmp, out); console.log('SELESAI', r); await br.close({silent: true}); process.exit(0);
