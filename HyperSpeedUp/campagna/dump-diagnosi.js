// Campagna straordinaria 7 dic 2026: operazioni e conto giornaliero del bot di oggi SOLO nel troncone di diagnosi (DIAG_FINO), per i controlli preliminari.
"use strict";
const X = require("../bot.js"), fs = require("fs");
const A = Date.parse("2018-04-01"), FINE = Date.parse(process.env.DIAG_FINO);
const z = X.prova(A, FINE);
const vol = (c, t) => { const C = X.FULL[c]; let lo = 0, hi = C.t.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (C.t[m] < t) lo = m + 1; else hi = m; }
  let a = 0, b = 0; for (let k = lo - 4; k < lo; k++) a += C.v[k]; for (let k = lo - 84; k < lo - 4; k++) b += C.v[k]; return b > 0 ? (a / 4) / (b / 80) : null; };
const ops = z.H.map(x => ({ t: x.opened, chiusa: x.closed, coin: x.coin, strat: x.strat, side: x.side, r: x.r, why: x.why, lev: x.lev, vrel: vol(x.coin, x.opened) }));
const d = {}; for (const [t, v] of z.curve) d[new Date(t).toISOString().slice(0, 10)] = v;
fs.writeFileSync(process.argv[2], JSON.stringify({ fino: process.env.DIAG_FINO, ops, conto: d }));
console.log(ops.length, "operazioni", Object.keys(d).length, "giorni");
