// Controllo del gate 2: rischio 0,8% deve dare esattamente il bot.
module.exports = {
  NOME: "x900 · controllo del gate 2: rischio per operazione",
  IDEA: "Controllo del banco col gate nuovo.",
  IPOTESI: "Nessuna: con r = 0,8% deve dare esattamente il bot; serve a controllare banco e registro.",
  FAMIGLIA: "sizing",
  MORTE: { misura: "delta_sharpe", minimo: 0.10 },
  REGOLE: "Rischio r (0,6%, 0,8%, 1,0%).",
  GRIGLIA: { r: [0.006, 0.008, 0.010] },
  opzioni: p => ({ opt: { risk: p.r } }),
};
