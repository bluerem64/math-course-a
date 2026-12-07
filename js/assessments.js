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

const vulgarFractions = {
  '¼': '1/4', '½': '1/2', '¾': '3/4', '⅐': '1/7', '⅑': '1/9', '⅒': '1/10',
  '⅓': '1/3', '⅔': '2/3', '⅕': '1/5', '⅖': '2/5', '⅗': '3/5', '⅘': '4/5',
  '⅙': '1/6', '⅚': '5/6', '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8'
};

function parseNumericAnswer(input) {
  const answer = input.trim();
  if (!answer) return null;
  // The character limit also bounds token count and recursive parsing depth.
  if (answer.length > 128) return NaN;

  const source = answer.replace(/^[a-z]\s*=\s*/i, '')
    .replace(/−/g, '-').replace(/[⁄∕÷]/g, '/').replace(/[×·]/g, '*')
    .replace(/[¼-¾⅐-⅞]/g, fraction => `(${vulgarFractions[fraction]})`);
  const tokenPattern = /\s*(?:((?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)|([()+*/^-]))/iy;
  const tokens = [];
  while (tokenPattern.lastIndex < source.length) {
    const match = tokenPattern.exec(source);
    if (!match) return NaN;
    if (match[2]) {
      tokens.push(match[2]);
    } else {
      const value = Number(match[1]);
      if (!Number.isFinite(value)) return NaN;
      tokens.push(value);
    }
  }

  let next = 0;
  function primary() {
    const token = tokens[next++];
    if (typeof token === 'number') return token;
    if (token !== '(') return NaN;
    const value = sum();
    return tokens[next++] === ')' ? value : NaN;
  }

  function signedPower() {
    let sign = 1;
    if (tokens[next] === '+' || tokens[next] === '-') {
      if (tokens[next++] === '-') sign = -1;
    }
    const base = primary();
    if (tokens[next] !== '^') return sign * base;
    next++;
    // Powers bind before a leading sign and associate from right to left.
    const exponent = signedPower();
    if (!Number.isFinite(base) || !Number.isFinite(exponent)) return NaN;
    const value = base ** exponent;
    return Number.isFinite(value) ? sign * value : NaN;
  }

  function product() {
    let value = signedPower();
    while (tokens[next] === '*' || tokens[next] === '/') {
      const operator = tokens[next++];
      const right = signedPower();
      value = operator === '*' ? value * right : value / right;
      if (!Number.isFinite(value)) return NaN;
    }
    return value;
  }

  function sum() {
    let value = product();
    while (tokens[next] === '+' || tokens[next] === '-') {
      const operator = tokens[next++];
      const right = product();
      value = operator === '+' ? value + right : value - right;
      if (!Number.isFinite(value)) return NaN;
    }
    return value;
  }

  const value = sum();
  return next === tokens.length && Number.isFinite(value) ? value : NaN;
}

const body=(q,i)=>q.t=='num'?`<p><input aria-label="Answer" placeholder="e.g. 3/4 or (1 + 2)/4"></p>`:q.ch.map((c,j)=>`<label><input type="${q.t=='mc'?'radio':'checkbox'}" name="r${i}" value="${j}"> <span>${M(c)}</span></label>`).join('');
function val(q,i){
  let c=$('#q'+i);
  if(q.t=='mc'){let r=c.querySelector('input:checked');return r?+r.value:null}
  if(q.t=='multi')return[...c.querySelectorAll('input:checked')].map(x=>+x.value);
  return parseNumericAnswer(c.querySelector('input').value);
}
const ok=(q,v)=>v==null?false:q.t=='mc'?v==q.a:q.t=='multi'?v.length==q.a.length&&q.a.every(x=>v.includes(x)):Math.abs(v-q.a)<1e-6;
const ans=q=>q.t=='mc'?q.ch[q.a]:q.t=='multi'?q.a.map(i=>q.ch[i]).join(', '):q.a;
const numericAnswerFeedback='<span class="no">We couldn’t read that answer. Enter a number, a fraction like 3/4, or a calculation like (1 + 2)/4.</span>';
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
    if(Number.isNaN(v)){$('#fb'+i).innerHTML=numericAnswerFeedback;return}
    let o=ok(q,v);st[i]=o;
    $('#fb'+i).innerHTML=`<span class="${o?'ok':'no'}">${o?'Correct!':'Not quite.'}</span><details open><summary>Step-by-step solution</summary>${M(q.sol)}</details>`;
  };
  window.hnt=i=>{$('#fb'+i).innerHTML=`<i>Hint: ${M(qs[i].hint)}</i>`};
  $('#fin').onclick=()=>{
    clearInterval(TI);
    let values=qs.map(val),oks=qs.map((q,i)=>ok(q,values[i])),n=qs.length,s=oks.filter(Boolean).length,p=Math.round(100*s/n),T={};
    qs.forEach((q,i)=>{T[q.topic]=T[q.topic]||[0,0];T[q.topic][1]++;if(oks[i])T[q.topic][0]++});
    let weak=Object.entries(T).filter(([t,[a,b]])=>a/b<.8).map(([t])=>t);
    $('#res').innerHTML=`<div class="card"><h2>${s}/${n} · ${p}%</h2>${mode=='x'?`<p class="${p>=80?'ok':'no'}">${p>=80?'Passed! 🎉':'Not yet. You need 80% to pass.'}</p><div class="row"><button class="ghost" onclick="route()">Retake exam</button></div>`:''}<h3>Score by topic</h3>${Object.entries(T).map(([t,[a,b]])=>`<p>${t}: ${a}/${b}</p><div class="bar"><i style="width:${100*a/b}%"></i></div>`).join('')}${weak.length?`<h3>What to review</h3><p>${weak.join(', ')}</p>`:''}</div>`+qs.map((q,i)=>oks[i]?'':`<div class="card"><b>Review:</b> ${M(q.q)}<br>${Number.isNaN(values[i])?`${numericAnswerFeedback}<br>`:''}<i>Answer:</i> ${M(ans(q))}<br>${M(q.sol)}</div>`).join('');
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
