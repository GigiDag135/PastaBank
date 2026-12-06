// Approfondimento 6 dic: x004 (e 0,30, k 0,5) contro il bot, anni uno per uno e cassaforte; controllo: stesso rischio medio tolto a caso (ogni N-esima entrata).
"use strict";
const X = require("../bot.js"), V = require("./x004_trend_maturo.js"), p = { e: 0.3, k: 0.5 };
const DAL = Date.parse("2025-01-01"), FINE = X.FULL.BTC.t[X.FULL.BTC.t.length - 1];
const f = z => `${z.cagr.toFixed(0)}%/a, discesa ${z.mdd.toFixed(1)}%, rapporto ${z.mar.toFixed(2)}, ${z.H.length} entrate`;
const o = V.opzioni(p, X); let n = 0, tagl = 0; const conta = { mul: (c, t, s, d, B) => { const m = o.mul(c, t, s, d, B); n++; if (m < 1) tagl++; return m; } };
for (let a = 2018; a <= 2026; a++) { const A = Date.parse(a === 2018 ? "2018-04-01" : a + "-01-01"), B = Math.min(Date.parse((a + 1) + "-01-01"), FINE);
  console.log(a, "bot", f(X.prova(A, B, {})), "| variante", f(X.prova(A, B, o))); }
console.log("cassaforte 2025-01 → fine: bot", f(X.prova(DAL, FINE, {})), "| variante", f(X.prova(DAL, FINE, conta)), `| entrate tagliate ${tagl}/${n}`);
// controllo: stesso numero di entrate a metà rischio, ma scelte a turno (non dal regime)
let tot = 0; X.prova(Date.parse("2018-04-01"), DAL, { mul: (c, t, s, d, B) => { tot++; if (o.mul(c, t, s, d, B) < 1) tagl2++; return 1; } }); var tagl2 = 0;
tagl2 = 0; X.prova(Date.parse("2018-04-01"), DAL, { mul: (c, t, s, d, B) => { if (o.mul(c, t, s, d, B) < 1) tagl2++; return 1; } });
const ogni = Math.max(1, Math.round(tot / tagl2)); let i = 0; const ctr = { mul: () => (++i % ogni === 0 ? 0.5 : 1) };
console.log(`controllo (metà rischio a 1 entrata ogni ${ogni}, al buio): `, f(X.prova(Date.parse("2018-04-01"), DAL, ctr)), "| variante buio", f(X.prova(Date.parse("2018-04-01"), DAL, o)), "| bot buio", f(X.prova(Date.parse("2018-04-01"), DAL, {})));
