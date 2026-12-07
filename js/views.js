const cr=a=>`<p class="crumbs np">${a.map(([t,h])=>h?`<a href="${h}">${t}</a>`:t).join(' › ')}</p>`;
const AXIS_COURSES = {alg1:'algebra1',geo:'geometry',alg2:'algebra2',pre:'precalculus'};
const LESSON_LABS = {'alg1.1.1':'alg1','geo.3.2':'geo','alg2.0.1':'alg2','pre.3.1':'pre'};
const AXIS_WALKTHROUGHS = {
  "alg1.1.1": [
    "slope-intercept",
    "Graph slope-intercept form",
    "Graph a line with slope negative three halves and a vertical intercept of four. Begin at zero, four. Move right two and down three to find the point two, one. Repeat the move to get four, negative two. Draw the straight line through your points."
  ],
  "geo.3.3": [
    "right-triangle-trig",
    "Sine, cosine, tangent, and inverse functions",
    "A right triangle has a 5 cm leg opposite θ and a 12 cm leg adjacent to θ. Find θ to the nearest degree. The known sides are opposite and adjacent, so tan θ = 5/12. Apply the inverse tangent: θ = arctan(5/12). In degree mode this is about 22.62°, which rounds to 23°."
  ],
  "alg2.0.1": [
    "graph-transformations",
    "Graph transformations",
    "Move the vertex of y = |x| to (3, −2) and double its steepness. Use |x − 3| so the inside reaches zero at x = 3. Multiply by 2 to double each vertical distance from the vertex. Subtract 2 to get y = 2|x − 3| − 2."
  ],
  "pre.3.0": [
    "radians",
    "Measure angles in radians",
    "A wheel of radius 12 cm turns through 150°. Find the arc length. Convert the angle to radians by multiplying 150 by π/180, giving 5π/6. Use s = rθ to compute 12(5π/6). The rim travels 10π cm, about 31.4 cm."
  ]
};
let disposeLab;

function walkthrough(key) {
  const clip=AXIS_WALKTHROUGHS[key];
  if(!clip)return '';
  const [file,title,transcript]=clip;
  const base='./media/'+file;
  return `<section class="card walkthrough"><h2>${esc(title)}</h2>
    <video controls playsinline preload="none" poster="${base}.jpg" aria-label="${esc(title)}">
      <source src="${base}.mp4" type="video/mp4">
      <track kind="captions" srclang="en" label="English" src="${base}.vtt">
    </video>
    <details><summary>Read transcript</summary><p>${esc(transcript)}</p></details>
  </section>`;
}

function startLab(target,k) {
  disposeLab=window.mountMathLab(target,AXIS_COURSES[k],({challengeIndex})=>{
    S.labs[k+'.'+challengeIndex]=true;
    save();
  });
}

function resume(k) {
  const last=S.last[k];
  return Array.isArray(last)&&COURSES[k].units[last[0]]?.L[last[1]] ? `#/l/${k}/${last[0]}/${last[1]}` : '';
}

function searchCatalog() {
  const keywords=$('#lesson-search').value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  $('#catalog-cards').hidden=keywords.length>0;
  const results=$('#lesson-results');
  if(!keywords.length){results.innerHTML='';return}
  const links=[];
  for(const k of K){
    const course=COURSES[k];
    course.units.forEach((unit,i)=>unit.L.forEach((lesson,j)=>{
      const text=`${course.title} ${unit.t} ${lesson.t}`.toLowerCase();
      if(keywords.every(word=>text.includes(word))){
        links.push(`<li><a href="#/l/${k}/${i}/${j}">${esc(lesson.t)}</a><small>${esc(course.title)} · ${esc(unit.t)}</small></li>`);
      }
    }));
  }
  results.innerHTML=links.length ? `<p>${links.length} matching lessons</p><ul class="lesson-results">${links.join('')}</ul>` : '<p>No matching lessons. Try a topic such as slope or logarithms.</p>';
}

