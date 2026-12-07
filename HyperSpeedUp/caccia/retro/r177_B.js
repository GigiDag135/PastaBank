const C = require("./_comune.js");
module.exports = { NOME: "177-B filtro laterale ER30<0,20", IDEA: "niente long quando l'efficienza di BTC a 30 giorni è sotto 0,20", IPOTESI: "niente long quando l'efficienza di BTC a 30 giorni è sotto 0,20", FAMIGLIA: "timing", MORTE: { misura: "delta_sharpe", minimo: -99 }, REGOLE: "come nella ricerca, invariata",
  GRIGLIA: null, opzioni: () => ({ gate: C.L.IP.B.gate }) };
