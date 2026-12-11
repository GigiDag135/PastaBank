// Ricerca 235 strada 4 (Gigi 11 dic: «più vantaggio dallo stesso meccanismo»). Regole scritte prima. Diversa da x010 (trailing STRETTO aggiunto al segnale opposto, dopo k R).
module.exports = {
  NOME: "x017 · uscita lunga: i long seguono la tendenza senza il segnale opposto",
  IDEA: "Le entrate di HC restano identiche; per i long (kel1h, mom1h, sq4h) si toglie l'uscita al segnale opposto di 1h-4h e la si sostituisce con un trailing largo a k volte la distanza dello stop iniziale, attivo da subito.",
  IPOTESI: "Il meccanismo che fa guadagnare HC è la tendenza crypto di giorni-settimane (234: BTC tendenza 20 g Sharpe 1,35, rottura +1,05 ATR in 5 g). Il segnale opposto su 1h-4h chiude i long al primo rientro di breve e perde la parte lenta della tendenza; in x010 le operazioni oltre 7 giorni facevano +163R in diagnosi. Un'uscita più lenta tiene la parte lenta.",
  FAMIGLIA: "uscita",
  MORTE: { misura: "delta_sharpe", minimo: 0.10 },
  REGOLE: "Solo long delle entrate del bot (kel1h, mom1h, sq4h; non piramide, non short): ex.opp = 0 (niente uscita al segnale opposto). Uscita quando una chiusura a 15 min scende sotto (miglior prezzo toccato dall'entrata − k × distanza dello stop iniziale). Stop iniziale, piramide, short, rischio invariati. Griglia k = 1,5 / 2,5 / 4.",
  GRIGLIA: { k: [1.5, 2.5, 4] },
  opzioni: (p, X) => {
    const LONG = new Set(["kel1h", "mom1h", "sq4h"]);
    const strats = X.Core.STRATEGIES.filter(s => X.Core.PRESET.strats.includes(s.id)).map(s => LONG.has(s.id) ? Object.assign({}, s, { ex: Object.assign({}, s.ex, { opp: 0 }) }) : s);
    return { strats, opt: { uscitaTempo: (pos, bar) => {
      if (pos.by === "piramide" || pos.side < 0 || !LONG.has(pos.strat) || !pos.slD) return false;
      return bar.c <= pos._mx - p.k * pos.slD; } } };
  },
};
