// Scheda: Jeriko-OS/strategyhunter/caccia/schede/hypercrypto-x010_trailing.md. Regole scritte prima (7 dic 2026, caccia extra).
module.exports = {
  NOME: "x010 · trailing largo dopo k R di guadagno",
  IDEA: "I trend lunghi fanno tutto il guadagno ma restituiscono parte del profitto prima del segnale opposto: un trailing largo, attivo solo dopo k R, li chiude prima.",
  IPOTESI: "I trend crypto finiscono spesso con un crollo rapido (liquidazioni dei long a leva) che il segnale opposto su 1h-4h vede in ritardo; un trailing a k volte il rischio, acceso solo quando il guadagno è già k R, protegge il profitto senza toccare le operazioni giovani. Diagnosi 2018-19: le 18 operazioni oltre 7 giorni fanno +163R, gli stop −100R. È anche il controllo giusto del pareggio x008.",
  FAMIGLIA: "uscita",
  MORTE: { misura: "delta_sharpe", minimo: 0.10 },
  REGOLE: "Solo entrate del bot (non piramide): quando il miglior prezzo toccato supera entrata + k × distanza dello stop, se una chiusura a 15 min torna sotto (miglior prezzo − k × distanza dello stop) → uscita. Short simmetrico. Griglia k = 3 / 5 / 8.",
  GRIGLIA: { k: [3, 5, 8] },
  opzioni: (p) => ({ opt: { uscitaTempo: (pos, bar) => {
    if (pos.by === "piramide" || !pos.slD) return false; const L = pos.side > 0, d = p.k * pos.slD;
    if (L ? pos._mx < pos.entry + d : pos._mx > pos.entry - d) return false;
    return L ? bar.c <= pos._mx - d : bar.c >= pos._mx + d; } } }),
};
