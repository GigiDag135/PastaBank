// Regole scritte prima (6 dic 2026, sera): rischio diverso per moneta. Le operazioni su ETH e SOL usano il rischio del bot × kE e × kS;
// BTC resta ×1. Griglia kE, kS ∈ {0,75; 1; 1,25} (1/1 = il bot di oggi). Idea: SOL e ETH più volatili di BTC potrebbero meritare meno (o più) rischio.
module.exports = {
  NOME: "x001 · rischio diverso per ETH e SOL",
  IDEA: "Dare a ETH e SOL una quota di rischio diversa da BTC.",
  REGOLE: "Rischio per operazione × kE su ETH e × kS su SOL, BTC ×1. Griglia kE, kS = 0,75 / 1 / 1,25 (9 combinazioni, 1/1 = bot di oggi).",
  GRIGLIA: { kE: [0.75, 1, 1.25], kS: [0.75, 1, 1.25] },
  opzioni: p => ({ mul: c => (c === "ETH" ? p.kE : c === "SOL" ? p.kS : 1) }),
};
