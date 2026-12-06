// Regole scritte prima (6 dic 2026, sera): rischio scalato sulla volatilità di BTC. Volatilità annua dei rendimenti giornalieri di BTC
// negli ultimi 30 giorni CHIUSI prima dell'entrata: rischio × min(cap, max(0,5, bersaglio / volatilità)).
// Griglia bersaglio ∈ {40%, 55%, 70%}, cap ∈ {1,25; 1,5}. Idea: rischiare meno quando il mercato è agitato, di più quando è calmo.
module.exports = {
  NOME: "x003 · rischio secondo la volatilità di BTC",
  IDEA: "Più rischio quando BTC è calmo, meno quando è agitato.",
  REGOLE: "Rischio × min(cap, max(0,5, bersaglio / volatilità annua di BTC a 30 giorni, solo giorni chiusi)). Griglia bersaglio 40/55/70%, cap 1,25/1,5.",
  GRIGLIA: { b: [0.40, 0.55, 0.70], cap: [1.25, 1.5] },
  opzioni: (p, X) => {
    const D = X.Dd.BTC, DAY = X.DAY, cache = new Map();
    const vol = t => { const g = Math.floor(t / DAY); if (cache.has(g)) return cache.get(g);
      let lo = 0, hi = D.t.length - 1, j = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (D.t[m] + DAY <= t) { j = m; lo = m + 1; } else hi = m - 1; }
      let v = null; if (j >= 31) { const r = []; for (let k = j - 29; k <= j; k++) r.push(Math.log(D.c[k] / D.c[k - 1])); const mu = r.reduce((s, x) => s + x, 0) / r.length;
        v = Math.sqrt(r.reduce((s, x) => s + (x - mu) ** 2, 0) / r.length * 365); }
      cache.set(g, v); return v; };
    return { mul: (c, t) => { const v = vol(t); return v ? Math.min(p.cap, Math.max(0.5, p.b / v)) : 1; } };
  },
};
