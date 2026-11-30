import {continueRender, delayRender, staticFile} from 'remotion';

// Plus Jakarta Sans (caption, label, UI kartu) + Poppins (cadangan). File woff2 dari @fontsource, disalin ke public/fonts.
export const FONT = '"Plus Jakarta Sans", Poppins, Inter, DejaVu Sans, sans-serif';
export const MONO = '"DejaVu Sans Mono", "Courier New", monospace';
if (typeof document !== 'undefined') {
  const h = delayRender('load fonts');
  const pj = (w: number) => new FontFace('Plus Jakarta Sans', `url(${staticFile(`fonts/plus-jakarta-sans-latin-${w}-normal.woff2`)}) format('woff2')`, {weight: String(w)}).load();
  Promise.all([pj(500), pj(600), pj(700), pj(800),
    new FontFace('Poppins', `url(${staticFile('fonts/poppins-latin-800-normal.woff2')}) format('woff2')`, {weight: '800'}).load(),
    new FontFace('Poppins', `url(${staticFile('fonts/poppins-latin-700-normal.woff2')}) format('woff2')`, {weight: '700'}).load(),
  ]).then((fs) => { fs.forEach((f) => (document.fonts as unknown as {add: (x: FontFace) => void}).add(f)); continueRender(h); }).catch(() => continueRender(h));
}
