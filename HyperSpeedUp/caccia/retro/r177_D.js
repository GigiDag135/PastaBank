const { Dd, DAY, E } = require("../../bot.js");
const D = Dd.BTC, A = E.atr(D, 14), ner = new Set();
for (let j = 200; j < D.t.length; j++) { const v = A[j] / D.c[j], w = []; for (let k = j - 179; k <= j; k++) w.push(A[k] / D.c[k]); w.sort((a, b) => a - b); if (v >= 1.5 * w[90]) ner.add(Math.floor(D.t[j] / DAY) + 1); }
module.exports = { NOME: "177-D stop 1,25× con volatilità BTC alta", IDEA: "stop più largo (stesso rischio in $) quando l'ATR di BTC è 1,5 volte la mediana di 180 giorni",
  IPOTESI: "stop più largo con volatilità alta", FAMIGLIA: "uscita", MORTE: { misura: "delta_sharpe", minimo: -99 }, REGOLE: "come nella ricerca 177 round 2, invariata",
  GRIGLIA: null, opzioni: () => ({ opt: { slMul: (co, t) => ner.has(Math.floor(t / DAY)) ? 1.25 : 1 } }) };
