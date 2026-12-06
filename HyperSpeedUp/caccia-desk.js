// Caccia sui desk · HyperCrypto (copia del bot in HyperSpeedUp, il bot vero NON si tocca).
// Uso (dati: sh prendi-dati.sh, o i comandi in Jeriko-OS/strategyhunter/caccia/PILOTA.md):
//   node caccia-desk.js caccia/<variante>.js <cartella Jeriko-OS/strategyhunter/caccia>
// Una variante: module.exports = { NOME, IDEA, REGOLE (scritte prima), GRIGLIA: {k: [..]} (max 24 combinazioni), opzioni: (p, X) => o }
//   o = ganci di prova() in bot.js (strats, opt, gate, mul, extra, extras, coins, uscitaTempo, pyrMul, slMul, ...); X = require("./bot.js") (Core, E, Dd, giu, BASE...).
// Regole UGUALI a Jeriko-OS/strategyhunter/caccia/desk.py (6 dic 2026, cambiarle solo con l'OK di Gigi):
//   al buio (2018-04 → cassaforte_dal) la migliore batte il bot di oggi nel periodo intero e nelle due metà (prima/dopo il 2022-01),
//   la mediana della griglia batte il bot, poi nella cassaforte (cassaforte_dal → fine dati) batte ancora il bot. Misura: rapporto = rendimento annuo / discesa.
// Dal 6 dic sera (Gigi, interruttore «antifortuna» nell'impostazioni.json della caccia), prima della cassaforte: Deflated Sharpe della migliore >= dsr_min
//   e PBO della griglia <= pbo_max, sui rendimenti mensili variante − bot al buio (antifortuna.js, uguale ad antifortuna.py di Jeriko-OS).
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const X = require("./bot.js"), { prova } = X, AF = require("./antifortuna.js");
const [, , fileV, cartJ] = process.argv;
const IMP = JSON.parse(fs.readFileSync(path.join(cartJ, "impostazioni.json"), "utf8"));
const A = Date.parse("2018-04-01"), META = Date.parse("2022-01-01"), DAL = Date.parse(IMP.cassaforte_dal + "-01"), FINE = X.FULL.BTC.t[X.FULL.BTC.t.length - 1];
const CURVE = new WeakMap(); // curva giornaliera al buio di ogni misura (per l'anti-fortuna), fuori dal JSON
const mis = o => { const t = prova(A, DAL, o), r = { tutto: t.mar, m1: prova(A, META, o).mar, m2: prova(META, DAL, o).mar }; CURVE.set(r, t.curve); return r; };
const comb = g => { if (!g) return [null]; const ks = Object.keys(g); let r = [{}]; for (const k of ks) r = r.flatMap(x => g[k].map(v => Object.assign({}, x, { [k]: v }))); return r.slice(0, 24); };
const med = a => { const b = [...a].sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
const f2 = x => x.toFixed(2);
const o = { file: path.basename(fileV), desk: "hypercrypto", hash: crypto.createHash("sha1").update(fs.readFileSync(fileV)).digest("hex").slice(0, 12),
  provata: new Date().toISOString().slice(0, 16), cassaforte_dal: IMP.cassaforte_dal };
try {
  const V = require(path.resolve(fileV)); Object.assign(o, { nome: V.NOME, idea: V.IDEA, regole: V.REGOLE });
  const base = mis({}), cc = comb(V.GRIGLIA), righe = cc.map(p => { try { return mis(V.opzioni(p, X)); } catch (e) { (o.errori = o.errori || []).push(String(e.stack).slice(0, 400)); return null; } });
  o.provate = cc.length; o.base_buio = base;
  const ok = righe.filter(Boolean);
  if (!ok.length) { o.verdetto = "ERRORE"; o.motivo = "nessuna combinazione ha dato un risultato"; }
  else {
    const i = righe.reduce((b, r, k) => r && (!righe[b] || r.tutto > righe[b].tutto) ? k : b, 0), b = righe[i], m = med(ok.map(r => r.tutto));
    o.migliore = { p: cc[i], buio: b };
    const bm = AF.mensiliDaCurva(CURVE.get(base)), [, col] = AF.eccessi(bm, righe.map(r => r ? AF.mensiliDaCurva(CURVE.get(r)) : null), IMP.cassaforte_dal);
    const af = Object.assign(AF.giudizio(col[i], col, IMP), { acceso: !!IMP.antifortuna }); o.antifortuna = af;
    if (!(b.tutto > base.tutto && b.m1 > base.m1 && b.m2 > base.m2)) { o.verdetto = "NON PASSA"; o.motivo = `al buio la migliore non batte il bot in tutto e in tutte e due le metà (rapporto ${f2(b.tutto)}/${f2(b.m1)}/${f2(b.m2)} contro ${f2(base.tutto)}/${f2(base.m1)}/${f2(base.m2)})`; }
    else if (m <= base.tutto) { o.verdetto = "NON PASSA"; o.motivo = `vince solo un picco: mediana della griglia ${f2(m)} ≤ bot ${f2(base.tutto)}`; }
    else if (af.acceso && !af.passa) { o.verdetto = "NON PASSA"; o.motivo = af.motivo; }
    else {
      const cb = prova(DAL, FINE, {}).mar, cv = prova(DAL, FINE, V.opzioni(cc[i], X)).mar; o.cassaforte = { bot: +f2(cb), variante: +f2(cv) };
      if (cv > cb) { o.verdetto = "CANDIDATA"; o.motivo = `batte il bot al buio, nelle due metà, con la griglia intera${af.acceso ? ", " + af.motivo : ""} e nella cassaforte (rapporto ${f2(cv)} contro ${f2(cb)})`; }
      else { o.verdetto = "NON PASSA"; o.motivo = `nella cassaforte non batte il bot (rapporto ${f2(cv)} contro ${f2(cb)})`; }
    }
    o.griglia = cc.map((p, k) => ({ p, buio: righe[k] }));
  }
} catch (e) { o.verdetto = "ERRORE"; o.motivo = String(e.stack).slice(0, 800); }
// salvataggio in Jeriko-OS (risultati, fatte.json, nota della notte), come desk.py
const nome = o.file.replace(/\.js$/, ""), SH = path.dirname(cartJ);
fs.writeFileSync(path.join(SH, "risultati", `desk-hypercrypto-${nome}.json`), JSON.stringify(o, null, 1));
const ff = path.join(cartJ, "fatte.json"), fatte = fs.existsSync(ff) ? JSON.parse(fs.readFileSync(ff, "utf8")) : {};
fatte["hypercrypto/" + nome] = { hash: o.hash, provata: o.provata, verdetto: o.verdetto, motivo: o.motivo, provate: o.provate };
fs.writeFileSync(ff, JSON.stringify(fatte, null, 1));
const oggi = new Date().toISOString().slice(0, 10), nf = path.join(cartJ, "notti", oggi + ".md");
if (!fs.existsSync(nf)) fs.writeFileSync(nf, `# Caccia del ${oggi}\n\nCassaforte dal ${IMP.cassaforte_dal}\n\n`);
const riga = `- **HyperCrypto · ${o.nome || o.file}** · ${o.verdetto}: ${(o.motivo || "").slice(0, 300)} (${o.provate || 0} prove${o.migliore ? ", migliore " + JSON.stringify(o.migliore.p) : ""})`;
fs.appendFileSync(nf, riga + "\n"); console.log(riga);
