// 59 · [IL] Macro. Kotak oranye mengunci celah di antara jari; ada kartu buram yang masih menyala di baliknya.
import {React, HandProp, Phone, G, glow, Gr, ease, L_MACRO, Latar, mix, out, type ShotFn} from './kit';
export const S59: ShotFn = ({t, u, s, w}) => {
  const k = out((s - w(4) + 0.15) / 0.3), q = mix(2.1, 1, k), pu = 1 + 0.03 * Math.sin(s * 9) * k, B = glow('#FF8F4A', {fog: false, k: 1.15}), cx = -0.053, cy = -0.035, W = 0.026 * q * pu, H = 0.031 * q * pu;
  return {cam: {p: [mix(-0.03, -0.048, u), -0.04, mix(0.6, 0.5, ease(u))], at: [-0.049, -0.04, 0.03], fov: 38}, light: L_MACRO, look: {near: 2, far: 6, bg: '#A9B6BE', fog: '#A9B6BE'}, mirror: null, node: <>
    <Latar />
    <HandProp who="arga" side={-1} ring p={[-0.052, -0.17, 0]} f={[-0.03, 1, 0.02]} n={[0.16, 0.05, 1]} from={[-0.16, -0.42, 0.06]} pose="jempolnaik" hold={<Phone p={[0, 0.115, 0.03]} s={1.22} screen="kartu" ei={1.35 + 0.15 * Math.sin(s * 5)} />} />
    <HandProp who="arga" side={1} p={[0.054, -0.131, 0.09]} f={[-0.86, 0.5, -0.05]} n={[-0.05, 0.02, -1]} from={[0.3, -0.3, 0.2]} pose="celah" edge={{c: '#FF8F4A', th: 11}} />
    {k > 0 ? [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y], i) => <Gr key={i} p={[cx + x * W, cy + y * H, 0.125]}><mesh geometry={G.box()} scale={[0.017, 0.0042, 0.001]} position={[-x * 0.0064, 0, 0]} material={B} renderOrder={7} /><mesh geometry={G.box()} scale={[0.0042, 0.017, 0.001]} position={[0, -y * 0.0064, 0]} material={B} renderOrder={7} /></Gr>) : null}
  </>};
};
