// Regole scritte prima (6 dic 2026, terza corsa). Diagnosi (fino al 2024): 289 stop a −1R (−294R) contro 173 uscite su segnale opposto (+757R); i guadagni vengono tutti dai trend lunghi.
// Uscita a pareggio: se l'operazione (entrate del bot, non piramide) ha toccato almeno +k R (miglior prezzo pos._mx) e poi una candela da 15 min chiude sotto il prezzo d'entrata → chiude.
module.exports = {
  NOME: "x008 · uscita a pareggio dopo aver toccato +k R",
  IDEA: "Una rottura che è andata avanti di k volte il rischio e poi torna al prezzo d'entrata è fallita: si esce a pareggio invece di aspettare lo stop a −1R.",
  REGOLE: "Solo entrate del bot (non piramide): se il miglior prezzo toccato ha superato entrata + k × distanza dello stop e la chiusura a 15 min torna oltre l'entrata (contro) → uscita. Griglia k = 1 / 1,5 / 2 / 3.",
  GRIGLIA: { k: [1, 1.5, 2, 3] },
  opzioni: (p) => ({ opt: { uscitaTempo: (pos, bar) => {
    if (pos.by === "piramide" || !pos.slD) return false; const L = pos.side > 0;
    const andato = L ? pos._mx >= pos.entry + p.k * pos.slD : pos._mx <= pos.entry - p.k * pos.slD;
    return andato && (L ? bar.c <= pos.entry : bar.c >= pos.entry); } } }),
};
