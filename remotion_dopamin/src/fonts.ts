import {continueRender, delayRender, staticFile} from 'remotion';

// Poppins ExtraBold/Bold (subtitle, label, chip) + JetBrains Mono Bold/ExtraBold (baterai %, label maker, tracker card).
export const FONT = 'Poppins, Inter, DejaVu Sans, sans-serif';
export const MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace';
if (typeof document !== 'undefined') {
  const h = delayRender('load fonts');
  const ff = (fam: string, file: string, weight: string) => new FontFace(fam, `url(${staticFile(`fonts/${file}`)}) format('woff2')`, {weight}).load();
  Promise.all([
    ff('Poppins', 'poppins-latin-800-normal.woff2', '800'), ff('Poppins', 'poppins-latin-700-normal.woff2', '700'),
    ff('JetBrains Mono', 'jetbrains-mono-latin-800-normal.woff2', '800'), ff('JetBrains Mono', 'jetbrains-mono-latin-700-normal.woff2', '700'),
  ]).then((fs) => { fs.forEach((f) => (document.fonts as unknown as {add: (x: FontFace) => void}).add(f)); continueRender(h); }).catch(() => continueRender(h));
}
