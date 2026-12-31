// 45 · [IL] Tiga ember merah, biru, kuning: HARI INI, BESOK, LUSA. Bocoran jatuh ke tiap ember bergantian, pas dengan kalimatnya.
import {React, House, Blob, Bucket, Drip, fallT, labelTex, Gr, ease, kf, L_DAPUR, mix, type ShotFn} from './kit';
export const S45: ShotFn = ({t, u, s, w}) => {
  const L: Array<[string, string, number]> = [['HARI INI', '#D94A4F', w(0)], ['BESOK', '#4B8CD9', w(4)], ['LUSA', '#EDB51E', w(7)]], F = fallT(2.1, 0.28); const c = kf(s, [0, -0.09], [w(4) - 0.3, -0.06], [w(4) + 0.1, 0], [w(7) - 0.3, 0.02], [w(7) + 0.1, 0.08]);
  return {cam: {p: [c, 1.02, mix(3.05, 2.85, ease(u))], at: [c * 0.8, 0.62, 0], fov: 54}, light: {...L_DAPUR, key: {...L_DAPUR.key!, at: [0, 0.4, 0], span: 2.6}}, look: {near: 3.6, far: 12}, node: <>
    <House t={t} stain={1} ladder={null} table={false} rain={false} lamp={-1} />
    {L.map(([l, col, at], i) => { const x = (i - 1) * 0.5, hit = s - at, b = hit > 0 && hit < 0.4 ? Math.sin(hit * 40) * Math.exp(-hit * 11) * 3 : 0, hit2 = s - at - 0.55; return <React.Fragment key={l}><Gr p={[x, 0, 0.1]} r={[0, 0, b]}><Bucket c={col} s={1.45} fill={0.5 + (hit > 0 ? 0.07 : 0) + (hit2 > 0 ? 0.07 : 0)} label={labelTex(l)} /></Gr><Blob p={[x, 0, 0.1]} s={[0.52, 0.45]} a={0.5} /><Drip x={x} z={0.12} y0={2.1} y1={0.24} at={[at - F, at + 0.55 - F]} s={s} size={0.036} ring={0.12} /></React.Fragment>; })}
  </>};
};
