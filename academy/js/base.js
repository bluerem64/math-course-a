"use strict";
const COURSES = window.axisCourses;
const ASSETS = JSON.parse(document.getElementById("asset-data").textContent);
const SUPPORT_EMAIL = "monkey52650@gmail.com";
const SUPPORT_LINK = "mailto:" + SUPPORT_EMAIL + "?subject=Math%20Course%20Support";
const STORE = "axis.academy.study.v1";
const main = document.getElementById("main");
const icons = {
 book:'<path d="M3 4.5c3.7-.8 6.7-.2 9 2 2.3-2.2 5.3-2.8 9-2v14c-3.8-.7-6.6-.1-9 2-2.4-2.1-5.2-2.7-9-2z"/><path d="M12 6.5v14"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.3 2"/>',
 play:'<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
 graph:'<path d="M4 3v17h17M6.5 15l4-6 3.5 3 5-7"/>',
 headset:'<path d="M4 14v-2a8 8 0 0 1 16 0v5c0 2-1.5 4-4 4h-3"/><rect x="3" y="11" width="4.5" height="7" rx="2"/><rect x="16.5" y="11" width="4.5" height="7" rx="2"/>',
 down:'<path d="m6 9 6 6 6-6"/>',chev:'<path d="m9 6 6 6-6 6"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>',
 list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/>',
 check:'<path d="m5 12 4.5 4.5L19 7"/>',checkcircle:'<circle cx="12" cy="12" r="9"/><path d="m7.5 12 3 3 6-6"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
 pencil:'<path d="m3 17 1 4 4-1L20 8l-5-5zM13 5l5 5"/>',award:'<circle cx="12" cy="8.5" r="5.5"/><path d="m8.5 13-2 8 5.5-3 5.5 3-2-8"/>',
 file:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h7M8 17h5"/>',badge:'<path d="m12 2 8 4v6c0 5-5 9-8 10-3-1-8-5-8-10V6z"/><path d="m8 12 3 3 5-6"/>',
 search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 5.5 5.5"/>',
 print:'<path d="M7 8V3h10v5M7 16H3v-7h18v7h-4"/><path d="M7 14h10v7H7zM17 11h1"/>',
 mail:'<rect x="2.5" y="5" width="19" height="14" rx="2.3"/><path d="m3 7 9 6 9-6"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="m16.5 7.5-3 6-6 3 3-6z"/>',
 calc:'<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8 6h8M8 10h2m4 0h2m-8 4h2m4 0h2m-8 4h2m4 0h2"/>',
 user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',reset:'<path d="M3 5v5h5M3.5 10a8.3 8.3 0 1 1 1 7"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.2"/>',flag:'<path d="M4 21V3c5-3 10 3 15 0v10c-5 3-10-3-15 0"/>',
 bulb:'<path d="M8 16c0-3-3-4-3-8a7 7 0 1 1 14 0c0 4-3 5-3 8zM9 20h6"/>'
};
const ico = name => '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">'+(icons[name]||"")+'</svg>';
const esc = value => String(value ?? "").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const brand = () => '<a class="brand" href="#home" aria-label="Axis Academy home"><span class="brandmark"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#b2e9bd" d="m3 23 11-19 3 5-8 14z"/><path fill="#fff" d="m13 14 4-7 12 17h-7z"/><path fill="#d6f2d6" d="m11 24 4-7 5 7z"/></svg></span><span>Axis <span class="academy">Academy</span></span></a>';
const plainState = () => ({name:"",enrolled:{},done:{},scores:{},attempts:{},certs:{},activities:{},last:{}});
let canSave = true;
function readState() {
 const initial=plainState();
 try {
  const saved=JSON.parse(localStorage.getItem(STORE)||"{}");
  if(saved && typeof saved==="object"){
   if(typeof saved.name==="string") initial.name=saved.name.slice(0,80);
   for(const key of Object.keys(initial).filter(k=>k!=="name"))if(saved[key] && typeof saved[key]==="object" && !Array.isArray(saved[key]))initial[key]=saved[key];
  }
 }catch{canSave=false}
 return initial;
}
let state=readState();
function save(){try{localStorage.setItem(STORE,JSON.stringify(state));canSave=true}catch{canSave=false}}
let toastTimer;
function toast(s){const t=document.getElementById("toast");t.textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.textContent="",3400)}
const courseList=Object.values(COURSES);
const ce=(id)=>COURSES[id]&&Object.hasOwn(COURSES,id)?COURSES[id]:null;
const courseUrl=c=>"#course/"+c.id;
const unitUrl=(c,u)=>courseUrl(c)+"/"+(u+1);
const lessonUrl=(c,u,l)=>"#lesson/"+c.id+"/"+(u+1)+"/"+(l+1);
const testUrl=(mode,c,u)=>"#"+mode+"/"+c.id+(u===undefined?"":"/"+(u+1));
const lid=(c,u,l)=>c.id+"."+u+"."+l;
const examKey=(c,u)=>"exam."+c.id+"."+u;
const colorStyle=c=>'--accent:'+c.accent+';--soft:'+c.soft;
function passed(key){return Number(state.scores[key]?.best??-1)>=80}
function remainingUnitExams(c){return [...c.units.keys()].filter(i=>!passed(examKey(c,i)))}
function firstUnpassedUnit(c){return remainingUnitExams(c)[0]??-1}
function progress(c){
 const weight=c.units.reduce((sum,u)=>sum+u.lessons.length+1,1);
 const earned=c.units.reduce((sum,u,i)=>sum+(passed(examKey(c,i))?u.lessons.length+1:u.lessons.filter((_,j)=>state.done[lid(c,i,j)]).length),Number(passed("final."+c.id)));
 return Math.round(100*earned/weight);
}
function continueUrl(c){
 const u=firstUnpassedUnit(c);
 if(u<0)return passed("final."+c.id)?"#certificate/"+c.id:testUrl("final",c);
 const l=c.units[u].lessons.findIndex((_,j)=>!state.done[lid(c,u,j)]);
 if(l>=0)return lessonUrl(c,u,l);
 return testUrl(state.scores["practice."+c.id+"."+u]?"exam":"practice",c,u);
}
function button(label,href,icon,primary=false){return '<a class="button '+(primary?'primary':'')+'" href="'+esc(href)+'">'+(icon?ico(icon):'')+esc(label)+'</a>'}
function crumbs(items){return '<nav class="breadcrumbs" aria-label="Breadcrumb">'+[["Home","#home"],...items].map(([s,h],i)=>(i?ico("chev"):"")+(h?'<a href="'+esc(h)+'">'+esc(s)+'</a>':'<span aria-current="page">'+esc(s)+'</span>')).join("")+'</nav>'}
function header(page,c){
 const active=courseList.filter(x=>state.enrolled[x.id]);const percent=c?progress(c):(active.length?Math.round(active.reduce((s,x)=>s+progress(x),0)/active.length):0);
 const current=(test,cls)=>'class="navitem '+cls+(test?' active':'')+'"'+(test?' aria-current="page"':'');
 document.getElementById("topbar").innerHTML='<div class="bar wrap">'+brand()+'<nav class="navlinks" aria-label="Main"><a '+current(page==="home","home-nav")+' href="#home">Home</a><div class="dropdown"><button id="course-menu-button" class="navitem '+(["home","labs","progress","support"].includes(page)?"":"active")+'" aria-expanded="false" aria-controls="course-menu">Courses '+ico("down")+'</button><div id="course-menu" class="dropmenu" hidden><a href="#catalog">'+ico("grid")+'Course catalog</a><hr>'+courseList.map(x=>'<a href="#'+(state.enrolled[x.id]?'course/':'preview/')+x.id+'">'+ico("book")+esc(x.title)+'</a>').join("")+'<hr><a href="#labs">'+ico("graph")+'Math labs</a></div></div><a '+current(page==="labs","lab-nav")+' href="#labs">Math labs</a></nav><div class="navright"><a href="#progress" title="My progress" aria-label="My progress, '+percent+' percent"><i class="mini-progress" style="--pct:'+percent+'%"></i><span class="progress-label">My progress</span><span>'+percent+'%</span></a><i class="nav-divider"></i><a href="#support" class="navsupport" aria-label="Support">'+ico("headset")+'<span>Support</span></a></div></div>';
 const mb=document.getElementById("course-menu-button"),menu=document.getElementById("course-menu");
 mb.onclick=()=>{menu.hidden=!menu.hidden;mb.setAttribute("aria-expanded",String(!menu.hidden))};
 mb.onkeydown=e=>{if(e.key==="ArrowDown"){e.preventDefault();menu.hidden=false;mb.setAttribute("aria-expanded","true");menu.querySelector("a").focus()}};
}
function closeMenu(restore=false){const m=document.getElementById("course-menu");if(!m||m.hidden)return;m.hidden=true;const b=document.getElementById("course-menu-button");b.setAttribute("aria-expanded","false");if(restore)b.focus()}
document.addEventListener("click",e=>{if(!e.target.closest(".dropdown"))closeMenu()});
document.addEventListener("focusin",e=>{if(!e.target.closest(".dropdown"))closeMenu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu(true)});
function footer(){document.getElementById("site-footer").innerHTML='<div class="wrap footerinner">'+brand()+'<p class="footertext">Need technical support or have questions about a course? Email <a href="'+SUPPORT_LINK+'">'+SUPPORT_EMAIL+'</a>.</p><div class="footlinks"><a href="#support">Support</a></div></div>'}
function courseMeta(c){return '<div class="course-meta"><span>'+ico("layers")+c.units.length+' units</span><span>'+ico("clock")+c.hours+' hours</span></div>'}
function card(c){return '<article class="course-card" style="'+colorStyle(c)+'"><a href="#preview/'+c.id+'" aria-label="Preview '+c.title+'"><img class="course-graphic" src="'+ASSETS[c.id]+'" alt="'+c.artAlt+'"></a><div class="card-content"><span class="course-tag">'+esc(c.level)+'</span><h3><a href="#preview/'+c.id+'">'+esc(c.title)+'</a></h3><p class="desc">'+esc(c.intro)+'</p>'+courseMeta(c)+'<p class="prereq">Prerequisite · '+esc(c.prereq)+'</p>'+button("Preview course","#preview/"+c.id,"eye")+'</div></article>'}
const steps=[["book","Learn","Study units in any order."],["pencil","Practice","Try it on your own."],["file","Unit exam","Pass with at least 80%."],["flag","Final exam","Pass every unit exam to open it."],["award","Certificate","Celebrate your progress."]];
function how(){return '<section class="how" id="how-it-works" tabindex="-1"><h2>How it works</h2><div class="how-list">'+steps.map(([ic,t,d])=>'<div class="how-step"><span class="step-symbol">'+ico(ic)+'</span><span><strong>'+t+'</strong><span>'+d+'</span></span></div>').join("")+'</div></section>'}
function home(){return '<div class="wrap headspace"><section class="hero"><div class="hero-copy"><div class="eyebrow">'+ico("book")+'Self-paced math academy</div><h1>Your math journey<br><span>starts here.</span></h1><p>Build your skills from Algebra 1 to Precalculus with guided lessons, hands-on practice, and unit exams.</p><div class="hero-actions">'+button("Explore courses","#catalog","grid",true)+'<a class="button subtle" href="#how-it-works">'+ico("play")+'How it works</a></div></div><img class="hero-art" src="'+ASSETS.hero+'" alt="A blue cone, green glass cube, and gold sphere on a coordinate grid."></section><section class="library" id="courses"><div class="library-head"><div><div class="eyebrow">Course library</div><h2>Choose your course</h2><p>Preview the curriculum and find your starting point.</p></div><a class="textlink" href="#catalog">'+ico("grid")+'View catalog</a></div><div class="cards">'+courseList.map(card).join("")+'</div></section>'+how()+'</div>'}
function catalog(){return '<div class="wrap">'+crumbs([["Course catalog"]])+'<div class="pagehd"><div class="eyebrow">Course library</div><h1>Course catalog</h1><p>Explore each syllabus, read a sample lesson, and choose where to begin.</p></div><div class="catalog-tools"><label class="search">'+ico("search")+'<input id="course-search" type="search" aria-label="Search courses" placeholder="Search courses or topics"></label><select id="level-filter" aria-label="Filter by level"><option value="">All levels</option>'+[...new Set(courseList.map(c=>c.level))].map(l=>'<option>'+esc(l)+'</option>').join("")+'</select></div><div class="cards" id="catalog-results"></div><p id="catalog-count" class="micro sectiongap" role="status"></p></div>'}
function filterCatalog(){const q=document.getElementById("course-search").value.trim().toLowerCase(),level=document.getElementById("level-filter").value;const cs=courseList.filter(c=>(!level||c.level===level)&&[c.title,c.intro,...c.units.map(u=>u.title)].join(" ").toLowerCase().includes(q));document.getElementById("catalog-results").innerHTML=cs.length?cs.map(card).join(""):'<div class="empty">No matching courses. Try a different topic or level.</div>';document.getElementById("catalog-count").textContent=cs.length+" of "+courseList.length+" courses"}
function banner(c,kicker,action){return '<section class="course-banner" style="'+colorStyle(c)+'"><div class="banner-copy"><div class="eyebrow">'+ico("book")+esc(kicker)+'</div><h1>'+esc(c.title)+'</h1><p>'+esc(c.intro)+'</p>'+courseMeta(c)+'<div class="button-row">'+action+'</div></div><img class="banner-art" src="'+ASSETS[c.id]+'" alt="'+esc(c.artAlt)+'"></section>'}
function preview(c){
 const sample=c.units[0].lessons[0];
 const action='<button class="button primary" data-enroll="'+c.id+'">'+ico("book")+(state.enrolled[c.id]?'Open course':'Start course')+'</button>';
 return '<div class="wrap">'+crumbs([["Course catalog","#catalog"],[c.title+" preview"]])+banner(c,"Course preview · "+c.level,action)+'<div class="split"><div><section class="panel"><h2>What you’ll learn</h2><ul>'+c.outcomes.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ul></section><section class="panel"><h2>Course units</h2><ol class="preview-units">'+c.units.map(u=>'<li>'+esc(u.title)+'</li>').join("")+'</ol></section></div><div class="aside"><section class="panel"><h2>Before you begin</h2><p><strong>Prerequisite</strong><br>'+esc(c.prereqLong)+'</p><p><strong>Estimated study time</strong><br>'+esc(c.hours)+' hours, at your own pace.</p><p class="micro">'+c.units.reduce((a,u)=>a+u.lessons.length,0)+' lessons · A practice test and exam in each unit</p></section><section class="panel"><div class="eyebrow">'+ico("eye")+'Sample lesson</div><h3>'+esc(sample.title)+'</h3><p>'+esc(sample.body)+'</p><div class="worked"><strong>Try the example</strong><p>'+esc(sample.example)+'</p><details><summary>See solution</summary><ol>'+sample.steps.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ol></details></div></section></div></div></div>'}
