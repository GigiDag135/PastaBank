// Regole scritte prima (6 dic 2026, terza corsa). Diagnosi (fino al 2024): aggiunte di piramide sugli short kelS R 0,71 (150) contro 1,3-1,5 sui long.
// Gancio pyrMul(B, P) (P = posizione madre; aggiunto il 6 dic, senza opzione nessun cambio). Aggiunte sugli short × k.
module.exports = {
  NOME: "x009 · piramide più piccola sugli short",
  IDEA: "I ribassi delle crypto sono più corti e con rimbalzi violenti: le aggiunte sugli short rendono la metà di quelle sui long, quindi più piccole o niente.",
  REGOLE: "Aggiunte della piramide su posizioni short × k (long invariati). Griglia k = 0 / 0,5.",
  GRIGLIA: { k: [0, 0.5] },
  opzioni: (p) => ({ opt: { pyrMul: (B, P) => (P && P.side < 0 ? p.k : 1) } }),
};
