// Ricerca 176 · HyperSpeedUp nelle fasi orso (regole in regole-176.md). Uso: node orso-176.js
"use strict";
const {prova,DAY}=require("./bot.js"),{misura,orsoAt}=require("./orso.js");
const PER=[["2018-22","2018-04-01","2023-01-01"],["2023-26","2023-01-01","2026-11-22T17:00:00Z"]];
const IP={
  H1:{mul:(c,t,s,dir)=>dir>0&&orsoAt(t)?0.5:1},
  H2:{kelSRanche:(c,t)=>orsoAt(t)},
  H4:{opt:{uscitaTempo:(p,bar)=>p.side>0&&orsoAt(p.opened)&&bar.t-p.opened>=32*9e5&&p._mx<p.entry+0.5*p.slD}}};
const COSTI2={fee:0.0009,feeIn:0.0009,slip:0.0002};
const giorni=z=>{const g=new Map();for(const[t,v]of z.curve)g.set(Math.floor(t/DAY),v);return g};
function rendGiorn(z){const g=[...giorni(z).entries()].sort((a,b)=>a[0]-b[0]),o=new Map();for(let i=1;i<g.length;i++)o.set(g[i][0],Math.log(g[i][1]/g[i-1][1]));return o}
function run(o,cost){const out={};for(const[n,a,b]of PER){const z=prova(Date.parse(a),Date.parse(b),cost?Object.assign({},o,{opt:Object.assign({},o.opt||{},COSTI2)}):o);out[n]={z,m:misura(z),r:rendGiorn(z),shortOrso:z.H.filter(x=>x.side<0&&orsoAt(x.opened)).length}}return out}
function boot(diff,B=4000,L=20){const n=diff.length,mean=diff.reduce((a,b)=>a+b,0)/n,c=diff.map(x=>x-mean);let ge=0;let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let b=0;b<B;b++){let s=0,k=0;while(k<n){const st=Math.floor(rnd()*n);for(let j=0;j<L&&k<n;j++,k++)s+=c[(st+j)%n]}if(s/n>=mean)ge++}return{mean,p:(ge+1)/(B+1)}}
const base=run({}),base2=run({},true);
const f=x=>x.toFixed(1);
console.log("BASE",PER.map(([n])=>`${n}: tutto ${f(base[n].z.cagr)}% disc ${f(base[n].z.mdd)}% · orso ${f(base[n].m.orso)}% disc.orso ${f(base[n].m.mddOrso)}% · rialzo ${f(base[n].m.toro)}% · short in orso ${base[n].shortOrso}`).join(" | "));
const ris={};
for(const[h,o]of Object.entries(IP)){const v=run(o),v2=run(o,true);const diff=[];let ok=true;const righe=[];
  for(const[n]of PER){const B0=base[n],V=v[n];for(const[d,r]of V.r)if(orsoAt(d*DAY)&&B0.r.has(d))diff.push(r-B0.r.get(d));
    const dO=V.m.orso-B0.m.orso,dT=V.m.toro-B0.m.toro,dC=V.z.cagr-B0.z.cagr,dD=V.z.mdd-B0.z.mdd,dO2=v2[n].m.orso-base2[n].m.orso;
    let c1,c2,c3;if(h==="H1"){c1=V.m.mddOrso<=B0.m.mddOrso*0.8;c2=true;c3=V.z.cagr>=B0.z.cagr*0.95&&V.z.mdd<=B0.z.mdd}else{c1=dO>=5;c2=dT>=-2;c3=dC>=-2&&V.z.mdd<=B0.z.mdd+1e-9}
    const c4=h==="H1"?v2[n].m.mddOrso<base2[n].m.mddOrso:dO2>0;const c6=h!=="H2"||V.shortOrso-B0.shortOrso>=30;
    ok=ok&&c1&&c2&&c3&&c4&&c6;
    righe.push(`${n}: tutto ${f(V.z.cagr)}% (${dC>=0?"+":""}${f(dC)}) disc ${f(V.z.mdd)}% · orso ${f(V.m.orso)}% (${dO>=0?"+":""}${f(dO)}) disc.orso ${f(V.m.mddOrso)}% · rialzo ${f(V.m.toro)}% (${dT>=0?"+":""}${f(dT)}) · costi×2 orso ${dO2>=0?"+":""}${f(dO2)} · short orso ${V.shortOrso} · criteri ${[c1,c2,c3,c4,c6].map(x=>x?"✓":"✗").join("")}`)}
  const b=boot(diff);ris[h]={ok,p:b.p,mean:b.mean};console.log(`\n${h}  (p bootstrap ${b.p.toFixed(4)}, diff media giornaliera orso ${(b.mean*1e4).toFixed(2)} pb)`);for(const r of righe)console.log("  "+r)}
// Holm
const ord=Object.entries(ris).sort((a,b)=>a[1].p-b[1].p),m=ord.length;console.log("\nHolm:");
ord.forEach(([h,r],i)=>{const soglia=0.05/(m-i);const passH=r.p<soglia;console.log(`  ${h}: p ${r.p.toFixed(4)} soglia ${soglia.toFixed(4)} ${passH?"✓":"✗"} · criteri di periodo ${r.ok?"✓":"✗"} → ${(passH||h==="H1")&&r.ok?"PASSA":"NON PASSA"}`)});
