let clearLab=null;
function drawMiniGraph(canvas,m,b) {
 const w=230,h=134,ctx=canvas.getContext("2d");canvas.width=w;canvas.height=h;if(!ctx)return;
 ctx.fillStyle="#f4f8f5";ctx.fillRect(0,0,w,h);
 const ox=110,oy=71,s=15;
 function line(x1,y1,x2,y2,color,width){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
 for(let x=ox%15;x<w;x+=15)line(x,0,x,h,"#d6e2d8",1);for(let y=oy%15;y<h;y+=15)line(0,y,w,y,"#d6e2d8",1);
 line(0,oy,w,oy,"#718677",2);line(ox,0,ox,h,"#718677",2);line(0,oy-s*(m*(-ox/s)+b),w,oy-s*(m*((w-ox)/s)+b),"#186e52",4);
 ctx.font="15px sans-serif";ctx.fillStyle="#42584a";ctx.fillText("0",ox+3,oy+16);ctx.fillText("1",ox+s-3,oy+16);ctx.fillText("1",ox-13,oy-s+4);
}
function numberLine(target,onDone){
 target.innerHTML='<h3>Distance on a number line</h3><p>Start at −7. Move the green point five units to the right, then check its coordinate.</p><canvas class="number-canvas" style="width:100%;height:100px;display:block" role="img" aria-label="Number line from negative ten to ten with a fixed point at negative seven and a movable point"></canvas><label>Moving point <output class="line-value">−7</output><input class="line-slider" style="width:100%;accent-color:var(--teal)" type="range" min="-10" max="10" value="-7"></label><button class="small-button primary line-check">Check position</button><p class="feedback" role="status"></p>';
 const slider=target.querySelector(".line-slider"),cv=target.querySelector("canvas");
 function draw(){
  const w=Math.max(160,cv.clientWidth),h=100,dpr=Math.min(devicePixelRatio||1,2);cv.width=w*dpr;cv.height=h*dpr;const ctx=cv.getContext("2d");if(!ctx)return;ctx.scale(dpr,dpr);const px=n=>20+(n+10)*(w-40)/20;
  ctx.fillStyle="#f4f8f4";ctx.fillRect(0,8,w,77);ctx.strokeStyle="#73877b";ctx.beginPath();ctx.moveTo(20,51);ctx.lineTo(w-20,51);ctx.stroke();ctx.font="12px sans-serif";ctx.textAlign="center";
  for(let n=-10;n<=10;n++){ctx.fillStyle="#526657";ctx.fillRect(px(n),48,1,7);if(n%2===0)ctx.fillText(n,px(n),72)}
  ctx.strokeStyle="#4fa385";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(px(-7),43);ctx.lineTo(px(+slider.value),43);ctx.stroke();
  for(const [v,col] of [[-7,"#b37624"],[+slider.value,"#0c7954"]]){ctx.fillStyle=col;ctx.beginPath();ctx.arc(px(v),43,6,0,Math.PI*2);ctx.fill()}
  target.querySelector("output").textContent=slider.value;cv.setAttribute("aria-label","Fixed point −7. Moving point "+slider.value+". Distance "+Math.abs(Number(slider.value)+7)+".");
 }
 slider.oninput=()=>{draw();target.querySelector(".feedback").textContent=""};
 function drag(e){const r=cv.getBoundingClientRect();slider.value=Math.max(-10,Math.min(10,Math.round((e.clientX-r.left-20)/(r.width-40)*20-10)));slider.oninput()}
 cv.style.touchAction="none";cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag(e)};cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId))drag(e)};
 target.querySelector(".line-check").onclick=()=>{const ok=Number(slider.value)===-2;const f=target.querySelector(".feedback");f.className="feedback "+(ok?"":"warn");f.textContent=ok?"Correct. −7 + 5 = −2. The two points are 5 units apart.":"Count five intervals toward the greater numbers. The fixed point is −7.";if(ok)onDone()};
 draw();if(typeof ResizeObserver==="function"){const ro=new ResizeObserver(draw);ro.observe(cv);clearLab=()=>ro.disconnect()}
}
function matching(target,act,onDone){
 const list=act.pairs,opts=shuffled(list.map(p=>p.answer),"match"+act.prompt);
 target.innerHTML='<h3>'+esc(act.title)+'</h3><p>'+esc(act.prompt)+'</p><p class="micro">Drag a label to its match, or use the lists in each row.</p><div class="match-chips">'+opts.map((s,j)=>'<button type="button" class="match-chip" draggable="true" data-chip="'+j+'" aria-pressed="false">'+esc(s)+'</button>').join("")+'</div><div class="match-rows">'+list.map((p,i)=>'<div class="match-row" data-row="'+i+'">'+(p.graph?'<canvas class="mini-graph" data-graph="'+i+'" role="img" aria-label="'+esc(p.label)+'"></canvas>':'<span>'+esc(p.label)+'</span>')+'<select aria-label="Match '+esc(p.label)+'" data-match="'+i+'"><option value="">Choose label</option>'+opts.map((s,j)=>'<option value="'+j+'">'+esc(s)+'</option>').join("")+'</select></div>').join("")+'</div><button class="small-button primary match-check" style="margin-top:13px">Check matches</button><p class="feedback" role="status"></p>';
 let picked=null;const chips=target.querySelectorAll("[data-chip]");
 for(const b of chips){b.ondragstart=e=>{e.dataTransfer.setData("text/plain",b.dataset.chip);e.dataTransfer.effectAllowed="copy"};b.onclick=()=>{picked=+b.dataset.chip;chips.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));target.querySelector(".feedback").textContent="Choose a row to place "+opts[picked]+"."}}
 for(const row of target.querySelectorAll("[data-row]")){
  const select=row.querySelector("select");row.ondragover=e=>e.preventDefault();row.ondrop=e=>{e.preventDefault();const v=e.dataTransfer.getData("text/plain");if(/^\d+$/.test(v)&&opts[+v]!==undefined){select.value=v;target.querySelector(".feedback").textContent=""}};
  row.onclick=e=>{if(e.target!==select&&picked!==null){select.value=String(picked);picked=null;chips.forEach(x=>x.setAttribute("aria-pressed","false"));target.querySelector(".feedback").textContent=""}};
 }
 target.querySelectorAll("[data-graph]").forEach(cv=>drawMiniGraph(cv,...list[+cv.dataset.graph].graph));
 target.querySelector(".match-check").onclick=()=>{const n=list.filter((p,i)=>{let v=target.querySelector('[data-match="'+i+'"]').value;return v!==""&&opts[+v]===p.answer}).length,f=target.querySelector(".feedback");f.className="feedback "+(n===list.length?"":"warn");f.textContent=n===list.length?"All matches are correct. "+act.solution:n+" of "+list.length+" matched. "+act.hint;if(n===list.length)onDone()};
}
function mountActivity(target,c,u,l){
 const lesson=c.units[u].lessons[l],act=lesson.activity,key=lid(c,u,l);function done(){state.activities[key]=true;save()}
 if(act.kind==="line"){numberLine(target,done);return}
 if(act.kind==="lab"){clearLab=window.mountMathLab(target,act.lab,done);return}
 if(act.kind==="match"){matching(target,act,done);return}
 const fields=act.steps.map((q,i)=>{
  const showFormat=q.type==="numeric"&&q.decimalPlaces!==undefined;
  const formatId="activity-format-"+key.replaceAll(".","-")+"-"+i;
  const description=showFormat?' aria-describedby="'+formatId+'"':'';
  const control=q.options
   ?'<select aria-label="'+esc(q.label)+'" data-value="'+i+'"><option value="">Choose an answer</option>'+shuffled(q.options,q.label).map(x=>'<option>'+esc(x)+'</option>').join("")+'</select>'
   :'<input type="text" aria-label="'+esc(q.label)+'"'+description+' class="answer-input" data-value="'+i+'" autocomplete="off">';
  return '<div class="activity-step"><label><strong>Step '+(i+1)+'</strong> '+esc(q.label)+'</label><div class="button-row" style="margin-top:5px">'+control+'<button type="button" class="small-button" data-verify="'+i+'">Check step</button></div>'+
   (showFormat?'<p id="'+formatId+'" class="micro">'+esc(numericAnswerFormat(q))+'</p>':'')+'<p class="feedback" role="status" tabindex="-1"></p></div>';
 }).join("");
 target.innerHTML='<h3>'+esc(act.title)+'</h3><p>'+esc(act.prompt)+'</p><div class="steps-fields">'+fields+'</div>';
 const checked=new Set();
 const answerControl=i=>target.querySelector('[data-value="'+i+'"]');
 function focusStep(element){
  element.focus({preventScroll:true});
  element.scrollIntoView?.({block:"nearest",inline:"nearest"});
 }
 target.querySelectorAll("[data-verify]").forEach(b=>{b.onclick=()=>{const i=+b.dataset.verify,q=act.steps[i],val=answerControl(i),f=b.closest(".activity-step").querySelector(".feedback");
  if(i>0&&!checked.has(i-1)){
   f.className="feedback warn";f.textContent="Finish the previous step first.";
   focusStep(answerControl(checked.size));
   return;
  }
  if(responseIssue(q,val.value)==="invalid"){
   f.className="feedback warn";f.textContent=numericAnswerFeedback(q);
   focusStep(val);
   return;
  }
  const ok=sameAnswer(q,val.value);f.className="feedback "+(ok?"":"warn");f.textContent=ok?"Correct. "+q.steps[q.steps.length-1]:q.hint;
  if(!ok){focusStep(val);return}
  checked.add(i);val.disabled=true;b.disabled=true;
  if(checked.size===act.steps.length){
   done();
   focusStep(f);
  }else focusStep(answerControl(i+1));
 }});
}
