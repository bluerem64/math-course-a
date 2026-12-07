let TI;

// Give each lesson a turn, then use the remaining pools when a lesson runs
// out of distinct prompts. A draw cap also bounds work for fixed generators.
function distinctQuestions(pools, count, seen = new Set()) {
  let active = sh(pools.filter(pool => pool.length));
  const selected = [];
  while (active.length && selected.length < count) {
    const next = [];
    for (const pool of active) {
      for (let draw = 0; draw < 24; draw++) {
        const question = G[pick(pool)]();
        if (seen.has(question.q)) continue;
        seen.add(question.q);
        selected.push(question);
        next.push(pool);
        break;
      }
      if (selected.length === count) break;
    }
    active = next;
  }
  return sh(selected);
}

const mk = (generators, count) => distinctQuestions(generators.map(id => [id]), count);
const unitQuestions = (unit, count, seen) => distinctQuestions(unit.L.map(lesson => lesson.g), count, seen);

function finalQuestions(key, count = 40) {
  const units = sh(COURSES[key].units);
  const quota = Math.floor(count / units.length);
  const extra = count % units.length;
  const seen = new Set();
  return sh(units.flatMap((unit, i) => unitQuestions(unit, quota + Number(i < extra), seen)));
}

const body=(q,i)=>q.t=='num'?`<p><input aria-label="Answer" placeholder="Your answer"></p>`:q.ch.map((c,j)=>`<label><input type="${q.t=='mc'?'radio':'checkbox'}" name="r${i}" value="${j}"> <span>${M(c)}</span></label>`).join('');
function val(q,i){
  let c=$('#q'+i);
  if(q.t=='mc'){let r=c.querySelector('input:checked');return r?+r.value:null}
  if(q.t=='multi')return[...c.querySelectorAll('input:checked')].map(x=>+x.value);
  let v=c.querySelector('input').value.trim().replace(/^[a-z]\s*=\s*/i,'').replace(/−/g,'-');
  if(!v)return null;
  let p=v.split('/');
  if(p.length==2){let d=+p[1];if(!d)return null;let n=+p[0]/d;return isNaN(n)?null:n}
  let n=+v;
  return isNaN(n)?null:n;
}
const ok=(q,v)=>v==null?false:q.t=='mc'?v==q.a:q.t=='multi'?v.length==q.a.length&&q.a.every(x=>v.includes(x)):Math.abs(v-q.a)<1e-6;
const ans=q=>q.t=='mc'?q.ch[q.a]:q.t=='multi'?q.a.map(i=>q.ch[i]).join(', '):q.a;
function quiz(el,qs,mode,cb){
  if (!qs.length) {
    el.textContent = 'No questions are available for this activity.';
    return;
  }
  let st=qs.map(()=>null);
  el.innerHTML=qs.map((q,i)=>`<div class="card q" id="q${i}"><b>${i+1}.</b> ${M(q.q)}${body(q,i)}${mode=='l'?`<div class="row"><button onclick="chk(${i})">Check</button><button class="ghost" onclick="hnt(${i})">Hint</button></div>`:''}<div class="fb" id="fb${i}" aria-live="polite"></div></div>`).join('')+`<button id="fin">${mode=='x'?'Submit exam':'Finish'}</button><div id="res"></div>`;
  window.chk=i=>{
    let q=qs[i],v=val(q,i);
    if(v==null||(Array.isArray(v)&&!v.length)){$('#fb'+i).innerHTML='<span class="no">Please enter or select an answer first.</span>';return}
    let o=ok(q,v);st[i]=o;
    $('#fb'+i).innerHTML=`<span class="${o?'ok':'no'}">${o?'Correct! 🎄':'Not quite.'}</span><details open><summary>Step-by-step solution</summary>${M(q.sol)}</details>`;
  };
  window.hnt=i=>{$('#fb'+i).innerHTML=`<i>Hint: ${M(qs[i].hint)}</i>`};
  $('#fin').onclick=()=>{
    clearInterval(TI);
    let oks=qs.map((q,i)=>ok(q,val(q,i))),n=qs.length,s=oks.filter(Boolean).length,p=Math.round(100*s/n),T={};
    qs.forEach((q,i)=>{T[q.topic]=T[q.topic]||[0,0];T[q.topic][1]++;if(oks[i])T[q.topic][0]++});
    let weak=Object.entries(T).filter(([t,[a,b]])=>a/b<.8).map(([t])=>t);
    $('#res').innerHTML=`<div class="card"><h2>${s}/${n} · ${p}%</h2>${mode=='x'?`<p class="${p>=80?'ok':'no'}">${p>=80?'Passed! 🎉':'Not yet. You need 80% to pass.'}</p><div class="row"><button class="ghost" onclick="route()">Retake exam</button></div>`:''}<h3>Score by topic</h3>${Object.entries(T).map(([t,[a,b]])=>`<p>${t}: ${a}/${b}</p><div class="bar"><i style="width:${100*a/b}%"></i></div>`).join('')}${weak.length?`<h3>What to review</h3><p>${weak.join(', ')}</p>`:''}</div>`+qs.map((q,i)=>oks[i]?'':`<div class="card"><b>Review:</b> ${M(q.q)}<br><i>Answer:</i> ${M(ans(q))}<br>${M(q.sol)}</div>`).join('');
    $('#fin').disabled=mode=='x';
    if(cb)cb(p);
    $('#res').scrollIntoView({behavior:'smooth'});
  };
}

function bindAssessment(v,k,i){
  if(v=='p')quiz($('#qz'),unitQuestions(COURSES[k].units[i],12),'l');
  if(v=='x'||v=='f')$('#go').onclick=()=>{
    let f=v=='f',qs=f?finalQuestions(k,40):unitQuestions(COURSES[k].units[i],15);
    if (qs.length < (f ? 40 : 15)) {
      $('#qz').textContent = 'A full set of distinct questions could not be prepared. Select Start exam to try again.';
      return;
    }
    if($('#tm').checked){
      let t=(f?60:20)*60;
      $('#tmr').textContent=Math.floor(t/60)+':00';
      TI=setInterval(()=>{t--;$('#tmr').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');if(t<=0)$('#fin').click()},1000);
    }
    $('#go').parentElement.parentElement.hidden=true;
    quiz($('#qz'),qs,'x',p=>{
      if(p>=80){
        if(f){if(COURSES[k].units.every((u,idx)=>S.pass[uk(k,idx)]!=null))S.fin[k]=Math.max(S.fin[k]||0,p)}
        else S.pass[uk(k,i)]=Math.max(S.pass[uk(k,i)]||0,p);
        save();upd();
        if(f)$('#res').insertAdjacentHTML('afterbegin',S.fin[k]!=null?`<div class="card"><a class="btn" href="#/cert/${k}">Get your certificate 📜</a></div>`:'<p>Preview result only. Pass all unit exams, then retake the final to earn a certificate.</p>');
      }
    });
  };
}
