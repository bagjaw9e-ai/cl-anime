// 47 · [IL] Ketiga ember penuh dan meluber bersamaan.
import {React, House, Bucket, Drip, labelTex, Puddle, G, mat, Gr, T, L_DAPUR, mix, out, type ShotFn} from './kit';
export const S47: ShotFn = ({t, u, s}) => {
  const k = out(s / 0.5), wm = mat('#6FD6EA', {rough: 0.06, env: 1.5, coat: 0.6, alpha: 0.86});
  return {cam: {p: [mix(0.12, 0.05, u), 1.22, mix(2.85, 3.0, u)], at: [0, 0.52, 0.1], fov: 52}, light: {...L_DAPUR, key: {...L_DAPUR.key!, at: [0, 0.4, 0], span: 2.6}}, look: {near: 3.4, far: 12}, node: <>
    <House t={t} stain={1} ladder={null} table={false} rain={false} lamp={-1} />
    <Puddle p={[0, 0.012, 0.35]} s={[mix(1.4, 3.1, k), mix(1.0, 2.1, k)]} t={t} seed={4.4} grow={1} dens={2.6} />
    {[['HARI INI', '#D94A4F'], ['BESOK', '#4B8CD9'], ['LUSA', '#EDB51E']].map(([l, col], i) => { const x = (i - 1) * 0.5, wob = 1 + 0.05 * Math.sin(t * 11 + i * 2); return <React.Fragment key={l}><Gr p={[x, 0, 0.1]}><Bucket c={col} s={1.45} fill={0.98} label={labelTex(l)} />
      <T g={G.sphere(32)} s={[0.212, 0.034 * wob, 0.212]} p={[0, 0.39, 0]} m={wm} cast={false} />
      {Array.from({length: 9}, (_, j) => { const a = (j / 9) * Math.PI * 2 + i + 0.3, r0 = 0.218, L = 0.36 * k * (0.75 + 0.25 * Math.sin(t * 7 + j * 1.7)); const Q = Math.sin(a) > 0.2 && Math.abs(Math.cos(a)) < 0.82; return Q ? null : <T key={j} g={G.sphere(18)} s={[0.026, L / 2, 0.019]} r={[0, 0, Math.cos(a) * 9]} p={[Math.cos(a) * (r0 - 0.012), 0.385 - L / 2, Math.sin(a) * (r0 - 0.012)]} m={wm} cast={false} />; })}</Gr>
      <Drip x={x} z={0.1} y0={2.1} y1={0.425} at={[-0.35, -0.05, 0.25, 0.55, 0.85, 1.15]} s={s} size={0.034} ring={0.16} /></React.Fragment>; })}
  </>};
};
