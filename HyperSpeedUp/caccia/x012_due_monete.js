// Scheda: Jeriko-OS/strategyhunter/caccia/schede/hypercrypto-x012_due_monete.md. Regole scritte prima (7 dic 2026, caccia extra).
module.exports = {
  NOME: "x012 · due monete nella classifica a rischio ridotto",
  IDEA: "Oggi entra solo la moneta più forte; con le due più forti e meno rischio per operazione il conto dipende meno da una moneta sola.",
  IPOTESI: "Concentrarsi su una moneta prende il miglior trend ma lega il conto ai suoi falsi segnali; due monete a rischio ridotto hanno errori in parte diversi (BTC ed ETH non hanno sempre gli stessi falsi break), quindi curva più liscia a parità di rischio totale. Diagnosi 2018-19: 108 entrate su 151 senza altre posizioni aperte; ETH R 0,42 contro BTC 1,21 (stessi periodi, esiti diversi).",
  FAMIGLIA: "sizing",
  MORTE: { misura: "delta_sharpe", minimo: 0.10 },
  REGOLE: "Classifica «le 2 più forti» invece di 1 (rs.top = 2) e rischio per operazione r invece di 0,8%. Tetto e ibrido come il bot. Griglia r = 0,4% / 0,6%.",
  GRIGLIA: { r: [0.004, 0.006] },
  opzioni: (p, X) => ({ opt: { rs: { lbs: X.Core.RS.lbs, top: 2 }, risk: p.r } }),
};
