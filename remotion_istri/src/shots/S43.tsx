// 43 · Tracking rendah menyusuri tembok (komposisi referensi detik 82). Rol cat lewat, noda basah muncul lagi di belakangnya.
import {React, Wall, floorGeo, HandProp, dampTex, Roller, G, glow, mat, PAL, T, NoMirror, tileTex, wallTex, wetFloor, ease, mix, Skirt, Tuft, type ShotFn} from './kit';
export const S43: ShotFn = ({t, u, s, d}) => {
  const Z = -1.05, X0 = -3.2, cx = mix(-1.55, 0.75, u), rx = cx + mix(2.15, 2.5, u), up = Math.sin(s * 7) * 0.06; const P: number[] = [-1.25, -0.42, 0.42, 1.26, 2.1];
  return {cam: {p: [cx, 0.5, 0.36], at: [cx + 1.75, 0.74, Z], fov: 54, roll: -2}, light: {key: {p: [cx - 1.4, 3.4, 2.6], c: '#FFF1DC', i: 0.95, at: [cx + 1.6, 0.5, -0.8], span: 2.6}, hemi: {sky: '#DCE6EE', ground: '#77809A', i: 0.95}, amb: 0.14, env: 0.55, pts: [{p: [cx + 3.4, 1.6, 0.2], c: '#FFB95A', i: 1.0, d: 3.5}]}, look: {near: 2.8, far: 8.5}, node: <>
    <NoMirror><mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.8, 0, 0]} geometry={floorGeo(11, 2.6)} material={wetFloor(tileTex('dapur', PAL.tile, [1, 1]), '#ffffff', {wet: 0.95})} receiveShadow /></NoMirror>
    <Wall p={[1.8, 1.3, Z - 0.06]} s={[11, 2.6, 0.12]} tex={wallTex('dapur')} />
    <mesh position={[(X0 + rx) / 2, 0.8, Z + 0.004]} scale={[rx - X0, 1, 1]} geometry={G.plane(1, 1.3, 8, 4)} material={mat('#E3E5E0', {rough: 0.5, env: 0.5, coat: 0.2, wx: [0.04, 0, 0]})} receiveShadow />{Array.from({length: 8}, (_, i) => <T key={i} g={G.box()} s={[rx - X0, 0.004, 0.002]} p={[(X0 + rx) / 2, 0.22 + i * 0.16, Z + 0.006]} c="#E6E9E8" cast={false} />)}
    {P.map((x, i) => { const k = ease((rx - x - 0.42) / 0.62); return k > 0.01 ? <mesh key={i} position={[x, 0.86 - (i % 2) * 0.16, Z + 0.0085]} scale={[0.62 + 0.38 * k, 0.62 + 0.38 * k, 1]} geometry={G.plane(0.86, 1.04, 2, 2)} material={glow('#D7DEDF', {map: dampTex(i % 4), alpha: Math.round(k * 17) / 20})} renderOrder={2} /> : null; })}
    <Skirt p={[1.8, 0, Z]} L={11} /><Tuft k="s43" fern at={[[-0.9, 0, Z + 0.05], [0.62, 0, Z + 0.05], [1.9, 0, Z + 0.05], [3.3, 0, Z + 0.05]]} seed={9} />
    <Roller p={[rx, 0.84 + up, Z + 0.072]} r={[0, 0, 90]} s={1.5} spin={s * 520} w={0.44} />
    <HandProp who="dedi" side={-1} p={[rx + 0.36, 0.84 + up - 0.03, Z + 0.17]} f={[0.1, 0.85, -0.5]} n={[-0.2, -0.6, -0.75]} from={[rx + 0.62, 0.52 + up, Z + 0.5]} pose="hold" />
  </>};
};
