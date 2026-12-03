// Ricerca 178 · short da crollo come strategia nuova (regole in regole-178.md). Uso: node crollo-178.js
"use strict";
const {prova,DAY,Core}=require("./bot.js"),{PER,COSTI2,oggi}=require("./laterale-177.js");
const kel=Core.STRATEGIES.find(s=>s.id==="kelS");
const S1={id:"crollo1h",f:4,key:"keltner",p:{n:20,k:2,tf:0},ex:{sl:2,opp:1},dir:"short",vol:"all",noRs:true,title:"Short da crollo · Keltner 1h"};
const S2={id:"crollo4h",f:16,key:"momentum",p:{n:12,th:3,tf:0},ex:{sl:2,opp:1},dir:"short",vol:"all",noRs:true,title:"Short da crollo · Momentum 4h"};
const IP={S1,S2};
const conGate=(S,c)=>({extra:[S],gate:(co,s,t)=>s.id===S.id&&!oggi(t).giuVeloce,opt:c?COSTI2:undefined});
const f=x=>x.toFixed(1),giorn=z=>{const g=new Map();for(const[t,v]of z.curve)g.set(Math.floor(t/DAY),v);const a=[...g.entries()].sort((x,y)=>x[0]-y[0]),o=new Map();for(let i=1;i<a.length;i++)o.set(a[i][0],Math.log(a[i][1]/a[i-1][1]));return o};
function boot(d,B=4000,L=20){const n=d.length,m=d.reduce((a,b)=>a+b,0)/n,cc=d.map(x=>x-m);let ge=0,seed=17;const r=()=>(seed=(seed*16807)%2147483647)/2147483647;for(let b=0;b<B;b++){let s=0,k=0;while(k<n){const st=Math.floor(r()*n);for(let j=0;j<L&&k<n;j++,k++)s+=cc[(st+j)%n]}if(s/n>=m)ge++}return(ge+1)/(B+1)}
const base={},base2={};for(const[n,a,b]of PER){base[n]=prova(Date.parse(a),Date.parse(b));base2[n]=prova(Date.parse(a),Date.parse(b),{opt:COSTI2})}
console.log("BASE",PER.map(([n])=>`${n} ${f(base[n].cagr)}%/${f(base[n].mdd)}% rapp ${base[n].mar.toFixed(2)}`).join(" | "));
const ris={};
for(const[h,S]of Object.entries(IP)){let ok=true,nuovi=0;const d=[],righe=[];
  for(const[n,a,b]of PER){const x=Date.parse(a),y=Date.parse(b),v=prova(x,y,conGate(S,false)),v2=prova(x,y,conGate(S,true));
    const mie=v.H.filter(q=>q.strat===S.id),R=mie.map(q=>q.r).sort((p,q)=>q-p),tot=R.reduce((p,q)=>p+q,0);nuovi+=mie.length;
    const g0=giorn(base[n]),g1=giorn(v);for(const[k,r]of g1)if(g0.has(k))d.push(r-g0.get(k));
    const c1=v.mar>=base[n].mar*1.1,c2=v.cagr>=base[n].cagr-5,c3=v.mdd<=base[n].mdd+1e-9,c4=v2.mar>base2[n].mar,c6=tot-R[0]>0;ok=ok&&c1&&c2&&c3&&c4&&c6;
    let extra="";if(n==="2023-26"){const T=Date.parse("2026-08-28"),e0=base[n].curve.find(q=>q[0]>=T)[1],e1=v.curve.find(q=>q[0]>=T)[1];extra=` · dal 28 ago 2026: ${f((base[n].curve.at(-1)[1]/e0-1)*100)}% → ${f((v.curve.at(-1)[1]/e1-1)*100)}%`}
    righe.push(`${n}: ${f(v.cagr)}%/${f(v.mdd)}% rapp ${v.mar.toFixed(2)} · short nuovi ${mie.length}, somma ${f(tot)}R (senza il migliore ${f(tot-(R[0]||0))}R), vinti ${mie.length?Math.round(100*mie.filter(q=>q.r>0).length/mie.length):0}% · costi×2 rapp ${v2.mar.toFixed(2)} vs ${base2[n].mar.toFixed(2)}${extra} · criteri ${[c1,c2,c3,c4,c6].map(q=>q?"✓":"✗").join("")}`)}
  ok=ok&&nuovi>=30;ris[h]={ok,p:boot(d)};console.log(`\n${h} (p ${ris[h].p.toFixed(4)}, short nuovi in totale ${nuovi})`);righe.forEach(r=>console.log("  "+r))}
const ord=Object.entries(ris).sort((a,b)=>a[1].p-b[1].p);console.log("\nHolm:");ord.forEach(([h,r],i)=>{const s=0.05/(ord.length-i);console.log(`  ${h}: p ${r.p.toFixed(4)} soglia ${s.toFixed(4)} · criteri ${r.ok?"✓":"✗"} → ${r.p<s&&r.ok?"PASSA":"NON PASSA"}`)});
