// helper animasi video klip (waktu dalam DETIK kecuali disebut)
export const cl = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
export const lin = (t: number, a: number, b: number) => cl((t - a) / (b - a));
export const eio = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
export const eout = (x: number) => 1 - Math.pow(1 - cl(x), 3);
export const ein = (x: number) => Math.pow(cl(x), 3);
// overshoot kecil (back-out)
export const bout = (x: number, s = 1.6) => { x = cl(x) - 1; return x * x * ((s + 1) * x + s) + 1; };
export const ramp = (t: number, a: number, b: number, f = eio) => f(lin(t, a, b));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
// denyut singkat setelah event (naik cepat, turun pelan): 0..1
export const pulse = (dt: number, up = 0.05, down = 0.45) => (dt < 0 ? 0 : dt < up ? dt / up : Math.max(0, 1 - (dt - up) / down));
export const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
