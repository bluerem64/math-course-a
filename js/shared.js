const $=s=>document.querySelector(s),R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
const M=s=>String(s).replace(/\^\(([^)]+)\)/g,'<sup>$1</sup>').replace(/\^(-?\d+)/g,'<sup>$1</sup>');
const sg=n=>n<0?`− ${-n}`:`+ ${n}`,P=n=>n<0?`(${n})`:n;
let S={name:'',done:{},pass:{},fin:{},prev:0,th:'',last:{},labs:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem('mw1')||'{}'))}catch(e){}
for(const key of ['last','labs']){
  if(!S[key]||typeof S[key]!=='object'||Array.isArray(S[key]))S[key]={};
}
const ytId=u=>{try{return new URL(u).searchParams.get("v")}catch(e){return null}};
const toast=msg=>{let t=$("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("show"),3200)};
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>{try{localStorage.setItem('mw1',JSON.stringify(S))}catch(e){}};
