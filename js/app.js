const K=Object.keys(COURSES),uk=(c,i)=>c+'.'+i,ug=u=>[...new Set(u.L.flatMap(l=>l.g))],cg=c=>[...new Set(COURSES[c].units.flatMap(ug))];
const open=()=>true;

function bind(v,a){
  let [k,i,j]=a;
  if(v=='courses')$('#lesson-search').oninput=searchCatalog;
  if(v=='labs')startLab($('#lesson-lab'),k||'alg1');
  if(v=='c')$('#pvw').onchange=e=>{S.prev=e.target.checked?1:0;save();route()};
  if(v=='l'){
    let l=COURSES[k].units[i].L[j];
    const lab=LESSON_LABS[k+'.'+i+'.'+j];
    if(S.last[k]?.[0]!==i||S.last[k]?.[1]!==j){S.last[k]=[i,j];save()}
    if(lab)startLab($('#lesson-lab'),lab);
    if(l.a=='solver')solver($('#act'));
    if(l.a=='graph'&&!lab)graph($('#act'));
    quiz($('#qz'),mk(l.g,5),'l');
    $('#mk').onclick=e=>{S.done[k+'.'+i+'.'+j]=1;save();e.target.textContent='Completed ✓'};
  }
  if(v=='p'||v=='x'||v=='f')bindAssessment(v,k,i);
  if(v=='cert')bindCertificate(k,i);
}
function route(){
  clearInterval(TI);
  if(disposeLab){disposeLab();disposeLab=null}
  let a=location.hash.slice(2).split('/'),v=a.shift()||'home';
  if(!Object.hasOwn(V,v)){v='home';a=[]}
  let c=Object.hasOwn(COURSES,a[0])?COURSES[a[0]]:null;
  if(v=='labs'&&!c)a=[];
  if(['c','l','p','x','f','cert'].includes(v)&&!c){v='home';a=[]}
  if(c&&['l','p','x'].includes(v)){
    let u=c.units[+a[1]];
    if(!u||!u.L.length||!open(a[0],+a[1])||(v=='l'&&!u.L[+a[2]])){location.hash='#/c/'+a[0];return}
    a[1]=String(+a[1]);
    if(v=='l')a[2]=String(+a[2]);
  }
  if(v=='f'&&c&&(!c.units.every(u=>u.L.length)||!(c.units.every((u,i)=>S.pass[uk(a[0],i)]!=null)||S.prev))){location.hash='#/c/'+a[0];return}
  if(v=='cert'&&(!c||(S.fin[a[0]]==null&&a[1]!='preview'))){location.hash='#/c/'+(a[0]||'');return}
  let app=$('#app');
  app.style.setProperty('--ac',c?c.color:'var(--brand)');
  app.style.setProperty('--on-ac',c?'#fff':'var(--brand-on)');
  app.innerHTML=V[v](...a);
  bind(v,a);
  scrollTo(0,0);
  app.focus({preventScroll:true});
}
function upd(){let n=Object.keys(S.pass).length;$('#pg').textContent=n+' unit'+(n==1?'':'s')+' passed'}
$('#cs').innerHTML='<option value="">Courses</option>'+K.map(k=>`<option value="${k}">${COURSES[k].title}</option>`).join('');
const goHash=h=>{if(location.hash!==h)location.hash=h;else route()};
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a[href^="#/"]');
  if(!a)return;
  e.preventDefault();
  goHash(a.getAttribute('href'));
});
$('#cs').onchange=e=>{if(e.target.value)goHash('#/c/'+e.target.value);e.target.value=''};
$('#th').onclick=()=>{S.th=document.documentElement.dataset.t=='dark'?'light':'dark';document.documentElement.dataset.t=S.th;save()};
$('#rs').onclick=()=>{
  $('#dlg').innerHTML=`<h3>Reset all progress?</h3><p class="mu">This clears your completed lessons, exam scores, lab challenges, recent lessons, and saved name.</p><div class="row"><button id="rs-yes">Yes, reset progress</button><button class="ghost" onclick="$('#dlg').close()">Cancel</button></div>`;
  $('#dlg').showModal();
  $('#rs-yes').onclick=()=>{
    S={name:'',done:{},pass:{},fin:{},prev:0,th:S.th,last:{},labs:{}};
    save();upd();$('#dlg').close();route();
  };
};
$('#dlg').addEventListener('click',e=>{if(e.target===$('#dlg'))$('#dlg').close()});
if(S.th)document.documentElement.dataset.t=S.th;
addEventListener('hashchange',route);upd();route();
