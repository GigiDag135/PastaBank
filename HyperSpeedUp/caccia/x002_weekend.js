// Regole scritte prima (6 dic 2026, sera): entrate nel fine settimana (sabato e domenica UTC) con rischio × w.
// Griglia w ∈ {0; 0,5; 1} (1 = bot di oggi). Idea: nel weekend i volumi sono bassi e le rotture più spesso false.
module.exports = {
  NOME: "x002 · meno rischio nel fine settimana",
  IDEA: "Ridurre o saltare le entrate di sabato e domenica, quando il mercato è più sottile.",
  REGOLE: "Entrate con apertura di sabato o domenica (UTC): rischio × w. Griglia w = 0 / 0,5 / 1 (1 = bot di oggi).",
  GRIGLIA: { w: [0, 0.5, 1] },
  opzioni: p => ({ mul: (c, t) => { const g = new Date(t).getUTCDay(); return g === 0 || g === 6 ? p.w : 1; } }),
};
