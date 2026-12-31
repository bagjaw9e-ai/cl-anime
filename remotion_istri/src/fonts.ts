import {continueRender, delayRender, staticFile} from 'remotion';
// Montserrat ExtraBold (caption, label, papan 3D). Dimuat sebelum render karena tekstur canvas juga memakainya.
export const FONT = 'Montserrat, DejaVu Sans, sans-serif';
if (typeof document !== 'undefined') {
  const h = delayRender('font');
  Promise.all(['700', '800', '900'].map((w) => new FontFace('Montserrat', `url(${staticFile(`fonts/montserrat-latin-${w}-normal.woff2`)}) format('woff2')`, {weight: w}).load()))
    .then((fs) => { fs.forEach((f) => (document.fonts as unknown as {add: (x: FontFace) => void}).add(f)); continueRender(h); })
    .catch(() => continueRender(h));
}
