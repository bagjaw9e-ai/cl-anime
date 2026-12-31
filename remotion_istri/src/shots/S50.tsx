// 50 · [IL] Nisa transparan menunjuk TV. Rol cat raksasa menyapu dan menutup layarnya.
import {React, House, Rig, Roller, G, mat, T, Ghost, ease, kf, L_TAMU, mix, type ShotFn} from './kit';
export const S50: ShotFn = ({t, u, s, w}) => {
  const a = w(4) - 0.15, k = kf(s, [a, 0], [a + 1.05, 1]), X = mix(-1.35, 1.3, k), tw = 1.66, th = 1.0, l = -tw / 2, r = Math.min(tw / 2 + 0.04, X); const cv = Math.max(0, r - l), n = ease((s - w(6)) / 0.4);
  return {cam: {p: [mix(0.12, 0.08, u), 1.16, mix(-2.05, -2.3, ease(u))], at: [-0.22, 1.02, -6.3], fov: 49}, light: {...L_TAMU, key: {...L_TAMU.key!, p: [1.8, 4.2, 2.4], at: [0, 0.8, -5.2]}, pts: [{p: [0, 1.3, -5.3], c: '#6FB0FF', i: 2.2 * (1 - k * 0.8), d: 3.4}, {p: [-1.4, 1.9, -4.9], c: '#FFC163', i: 0.9, d: 3.6}]}, look: {near: 4.4, far: 13, ghost: 0.62}, node: <>
    <House t={t} tv={1} table={false} ladder={null} rain={false} sofa={false} counter={false} coffeeTable={false} lamp={-1} />
    <Ghost><Rig who="nisa" p={[-0.43, 0, -4.7]} yaw={128} t={t} face={{e: 'cemas', gaze: [0.1, 0]}} pose={{lean: [4, 0, 0], head: [-2, mix(0, -34, n), mix(0, -7, n)], L: {to: [0.2, 0.98, 0.42], f: [0.28, 0.2, 1], n: [0, -1, 0], pose: 'point', pole: [0.8, -0.8, 0]}, R: {to: [-0.22, 0.55, 0.12], pose: 'relax'}}} /></Ghost>
    {cv > 0.01 ? <><T g={G.rbox(1, th + 0.16, 0.012, 0.005)} s={[cv, 1, 1]} p={[(l + r) / 2, 1.18, -6.235]} m={mat('#F5F6F4', {rough: 0.4, coat: 0.3, env: 0.7})} cast={false} />{[0, 1, 2, 3, 4].filter((i) => l + 0.12 + i * 0.36 < r - 0.05).map((i) => <T key={i} g={G.sphere(16)} s={[0.026, 0.05 + 0.05 * ((i * 7) % 3), 0.012]} p={[l + 0.12 + i * 0.36, 0.61 - 0.03 * (i % 2), -6.23]} m={mat('#F5F6F4', {rough: 0.4, coat: 0.3})} cast={false} />)}</> : null}
    {s > a - 0.1 ? <Roller p={[X + 0.12, 1.18, -6.0]} r={[0, 0, 90]} s={4.2} spin={k * 900} w={0.29} /> : null}
  </>};
};
