// Regole scritte prima (6 dic 2026, seconda corsa). Diagnosi: rientro sulla stessa moneta dopo un'operazione vinta → R 0,46-0,58 (167) contro 0,94-1,03 dopo una persa (449).
// Ultima operazione CHIUSA (non piramide, non parziale) sulla stessa moneta prima dell'entrata: se r > 0 e chiusa da meno di g giorni → rischio × k.
module.exports = {
  NOME: "x005 · meno rischio sul rientro dopo una vincita",
  IDEA: "Dopo un trend chiuso in guadagno la moneta ha già fatto il suo movimento: il rientro rende la metà, quindi meno rischio.",
  REGOLE: "Rischio × k se l'ultima operazione chiusa sulla stessa moneta (entrate, non piramide né parziali) è vinta e chiusa da meno di g giorni. Griglia g = 3 / 10 / 9999; k = 0,5 / 0,75.",
  GRIGLIA: { g: [3, 10, 9999], k: [0.5, 0.75] },
  opzioni: (p, X) => ({ mul: (c, t, s, dir, B) => {
    const h = B.history; for (let i = h.length - 1; i >= 0; i--) { const x = h[i]; if (x.coin !== c || x.partial || x.by === "piramide" || x.closed > t) continue;
      return x.r > 0 && t - x.closed < p.g * X.DAY ? p.k : 1; }
    return 1; } }),
};
