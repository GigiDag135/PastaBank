// Anti-fortuna (6 dic 2026, scelta di Gigi): copia UGUALE di Jeriko-OS/strategyhunter/caccia/antifortuna.py (stesse formule, stessi numeri).
//  · Deflated Sharpe (Bailey e López de Prado 2014): probabilità che lo Sharpe della migliore sia vero, con salti, durata e numero di prove.
//  · PBO (metodo CSCV, 8 blocchi, 70 divisioni): quante volte la migliore scelta in una metà finisce sotto la mediana nell'altra.
// Interruttore e soglie nell'impostazioni.json della caccia (Jeriko-OS): antifortuna, dsr_min, pbo_max.
"use strict";
const EULERO = 0.5772156649015329;
function cdf(x) { // normale standard (erf con errore < 1,2e-7)
  const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
  const e = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
  return x >= 0 ? 1 - e / 2 : e / 2;
}
function invCdf(p) { // Acklam
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239],
    b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572],
    c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783],
    d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416], pl = 0.02425;
  if (p < pl) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  if (p > 1 - pl) { const q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  const q = p - 0.5, r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}
const media = v => v.reduce((s, x) => s + x, 0) / v.length;
function sr(v) { if (v.length < 2) return 0; const m = media(v), sd = Math.sqrt(media(v.map(x => (x - m) ** 2))); return sd > 1e-12 ? m / sd : 0; }
function momenti(v) { const m = media(v), sd = Math.sqrt(media(v.map(x => (x - m) ** 2))); if (sd <= 1e-12) return [0, 3]; return [media(v.map(x => ((x - m) / sd) ** 3)), media(v.map(x => ((x - m) / sd) ** 4))]; }
function psr(v, sr0 = 0) {
  if (v.length < 3) return 0; const s = sr(v), [g3, g4] = momenti(v), den = 1 - g3 * s + (g4 - 1) / 4 * s * s;
  if (den <= 1e-12) return s > sr0 ? 1 : 0; return cdf((s - sr0) * Math.sqrt(v.length - 1) / Math.sqrt(den));
}
function srAttesoMax(prove) {
  const n = prove.length; if (n < 2) return 0; const m = media(prove), varr = prove.reduce((s, x) => s + (x - m) ** 2, 0) / (n - 1);
  return Math.sqrt(varr) * ((1 - EULERO) * invCdf(1 - 1 / n) + EULERO * invCdf(1 - 1 / (n * Math.E)));
}
function combin(n, k) { const out = []; const f = (s, acc) => { if (acc.length === k) { out.push(acc); return; } for (let i = s; i < n; i++) f(i + 1, acc.concat(i)); }; f(0, []); return out; }
function pbo(colonne, blocchi = 8) {
  const n = colonne.length; if (n < 2) return null; let T = Math.min(...colonne.map(c => c.length)); T -= T % blocchi; if (T < 2 * blocchi) return null;
  const cc = colonne.map(c => c.slice(c.length - T)), L = T / blocchi; let sotto = 0, tot = 0;
  const prendi = (c, bb) => bb.flatMap(b => c.slice(b * L, (b + 1) * L));
  for (const dentro of combin(blocchi, blocchi / 2)) {
    const fuori = [...Array(blocchi).keys()].filter(i => !dentro.includes(i));
    const sri = cc.map(c => sr(prendi(c, dentro))), sro = cc.map(c => sr(prendi(c, fuori)));
    let k = 0; for (let j = 1; j < n; j++) if (sri[j] > sri[k]) k = j;
    let rango = 1; for (let j = 0; j < n; j++) { if (sro[j] < sro[k]) rango++; else if (j !== k && sro[j] === sro[k]) rango += 0.5; }
    const w = rango / (n + 1); tot++; if (Math.log(w / (1 - w)) <= 0) sotto++;
  }
  return sotto / tot;
}
const r3 = x => Math.round(x * 1000) / 1000;
function giudizio(vMigliore, colonne, imp) {
  const vive = colonne.filter(Boolean), srs = vive.map(sr), o = { prove: vive.length, mesi: vMigliore.length };
  o.sr0_annuo = Math.round(srAttesoMax(srs) * Math.sqrt(12) * 100) / 100; o.dsr = r3(psr(vMigliore, srAttesoMax(srs)));
  const p = pbo(vive); o.pbo = p === null ? null : r3(p);
  const dmin = imp.dsr_min ?? 0.95, pmax = imp.pbo_max ?? 0.5;
  if (o.dsr < dmin) { o.passa = false; o.motivo = `anti-fortuna: Deflated Sharpe ${o.dsr.toFixed(2)} sotto ${dmin} (${o.prove} prove, ${o.mesi} mesi)`; }
  else if (o.pbo !== null && o.pbo > pmax) { o.passa = false; o.motivo = `anti-fortuna: PBO ${o.pbo.toFixed(2)} sopra ${pmax} (la migliore al buio spesso crolla nella metà di verifica)`; }
  else { o.passa = true; o.motivo = `Deflated Sharpe ${o.dsr.toFixed(2)}, PBO ${o.pbo === null ? "-" : o.pbo.toFixed(2)}`; }
  return o;
}
function mensiliDaCurva(punti) { // [[t ms, valore]] → {'AAAA-MM': rendimento}
  const fine = {}; for (const [t, v] of punti) fine[new Date(t).toISOString().slice(0, 7)] = v;
  const ks = Object.keys(fine).sort(), o = {}; for (let i = 1; i < ks.length; i++) if (fine[ks[i - 1]] > 0) o[ks[i]] = fine[ks[i]] / fine[ks[i - 1]] - 1; return o;
}
function eccessi(baseM, serieM, finoA) {
  const vive = serieM.filter(Boolean), mesi = Object.keys(baseM).filter(m => m < finoA && vive.every(s => m in s)).sort();
  return [mesi, serieM.map(s => s ? mesi.map(m => s[m] - baseM[m]) : null)];
}
module.exports = { sr, psr, srAttesoMax, pbo, giudizio, mensiliDaCurva, eccessi, cdf, invCdf };
