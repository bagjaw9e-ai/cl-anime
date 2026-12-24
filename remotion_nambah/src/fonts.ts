import {continueRender, delayRender, staticFile} from 'remotion';
// Poppins (referensi juga sans geometris tebal) + JetBrains Mono (timer digital).
export const FONT = 'Poppins, "DejaVu Sans", sans-serif';
export const MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace';
if (typeof document !== 'undefined') {
  const h = delayRender('load fonts');
  const ff = (fam: string, file: string, weight: string) => new FontFace(fam, `url(${staticFile(`fonts/${file}`)}) format('woff2')`, {weight}).load();
  Promise.all([
    ff('Poppins', 'poppins-latin-900-normal.woff2', '900'), ff('Poppins', 'poppins-latin-800-normal.woff2', '800'), ff('Poppins', 'poppins-latin-700-normal.woff2', '700'),
    ff('JetBrains Mono', 'jetbrains-mono-latin-800-normal.woff2', '800'),
  ]).then((fs) => { fs.forEach((f) => (document.fonts as unknown as {add: (x: FontFace) => void}).add(f)); continueRender(h); }).catch(() => continueRender(h));
}
let ctx: CanvasRenderingContext2D | null = null;
export const textW = (s: string, size: number, weight = 800, fam = 'Poppins') => {
  if (typeof document === 'undefined') return s.length * size * 0.66;
  if (!ctx) ctx = document.createElement('canvas').getContext('2d');
  ctx!.font = `${weight} ${size}px ${fam}`;
  return ctx!.measureText(s).width;
};
