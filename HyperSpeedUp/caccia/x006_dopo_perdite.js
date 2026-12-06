// Regole scritte prima (6 dic 2026, seconda corsa). Diagnosi: dopo 0-1 perdite chiuse di fila R 0,28-0,57; dopo 2+ perdite R 0,7-2,0. La pausa dopo 3 stop (177-A) non passava.
// n = numero di operazioni (entrate, non piramide né parziali, tutte le monete) chiuse in perdita di fila subito prima dell'entrata. Se n ≥ m → rischio × k (tetto del bot invariato).
module.exports = {
  NOME: "x006 · più rischio dopo perdite di fila",
  IDEA: "Le perdite di fila vengono dal laterale che precede la rottura vera: dopo m stop di fila il segnale dopo è migliore, più rischio (l'opposto della pausa 177-A).",
  REGOLE: "Rischio × k se le ultime m entrate chiuse (tutte le monete, non piramide né parziali) sono tutte in perdita. Griglia m = 2 / 3 / 4; k = 1,25 / 1,5.",
  GRIGLIA: { m: [2, 3, 4], k: [1.25, 1.5] },
  opzioni: (p, X) => ({ mul: (c, t, s, dir, B) => {
    const h = B.history; let n = 0; for (let i = h.length - 1; i >= 0 && n < p.m; i--) { const x = h[i]; if (x.partial || x.by === "piramide" || x.closed > t) continue; if (x.r < 0) n++; else break; }
    return n >= p.m ? p.k : 1; } }),
};
