// Caccia sui desk · HyperCrypto (copia del bot in HyperSpeedUp, il bot vero NON si tocca). GATE 2 dal 7 dic 2026 (revisione di Gigi).
// Uso (dati: comandi in Jeriko-OS/strategyhunter/caccia/PILOTA.md):  node caccia-desk.js caccia/<variante>.js <cartella Jeriko-OS/strategyhunter/caccia>
// Una variante: module.exports = { NOME, IDEA, IPOTESI, FAMIGLIA (timing|uscita|sizing|universo|esecuzione), MORTE: {misura, minimo|massimo},
//   REGOLE (scritte prima), GRIGLIA: {k: [..]} (max 24 combinazioni), opzioni: (p, X) => o }
//   o = ganci di prova() in bot.js (strats, opt, gate, mul, extra, extras, coins, uscitaTempo, pyrMul, slMul, ...); X = require("./bot.js").
// Qui si simula soltanto: rendimenti giornalieri a costi normali e doppi + turnover, dal 2018-04 alla fine dei dati, per il bot e per ogni combinazione.
// Il giudizio lo dà UN SOLO giudice per tutti i desk: Jeriko-OS/strategyhunter/caccia/gate.py, versione 2.1 (tronconi diagnosi ≤2019 / prova 2020-24 / cassaforte, costi ×2 a bot e variante, t della differenza,
// soglie di effetto, criterio di morte, Deflated Sharpe della curva col conteggio del trimestre, PBO, un tocco di cassaforte; registro_tentativi.jsonl).
// Costi per venue (Hyperliquid, scaglione base): taker 0,045% a lato, slittamento 0,01%, funding 0,01% ogni 8 ore (DEFAULTS di core.js); stress = tutto ×2.
"use strict";
const fs = require("fs"), path = require("path"), os = require("os"), crypto = require("crypto"), { execFileSync } = require("child_process");
const X = require("./bot.js"), { prova } = X;
const [, , fileV, cartJ] = process.argv;
const A = Date.parse("2018-04-01"), FINE = X.FULL.BTC.t[X.FULL.BTC.t.length - 1];
const D = X.Core.DEFAULTS, COSTI2 = { fee: 2 * D.fee, feeIn: 2 * D.feeIn, slip: 2 * D.slip, funding: 2 * D.funding };
const comb = g => { if (!g) return [null]; const ks = Object.keys(g); let r = [{}]; for (const k of ks) r = r.flatMap(x => g[k].map(v => Object.assign({}, x, { [k]: v }))); return r.slice(0, 24); };
const giorno = t => new Date(t).toISOString().slice(0, 10);
function serie(o, p) {
  const z1 = prova(A, FINE, o), z2 = prova(A, FINE, Object.assign({}, o, { opt: Object.assign({}, o.opt || {}, COSTI2) }));
  const rend = c => { const r = {}; for (let k = 1; k < c.length; k++) if (c[k - 1][1] > 0) r[giorno(c[k][0])] = c[k][1] / c[k - 1][1] - 1; return r; };
  const eq = new Map(z1.curve.map(([t, v]) => [giorno(t), v])), tv = {};
  for (const h of z1.tutte) { const d = giorno(h.closed || h.opened), e = eq.get(d) || 1000; tv[d] = (tv[d] || 0) + 2 * (h.notional || 0) / e; }
  return { p, r1: rend(z1.curve), r2: rend(z2.curve), tv };
}
const V = require(path.resolve(fileV)), nome = path.basename(fileV);
const meta = { NOME: V.NOME, IDEA: V.IDEA, IPOTESI: V.IPOTESI, FAMIGLIA: V.FAMIGLIA, MORTE: V.MORTE, REGOLE: V.REGOLE };
const tmp = path.join(os.tmpdir(), "caccia-hc-" + process.pid + ".json");
fs.writeFileSync(tmp, JSON.stringify(meta));
const rif = JSON.parse(execFileSync("python3", ["-I", path.join(cartJ, "gate.py"), "--scheda", tmp, "hypercrypto"], { encoding: "utf8" })).rifiuto;
const SOLO = process.env.CACCIA_SOLO_SERIE;   // confronto dei metodi: scrive solo le serie in questo file, senza giudicare
if (rif && !SOLO) { console.log(`- **HyperCrypto · ${V.NOME || nome}** · RIFIUTATA prima della prova: ${rif}`); process.exit(0); }
const combos = comb(V.GRIGLIA).map(p => { try { return serie(V.opzioni(p, X), p); } catch (e) { console.error(e.stack); return null; } });
const hc = crypto.createHash("sha1").update(fs.readFileSync(fileV)).digest("hex").slice(0, 12);
const hd = crypto.createHash("sha1").update(["BTC", "ETH", "SOL"].map(c => c + X.FULL[c].t.length + ":" + X.FULL[c].t[X.FULL[c].t.length - 1]).join("|")).digest("hex").slice(0, 12);
fs.writeFileSync(tmp, JSON.stringify({ desk: "hypercrypto", nome_desk: "HyperCrypto", file: nome, hash_codice: hc, hash_dati: hd, meta, freq: "g", misura_sel: "rapporto",
  base: serie({}, null), combos }));
if (SOLO) { fs.renameSync(tmp, SOLO); process.exit(0); }
process.stdout.write(execFileSync("python3", ["-I", path.join(cartJ, "gate.py"), tmp], { encoding: "utf8", env: process.env }));
fs.unlinkSync(tmp);
