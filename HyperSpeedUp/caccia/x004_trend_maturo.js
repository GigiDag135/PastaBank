// Regole scritte prima (6 dic 2026, seconda corsa della sera). Diagnosi: entrate con BTC in trend efficiente sopra la media 200 → R 0,12 (85), il regime peggiore.
// er = |C(j) − C(j−30)| / somma |ΔC| sugli ultimi 30 giorni CHIUSI di BTC; trend maturo = er > e e chiusura > media 200 giorni. Rischio delle entrate nuove × k (piramide invariata).
module.exports = {
  NOME: "x004 · meno rischio quando il trend di BTC è già maturo",
  IDEA: "Con BTC in salita efficiente e sopra la media 200 le rotture arrivano tardi: meno rischio sulle entrate nuove.",
  REGOLE: "Entrate nuove (non piramide): rischio × k se efficienza 30 g di BTC > e e BTC > media 200 g (solo giorni chiusi). Griglia e = 0,25 / 0,30 / 0,35; k = 0,5 / 0,75.",
  GRIGLIA: { e: [0.25, 0.30, 0.35], k: [0.5, 0.75] },
  opzioni: (p, X) => {
    const D = X.Dd.BTC, DAY = X.DAY, cache = new Map();
    const stato = t => { const g = Math.floor(t / DAY); if (cache.has(g)) return cache.get(g);
      let lo = 0, hi = D.t.length - 1, j = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (D.t[m] + DAY <= t) { j = m; lo = m + 1; } else hi = m - 1; }
      let v = false; if (j >= 200) { let s = 0; for (let k = j - 29; k <= j; k++) s += Math.abs(D.c[k] - D.c[k - 1]); let m = 0; for (let k = j - 199; k <= j; k++) m += D.c[k];
        v = s > 0 && Math.abs(D.c[j] - D.c[j - 30]) / s > p.e && D.c[j] > m / 200; }
      cache.set(g, v); return v; };
    return { mul: (c, t) => stato(t) ? p.k : 1 };
  },
};
