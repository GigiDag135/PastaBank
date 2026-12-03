// Ricerca 177 · perché da fine agosto 2026 il bot non guadagna: ipotesi A, B, C (regole in regole-177.md). Uso: node laterale-177.js
"use strict";
const {prova,Dd,DAY}=require("./bot.js");
const PER=[["2018-22","2018-04-01","2023-01-01"],["2023-26","2023-01-01","2026-11-22T17:00:00Z"]];
const COSTI2={fee:0.0009,feeIn:0.0009,slip:0.0002};
const c=Dd.BTC.c,t=Dd.BTC.t,G=Object.create(null);   // indicatori giornalieri di BTC, decisi alla chiusura, validi dal giorno dopo
const sma=(j,n)=>{let s=0;for(let k=j-n+1;k<=j;k++)s+=c[k];return s/n};
for(let j=80;j<c.length;j++){let p=0;for(let k=j-29;k<=j;k++)p+=Math.abs(c[k]-c[k-1]);const er=p>0?Math.abs(c[j]-c[j-30])/p:0;
  const s50=sma(j,50),s50p=sma(j-10,50);G[Math.floor(t[j]/DAY)+1]={er,giuVeloce:c[j]<s50&&s50<s50p};}
const oggi=tt=>G[Math.floor(tt/DAY)]||{};
const IP={
  A:{gate:(co,s,tt,dir,B)=>{const h=B.history.filter(x=>x.coin===co&&x.side===dir&&!x.partial&&x.by!=="piramide");if(h.length<3)return false;const u=h.slice(-3);
      return u.every(x=>x.why==="Stop loss")&&tt-u[2].closed<7*DAY}},
  B:{gate:(co,s,tt,dir)=>dir>0&&oggi(tt).er!=null&&oggi(tt).er<0.2},
  C:{kelSRanche:(co,tt)=>!!oggi(tt).giuVeloce}};
module.exports={IP,PER,COSTI2,oggi};
if(require.main===module){
  const f=x=>x.toFixed(1),ris={};
  const giorn=z=>{const g=new Map();for(const[tt,v]of z.curve)g.set(Math.floor(tt/DAY),v);const a=[...g.entries()].sort((x,y)=>x[0]-y[0]),o=new Map();for(let i=1;i<a.length;i++)o.set(a[i][0],Math.log(a[i][1]/a[i-1][1]));return o};
  function boot(d,B=4000,L=20){const n=d.length,m=d.reduce((a,b)=>a+b,0)/n,cc=d.map(x=>x-m);let ge=0,seed=11;const r=()=>(seed=(seed*16807)%2147483647)/2147483647;for(let b=0;b<B;b++){let s=0,k=0;while(k<n){const st=Math.floor(r()*n);for(let j=0;j<L&&k<n;j++,k++)s+=cc[(st+j)%n]}if(s/n>=m)ge++}return(ge+1)/(B+1)}
  const base={},base2={};for(const[n,a,b]of PER){base[n]=prova(Date.parse(a),Date.parse(b));base2[n]=prova(Date.parse(a),Date.parse(b),{opt:COSTI2})}
  console.log("BASE",PER.map(([n])=>`${n} ${f(base[n].cagr)}% disc ${f(base[n].mdd)}% rapp ${base[n].mar.toFixed(2)} (${base[n].H.length} op)`).join(" | "));
  const coda=Date.parse("2026-08-28");
  for(const[h,o]of Object.entries(IP)){let ok=true;const d=[];const righe=[];
    for(const[n,a,b]of PER){const v=prova(Date.parse(a),Date.parse(b),o),v2=prova(Date.parse(a),Date.parse(b),Object.assign({},o,{opt:Object.assign({},o.opt||{},COSTI2)}));
      const g0=giorn(base[n]),g1=giorn(v);for(const[k,r]of g1)if(g0.has(k))d.push(r-g0.get(k));
      const c1=v.mar>=base[n].mar*1.1,c2=v.cagr>=base[n].cagr-5,c3=v.mdd<=base[n].mdd+1e-9,c4=v2.mar>base2[n].mar;ok=ok&&c1&&c2&&c3&&c4;
      let extra="";if(n==="2023-26"){const e0=base[n].curve.find(x=>x[0]>=coda)[1],e1=v.curve.find(x=>x[0]>=coda)[1];extra=` · dal 28 ago 2026: base ${f((base[n].curve.at(-1)[1]/e0-1)*100)}% → ${f((v.curve.at(-1)[1]/e1-1)*100)}%`}
      righe.push(`${n}: ${f(v.cagr)}% disc ${f(v.mdd)}% rapp ${v.mar.toFixed(2)} (${v.H.length} op) · costi×2 rapp ${v2.mar.toFixed(2)} vs ${base2[n].mar.toFixed(2)}${extra} · criteri ${[c1,c2,c3,c4].map(x=>x?"✓":"✗").join("")}`)}
    ris[h]={ok,p:boot(d)};console.log(`\n${h} (p ${ris[h].p.toFixed(4)})`);righe.forEach(r=>console.log("  "+r))}
  const ord=Object.entries(ris).sort((a,b)=>a[1].p-b[1].p);console.log("\nHolm:");ord.forEach(([h,r],i)=>{const s=0.05/(ord.length-i);console.log(`  ${h}: p ${r.p.toFixed(4)} soglia ${s.toFixed(4)} · criteri ${r.ok?"✓":"✗"} → ${r.p<s&&r.ok?"PASSA":"NON PASSA"}`)});
}