const cc=k=>{
  let c=COURSES[k],np=c.units.filter((u,i)=>S.pass[uk(k,i)]!=null).length;
  return`<div class="card course-card" style="border-top:5px solid ${c.color}"><img class="course-art" src="./media/${AXIS_COURSES[k]}.webp" alt="" width="480" height="320" loading="lazy"><h3>${c.title}</h3><p class="mu">${c.level} · ${c.units.length} units · ${np}/${c.units.length} passed<br>Prerequisite: ${c.pre}</p><div class="bar"><i style="width:${100*np/c.units.length}%;background:${c.color}"></i></div><div class="card-foot"><button class="ghost" onclick="pv('${k}')">Preview</button><a class="btn" style="background:${c.color}" href="${resume(k)||'#/c/'+k}">${resume(k)?'Resume lesson':np?'Continue course':'Start course'}</a></div></div>`;
};
window.pv=k=>{
  let c=COURSES[k],l=c.units.find(u=>u.L.length);
  $('#dlg').innerHTML=`<h2>${c.title}</h2><ol>${c.units.map(u=>`<li>${u.t}</li>`).join('')}</ol>${l?`<h3>Sample lesson: ${l.L[0].t}</h3>${l.L[0].n}`:''}<p><b>You will be able to:</b> ${c.can}</p><div class="row"><a class="btn" style="background:${c.color}" href="#/c/${k}" onclick="$('#dlg').close()">Start course</a><button class="ghost" onclick="$('#dlg').close()">Close</button></div>`;
  $('#dlg').showModal();
};
const V={
  home:()=>`<section class="hero"><div class="hero-inner"><h1>Learn math at your own pace</h1><p>Study with worked examples, explore ideas in interactive labs, and earn a certificate when you pass.</p><div class="row"><a class="btn" href="#/courses">Browse courses</a><a class="btn ghost" href="#/labs">Explore math labs</a></div></div><img src="./media/hero.webp" alt="" fetchpriority="high"></section><h2>Choose your course</h2><div class="grid">${K.map(cc).join('')}</div>`,
  courses:()=>`${cr([['Home','#/'],['Courses']])}<h1>Course catalog</h1><label class="search-field" for="lesson-search">Find a lesson<input id="lesson-search" type="search" placeholder="Search topics, units, or courses"></label><section id="lesson-results" aria-label="Lesson search results" aria-live="polite"></section><div id="catalog-cards"><h2>All courses</h2><div class="grid">${K.map(cc).join('')}</div></div>`,
  labs:(k='alg1')=>`${cr([['Home','#/'],['Math labs']])}<h1>Math labs</h1><p>Explore a model, then solve its three challenges.</p><nav class="row" aria-label="Choose a math lab">${K.map(id=>`<a class="btn ${id===k?'':'ghost'}" href="#/labs/${id}" ${id===k?'aria-current="page"':''}>${COURSES[id].title}</a>`).join('')}</nav><div id="lesson-lab"></div>`,
  progress:()=>`${cr([['Home','#/'],['Progress']])}<h1>Your progress</h1><p>Progress is saved in this browser.</p><div class="grid">${K.map(k=>{
    const course=COURSES[k];
    const lessons=course.units.flatMap((u,i)=>u.L.map((_,j)=>k+'.'+i+'.'+j));
    const done=lessons.filter(key=>S.done[key]).length;
    const passed=course.units.filter((_,i)=>S.pass[uk(k,i)]!=null).length;
    const solved=[0,1,2].filter(i=>S.labs[k+'.'+i]).length;
    return `<article class="card course-card"><h2>${course.title}</h2><p>${done}/${lessons.length} lessons complete<br>${passed}/${course.units.length} unit exams passed<br>${solved}/3 lab challenges solved</p><div class="card-foot"><a class="btn" href="${resume(k)||'#/c/'+k}">${resume(k)?'Resume lesson':'Open course'}</a>${S.fin[k]!=null?`<a class="btn ghost" href="#/cert/${k}">Certificate</a>`:''}</div></article>`;
  }).join('')}</div>`,
  support:()=>`${cr([['Home','#/'],['Support']])}<h1>Support</h1><div class="card"><p>Need technical support or have questions about a course? <a href="mailto:monkey52650@gmail.com?subject=Math%20Course%20Support">Email monkey52650@gmail.com</a></p><h3>Video credits</h3><p>Selected captioned walkthroughs come from Axis Academy. Linked videos are hosted by their original YouTube creators. Links curated using <a target="_blank" rel="noopener" href="https://gohs.tvusd.k12.ca.us/academics/departments/mathematics/algebra-1-team">Great Oak High School Algebra 1 resources</a> and <a target="_blank" rel="noopener" href="https://gohs.tvusd.k12.ca.us/academics/departments/mathematics/geometry-team">Geometry resources</a>, alongside The Organic Chemistry Tutor and other educational creators. Additional video references: <a target="_blank" rel="noopener" href="https://gohs.tvusd.k12.ca.us/academics/departments/mathematics/algebra-2-team">Great Oak Algebra 2</a>, <a target="_blank" rel="noopener" href="https://www.xomath.com/precalculustrigvideolibrary">XO Math</a>, <a target="_blank" rel="noopener" href="https://openintro.org/book/apex/">OpenIntro APEX Calculus</a> and Khan Academy. All videos remain hosted by their respective creators.</p></div>`,
  c:k=>{
    let c=COURSES[k],np=c.units.filter((u,i)=>S.pass[uk(k,i)]!=null).length,allp=np==c.units.length||S.prev;
    return`${cr([['Home','#/'],[c.title]])}<div class="card" style="border-top:6px solid ${c.color}"><h1>${c.title}</h1><p class="mu">${np}/${c.units.length} units passed</p><div class="bar"><i style="width:${100*np/c.units.length}%;background:${c.color}"></i></div><p><label><input type="checkbox" id="pvw" ${S.prev?'checked':''}> Preview mode: try the final exam early (no certificate until all units pass)</label></p><div class="row">${resume(k)?`<a class="btn" href="${resume(k)}">Resume last lesson</a>`:''}<a class="btn ghost" href="#/labs/${k}">Open math lab</a></div></div>
${c.units.map((u,i)=>{let o=open(k,i),has=u.L.length>0,p=S.pass[uk(k,i)];return`<div class="card ${o?'':'lock'}"><h3>Unit ${i+1}: ${u.t} ${p!=null?`<span class="badge">Passed ${p}%</span>`:''}</h3>${u.v?`<p><a class="intro-btn" href="${u.v}" target="_blank" rel="noopener">▶ Watch unit introduction</a></p>`:''}${has?`<ul>${u.L.map((l,j)=>`<li>${o?`<a href="#/l/${k}/${i}/${j}">${l.t}</a>`:l.t}${S.done[k+'.'+i+'.'+j]?'<span class="pill-done">✓ Done</span>':''}</li>`).join('')}</ul><div class="row"><a class="btn ${o?'':'lock'}" ${o?`href="#/p/${k}/${i}"`:'aria-disabled="true"'}>Practice test</a><a class="btn ${o?'':'lock'}" ${o?`href="#/x/${k}/${i}"`:'aria-disabled="true"'}>Unit exam</a></div>`:'<p class="mu">Coming soon — lessons and assessments are not available yet.</p>'}</div>`}).join('')}
<div class="card"><div class="${allp?'':'lock'}"><h3>🏆 Final exam (40 questions)</h3><p class="mu">Unlocks after every unit exam is passed.</p></div><div class="row">${allp&&cg(k).length?`<a class="btn" href="#/f/${k}">Start final exam</a>`:''}${S.fin[k]!=null?`<a class="btn" href="#/cert/${k}">View certificate</a>`:`<button type="button" class="ghost" onclick="location.hash='#/cert/${k}/preview'">📜 Preview certificate</button>`}</div></div>`;
  },
  l:(k,i,j)=>{
    i=+i;j=+j;let c=COURSES[k],u=c.units[i],l=u.L[j],key=k+'.'+i+'.'+j,nx=u.L[j+1]?`#/l/${k}/${i}/${j+1}`:`#/p/${k}/${i}`,pv=j?`#/l/${k}/${i}/${j-1}`:`#/c/${k}`;
    return`${cr([['Home','#/'],[c.title,'#/c/'+k],['Unit '+(i+1),'#/c/'+k],['Lesson '+(j+1)]])}<h1>${l.t}</h1><div class="card">${l.n}</div>${walkthrough(key)}<div class="vid">${l.v?`<a class="video-link" href="${l.v}" target="_blank" rel="noopener">${ytId(l.v)?`<img src="https://i.ytimg.com/vi/${ytId(l.v)}/hqdefault.jpg" alt="Lesson video thumbnail" loading="lazy">`:""}<span>▶ Watch lesson video</span></a>`:'<p>Video not yet available.</p>'}</div><div id="act"></div>${LESSON_LABS[key]?'<div id="lesson-lab"></div>':''}<h2>Check your understanding</h2><div id="qz"></div><div class="row np"><a class="btn ghost" href="${pv}">Previous</a><button id="mk">${S.done[key]?'Completed ✓':'Mark complete'}</button><a class="btn" href="${nx}">Next</a></div>`;
  },
  p:(k,i)=>{i=+i;let c=COURSES[k],u=c.units[i];return`${cr([['Home','#/'],[c.title,'#/c/'+k],['Unit '+(i+1),'#/c/'+k],['Practice test']])}<h1>Practice test: ${u.t}</h1><p class="mu">12 questions. Retake as often as you like, with hints and full solutions.</p><div id="qz"></div>`},
  x:(k,i)=>{i=+i;let c=COURSES[k];return`${cr([['Home','#/'],[c.title,'#/c/'+k],['Unit '+(i+1),'#/c/'+k],['Unit exam']])}<h1>Unit exam: ${c.units[i].t}</h1><div class="card"><p>15 questions. 80% to pass.</p><label><input type="checkbox" id="tm"> Timed (20 minutes)</label><p><button id="go">Start exam</button></p></div><div id="tmr" class="badge"></div><div id="qz"></div>`},
  f:k=>`${cr([['Home','#/'],[COURSES[k].title,'#/c/'+k],['Final exam']])}<h1>${COURSES[k].title} final exam</h1><div class="card"><p>40 cumulative questions covering every unit. 80% to pass.</p><label><input type="checkbox" id="tm"> Timed (60 minutes)</label><p><button id="go">Start exam</button></p></div><div id="tmr" class="badge"></div><div id="qz"></div>`,
  cert:certificateView
};
