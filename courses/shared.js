// The course files register their lessons and question generators here.
const COURSES = {};
const G = {};

const nu=(q,a,hint,sol,topic)=>({q,t:'num',a,hint,sol,topic});
const mc=(q,r,w,hint,sol,topic)=>{let ch=sh([r,...w]);return{q,t:'mc',ch,a:ch.indexOf(r),hint,sol,topic}};
const eq=(m,b)=>`y = ${m==1?'':m==-1?'−':m}x ${sg(b)}`;
const L=(t,n,g,a,v)=>({t,n,g,a,v:v||''}),U=(t,L)=>({t,L:L||[]});
const pt=(x,y)=>`(${x}, ${y})`,W=(r,c)=>[...new Set(c)].filter(t=>t!=r).slice(0,3);

// Each lesson owns a generator, so practice and exams sample every unit.
const addLesson=(course,unit,title,video,note,example,make)=>{
  const u=COURSES[course].units[unit-1],id=`${course}_new_${unit}_${u.L.length}`;
  G[id]=()=>{let [q,a,h,s]=make();return nu(esc(q),a,esc(h),esc(s),title)};
  u.L.push(L(title,`<p>${esc(note)}</p><div class="ex"><b>Worked example.</b> ${esc(example)}</div>`,[id],'',video.startsWith("https://")?video:`https://www.youtube.com/watch?v=${video}`));
};
const rn=(a=2,b=9)=>R(a,b),nz=()=>pick([-5,-4,-3,-2,2,3,4,5]);
const frac=(a,b)=>`${a}/${b}`;

function setUnitIntroVideos(course, urls) {
  COURSES[course].units.forEach((unit, index) => {
    if (urls[index]) unit.v = urls[index];
  });
}
