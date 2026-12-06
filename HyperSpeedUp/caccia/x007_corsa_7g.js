// Regole scritte prima (6 dic 2026, terza corsa). Diagnosi (solo fino al 2024): long dopo che la moneta è salita 5-15% nei 7 giorni prima → R 0,34 (61), >15% → 0,64 (22), contro 1,3-1,5 sotto il 5%.
// r7 = rendimento della moneta sulle ultime 7 chiusure giornaliere CHIUSE prima dell'entrata. Long con r7 > s% → rischio × k. Short invariati.
module.exports = {
  NOME: "x007 · meno rischio sui long dopo una settimana di corsa",
  IDEA: "Un long che arriva dopo una settimana già salita molto entra tardi (movimento già preso): meno rischio.",
  REGOLE: "Solo long: rischio × k se la moneta è salita più di s% nelle ultime 7 chiusure giornaliere (solo giorni chiusi). Griglia s = 5 / 10 %; k = 0,5 / 0,75.",
  GRIGLIA: { s: [5, 10], k: [0.5, 0.75] },
  opzioni: (p, X) => ({ mul: (c, t, s, dir) => {
    if (!(dir > 0)) return 1; const D = X.Dd[c], DAY = X.DAY;
    let lo = 0, hi = D.t.length - 1, j = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (D.t[m] + DAY <= t) { j = m; lo = m + 1; } else hi = m - 1; }
    return j >= 7 && (D.c[j] / D.c[j - 7] - 1) * 100 > p.s ? p.k : 1; } }),
};
