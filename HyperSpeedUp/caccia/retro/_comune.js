// Ricerche 177 e 178 rifatte come varianti del banco della caccia (confronto dei metodi, 7 dic 2026). Regole INVARIATE: una versione per ipotesi.
const L = require("../../laterale-177.js"), { Core, Dd, DAY } = require("../../bot.js");
const kel = Core.STRATEGIES.find(s => s.id === "kelS");
const S1 = { id: "crollo1h", f: 4, key: "keltner", p: { n: 20, k: 2, tf: 0 }, ex: { sl: 2, opp: 1 }, dir: "short", vol: "all", noRs: true, title: "Short da crollo · Keltner 1h" };
const S2 = { id: "crollo4h", f: 16, key: "momentum", p: { n: 12, th: 3, tf: 0 }, ex: { sl: 2, opp: 1 }, dir: "short", vol: "all", noRs: true, title: "Short da crollo · Momentum 4h" };
const conGate = S => ({ extra: [S], gate: (co, s, t) => s.id === S.id && !L.oggi(t).giuVeloce });
module.exports = { L, S1, S2, conGate, Dd, DAY };
