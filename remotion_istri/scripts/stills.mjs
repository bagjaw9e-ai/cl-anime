// Still cepat: node scripts/stills.mjs <Comp>:<frame>:<nama>[:skala] ...  → preview/<nama>.png (satu bundle, 3 paralel, lapor waktu)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const chromiumOptions = {gl: 'swangle'};
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts')});
const jobs = process.argv.slice(2), N = Math.min(3, jobs.length);
let bad = 0;
await Promise.all(Array.from({length: N}, async () => {
  const br = await openBrowser('chrome', {browserExecutable, chromiumOptions});
  for (let j = jobs.shift(); j; j = jobs.shift()) {
    const [id, fr, name, sc] = j.split(':'); const t0 = Date.now();
    try {
      const composition = await selectComposition({serveUrl, id, puppeteerInstance: br, chromiumOptions});
      await renderStill({composition, serveUrl, output: path.join(root, 'preview', name + '.png'), frame: +fr, scale: +(sc || 1), puppeteerInstance: br, chromiumOptions, timeoutInMilliseconds: 90000, onBrowserLog: (l) => { if (l.type === 'error' || /THREE|shader|ERROR/i.test(l.text)) console.log('[log]', l.text.slice(0, 900)); }});
      console.log(name, ((Date.now() - t0) / 1000).toFixed(1) + 's');
    } catch (e) { bad++; console.log('GAGAL', name, String(e.message || e).slice(0, 1200)); }
  }
  await br.close({silent: true});
}));
process.exit(bad ? 1 : 0);
