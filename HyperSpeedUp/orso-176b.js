// Ricerca 176 round 2 · H5 freno sulla discesa del conto (regole in regole-176.md). Uso: node orso-176b.js
"use strict";
const {prova}=require("./bot.js");
const PER=[["2018-22","2018-04-01","2023-01-01"],["2023-26","2023-01-01","2026-11-22T17:00:00Z"]];
const COSTI2={fee:0.0009,feeIn:0.0009,slip:0.0002};
function freno(B){if(!B._pkM)return 1;if(B._eq>=B._pkM)B._freno=false;else if(B._eq<=0.85*B._pkM)B._freno=true;return B._freno?0.5:1}
const H5=c=>({mul:(co,t,s,dir,B)=>freno(B),opt:Object.assign({pyrMul:B=>freno(B)},c?COSTI2:{})});
const f=x=>x.toFixed(1);let ok=true;
for(const[n,a,b]of PER){const A=Date.parse(a),Bt=Date.parse(b);
  const b0=prova(A,Bt),v=prova(A,Bt,H5(false)),b2=prova(A,Bt,{opt:COSTI2}),v2=prova(A,Bt,H5(true));
  console.log(`${n} BASE ${f(b0.cagr)}% disc ${f(b0.mdd)}% rapp ${b0.mar.toFixed(2)} | H5 ${f(v.cagr)}% disc ${f(v.mdd)}% rapp ${v.mar.toFixed(2)} | costi×2: base ${f(b2.cagr)}%/${f(b2.mdd)}% H5 ${f(v2.cagr)}%/${f(v2.mdd)}%`);
  const rid=1-v.mdd/b0.mdd,dC=v.cagr-b0.cagr;
  const c1=n==="2018-22"?rid>=0.2:v.mdd<=b0.mdd+1e-9,c2=dC>=-5&&(n!=="2023-26"||dC>=-2),c3=(1-v2.mdd/b2.mdd)>0||v2.mar>b2.mar;
  console.log(`   riduzione discesa ${(rid*100).toFixed(0)}% · rendimento ${dC>=0?"+":""}${f(dC)} punti · criteri ${[c1,c2,c3].map(x=>x?"✓":"✗").join("")}`);ok=ok&&c1&&c2&&c3}
console.log(ok?"H5 PASSA":"H5 NON PASSA");
