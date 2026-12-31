// 46 · [IL] Hati keramik yang retaknya hampir tertutup plester. Tiap tetes jatuh, plesternya lepas lagi.
import {React, House, Table, Drip, fallT, Heart, G, mat, T, ease, L_DAPUR, mix, type ShotFn} from './kit';
export const S46: ShotFn = ({t, u, s, w}) => {
  const H: number[] = [w(1) + 0.12, w(2) + 0.1, w(3) + 0.05, w(5) + 0.1], F = fallT(2.3, 1.42); const jit = H.reduce((a, h) => a + (s > h && s < h + 0.3 ? Math.sin((s - h) * 60) * Math.exp(-(s - h) * 14) : 0), 0);
  return {cam: {p: [mix(0.34, 0.22, u), 1.24, mix(2.35, 2.12, ease(u))], at: [0, 0.96, 0], fov: 39}, light: {...L_DAPUR, key: {...L_DAPUR.key!, at: [0, 0.9, 0], span: 1.8}}, look: {near: 2.8, far: 11}, node: <>
    <House t={t} stain={1} ladder={null} table={false} rain={false} lamp={-1} />
    <Table p={[0, 0, 0]} w={0.9} />
    <T g={G.rbox(0.34, 0.05, 0.24, 0.02)} p={[0, 0.585, 0]} m={mat('#A5764E', {rough: 0.5})} />
    <Heart p={[0, 0.965, 0]} r={[0, mix(-10, 6, u), jit * 2.4]} s={0.4} off={H.map((h) => Math.max(0, s - h))} wet={ease((s - H[0]) / 1.2)} />
    <Drip x={0.0} z={0.09} y0={2.3} y1={1.24} at={H.map((h) => h - F)} s={s} size={0.026} ring={0.07} />
  </>};
};
