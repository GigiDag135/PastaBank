const {prova}=require("./bot.js"),{misura}=require("./orso.js");
for(const[n,a,b]of[["2018-22","2018-04-01","2023-01-01"],["2023-26","2023-01-01","2026-11-22T17:00:00Z"]]){const z=prova(Date.parse(a),Date.parse(b)),m=misura(z);
console.log(n,`tutto ${z.cagr.toFixed(1)}%/a disc ${z.mdd.toFixed(1)}% · ORSO ${m.orso.toFixed(1)}%/a (${m.giorniOrso} g, disc. solo orso ${m.mddOrso.toFixed(1)}%) · TORO ${m.toro.toFixed(1)}%/a (${m.giorniToro} g)`);
const per={};for(const x of z.H){const y=new Date(x.opened).getUTCFullYear();per[y]=(per[y]||0)+1}}
