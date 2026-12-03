// Fasi orso (regola 176): BTC sotto la media 200 giorni e media in discesa su 20 giorni, decisa il giorno prima. Uso: require("./orso.js").misura(z)
"use strict";
const {Dd,DAY}=require("./bot.js");
const c=Dd.BTC.c,t=Dd.BTC.t,orso=new Set();
const sma=[];for(let j=0;j<c.length;j++){if(j<199){sma.push(NaN);continue}let s=0;for(let k=j-199;k<=j;k++)s+=c[k];sma.push(s/200);}
for(let j=220;j<c.length;j++)if(c[j]<sma[j]&&sma[j]<sma[j-20])orso.add(Math.floor(t[j]/DAY)+1);   // regola 176: sotto la media 200 E media in discesa su 20 giorni; vale il giorno DOPO
const orsoAt=tt=>orso.has(Math.floor(tt/DAY));
function misura(z){
  const giorn=new Map();for(const[tt,v]of z.curve)giorn.set(Math.floor(tt/DAY),v);   // ultimo valore di ogni giorno
  const g=[...giorn.entries()].sort((a,b)=>a[0]-b[0]);let fo=1,fu=1,no=0,nu=0,pk=1,eq=1,mddO=0;
  for(let i=1;i<g.length;i++){const r=g[i][1]/g[i-1][1];if(orso.has(g[i][0])){fo*=r;no++;eq*=r;if(eq>pk)pk=eq;mddO=Math.max(mddO,1-eq/pk);}else{fu*=r;nu++;}}
  const an=(f,n)=>n?(Math.pow(f,365.25/n)-1)*100:0;
  return{orso:an(fo,no),toro:an(fu,nu),giorniOrso:no,giorniToro:nu,mddOrso:mddO*100};}
module.exports={misura,orso,orsoAt};
