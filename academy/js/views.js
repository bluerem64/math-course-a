const isYouTubeId = id => typeof id === "string" && /^[A-Za-z0-9_-]{11}$/.test(id);

function videoBlock(lesson) {
 const clip = lesson.mathWise;
 if (!isYouTubeId(clip?.id)) return "";
 const title = esc(clip.title || lesson.title);
 const watchUrl = "https://www.youtube.com/watch?v=" + clip.id;
 const playIcon = '<span class="video-play-icon">'+ico("play")+'</span>';
 const file = location.protocol === "file:";
 const player = file
  ? '<a class="video-cover" href="'+watchUrl+'" target="_blank" rel="noopener noreferrer">'+playIcon+'<span>Watch on YouTube</span></a>'
  : '<div class="video-online"><div class="video-frame"><button type="button" class="video-cover" data-youtube-id="'+clip.id+'" data-clip-title="'+title+'">'+playIcon+'<span>Play video</span></button></div>'
   + '<div class="video-controls"><button type="button" class="small-button" data-close-video hidden>Close video</button><a class="link video-external" href="'+watchUrl+'" target="_blank" rel="noopener noreferrer">Open on YouTube</a></div></div>';
 return '<section class="lesson-block lesson-media" aria-label="Mathwise video"><div><div class="eyebrow">'+ico("play")+'Mathwise video</div><h2 class="subheading">'+title+'</h2><p class="muted">Internet access required.</p></div>'+player+'</section>';
}

