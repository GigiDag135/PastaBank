// Ricerca 177 round 2 · D stop più largo con volatilità alta (regole in regole-177.md). Uso: node stop-177d.js
"use strict";
const {prova,Dd,DAY,E}=require("./bot.js"),{PER,COSTI2}=require("./laterale-177.js");
const D=Dd.BTC,A=E.atr(D,14),ner=new Set();
for(let j=200;j<D.t.length;j++){const v=A[j]/D.c[j],w=[];for(let k=j-179;k<=j;k++)w.push(A[k]/D.c[k]);w.sort((a,b)=>a-b);if(v>=1.5*w[90])ner.add(Math.floor(D.t[j]/DAY)+1)}
const Dopt=c=>({opt:Object.assign({slMul:(co,t)=>ner.has(Math.floor(t/DAY))?1.25:1},c?COSTI2:{})});
const f=x=>x.toFixed(1),giorn=z=>{const g=new Map();for(const[t,v]of z.curve)g.set(Math.floor(t/DAY),v);const a=[...g.entries()].sort((x,y)=>x[0]-y[0]),o=new Map();for(let i=1;i<a.length;i++)o.set(a[i][0],Math.log(a[i][1]/a[i-1][1]));return o};
function boot(d,B=4000,L=20){const n=d.length,m=d.reduce((a,b)=>a+b,0)/n,cc=d.map(x=>x-m);let ge=0,seed=13;const r=()=>(seed=(seed*16807)%2147483647)/2147483647;for(let b=0;b<B;b++){let s=0,k=0;while(k<n){const st=Math.floor(r()*n);for(let j=0;j<L&&k<n;j++,k++)s+=cc[(st+j)%n]}if(s/n>=m)ge++}return(ge+1)/(B+1)}
let ok=true;const d=[];console.log("giorni con volatilità alta:",ner.size);
for(const[n,a,b]of PER){const x=Date.parse(a),y=Date.parse(b),b0=prova(x,y),v=prova(x,y,Dopt(false)),b2=prova(x,y,{opt:COSTI2}),v2=prova(x,y,Dopt(true));
  const g0=giorn(b0),g1=giorn(v);for(const[k,r]of g1)if(g0.has(k))d.push(r-g0.get(k));
  const c1=v.mar>=b0.mar*1.1,c2=v.cagr>=b0.cagr-5,c3=v.mdd<=b0.mdd+1e-9,c4=v2.mar>b2.mar;ok=ok&&c1&&c2&&c3&&c4;
  let extra="";if(n==="2023-26"){const T=Date.parse("2026-08-28"),e0=b0.curve.find(q=>q[0]>=T)[1],e1=v.curve.find(q=>q[0]>=T)[1];extra=` · dal 28 ago 2026: base ${f((b0.curve.at(-1)[1]/e0-1)*100)}% → ${f((v.curve.at(-1)[1]/e1-1)*100)}%`}
  console.log(`${n}: base ${f(b0.cagr)}%/${f(b0.mdd)}% rapp ${b0.mar.toFixed(2)} | D ${f(v.cagr)}%/${f(v.mdd)}% rapp ${v.mar.toFixed(2)} (${v.H.length} op) | costi×2 rapp ${v2.mar.toFixed(2)} vs ${b2.mar.toFixed(2)}${extra} · criteri ${[c1,c2,c3,c4].map(q=>q?"✓":"✗").join("")}`)}
const p=boot(d);console.log(`p ${p.toFixed(4)} → ${ok&&p<0.05?"D PASSA":"D NON PASSA"}`);
