const C = require("./_comune.js");
module.exports = { NOME: "178-S1 Keltner 1h short da crollo", IDEA: "short Keltner 1h senza filtro di volatilità con BTC sotto la media 50 in discesa", IPOTESI: "short Keltner 1h senza filtro di volatilità con BTC sotto la media 50 in discesa", FAMIGLIA: "universo", MORTE: { misura: "delta_sharpe", minimo: -99 }, REGOLE: "come nella ricerca, invariata",
  GRIGLIA: null, opzioni: () => (C.conGate(C.S1)) };
