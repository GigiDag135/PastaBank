// Controllo del banco: rischio per operazione diverso (0,8% = il bot di oggi, deve dare esattamente il bot).
module.exports = {
  NOME: "x000 · prova del banco: rischio per operazione",
  IDEA: "Controllo del banco: cambia solo il rischio per operazione.",
  REGOLE: "Uguale al bot di oggi con rischio r (griglia 0,6%, 0,8%, 1,0%). r = 0,8% deve dare esattamente il bot.",
  GRIGLIA: { r: [0.006, 0.008, 0.010] },
  opzioni: p => ({ opt: { risk: p.r } }),
};
