// Cek subtitle: urutan kata = naskah, tersensor, durasi tampil, geseran dari timestamp asli, tidak lewat cut, muat lebar.
import e from 'esbuild';
import fs from 'fs';
const HIDE = JSON.parse(fs.readFileSync('data/video.json')).sembunyikan ?? [];
const r = e.buildSync({stdin: {contents: "import {SUBS, subSize} from './src/subtitles'; import {SHOTS} from './src/shots'; console.log(JSON.stringify({S: SUBS.map((s) => ({...s, z: subSize(s.w)})), H: SHOTS.map((s) => [s.start, s.end, s.text])}))", resolveDir: process.cwd(), loader: 'ts'}, bundle: true, write: false, platform: 'node'});
const log = console.log; let out; console.log = (x) => { out = JSON.parse(x); }; eval(r.outputFiles[0].text); console.log = log; const {S, H} = out;
const d = S.map((s) => s.to - s.from), sh = S.map((s) => s.from - s.raw); log('kata', S.length, '| durasi min', Math.min(...d), 'median', [...d].sort((a, b) => a - b)[d.length >> 1], '| < 5 frame:', S.filter((s) => s.to - s.from < 5).map((s) => `${s.n}:${s.w}(${s.to - s.from})`).join(' ') || '-');
log('geser dari ucapan: maks maju', Math.min(...sh), 'maks mundur', Math.max(...sh), 'frame |', S.filter((s) => Math.abs(s.from - s.raw) > 3).map((s) => `${s.n}:${s.w}(${s.from - s.raw})`).join(' ') || 'semua ≤ 3');
log('lewat cut:', S.filter((s) => s.from < H[s.n - 1][0] || s.to > H[s.n - 1][1]).length, '| jeda antar kata dalam shot:', S.filter((s, i) => i && S[i - 1].n === s.n && S[i - 1].to !== s.from).length);
const norm = (x) => x.toLowerCase().replace(/[.,!?]/g, '').replace('neuroplastisity', 'neuroplasticity').replace('bokep', 'bok*p').replace('crot', 'cr*t'); log('sama dengan naskah:', H.every((h, i) => norm(h[2]).split(' ').filter((w) => !HIDE.includes(w)).join(' ') === S.filter((s) => s.n === i + 1).map((s) => norm(s.w)).join(' ')));
log('kata terlarang:', S.filter((s) => /crot|onani|bokep|coli\b|pornografi|ejakulasi|orgasme/i.test(s.w)).length, '| disensor:', S.filter((s) => s.w.includes('*')).map((s) => s.w).join(' '), '| huruf terkecil', Math.min(...S.map((s) => s.z)).toFixed(0), 'px');
