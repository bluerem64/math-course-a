function solver(el){
  let x=R(-5,9),a=R(2,7),b=R(1,9);
  el.innerHTML=`<div class="card"><h3>Try it: step-by-step solver</h3><p>Solve <b>${a}x + ${b} = ${a*x+b}</b></p><p>Step 1: subtract ${b} from both sides. ${a}x = <input id="s1" size="5" aria-label="Step 1"></p><p>Step 2: divide by ${a}. x = <input id="s2" size="5" aria-label="Step 2"></p><button id="sc">Check steps</button> <span id="sm" aria-live="polite"></span></div>`;
  $('#sc').onclick=()=>{
    let s1=$('#s1').value.trim(),s2=$('#s2').value.trim();
    if(!s1||!s2){$('#sm').innerHTML='<span class="no">Please fill in both steps first.</span>';return}
    let u=+s1,v=+s2;
    $('#sm').innerHTML=u!=a*x?`<span class="no">Step 1 isn't right yet: ${a*x+b} − ${b} = ?</span>`:v!=x?`<span class="no">Step 1 is correct. Now divide ${a*x} by ${a}.</span>`:'<span class="ok">Both steps correct! 🎄</span>';
  };
}
function graph(el){
  el.innerHTML=`<div class="card"><h3>Try it: graph a line</h3><div class="row"><label>Slope m <input type="range" id="gm" min="-5" max="5" step=".5" value="1"></label> <label>Intercept b <input type="range" id="gb" min="-8" max="8" step="1" value="2"></label></div><p id="ge"></p><svg id="gs" viewBox="-10 -10 20 20" width="340" height="340" role="img" aria-label="Graph of the line"></svg></div>`;
  const d=()=>{
    let m=+$('#gm').value,b=+$('#gb').value,g='';
    for(let i=-10;i<=10;i++)g+=`<line x1="${i}" y1="-10" x2="${i}" y2="10" stroke="${i?'rgba(128,145,135,0.22)':'rgba(128,145,135,0.65)'}" stroke-width="${i?.04:.12}"/><line x1="-10" y1="${i}" x2="10" y2="${i}" stroke="${i?'rgba(128,145,135,0.22)':'rgba(128,145,135,0.65)'}" stroke-width="${i?.04:.12}"/>`;
    $('#gs').innerHTML=g+`<line x1="-10" y1="${-(-10*m+b)}" x2="10" y2="${-(10*m+b)}" stroke="#b81d33" stroke-width=".28"/><circle cx="0" cy="${-b}" r=".4" fill="#e5a922"/>`;
    $('#ge').innerHTML=`<b>y = ${m}x ${sg(b)}</b> (slope ${m}, y-intercept ${b})`;
  };
  $('#gm').oninput=$('#gb').oninput=d;d();
}
