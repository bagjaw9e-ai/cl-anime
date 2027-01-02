import {continueRender, delayRender, staticFile} from 'remotion';
export const FONT = 'Poppins, "DejaVu Sans", sans-serif';
export const HOOKF = '"Plus Jakarta Sans", Poppins, sans-serif';
if (typeof document !== 'undefined') {
  const h = delayRender('load fonts');
  const ff = (fam: string, file: string, weight: string) => new FontFace(fam, `url(${staticFile(`fonts/${file}`)}) format('woff2')`, {weight}).load();
  Promise.all([ff('Poppins', 'poppins-latin-900-normal.woff2', '900'), ff('Poppins', 'poppins-latin-800-normal.woff2', '800'), ff('Poppins', 'poppins-latin-700-normal.woff2', '700'), ff('Plus Jakarta Sans', 'plus-jakarta-sans-latin-800-normal.woff2', '800')])
    .then((fs) => { fs.forEach((f) => (document.fonts as unknown as {add: (x: FontFace) => void}).add(f)); continueRender(h); }).catch(() => continueRender(h));
}
let ctx: CanvasRenderingContext2D | null = null;
export const textW = (s: string, size: number, weight = 800) => { if (typeof document === 'undefined') return s.length * size * 0.66; if (!ctx) ctx = document.createElement('canvas').getContext('2d'); ctx!.font = `${weight} ${size}px Poppins`; return ctx!.measureText(s).width; };
