// Diagnosi HyperCrypto per la caccia: dove perde il bot di oggi (copia in bot.js). Uso: node caccia/diagnosi.js  (solo lettura)
"use strict";
const X = require("../bot.js"), DAY = X.DAY, D = X.Dd.BTC;
// Fino a dove: DIAG_FINO (AAAA-MM-GG), che il motore prende dal troncone di DIAGNOSI del gate 2.1 (Jeriko-OS caccia/gate.py --tronconi).
// Senza DIAG_FINO resta il 2025-01-01 di prima, che però cade dentro la PROVA del gate (2020-24): usarlo solo per confronto.
const A = Date.parse("2018-04-01"), FINE = Date.parse(process.env.DIAG_FINO || "2025-01-01");
if (!process.env.DIAG_FINO) console.log("ATTENZIONE: DIAG_FINO mancante, diagnosi fino al 2025 (dentro la prova del gate)"); else console.log("diagnosi fino al", process.env.DIAG_FINO);
const z = X.prova(A, FINE), H = z.H, T = z.tutte;
console.log(`bot 2018-04 → fine: ${z.cagr.toFixed(0)}%/a, discesa ${z.mdd.toFixed(1)}%, rapporto ${z.mar.toFixed(2)}, ${H.length} entrate (+${T.length - H.length} piramide)`);
const riga = (k, a) => { const s = a.reduce((x, y) => x + y.r, 0), w = a.filter(x => x.r > 0).length; return `- ${k}: n ${a.length}, R medio ${(s / a.length).toFixed(2)}, somma ${s.toFixed(1)}R, vinte ${(100 * w / a.length).toFixed(0)}%`; };
const grp = (tit, f, L = H) => { const g = {}; for (const x of L) (g[f(x)] = g[f(x)] || []).push(x); console.log("\n## " + tit); for (const k of Object.keys(g).sort()) console.log(riga(k, g[k])); };
const y = t => new Date(t).getUTCFullYear();
grp("anno", x => y(x.opened)); grp("moneta", x => x.coin); grp("strategia", x => x.strat); grp("lato", x => x.side > 0 ? "long" : "short");
grp("uscita", x => x.why); grp("piramide per anno", x => y(x.opened), T.filter(x => x.by === "piramide"));
grp("modalità ribasso il giorno d'entrata", x => X.giu(x.opened) ? "giù" : "no");
const idx = t => { let lo = 0, hi = D.t.length - 1, j = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (D.t[m] + DAY <= t) { j = m; lo = m + 1; } else hi = m - 1; } return j; };
const reg = t => { const j = idx(t); if (j < 200) return "?"; let p = 0; for (let k = j - 29; k <= j; k++) p += Math.abs(D.c[k] - D.c[k - 1]); const er = Math.abs(D.c[j] - D.c[j - 30]) / p;
  let m = 0; for (let k = j - 199; k <= j; k++) m += D.c[k]; m /= 200; return (er > 0.25 ? "trend" : (er < 0.12 ? "laterale-stretto" : "laterale")) + (D.c[j] > m ? "-sopra200" : "-sotto200"); };
