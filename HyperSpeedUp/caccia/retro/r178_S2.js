const C = require("./_comune.js");
module.exports = { NOME: "178-S2 Momentum 4h short da crollo", IDEA: "short momentum 4h con BTC sotto la media 50 in discesa", IPOTESI: "short momentum 4h con BTC sotto la media 50 in discesa", FAMIGLIA: "universo", MORTE: { misura: "delta_sharpe", minimo: -99 }, REGOLE: "come nella ricerca, invariata",
  GRIGLIA: null, opzioni: () => (C.conGate(C.S2)) };
