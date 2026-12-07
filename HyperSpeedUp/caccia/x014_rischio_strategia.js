// Campagna straordinaria 7 dic 2026 (C049). Regole scritte prima: rischio diverso per STRATEGIA (x001 pesava le monete, mai le strategie).
// mom1h × m, kel1h × k; kelS, kelSR, sq4h e piramide restano ×1. Griglia: (m, k) = (1,25; 0,75) · (1,5; 0,5) · (1; 0,5). Il bot di oggi = (1; 1).
module.exports = {
  NOME: "x014 · rischio per strategia: più a mom1h, meno a kel1h",
  IDEA: "Puntate diverse per strategie con vantaggi diversi (Kelly): mom1h rende 2,14 R per operazione in diagnosi, kel1h 0,36.",
  IPOTESI: "Le strategie del bot hanno vantaggi stabili e diversi: dare più rischio a quella con vantaggio più alto e meno a quella debole alza lo Sharpe a rischio totale simile.",
  FAMIGLIA: "sizing",
  MORTE: { misura: "delta_sharpe", minimo: 0.10 },
  REGOLE: "Rischio per operazione × m se strategia mom1h, × k se kel1h, ×1 per le altre (piramide invariata). Griglia c = [m, k]: [1.25, 0.75], [1.5, 0.5], [1, 0.5].",
  GRIGLIA: { c: [[1.25, 0.75], [1.5, 0.5], [1, 0.5]] },
  opzioni: p => ({ mul: (c, t, s) => (s && s.id === "mom1h" ? p.c[0] : s && s.id === "kel1h" ? p.c[1] : 1) }),
};
