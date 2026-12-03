// Ricerca 179 · interruttore automatico (regole in regole-179.md). Uso: node interruttore-179.js
"use strict";
const {prova,DAY,Core}=require("./bot.js"),{PER,COSTI2,oggi}=require("./laterale-177.js");
const S1={id:"crollo1h",f:4,key:"keltner",p:{n:20,k:2,tf:0},ex:{sl:2,opp:1},dir:"short",vol:"all",noRs:true};
const f=x=>x.toFixed(1),giorn=z=>{const g=new Map();for(const[t,v]of z.curve)g.set(Math.floor(t/DAY),v);const a=[...g.entries()].sort((x,y)=>x[0]-y[0]),o=new Map();for(let i=1;i<a.length;i++)o.set(a[i][0],Math.log(a[i][1]/a[i-1][1]));return o};
function boot(d,B=4000,L=20){const n=d.length,m=d.reduce((a,b)=>a+b,0)/n,cc=d.map(x=>x-m);let ge=0,seed=19;const r=()=>(seed=(seed*16807)%2147483647)/2147483647;for(let b=0;b<B;b++){let s=0,k=0;while(k<n){const st=Math.floor(r()*n);for(let j=0;j<L&&k<n;j++,k++)s+=cc[(st+j)%n]}if(s/n>=m)ge++}return(ge+1)/(B+1)}
// ombra di S1: S1 da sola (niente altre strategie), con la sua condizione su BTC
function ombra(a,b){const z=prova(a,b,{strats:[],extra:[S1],gate:(c,s,t)=>s.id==="kelSR"||(s.id===S1.id&&!oggi(t).giuVeloce)});return z.H.filter(x=>x.strat===S1.id).map(x=>[x.closed,x.r])}
const IP={
  T1:(a,b)=>{const O=ombra(a,b);return{extra:[S1],gate:(c,s,t)=>s.id===S1.id&&(!oggi(t).giuVeloce||!(O.filter(([tc])=>tc<=t&&tc>t-30*DAY).reduce((p,[,r])=>p+r,0)>0))}},
  T2:()=>{const on=new Set();return{_on:on,gate:(c,s,t,dir,B)=>{if(dir<=0)return false;const er=oggi(t).er;if(er==null||er>=0.2)return false;
    const r=B.history.filter(x=>x.side>0&&!x.partial&&x.by!=="piramide"&&x.closed>t-30*DAY).reduce((p,x)=>p+x.r,0);if(r<-5)on.add(Math.floor(t/DAY));return r<-5}}}};
const base={},base2={};for(const[n,a,b]of PER){base[n]=prova(Date.parse(a),Date.parse(b));base2[n]=prova(Date.parse(a),Date.parse(b),{opt:COSTI2})}
const ris={};
for(const[h,mk]of Object.entries(IP)){let ok=true;const d=[],righe=[];
  for(const[n,a,b]of PER){const x=Date.parse(a),y=Date.parse(b),o=mk(x,y),v=prova(x,y,o),v2=prova(x,y,Object.assign({},o,{opt:COSTI2}));
    const g0=giorn(base[n]),g1=giorn(v);for(const[k,r]of g1)if(g0.has(k))d.push(r-g0.get(k));
    const tr=v.tutte.filter(q=>!q.partial),best=Math.max(...v.H.map(q=>q.r)),tot0=base[n].H.reduce((p,q)=>p+q.r,0),tot1=v.H.reduce((p,q)=>p+q.r,0);
    const c1=v.mar>=base[n].mar*1.1,c2=v.cagr>=base[n].cagr-5,c3=v.mdd<=base[n].mdd+1e-9,c4=v2.mar>base2[n].mar;ok=ok&&c1&&c2&&c3&&c4;
    let extra="";if(n==="2023-26"){const T=Date.parse("2026-08-28"),e0=base[n].curve.find(q=>q[0]>=T)[1],e1=v.curve.find(q=>q[0]>=T)[1];extra=` · dal 28 ago 2026: ${f((base[n].curve.at(-1)[1]/e0-1)*100)}% → ${f((v.curve.at(-1)[1]/e1-1)*100)}%`}
    if(o._on)extra+=` · giorni filtro acceso ${o._on.size}`;const s1=v.H.filter(q=>q.strat===S1.id);
    righe.push(`${n}: ${f(v.cagr)}%/${f(v.mdd)}% rapp ${v.mar.toFixed(2)} (${v.H.length} op${s1.length?`, short da crollo ${s1.length} = ${f(s1.reduce((p,q)=>p+q.r,0))}R`:""}) · costi×2 rapp ${v2.mar.toFixed(2)} vs ${base2[n].mar.toFixed(2)}${extra} · criteri ${[c1,c2,c3,c4].map(q=>q?"✓":"✗").join("")}`)}
  ris[h]={ok,p:boot(d)};console.log(`\n${h} (p ${ris[h].p.toFixed(4)})`);righe.forEach(r=>console.log("  "+r))}
console.log("\nBASE",PER.map(([n])=>`${n} ${f(base[n].cagr)}%/${f(base[n].mdd)}% rapp ${base[n].mar.toFixed(2)}`).join(" | "));
const ord=Object.entries(ris).sort((a,b)=>a[1].p-b[1].p);console.log("Holm:");ord.forEach(([h,r],i)=>{const s=0.05/(ord.length-i);console.log(`  ${h}: p ${r.p.toFixed(4)} soglia ${s.toFixed(4)} · criteri ${r.ok?"✓":"✗"} → ${r.p<s&&r.ok?"PASSA":"NON PASSA"}`)});