function mountLessonVideo() {
 const cover = main.querySelector("[data-youtube-id]");
 if (!cover) return;
 const frame = cover.parentElement;
 const close = main.querySelector("[data-close-video]");
 cover.onclick = () => {
  const iframe = document.createElement("iframe");
  iframe.src = "https://www.youtube-nocookie.com/embed/" + cover.dataset.youtubeId + "?autoplay=1";
  iframe.title = cover.dataset.clipTitle + " video";
  iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  iframe.allowFullscreen = true;
  cover.replaceWith(iframe);
  close.hidden = false;
  iframe.focus();
 };
 close.onclick = () => {
  frame.replaceChildren(cover);
  close.hidden = true;
  cover.focus();
 };
}
function lessonPage(c,u,l){
 const unit=c.units[u],obj=unit.lessons[l],done=!!state.done[lid(c,u,l)],prev=l>0?lessonUrl(c,u,l-1):u>0?lessonUrl(c,u-1,c.units[u-1].lessons.length-1):null,next=l+1<unit.lessons.length?lessonUrl(c,u,l+1):testUrl("practice",c,u);
 return '<div class="wrap"><div class="lesson-wrap">'+crumbs([[c.title,courseUrl(c)],["Unit "+(u+1),unitUrl(c,u)],["Lesson "+(l+1)]])+'<header class="lesson-banner"><div class="eyebrow">'+esc(c.title)+' · Unit '+(u+1)+' · Lesson '+(l+1)+'</div><h1>'+esc(obj.title)+'</h1><p>'+esc(unit.title)+'</p></header>'+videoBlock(obj)+'<section class="lesson-block"><div class="eyebrow">'+ico("book")+'Lesson notes</div><h2 class="subheading">'+esc(obj.title)+'</h2><p>'+esc(obj.body)+'</p>'+(obj.more?'<p>'+esc(obj.more)+'</p>':'')+'<div class="worked"><div class="eyebrow">Worked example</div><p><strong>'+esc(obj.example)+'</strong></p><ol>'+obj.steps.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ol></div></section><section class="lesson-block"><div class="eyebrow">'+ico("pencil")+'Interactive activity</div><div id="lesson-activity"></div></section><div class="study-q" id="lesson-check"></div><div class="lesson-nav"><div class="button-row">'+(prev?button("Previous lesson",prev):button("Course dashboard",courseUrl(c),"layers"))+'<button class="button '+(done?'':'primary')+'" id="mark-done">'+ico("checkcircle")+(done?'Lesson complete':'Mark complete')+'</button></div>'+button(l+1<unit.lessons.length?"Next lesson":"Unit practice test",next,l+1<unit.lessons.length?"book":"pencil")+'</div></div></div>';
}
function assessmentPage(c,u,mode){return '<div class="wrap"><div class="lesson-wrap">'+crumbs([[c.title,courseUrl(c)],...((mode==="final")?[]:[["Unit "+(u+1),unitUrl(c,u)]]),[{exam:"Unit exam",practice:"Practice test",final:"Course final"}[mode]]])+'<div id="test-player"></div></div></div>'}
function certificate(c){
 const cert=state.certs[c.id];if(!cert)return lockedPage(c,"Certificate locked","Pass the course final with a score of at least 80% to earn a certificate.");
 return '<div class="wrap">'+crumbs([[c.title,courseUrl(c)],["Completion certificate"]])+'<form id="certificate-name-form" class="panel cert-controls"><h2>Personalize your certificate</h2><label for="cert-name">Name to print</label><div class="button-row" style="margin-top:6px"><input type="text" class="answer-input" id="cert-name" maxlength="80" required value="'+esc(cert.name||state.name)+'" placeholder="Your name"><button class="button primary" type="submit">Save name</button><button class="button" id="print-cert" type="button" '+(cert.name?'':'disabled')+'>'+ico("print")+'Print / Save as PDF</button></div></form><section class="certificate-frame">'+brand()+'<div class="seal">'+ico("award")+'</div><h1>Certificate of Completion</h1><p style="margin-top:17px">Presented to</p><div class="recipient">'+esc(cert.name||"Your name")+'</div><p>for successfully completing the coursework and final examination in</p><h2>'+esc(c.title)+'</h2><div class="certificate-meta"><span>'+esc(new Date(cert.date).toLocaleDateString(undefined,{year:"numeric",month:"long",day:"numeric"}))+'</span><span>Final score · '+cert.score+'%</span></div><p class="micro" style="margin-top:12px">Certificate ID · '+esc(cert.id)+'</p></section></div>';
}
function lockedPage(c,title,why){return '<div class="wrap">'+crumbs([[c.title,courseUrl(c)],[title]])+'<section class="panel"><div class="big-icon">'+ico("lock")+'</div><h2 class="sectiongap">'+esc(title)+'</h2><p>'+esc(why)+'</p><div class="button-row">'+button("Return to course",courseUrl(c),"book",true)+'</div></section></div>'}
function progressPage(){
 const started=courseList.filter(c=>state.enrolled[c.id]);
 return '<div class="wrap">'+crumbs([["My progress"]])+'<div class="pagehd"><div class="eyebrow">'+ico("graph")+'Learning record</div><h1>My progress</h1><p>'+esc(state.name?state.name+", your ":"Your ")+'lesson completions, exam results, and certificates are saved in this browser.</p></div>'+(!canSave?'<p class="feedback warn">Browser storage is unavailable. Progress will last for this session.</p>':'')+(started.length?'<div class="prog-grid">'+started.map(c=>'<article class="panel" style="'+colorStyle(c)+'"><span class="course-tag">'+esc(c.level)+'</span><h2 style="margin-top:10px">'+esc(c.title)+'</h2><div class="track"><i style="width:'+progress(c)+'%"></i></div><p class="micro">'+progress(c)+'% complete · '+c.units.filter((_,i)=>passed(examKey(c,i))).length+' of '+c.units.length+' units passed</p>'+button("Open course",courseUrl(c),"book",true)+(state.certs[c.id]?' '+button("Certificate","#certificate/"+c.id,"award"):'')+'</article>').join("")+'</div>':'<section class="panel"><h2>Start a course to track your progress</h2><p>Your first course will appear here after you start it.</p><div class="button-row">'+button("Choose a course","#catalog","grid",true)+'</div></section>')+'<section class="panel sectiongap"><h2>Learning profile</h2><form id="profile-form"><label for="profile-name">Display name</label><div class="button-row" style="margin-top:6px"><input id="profile-name" class="answer-input" type="text" maxlength="80" value="'+esc(state.name)+'" placeholder="Your name"><button class="button">Save name</button></div></form><div class="button-row"><button class="textlink" id="reset-progress">'+ico("reset")+'Reset progress</button></div></section></div>';
}
function support(){return '<div class="wrap">'+crumbs([["Support"]])+'<div class="pagehd"><div class="eyebrow">'+ico("headset")+'Help center</div><h1>Course support</h1></div><section class="panel supportbox"><div class="big-icon">'+ico("mail")+'</div><div><h2>Contact Axis Academy</h2><p>Need technical support or have questions about a course? Email <a class="link" href="'+SUPPORT_LINK+'">'+SUPPORT_EMAIL+'</a>.</p><div class="button-row">'+button("Email support",SUPPORT_LINK,"mail",true)+'</div></div></section><section class="panel supportbox"><div class="big-icon">'+ico("book")+'</div><div><h2>Studying on this device</h2><p>Use My progress to resume a course. Pass each unit exam with at least 80% to unlock the next unit. Your final opens after all unit exams are passed.</p><p>The HTML file includes the course notes and activities for offline study. Mathwise videos need an internet connection. Progress is stored separately in each browser and device.</p><div class="button-row">'+button("My progress","#progress","graph")+button("Download HTML","#download","download")+'</div></div></section></div>'}
async function downloadFile() {
 const control = document.getElementById("download-html");
 if (control) control.disabled = true;
 try {
  const html = typeof makeOfflineFile === "function" ? await makeOfflineFile() : OFFLINE_HTML;
  const url = URL.createObjectURL(new Blob([html], {type:"text/html;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = "Axis-Academy.html";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
 } catch {
  toast("The download could not be prepared. Check your connection and try again.");
 } finally {
  if (control) control.disabled = false;
 }
}
function downloadPage(){return '<div class="wrap">'+crumbs([["Offline website"]])+'<div class="pagehd"><div class="eyebrow">'+ico("download")+'Offline access</div><h1>Download the academy</h1><p>Keep the notes, labs, and tests for all four courses in one HTML file. Mathwise video links open on YouTube and need an internet connection.</p></div><section class="panel"><h2>Axis-Academy.html</h2><p>Progress and certificates are saved in the browser where you study.</p><div class="button-row"><button class="button primary" id="download-html">'+ico("download")+'Download HTML file</button>'+button("Return home","#home","grid")+'</div></section></div>'}
function labs(c){return '<div class="wrap">'+crumbs([["Math labs"]])+'<div class="pagehd"><div class="eyebrow">'+ico("graph")+'Interactive activities</div><h1>Math labs</h1><p>Change a value, watch the diagram, and test your prediction.</p></div><nav class="lab-tabs" aria-label="Choose an explorer">'+courseList.map(x=>'<a href="#labs/'+x.id+'" '+(x.id===c.id?'aria-current="page"':'')+'>'+esc(x.lab)+'</a>').join("")+'</nav><div id="math-lab"></div></div>'}
function notFound(){return '<div class="wrap"><div class="pagehd"><h1>Page unavailable</h1><p>Return to the course library to choose a lesson.</p></div>'+button("Course library","#catalog","book",true)+'</div>'}
function enroll(c){state.enrolled[c.id]=true;save()}
function indexOfParam(s,max){return /^\d+$/.test(s||"")&&+s>=1&&+s<=max?+s-1:-1}
function render(){
 if(clearLab){clearLab();clearLab=null}if(clearAttemptClock){clearAttemptClock();clearAttemptClock=null}
 const parts=location.hash.replace(/^#\/?/,"").split("/"),requested=parts[0]||"home";
 if(requested==="main"){history.replaceState(null,"","#home")}
 let page=requested==="how-it-works"||requested==="main"?"home":requested;let c=ce(parts[1]);
 if(!location.hash&&new URLSearchParams(location.search).has("download"))page="download";
 document.body.classList.remove("print-cert");let mount=()=>{},html="",title="";
 if(page==="home"){html=home();title="Your math learning hub"}
 else if(page==="catalog"){html=catalog();title="Course catalog";mount=()=>{filterCatalog();document.getElementById("course-search").oninput=filterCatalog;document.getElementById("level-filter").onchange=filterCatalog}}
 else if(page==="preview"&&c){html=preview(c);title=c.title+" preview";mount=()=>{document.querySelector("[data-enroll]").onclick=()=>{enroll(c);location.hash=courseUrl(c)}}}
 else if(page==="course"&&c){let index=indexOfParam(parts[2],c.units.length);enroll(c);html=coursePage(c,index>=0?index:undefined);title=c.title;if(index>=0)mount=()=>requestAnimationFrame(()=>document.getElementById("unit-"+(index+1))?.scrollIntoView())}
 else if(["lesson","practice","exam","final"].includes(page)&&c){
  const u=indexOfParam(parts[2],c.units.length),l=u<0?-1:indexOfParam(parts[3],c.units[u].lessons.length);
  if(page!=="final"&&(u<0||(page==="lesson"&&l<0))){html=notFound();title="Page unavailable"}
  else if(!unlocked(c,page==="final"?c.units.length:u)){title="Assessment locked";html=lockedPage(c,page==="final"?"Course final locked":"Unit locked",page==="final"?"Pass every unit exam to unlock the final.":"Pass the earlier unit exams to open this unit.")}
  else{enroll(c);title=page==="lesson"?c.units[u].lessons[l].title:c.title+" assessment";
   html=page==="lesson"?lessonPage(c,u,l):assessmentPage(c,u,page);
   mount=()=>{if(page==="lesson"){
    mountLessonVideo();mountActivity(document.getElementById("lesson-activity"),c,u,l);mountAssessment(document.getElementById("lesson-check"),c,"check",u,l);
    const b=document.getElementById("mark-done");b.onclick=()=>{state.done[lid(c,u,l)]=true;save();b.innerHTML=ico("checkcircle")+"Lesson complete";b.classList.remove("primary");header("lesson",c);toast("Lesson marked complete.")}
   }else mountAssessment(document.getElementById("test-player"),c,page,u)}
  }
 }
 else if(page==="certificate"&&c){title=c.title+" certificate";html=certificate(c);mount=()=>{if(!state.certs[c.id])return;document.body.classList.add("print-cert");document.getElementById("certificate-name-form").onsubmit=e=>{e.preventDefault();const name=document.getElementById("cert-name").value.trim();if(!name){toast("Enter a name to print.");return}state.name=name;state.certs[c.id].name=name;save();render();toast("Certificate name saved.")};document.getElementById("print-cert").onclick=()=>window.print()}}
 else if(page==="labs"){c=c||courseList[0];html=labs(c);title="Math labs";mount=()=>{clearLab=window.mountMathLab(document.getElementById("math-lab"),c.id,e=>{state.activities["lab."+c.id+"."+e.challengeIndex]=true;save()})}}
 else if(page==="progress"){html=progressPage();title="My progress";mount=()=>{document.getElementById("profile-form").onsubmit=e=>{e.preventDefault();state.name=document.getElementById("profile-name").value.trim();save();render();toast("Name saved.")};document.getElementById("reset-progress").onclick=()=>document.getElementById("confirm-dialog").showModal()}}
 else if(page==="support"){html=support();title="Support"}
 else if(page==="download"){html=downloadPage();title="Download HTML";mount=()=>{document.getElementById("download-html").onclick=downloadFile}}
 else{html=notFound();title="Page unavailable"}
 header(page,c);main.innerHTML=html;document.title=title+" · Axis Academy";window.scrollTo(0,0);mount();
 if(requested==="how-it-works")requestAnimationFrame(()=>{const target=document.getElementById("how-it-works");target?.scrollIntoView();target?.focus({preventScroll:true})});
}
document.getElementById("confirm-dialog").addEventListener("close",e=>{if(e.target.returnValue==="reset"){state=plainState();save();render();toast("Progress reset on this device.")}e.target.returnValue=""});
document.getElementById("dialog-icon").innerHTML=ico("reset");
document.querySelector(".skip-link").onclick=e=>{e.preventDefault();main.focus()};
window.addEventListener("hashchange",()=>{render();main.focus({preventScroll:true})});
// Mathwise's older route IDs refer to its own course order and progress.
if (location.hash.startsWith("#/") && location.hash.length > 2) {
 const legacy = new URL("./mathwise.html", location.href);
 legacy.hash = location.hash;
 location.replace(legacy.href);
} else {
 footer();
 render();
}
if(new URLSearchParams(location.search).get("download")==="1"&&!location.hash)setTimeout(downloadFile,300);
