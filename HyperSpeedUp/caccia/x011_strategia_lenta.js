// Scheda: Jeriko-OS/strategyhunter/caccia/schede/hypercrypto-x011_strategia_lenta.md. Regole scritte prima (7 dic 2026, caccia extra).
module.exports = {
  NOME: "x011 · seconda strategia più lenta affiancata",
  IDEA: "Il bot guarda solo 1h-4h: si aggiunge una delle strategie lente già nel motore (kel4h, mom8h, ema4h), con le stesse regole di rischio e classifica.",
  IPOTESI: "Il trend following funziona meglio diversificando gli orizzonti (velocità diverse si fermano in momenti diversi): una strategia lenta prende i trend che le veloci perdono nel laterale (kel1h nel laterale −0,35R su 34 nella diagnosi 2018-19) e sbaglia in momenti diversi.",
  FAMIGLIA: "universo",
  MORTE: { misura: "delta_sharpe", minimo: 0.10 },
  REGOLE: "Strategie del bot + una strategia s di Core.STRATEGIES (uscite e stop suoi: stop 2 ATR, segnale opposto), stesso rischio, stessa classifica e piramide. Griglia s = kel4h / mom8h / ema4h.",
  GRIGLIA: { s: ["kel4h", "mom8h", "ema4h"] },
  opzioni: (p, X) => ({ extra: [X.Core.STRATEGIES.find(z => z.id === p.s)] }),
};
