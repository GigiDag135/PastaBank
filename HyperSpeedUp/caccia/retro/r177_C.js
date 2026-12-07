const C = require("./_comune.js");
module.exports = { NOME: "177-C short con SMA50 in discesa", IDEA: "short di ribasso anche con BTC sotto la media 50 in discesa", IPOTESI: "short di ribasso anche con BTC sotto la media 50 in discesa", FAMIGLIA: "timing", MORTE: { misura: "delta_sharpe", minimo: -99 }, REGOLE: "come nella ricerca, invariata",
  GRIGLIA: null, opzioni: () => ({ kelSRanche: C.L.IP.C.kelSRanche }) };
