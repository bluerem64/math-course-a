function shuffled(list,seed) {
 const result=list.slice();
 let h=2166136261;
 for(const ch of String(seed)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}
 function next(){h|=0;h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}
 for(let i=result.length-1;i>0;i--){const j=Math.floor(next()*(i+1));[result[i],result[j]]=[result[j],result[i]]}
 return result;
}
const vulgarFractions = {
 "¼": 1/4, "½": 1/2, "¾": 3/4, "⅐": 1/7, "⅑": 1/9, "⅒": 1/10,
 "⅓": 1/3, "⅔": 2/3, "⅕": 1/5, "⅖": 2/5, "⅗": 3/5, "⅘": 4/5,
 "⅙": 1/6, "⅚": 5/6, "⅛": 1/8, "⅜": 3/8, "⅝": 5/8, "⅞": 7/8,
};

function numeric(value) {
 const answer = String(value ?? "").trim();
 // This also bounds token count and recursion through parentheses and powers.
 if (answer.length > 128) return NaN;
 const source = answer.replace(/^(?:[a-z]\s*=|\$)\s*/i, "")
  .replace(/[−–]/g, "-").replace(/[⁄∕÷]/g, "/").replace(/[×·]/g, "*");
 const groupedInteger = String.raw`\d{1,3}(?:,\d{3})+`;
 const whole = String.raw`(?:${groupedInteger}|\d+)`;
 const tokenPattern = new RegExp(
  String.raw`\s*(?:(?<mixedWhole>${whole})\s+(?<numerator>\d+)\s*/\s*(?<denominator>\d+)`
  + String.raw`|(?:(?<vulgarWhole>${whole})\s*)?(?<vulgar>[¼½¾⅐-⅞])`
  + String.raw`|(?<decimal>(?:${groupedInteger}(?:\.\d+)?|\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)`
  + String.raw`|(?<operator>[()+*/^-]))`, "iy");
 const tokens = [];
 while (tokenPattern.lastIndex < source.length) {
  const match = tokenPattern.exec(source);
  if (!match) return NaN;
  const { mixedWhole, numerator, denominator, vulgarWhole, vulgar, decimal, operator } = match.groups;
  if (operator) {
   tokens.push(operator);
   continue;
  }
  let number;
  if (mixedWhole !== undefined) {
   number = Number(mixedWhole.replaceAll(",", "")) + Number(numerator) / Number(denominator);
  } else if (vulgar) {
   number = Number(vulgarWhole?.replaceAll(",", "") ?? 0) + vulgarFractions[vulgar];
  } else {
   number = Number(decimal.replaceAll(",", ""));
  }
  if (!Number.isFinite(number)) return NaN;
  tokens.push(number);
 }

 let next = 0;
 function primary() {
  const token = tokens[next++];
  if (typeof token === "number") return token;
  if (token !== "(") return NaN;
  const inside = sum();
  return tokens[next++] === ")" ? inside : NaN;
 }

 function signedPower() {
  let sign = 1;
  if (tokens[next] === "+" || tokens[next] === "-") {
   if (tokens[next++] === "-") sign = -1;
  }
  const base = primary();
  if (tokens[next] !== "^") return sign * base;
  next++;
  // Powers bind before a leading sign and associate from right to left.
  const exponent = signedPower();
  if (!Number.isFinite(base) || !Number.isFinite(exponent)) return NaN;
  const power = base ** exponent;
  return Number.isFinite(power) ? sign * power : NaN;
 }

 function product() {
  let result = signedPower();
  while (tokens[next] === "*" || tokens[next] === "/") {
   const operator = tokens[next++];
   const right = signedPower();
   result = operator === "*" ? result * right : result / right;
   if (!Number.isFinite(result)) return NaN;
  }
  return result;
 }

 function sum() {
  let result = product();
  while (tokens[next] === "+" || tokens[next] === "-") {
   const operator = tokens[next++];
   const right = product();
   result = operator === "+" ? result + right : result - right;
   if (!Number.isFinite(result)) return NaN;
  }
  return result;
 }

 const result = sum();
 return next === tokens.length && Number.isFinite(result) ? result : NaN;
}
// Older completed attempts stored a score without storing each answer's grade.
function legacyNumeric(value) {
 let s=String(value??"").trim().toLowerCase().replace(/[−–]/g,"-").replace(/⁄/g,"/").replace(/^(?:[a-z]\s*=\s*|\$)/,"");
 s=s.replace(/[½¼¾⅓⅔⅛⅜⅝⅞]/g,x=>String(vulgarFractions[x]).slice(1));
 if(/^[-+]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s))s=s.replace(/,/g,"");
 let m=s.match(/^([-+]?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
 if(m&&Number(m[4])!==0)return (m[1]==="-"?-1:1)*(Number(m[2])+Number(m[3])/Number(m[4]));
 m=s.match(/^([-+]?(?:\d+\.?\d*|\.\d+))\s*\/\s*([-+]?(?:\d+\.?\d*|\.\d+))$/);
 if(m)return Number(m[2])===0?NaN:Number(m[1])/Number(m[2]);
 if(!/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/.test(s))return NaN;
 return Number(s);
}
function sameAnswer(q,a,parseNumber=numeric){
 if(q.type==="numeric"){
  const n=parseNumber(a),target=Number(q.answer);return Number.isFinite(n)&&Math.abs(n-target)<=(q.tolerance??1e-5)*Math.max(1,Math.abs(target))+1e-10;
 }
 if(q.type==="order")return Array.isArray(a)&&a.length===q.answer.length&&a.every((v,i)=>v===q.answer[i]);
 if(q.type==="multi")return Array.isArray(a)&&a.length===q.answer.length&&q.answer.every(v=>a.includes(v));
 if(q.type==="short"){const norm=s=>String(s).trim().toLowerCase().replace(/[−–]/g,"-").replace(/[\s,.!?]+/g,"");return [q.answer,...(q.accept||[])].some(x=>norm(a)===norm(x))}
 return a===q.answer;
}
function numericAnswerFormat(q) {
 const places=q.decimalPlaces;
 if(places===undefined)return "Use a number, a fraction like 3/4, or a calculation like (1 + 2)/4.";
 return "Use an exact fraction or a decimal rounded to "+places+" "+(places===1?"place.":"places.");
}
function numericAnswerFeedback(q){return "Check the format and arithmetic. "+numericAnswerFormat(q)}

function responseIssue(q,a) {
 if(q.type==="order")return Array.isArray(a)&&a.length===q.options.length ? "" : "incomplete";
 if(q.type==="multi")return Array.isArray(a)&&a.length>0 ? "" : "incomplete";
 if(typeof a!=="string"||a.trim()==="")return "incomplete";
 return q.type==="numeric"&&!Number.isFinite(numeric(a)) ? "invalid" : "";
}
function hasAnswer(q,a){return !responseIssue(q,a)}
function answerLabel(a){return Array.isArray(a)?a.join(" · "):String(a??"Unanswered")}
function solution(q){return '<strong>Correct answer · '+esc(answerLabel(q.answerDisplay??q.answer))+'</strong><ol>'+q.steps.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ol>'}
let clearAttemptClock=null;
function mountAssessment(target,c,mode,u,l) {
 const isCheck=mode==="check",practice=mode==="practice"||isCheck,final=mode==="final";
 const config=final?c.finalExam:isCheck?{questions:c.units[u].lessons[l].questions,count:5}:mode==="practice"?c.units[u].practiceTest:c.units[u].unitExam;
 const key=[mode,c.id,...(!final?[u]:[]),...(isCheck?[l]:[])].join(".");
 const label={check:"Check your understanding",practice:"Unit practice test",exam:"Unit exam",final:"Course final"}[mode],count=config.count;
 const minutes=count*2;
 const scope=final?c.title:c.units[u].title;
 const choicesById=new Map(config.questions.map(q=>[q.id,q]));
 let a=state.attempts[key];
 if(a&&(!Array.isArray(a.ids)||a.ids.length!==count||a.ids.some(id=>!choicesById.has(id))||!Array.isArray(a.answers)||!Array.isArray(a.checked))){delete state.attempts[key];a=null}
 const court=()=>final?courseUrl(c):unitUrl(c,u);
 const exit=()=>button("Course dashboard",court(),"layers");
 function attach(sel,evt,fn){target.querySelector(sel)?.addEventListener(evt,fn)}
 function focus(sel){
  const element=target.querySelector(sel);
  element?.focus({preventScroll:true});
  element?.scrollIntoView?.({block:"nearest"});
 }
 function saveAttempt(){state.attempts[key]=a;save()}
 function start(timed=false){
  const seed=Date.now()+Math.random();
  const uniqueQuestions = new Map();
  for (const question of config.questions) {
   if (!uniqueQuestions.has(question.prompt)) uniqueQuestions.set(question.prompt, question);
  }
  const bank=shuffled([...uniqueQuestions.values()],seed);
  const groups=new Map();for(const q of bank){const group=final?q.topic[0]:q.topic.join(".");if(!groups.has(group))groups.set(group,[]);groups.get(group).push(q)}
  const selected=[];while(selected.length<count){let added=false;for(const group of groups.values())if(group.length&&selected.length<count){selected.push(group.pop());added=true}if(!added)break}
  const questions=isCheck?config.questions:shuffled(selected,seed+"items");
  a={ids:questions.map(q=>q.id),seed,at:0,answers:Array(count).fill(null),checked:Array(count).fill(false),deadline:timed?Date.now()+minutes*60000:null,done:false};
  saveAttempt();draw();focus(".qprompt");setClock();
 }
 function setClock(){
  if(clearAttemptClock){clearAttemptClock();clearAttemptClock=null}
  if(!a?.deadline||a.done)return;
  function tick(){if(!target.isConnected)return;const remaining=Math.max(0,Math.ceil((a.deadline-Date.now())/1000));const t=target.querySelector(".clock-readout");if(t)t.textContent=Math.floor(remaining/60)+":"+String(remaining%60).padStart(2,"0")+" remaining";if(remaining===0&&!a.done)finish(true)}
  const timer=setInterval(tick,1000);clearAttemptClock=()=>clearInterval(timer);tick();
 }
 function intro(){
  target.innerHTML='<div class="assessment"><div class="eyebrow">'+ico(practice?"pencil":"file")+(isCheck?"Lesson quiz":esc(scope))+'</div><h2>'+label+'</h2><p class="as-intro">'+(isCheck?'Try five questions. Each answer comes with a hint and a worked solution.':practice?'Answer 12 questions across this unit. Check each response, read the explanation, and retry as often as you like.':final?'Answer 40 questions drawn from every unit. A score of 80% earns your course completion certificate.':'Answer 16 questions across this unit. Score at least 80% to pass. Pass every unit exam to open the course final. You can change answers before submitting.')+'</p>'+(practice?'':'<label class="timer-choice"><input type="checkbox" class="use-timer"> Use a '+minutes+'-minute timer</label>')+'<button class="button primary start-test">'+ico("play")+(isCheck?'Start lesson quiz':practice?'Start practice test':final?'Start final exam':'Start unit exam')+'</button></div>';
  attach(".start-test","click",()=>start(!!target.querySelector(".use-timer")?.checked))
 }
 function finish(expired=false){
  if(a.done)return;
  a.done=true;a.expired=expired;a.finished=new Date().toISOString();
  a.correctAnswers=a.ids.map((id,i)=>sameAnswer(choicesById.get(id),a.answers[i]));
  const correct=a.correctAnswers.filter(Boolean).length;
  a.correct=correct;a.score=Math.round(1000*correct/count)/10;a.passed=correct*5>=count*4;
  const best=Math.max(state.scores[key]?.best??0,a.score);
  state.scores[key]={best,last:a.score,when:a.finished};
  if(final&&a.passed){if(!state.certs[c.id])state.certs[c.id]={id:"AX-"+c.id.toUpperCase()+"-"+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)).toUpperCase(),date:a.finished,score:a.score};}
  saveAttempt();if(clearAttemptClock){clearAttemptClock();clearAttemptClock=null}header(isCheck?"lesson":mode,c);results();focus(".results-head h2");
 }
 function results(missedOnly=false){
  const qs=a.ids.map(id=>choicesById.get(id));
  const wrong=qs.map((q,i)=>!(a.correctAnswers?.[i]??sameAnswer(q,a.answers[i],legacyNumeric))),topics=new Map();
  qs.forEach((q,i)=>{const t=final?String(q.topic[0]):q.topic.join(".");const s=topics.get(t)||{ok:0,total:0,topic:q.topic};s.total++;s.ok+=!wrong[i];topics.set(t,s)});
  let action="";
  if(mode==="practice")action=button("Take unit exam",testUrl("exam",c,u),"file",true);
  if(final&&a.passed)action=button("Get certificate","#certificate/"+c.id,"award",true);
  if(mode==="exam"&&a.passed){
   const nextUnit=firstUnpassedUnit(c);
   action=nextUnit===-1
    ?button("Open course final",testUrl("final",c),"flag",true)
    :button("Open unit "+(nextUnit+1),unitUrl(c,nextUnit),"book",true);
  }
  const title=isCheck?"Lesson quiz complete":practice?"Practice complete":a.passed?(final?"Course final passed":"Unit exam passed"):"Ready for another try?";
  const missedTopics=[...topics.values()].filter(t=>t.ok<t.total);
  target.innerHTML='<div class="assessment"><div class="eyebrow">'+ico("file")+label+' results</div><div class="results-head"><span class="mark-score">'+a.score+'%</span><div><h2 tabindex="-1">'+title+'</h2><p>'+a.correct+' of '+count+' correct'+(a.expired?' · Timer ended':'')+'</p></div></div>'+(!practice&&!a.passed?'<p>Review the topics below, then retake the exam. The passing score is 80%.</p>':'')+'<div class="button-row">'+action+'<button class="button retake">'+ico("reset")+'Try again</button>'+(isCheck?'':exit())+'</div><section class="result-section"><h3>Score by topic</h3><div class="topic-score-list">'+[...topics.values()].map(t=>'<div><span>'+esc(final?c.units[t.topic[0]].title:(c.units[t.topic[0]].lessons[t.topic[1]]?.title||'Mixed unit review'))+'</span><strong>'+t.ok+' / '+t.total+'</strong></div>').join("")+'</div></section>'+(missedTopics.length?'<section class="result-section"><h3>What to review</h3><ul>'+missedTopics.map(t=>'<li><a class="link" href="'+(final||t.topic[1]<0?unitUrl(c,t.topic[0]):lessonUrl(c,...t.topic))+'">'+esc(final?c.units[t.topic[0]].title:(c.units[t.topic[0]].lessons[t.topic[1]]?.title||'Mixed unit review'))+'</a></li>').join("")+'</ul></section>':'')+'<section class="result-section"><div class="flex-between"><h3>Answer review</h3><label class="micro"><input class="missed-filter" type="checkbox" '+(missedOnly?'checked':'')+'> Missed only</label></div><div class="review-list">'+qs.map((q,i)=>missedOnly&&!wrong[i]?'':'<details class="review-item '+(wrong[i]?'wrong':'')+'"><summary>'+esc((i+1)+". "+q.prompt)+'<span>'+(wrong[i]?'Review':'Correct')+'</span></summary><div class="review-details"><p>Your answer · '+esc(answerLabel(a.answers[i]))+'</p>'+solution(q)+'</div></details>').join("")+(missedOnly&&!wrong.some(Boolean)?'<p>All answers were correct.</p>':'')+'</div></section></div>';
  attach(".missed-filter","change",e=>{results(e.target.checked);focus(".missed-filter")});
  attach(".retake","click",()=>{delete state.attempts[key];a=null;save();intro();focus(".start-test")});
 }
 function draw(message=""){
  if(a.done){results();return}
  const i=a.at,q=choicesById.get(a.ids[i]),locked=practice&&a.checked[i],value=a.answers[i],opts=shuffled(q.options||[],a.seed+q.id);
  const answered=a.ids.reduce((s,id,n)=>s+Number(practice?a.checked[n]:hasAnswer(choicesById.get(id),a.answers[n])),0);
  let fields='';
  if(q.type==="numeric"||q.type==="short"){
   const responseId="response-"+key.replaceAll(".","-");
   fields='<label for="'+responseId+'" class="micro">Your answer</label><input id="'+responseId+'" aria-describedby="'+responseId+'-format" class="answer-input text-answer" type="text" autocomplete="off" '+(locked?'disabled':'')+' value="'+esc(value||"")+'"><span id="'+responseId+'-format" class="micro">'+(q.type==="numeric"?esc(numericAnswerFormat(q)):'Enter a word or short expression.')+'</span>';
  }else if(q.type==="order"){
   const seq=Array.isArray(value)?value:[];
   fields='<p class="micro">Choose the steps in order. Undo removes the most recent step.</p><ol class="ordered-seq">'+seq.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ol><div class="order-bank">'+opts.map((s,j)=>'<button type="button" class="order-tile" data-order="'+j+'" '+(locked||seq.includes(s)?'disabled':'')+'>'+esc(s)+'</button>').join("")+'</div><div><button type="button" class="small-button undo-order" '+(locked||!seq.length?'disabled':'')+'>Undo last step</button></div>';
  }else{
   fields=(q.type==="multi"?'<p class="micro">Select all that apply.</p>':'')+opts.map((s,j)=>'<label class="choice"><input class="pick" type="'+(q.type==="multi"?'checkbox':'radio')+'" name="quiz-pick" value="'+j+'" '+((q.type==="multi"?Array.isArray(value)&&value.includes(s):value===s)?'checked':'')+' '+(locked?'disabled':'')+'><span>'+esc(s)+'</span></label>').join("");
  }
  target.innerHTML='<div class="assessment"><div class="eyebrow">'+ico(practice?"pencil":"file")+esc(label)+'</div><div class="meterline"><strong>Question '+(i+1)+' of '+count+'</strong><span class="clock-readout"></span><span class="done-count">'+answered+' '+(practice?'checked':'answered')+'</span></div><div class="track"><i style="width:'+100*answered/count+'%"></i></div><details class="questionmap"><summary class="micro">Question navigator</summary><div class="qgrid">'+a.ids.map((id,n)=>'<button data-jump="'+n+'" class="'+((practice?a.checked[n]:hasAnswer(choicesById.get(id),a.answers[n]))?'answered':'')+'" '+(n===i?'aria-current="step"':'')+' aria-label="Go to question '+(n+1)+'">'+(n+1)+'</button>').join("")+'</div></details><h3 class="qprompt" tabindex="-1">'+esc(q.prompt)+'</h3><fieldset class="answer-set" aria-label="Answer choices">'+fields+'</fieldset>'+(practice&&!locked?'<details class="q-hint"><summary>Show hint</summary><p>'+esc(q.hint)+'</p></details>':'')+(locked?'<div class="feedback '+(sameAnswer(q,value)?'':'warn')+'" role="status" tabindex="-1"><b>'+(sameAnswer(q,value)?'Correct.':'Review the solution.')+'</b>'+solution(q)+'</div>':'')+'<p class="qa-note" role="status">'+esc(message)+'</p><div class="quiz-controls"><button type="button" class="button prev-q" '+(i===0?'disabled':'')+'>Previous</button><button type="button" class="button primary forward">'+(practice&&!locked?'Check answer':i===count-1?(practice?'See results':'Submit exam'):'Next question')+'</button></div></div>';
  const note=text=>{target.querySelector(".qa-note").textContent=text};
  function update(v){
   a.answers[i]=v;saveAttempt();note("");
   const answeredNow=a.ids.filter((id,n)=>practice?a.checked[n]:hasAnswer(choicesById.get(id),a.answers[n])).length;
   target.querySelector(".done-count").textContent=answeredNow+" "+(practice?'checked':'answered');target.querySelector(".track>i").style.width=(100*answeredNow/count)+"%";
   target.querySelector('[data-jump="'+i+'"]').classList.toggle("answered",practice?a.checked[i]:hasAnswer(q,v));
  }
  function move(n,notice=""){a.at=n;saveAttempt();draw(notice);focus(".qprompt")}
  target.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>move(+b.dataset.jump));
  attach(".text-answer","input",e=>update(e.target.value));
  target.querySelectorAll(".pick").forEach(inp=>inp.onchange=()=>update(q.type==="multi"?Array.from(target.querySelectorAll(".pick:checked"),x=>opts[+x.value]):opts[+inp.value]));
  target.querySelectorAll("[data-order]").forEach(b=>b.onclick=()=>{
   update([...(a.answers[i]||[]),opts[+b.dataset.order]]);
   draw();(target.querySelector(".order-tile:enabled")||target.querySelector(".forward")).focus();
  });
  attach(".undo-order","click",()=>{
   const sequence=a.answers[i]||[],last=opts.indexOf(sequence.at(-1));
   update(sequence.slice(0,-1));
   draw();(target.querySelector(".undo-order:enabled")||target.querySelector('[data-order="'+last+'"]'))?.focus();
  });
  attach(".prev-q","click",()=>{if(i>0)move(i-1)});
  attach(".forward","click",()=>{
   if(practice&&!locked){
    const issue=responseIssue(q,a.answers[i]);
    if(issue){
     note(issue==="invalid"?numericAnswerFeedback(q):"Complete your answer before checking it.");
     if(issue==="invalid")focus(".text-answer");
     return;
    }
    a.checked[i]=true;saveAttempt();draw();focus(".feedback");return;
   }
   if(i<count-1){move(i+1);return}
   const missing=a.ids.findIndex((id,n)=>practice?!a.checked[n]:!hasAnswer(choicesById.get(id),a.answers[n]));
   if(missing>=0){
    const missingQuestion=choicesById.get(a.ids[missing]);
    const issue=responseIssue(missingQuestion,a.answers[missing]);
    move(missing,issue==="invalid"?numericAnswerFeedback(missingQuestion):"Answer this question before submitting.");
    return;
   }
   finish();
  });
  if(a.deadline){const remaining=Math.max(0,Math.ceil((a.deadline-Date.now())/1000));target.querySelector(".clock-readout").textContent=Math.floor(remaining/60)+":"+String(remaining%60).padStart(2,"0")+" remaining"}
 }
 if(a){draw();setClock()}else intro();
}
