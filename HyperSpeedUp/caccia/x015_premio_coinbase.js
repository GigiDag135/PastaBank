// Ricerca 196 (test di approfondimento, 8 dic 2026). Regole scritte prima: Jeriko-OS strategyhunter/ricerche/196-premio-coinbase-filtro/REGOLE.md
// P = media del premio Coinbase orario di BTC (SH_DATI/derivati/premio_coinbase_BTC.csv) sulle 168 ore chiuse prima dell'entrata.
// Long con P < 0 o short con P > 0 → rischio × k (k = 0: non entra). Senza dati (prima di ago 2017) invariato.
const fs = require("fs"), path = require("path");
let T = null, S = null;
function carica() {
  if (T) return; T = []; S = [0];
  const f = path.join(process.env.SH_DATI || "/tmp/sh-dati", "derivati", "premio_coinbase_BTC.csv");
  const righe = fs.readFileSync(f, "utf8").trim().split("\n").slice(1);
  for (const r of righe) { const c = r.split(","); T.push(Date.parse(c[0].replace(" ", "T") + ":00Z")); S.push(S[S.length - 1] + Number(c[3])); }
}
function premio(t) {
  carica(); let lo = 0, hi = T.length;   // j = numero di ore con apertura ≤ t − 1 h
  while (lo < hi) { const m = (lo + hi) >> 1; if (T[m] <= t - 3600000) lo = m + 1; else hi = m; }
  return lo < 168 ? null : (S[lo] - S[lo - 168]) / 168;
}
module.exports = {
  NOME: "x015 · meno rischio alle operazioni contro il premio Coinbase",
  IDEA: "Long con premio Coinbase medio di 7 giorni < 0, o short con premio > 0: rischio × k (k = 0 non entra).",
  IPOTESI: "I flussi USA in dollari durano giorni: un'operazione contro il premio Coinbase va contro un flusso che continua. Diagnosi 2017-19 (195): BTC il giorno dopo +27 pb con premio > 0, +2 pb con premio ≤ 0.",
  FAMIGLIA: "timing",
  MORTE: { misura: "delta_sharpe", minimo: 0.10 },
  REGOLE: "P = media del premio orario sulle 168 ore chiuse prima dell'entrata. Long con P < 0 o short con P > 0: rischio × k. Griglia k = 0,5 / 0.",
  GRIGLIA: { k: [0.5, 0] },
  opzioni: (p, X) => ({ mul: (c, t, s, dir) => {
    const v = premio(t); if (v === null) return 1;
    return (dir > 0 && v < 0) || (dir < 0 && v > 0) ? p.k : 1; } }),
};
