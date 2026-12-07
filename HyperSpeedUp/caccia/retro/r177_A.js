const C = require("./_comune.js");
module.exports = { NOME: "177-A pausa 7 g dopo 3 stop", IDEA: "pausa di 7 giorni dopo 3 stop di fila sulla stessa moneta e lato", IPOTESI: "pausa di 7 giorni dopo 3 stop di fila sulla stessa moneta e lato", FAMIGLIA: "timing", MORTE: { misura: "delta_sharpe", minimo: -99 }, REGOLE: "come nella ricerca, invariata",
  GRIGLIA: null, opzioni: () => ({ gate: C.L.IP.A.gate }) };