function itemLink(label,url,icon,status,done=false){const tag=url?"a":"div";return '<'+tag+' class="item-link '+(done?'done':'')+'"'+(url?' href="'+esc(url)+'"':'')+'>'+ico(!url?"lock":done?"checkcircle":icon)+'<span>'+esc(label)+'</span><small>'+esc(status)+'</small></'+tag+'>'}
function finalRequirements(c,remaining){
 const count=c.units.length-remaining.length;
 const progress='<p class="sectiongap"><strong>'+count+' of '+c.units.length+' unit exams passed</strong></p>';
 if(!remaining.length)return progress;
 const links=remaining.map(i=>'<li><a class="link" href="'+esc(testUrl("exam",c,i))+'">'+esc('Unit '+(i+1)+' exam · '+c.units[i].title)+'</a></li>');
 return progress+'<ul aria-label="Remaining unit exams">'+links.join("")+'</ul>';
}
function coursePage(c,selected){
 const remaining=remainingUnitExams(c),examCount=c.units.length-remaining.length;
 const pct=progress(c),finalReady=!remaining.length,finalPassed=passed("final."+c.id);
 const cur=selected??remaining[0]??c.units.length-1;
 const unitList=c.units.map((u,i)=>{
  const passedUnit=passed(examKey(c,i)),pj="practice."+c.id+"."+i;
  return '<details class="unit-row" id="unit-'+(i+1)+'"'+(cur===i?' open':'')+'><summary><span class="unit-num">'+(passedUnit?ico("check"):String(i+1).padStart(2,"0"))+'</span><span><strong>'+esc(u.title)+'</strong><small>'+u.lessons.length+' lessons · '+(passedUnit?'Unit passed':'Ready to study')+'</small></span>'+ico("down")+'</summary><div class="unitbody"><p>'+esc(u.summary)+'</p>'+u.lessons.map((l,j)=>itemLink(l.title,lessonUrl(c,i,j),"book",state.done[lid(c,i,j)]?'Complete':'Lesson '+(j+1),!!state.done[lid(c,i,j)])).join("")+itemLink("Unit practice test",testUrl("practice",c,i),"pencil",state.scores[pj]?'Best '+state.scores[pj].best+'%':"12 questions",!!state.scores[pj])+itemLink("Unit exam",testUrl("exam",c,i),"file",state.scores[examKey(c,i)]?'Best '+state.scores[examKey(c,i)].best+'%':"16 questions",passedUnit)+'</div></details>'
 }).join("");
 const action=button(finalPassed?"View certificate":"Continue learning",continueUrl(c),"book",true);
 const advice=finalPassed?"Your certificate is ready to print or save.":finalReady?"You’ve passed every unit. Take the cumulative final when you’re ready.":"Study units in any order. Score at least 80% on every unit exam to open the course final.";
 return '<div class="wrap">'+crumbs([["Courses","#catalog"],[c.title]])+banner(c,"Course dashboard",action)+'<div class="progress-card"><strong>Course progress</strong><div class="track" role="progressbar" aria-label="Course progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><i style="width:'+pct+'%"></i></div><strong>'+pct+'%</strong></div><div class="split"><div><div class="section-head"><h2>Course curriculum</h2><span>'+examCount+' of '+c.units.length+' units passed</span></div><div class="unit-list">'+unitList+'</div></div><div class="aside"><section class="panel"><div class="big-icon">'+ico("compass")+'</div><h3>'+(finalPassed?"Course complete":'Your next step')+'</h3><p>'+esc(advice)+'</p></section><section class="panel"><h2>Course final</h2><p>40 cumulative questions · 80% to pass</p>'+itemLink("Take the final",finalReady?testUrl("final",c):null,"flag",finalReady?"Ready":"Pass all unit exams")+itemLink("Completion certificate",finalPassed?"#certificate/"+c.id:null,"award",finalPassed?"Earned":"Pass the final")+finalRequirements(c,remaining)+'</section><section class="panel"><h2>Math lab</h2><p>'+esc(c.labDescription)+'</p><div class="button-row">'+button("Open explorer","#labs/"+c.id,"graph")+'</div></section></div></div></div>';
}
