// Sensor kata untuk SEMUA teks di aset (label, layar HP, kertas). Kapital & imbuhan ikut tersensor.
const MAP: [RegExp, string][] = [[/(cr)o(t)/gi, '$1*$2'], [/(on)a(ni)/gi, '$1*$2'], [/(bok)e(p)/gi, '$1*$2'], [/\b(c)o(li)(?!n)/gi, '$1*$2'], [/(p)o(rnogr)a(fi)/gi, '$1*$2*$3']];
export const censor = (s: string) => MAP.reduce((t, [re, to]) => t.replace(re, to), s);
