import {continueRender, delayRender, staticFile} from 'remotion';

// Plus Jakarta Sans ExtraBold/Bold (subtitle, label fase, papan 3D) + Poppins ExtraBold (teks poin penting / angka).
export const FONT = '"Plus Jakarta Sans", Poppins, DejaVu Sans, sans-serif';
export const FONT_POP = 'Poppins, "Plus Jakarta Sans", DejaVu Sans, sans-serif';
if (typeof document !== 'undefined') {
  const h = delayRender('load fonts');
  const ff = (fam: string, file: string, weight: string) => new FontFace(fam, `url(${staticFile(`fonts/${file}`)}) format('woff2')`, {weight}).load();
  Promise.all([
    ff('Plus Jakarta Sans', 'plus-jakarta-sans-latin-800-normal.woff2', '800'), ff('Plus Jakarta Sans', 'plus-jakarta-sans-latin-700-normal.woff2', '700'),
    ff('Poppins', 'poppins-latin-800-normal.woff2', '800'),
  ]).then((fs) => { fs.forEach((f) => (document.fonts as unknown as {add: (x: FontFace) => void}).add(f)); continueRender(h); }).catch(() => continueRender(h));
}