grp("regime BTC (efficienza 30 g, media 200)", x => reg(x.opened));
const dist = t => { const j = idx(t); if (j < 30) return "?"; let hi = 0; for (let k = j - 29; k <= j; k++) hi = Math.max(hi, D.c[k]); const d = (D.c[j] / hi - 1) * 100; return d > -3 ? "a <3% dal massimo 30 g" : d > -10 ? "3-10% sotto" : d > -20 ? "10-20% sotto" : ">20% sotto"; };
grp("BTC rispetto al massimo di 30 giorni (long)", x => dist(x.opened), H.filter(x => x.side > 0));
grp("durata", x => { const h = (x.closed - x.opened) / 3600000; return h < 12 ? "a <12h" : h < 48 ? "b 12-48h" : h < 168 ? "c 2-7g" : "d >7g"; });
// serie di perdite e cosa succede dopo
const ch = [...H].sort((a, b) => a.closed - b.closed); let s = 0; const ser = [];
for (const x of ch) { if (x.r < 0) s++; else { if (s) ser.push(s); s = 0; } }
console.log("\n## serie di perdite di fila più lunghe", ser.sort((a, b) => a - b).slice(-8), "· ≥5:", ser.filter(x => x >= 5).length);
const g = {}; for (const x of H) { const prima = ch.filter(c => c.closed <= x.opened); let k = 0; while (k < 5 && prima.length - 1 - k >= 0 && prima[prima.length - 1 - k].r < 0) k++; (g[k] = g[k] || []).push(x); }
console.log("\n## esito dopo k perdite chiuse di fila"); for (const k of Object.keys(g)) console.log(riga(k + " perdite prima", g[k]));
// stessa moneta: esito dopo l'ultima operazione sulla stessa moneta e strategia
const g2 = {}; for (const x of H) { const p = ch.filter(c => c.closed <= x.opened && c.coin === x.coin); const l = p[p.length - 1]; const k = !l ? "nessuna" : (l.r < 0 ? "ultima persa" : "ultima vinta") + ((x.opened - l.closed) < 3 * DAY ? " <3g" : " ≥3g"); (g2[k] = g2[k] || []).push(x); }
console.log("\n## stessa moneta: dopo l'ultima chiusa"); for (const k of Object.keys(g2).sort()) console.log(riga(k, g2[k]));
// curva: mesi peggiori e discese
const mm = {}; for (const [t, v] of z.curve) { const k = new Date(t).toISOString().slice(0, 7); (mm[k] = mm[k] || [v, v])[1] = v; }
const r = Object.entries(mm).map(([k, v]) => [k, (v[1] / v[0] - 1) * 100]).sort((a, b) => a[1] - b[1]);
console.log("\n## mesi peggiori", r.slice(0, 10).map(x => `${x[0]} ${x[1].toFixed(1)}%`).join(", "));
let pk = 0, st = 0; const dd = {}; for (const [t, v] of z.curve) { if (v >= pk) { pk = v; st = t; } else { const q = 1 - v / pk; if (!dd[st] || dd[st][0] < q) dd[st] = [q, t]; } }
console.log("## discese peggiori", Object.entries(dd).sort((a, b) => b[1][0] - a[1][0]).slice(0, 6).map(([a, [q, t]]) => `${new Date(+a).toISOString().slice(0, 10)}→${new Date(t).toISOString().slice(0, 10)} −${(100 * q).toFixed(1)}%`).join("; "));
// ---- dimensioni in più (6 dic, terza corsa), solo prima del 2025-01 ----
grp("strategia × lato", x => x.strat + (x.side > 0 ? " long" : " short"));
grp("ora UTC d'entrata (blocchi 6h)", x => String(Math.floor(new Date(x.opened).getUTCHours() / 6) * 6).padStart(2, "0"));
grp("leva usata (stop stretto = leva alta)", x => x.lev >= 30 ? "c ≥30" : x.lev >= 15 ? "b 15-29" : "a <15");
grp("strategia × regime", x => x.strat + " " + reg(x.opened).split("-")[0]);
const posAperte = x => H.filter(y => y !== x && y.opened < x.opened && y.closed > x.opened).length;
grp("altre posizioni aperte all'entrata", x => String(Math.min(posAperte(x), 3)));
const mos = (c, t, n) => { const Dc = X.Dd[c]; let lo = 0, hi = Dc.t.length - 1, j = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (Dc.t[m] + DAY <= t) { j = m; lo = m + 1; } else hi = m - 1; } return j >= n ? (Dc.c[j] / Dc.c[j - n] - 1) * 100 : null; };
grp("long: rendimento della moneta nei 7 giorni prima", x => { const m = mos(x.coin, x.opened, 7); return m == null ? "?" : m < 0 ? "a <0" : m < 5 ? "b 0-5" : m < 15 ? "c 5-15" : "d >15"; }, H.filter(x => x.side > 0));
grp("long: rendimento della moneta nei 90 giorni prima", x => { const m = mos(x.coin, x.opened, 90); return m == null ? "?" : m < 0 ? "a <0" : m < 30 ? "b 0-30" : m < 80 ? "c 30-80" : "d >80"; }, H.filter(x => x.side > 0));
grp("piramide: esito secondo la strategia", x => x.strat, T.filter(x => x.by === "piramide"));
grp("stop: quanto è durata", x => { const h = (x.closed - x.opened) / 3600000; return h < 4 ? "a <4h" : h < 12 ? "b 4-12h" : h < 48 ? "c 12-48h" : "d >48h"; }, H.filter(x => x.why === "Stop loss"));
