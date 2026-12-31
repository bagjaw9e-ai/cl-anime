// 58 · [IL] Macro. Telapak Arga refleks menutup layar, garis oranye menandai tepi tangannya.
import {React, HandProp, Phone, ease, L_MACRO, Latar, mix, out, type ShotFn} from './kit';
export const S58: ShotFn = ({t, u, s, w}) => {
  const k = out((s - w(3)) / 0.2), o = ease((s - w(4) - 0.02) / 0.18), sh = k * Math.sin((s - w(3)) * 45) * Math.exp(-(s - w(3)) * 9) * 0.004;
  return {cam: {p: [mix(0.03, 0.01, u), 0.03, mix(0.74, 0.68, ease(u))], at: [0.0, -0.005, 0], fov: 38}, light: L_MACRO, look: {near: 2, far: 6, bg: '#A9B6BE', fog: '#A9B6BE'}, mirror: null, node: <>
    <Latar />
    <HandProp who="arga" side={-1} ring p={[-0.052 + sh, -0.17, 0]} f={[-0.03, 1, 0.02]} n={[0.16, 0.05, 1]} from={[-0.16, -0.42, 0.06]} pose="jempolnaik" hold={<Phone p={[0, 0.115, 0.03]} s={1.22} screen="kartu" ei={1.2} />} />
    <HandProp who="arga" side={1} p={[mix(0.34, 0.054, k), mix(-0.2, -0.131, k), mix(0.16, 0.09, k)]} f={[mix(-0.5, -0.86, k), mix(0.85, 0.5, k), -0.05]} n={[-0.05, 0.02, -1]} from={[mix(0.6, 0.3, k), mix(-0.4, -0.3, k), 0.2]} pose="cover" edge={o > 0.02 ? {c: '#FF8F4A', th: Math.round(o * 5) * 2.6} : undefined} />
  </>};
};
