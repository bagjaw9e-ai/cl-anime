// 14 · Insert meja ruang tamu: dua cangkir teh, yang satu masih penuh dan sudah tidak beruap.
import {React, House, Pillow, TeaCup, ease, L_TAMU, mix, type ShotFn} from './kit';
export const S14: ShotFn = ({t, u}) => ({
  cam: {p: [mix(0.16, 0.04, ease(u)), 0.92, mix(-5.42, -5.3, u)], at: [0.0, 0.39, -4.44], fov: 38}, light: L_TAMU, look: {near: 3, far: 10, dof: {d: 1.08, r: 1.7, k: 0.85}}, node: <>
    <House t={t} back={false} ladder={null} table={false} rain={false} counter={false} />
    <TeaCup p={[0.115, 0.331, -4.5]} r={[0, 200, 0]} s={1.3} full={0.97} /><TeaCup p={[-0.135, 0.331, -4.4]} r={[0, -30, 0]} s={1.3} full={0.06} tea="#7A4018" />
    <Pillow p={[-0.42, 0.55, -3.45]} r={[-14, 200, 14]} s={0.85} />
  </>,
});
