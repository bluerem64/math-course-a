// Interactive explorers adapted from Axis Academy.
(() => {
  'use strict';

  const colors = { ink: '#253953', muted: '#52667b', grid: '#dae4eb', axis: '#8194a4', line: '#087f83', target: '#ab4c14', fill: '#cbe8e7', paper: '#f8fbfc' };
  const number = n => Number(n.toFixed(3)).toString().replace('-', '−');
  const point = (x, y) => '(' + number(x) + ', ' + number(y) + ')';
  const signed = n => (n < 0 ? ' − ' : ' + ') + number(Math.abs(n));
  const coord = n => n === 0 ? 'x' : '(x' + signed(-n) + ')';
  const term = a => a === 1 ? '' : a === -1 ? '−' : number(a);
  const lineFormula = ({m, b}) => m === 0 ? 'y = ' + number(b) : 'y = ' + term(m) + 'x' + (b === 0 ? '' : signed(b));
  const parabolaFormula = ({a, h, k}) => 'y = ' + term(a) + coord(h) + '²' + (k === 0 ? '' : signed(k));
  const trigText = value => {
    const magnitude = Math.abs(value);
    for (const [target, label] of [[0,'0'], [0.5,'½'], [Math.SQRT1_2,'√2/2'], [Math.sqrt(3)/2,'√3/2'], [1,'1']]) {
      if (Math.abs(magnitude - target) < 0.000001) return (target && value < 0 ? '−' : '') + label;
    }
    return '≈ ' + number(value);
  };
  function radiansText(degrees) {
    if (degrees === 0) return '0';
    let a = degrees, b = 180;
    while (b) [a, b] = [b, a % b];
    const numerator = degrees / a, denominator = 180 / a;
    return (numerator === 1 ? '' : numerator) + 'π' + (denominator === 1 ? '' : '/' + denominator);
  }

  const specs = {
    algebra1: {
      title: 'Line explorer', description: 'Change the slope and intercept and watch the line move.',
      controls: [
        {key:'m', label:'Slope (m)', min:-3, max:3, step:0.5, initial:1},
        {key:'b', label:'y-intercept (b)', min:-4, max:4, step:1, initial:0}
      ],
      tasks: [
        {prompt:'Make the line pass through (−2, −3) and (2, 5).', points:[[-2,-3],[2,5]], hint:'Between the two points, y rises by 8 while x increases by 4. Use that ratio for the slope.', solution:'The rise is 8 over a run of 4, giving slope 2. The line crosses the y-axis at 1.'},
        {prompt:'Make the line pass through (−2, 3) and (2, 1).', points:[[-2,3],[2,1]], hint:'The line falls 2 units as x increases by 4. A falling line has negative slope.', solution:'The slope is −2/4 = −0.5. Substituting (2, 1) gives a y-intercept of 2.'},
        {prompt:'Build a horizontal line through (−3, −2) and (3, −2).', points:[[-3,-2],[3,-2]], hint:'The two y-values are equal. What is the change in height?', solution:'A horizontal line has slope 0, and every point on this line has y-coordinate −2.'}
      ],
      check: (v, t) => t.points.every(([x,y]) => v.m*x + v.b === y),
      formula:lineFormula,
      readout:v => 'At x = 0, y = ' + number(v.b) + '. At x = 1, y = ' + number(v.m+v.b) + '.',
      draw:(p,v,t) => {
        p.axes(); p.curve(x => v.m*x+v.b); t.points.forEach(([x,y]) => p.ring(x,y));
        p.dot(0,v.b); p.legend('Line', 'Target points');
      }
    },
    geometry: {
      title:'Right triangle explorer', description:'Drag either green vertex or use the leg sliders to compare area, perimeter and hypotenuse.',
      controls:[
        {key:'a',label:'Horizontal leg (a)',min:1,max:12,step:1,initial:4},
        {key:'b',label:'Vertical leg (b)',min:1,max:12,step:1,initial:6}
      ],
      tasks:[
        {prompt:'Build a right triangle with area 6 and hypotenuse 5.', area:6, length:5, hint:'The area is half the product of the two legs. Look for two whole numbers whose product is 12.',solution:'Legs 3 and 4 give area ½ × 3 × 4 = 6 and hypotenuse √(9 + 16) = 5.'},
        {prompt:'Build a right triangle with area 30 and hypotenuse 13.',area:30,length:13,hint:'The legs must multiply to 60, and their squares must add to 169.',solution:'Legs 5 and 12 give area 30. Their squares add to 25 + 144 = 169, so the hypotenuse is 13.'},
        {prompt:'Build a right triangle with perimeter 24 and area 24.',area:24,perimeter:24,hint:'The legs must multiply to 48. Check which factor pair gives perimeter 24.',solution:'Legs 6 and 8 give area 24 and hypotenuse 10. The perimeter is 6 + 8 + 10 = 24.'}
      ],
      check:({a,b},t) => a*b/2 === t.area && (t.length ? Math.hypot(a,b) === t.length : a+b+Math.hypot(a,b) === t.perimeter),
      formula:({a,b}) => 'c = √(' + a + '² + ' + b + '²) ' + (Number.isInteger(Math.hypot(a,b)) ? '= ' : '≈ ') + number(Math.hypot(a,b)),
      readout:({a,b}) => 'Area = ' + number(a*b/2) + ' square units · Perimeter ' + (Number.isInteger(Math.hypot(a,b)) ? '= ' : '≈ ') + number(a+b+Math.hypot(a,b)) + ' units',
      draw:(p,{a,b}) => {
        const left = -a/2, right = a/2, bottom = -b/2, top = b/2;
        p.grid(); p.polygon([[left,bottom],[right,bottom],[left,top]], colors.fill); p.dot(right,bottom); p.dot(left,top);
        const mark = Math.min(.45, a/4, b/4);
        p.path([[left+mark,bottom],[left+mark,bottom+mark],[left,bottom+mark]], colors.line, 1.5);
        p.label(0,bottom,'a = '+a,0,18); p.label(left,0,'b = '+b,-11,0,'right');
        p.label(0,0,'c '+(Number.isInteger(Math.hypot(a,b))?'= ':'≈ ')+number(Math.hypot(a,b)),8,-9,'left');
      }
    },
    algebra2: {
      title:'Parabola explorer', description:'Use vertex form to shift, stretch and reflect a parabola.',
      controls:[
        {key:'a',label:'Stretch factor (a)',values:[-2,-1,-.5,.5,1,2],initial:1},
        {key:'h',label:'Vertex x-coordinate (h)',min:-3,max:3,step:1,initial:0},
        {key:'k',label:'Vertex y-coordinate (k)',min:-3,max:3,step:1,initial:0}
      ],
      tasks:[
        {prompt:'Place the vertex at (2, −1) and make the curve pass through (3, 1).',vertex:[2,-1],through:[3,1],hint:'From the vertex, moving 1 unit right changes y by a. Here y must rise from −1 to 1.',solution:'The vertex gives h = 2 and k = −1. A rise of 2 one unit from the vertex gives a = 2.'},
        {prompt:'Place the vertex at (−2, 2) and make the curve pass through (0, −2).',vertex:[-2,2],through:[0,-2],hint:'The marked point is 2 units right and 4 units down from the vertex. Use −4 = a × 2².',solution:'With h = −2 and k = 2, moving 2 units right changes y by 4a. A drop of 4 gives a = −1.'},
        {prompt:'Place the vertex at (1, −2) and make the curve pass through (3, 0).',vertex:[1,-2],through:[3,0],hint:'A change of 2 in x gives a change of 2 in y. Solve 2 = a × 2².',solution:'The vertex is (1, −2), and a = 2/4 = 0.5 gives the required vertical stretch factor.'}
      ],
      check:({a,h,k},t) => h===t.vertex[0] && k===t.vertex[1] && a*(t.through[0]-h)**2+k===t.through[1],
      formula:parabolaFormula,
      readout:({a,h,k}) => 'Vertex '+point(h,k)+' · Opens '+(a>0?'upward':'downward')+' · Axis of symmetry x = '+number(h),
      draw:(p,{a,h,k},t) => {
        p.axes(); p.curve(x => a*(x-h)**2+k); p.ring(...t.vertex); p.ring(...t.through); p.dot(h,k); p.legend('Parabola','Target points');
      }
    },
    precalculus: {
      title:'Unit circle explorer', description:'Rotate a radius to connect an angle with sine and cosine.',
      controls:[{key:'d',label:'Angle (θ)',min:0,max:360,step:5,initial:30,suffix:'°'}],
      tasks:[
        {prompt:'Find the first-quadrant angle where sine and cosine are equal.',answer:45,hint:'Look halfway between the positive x-axis and the positive y-axis.',solution:'At 45°, or π/4 radians, both coordinates are √2/2.'},
        {prompt:'Find the second-quadrant angle whose cosine is −½.',answer:120,hint:'An angle of 60° has cosine ½. Reflect its point across the y-axis.',solution:'At 120°, or 2π/3 radians, cosine is −½ and sine is √3/2.'},
        {prompt:'Find the fourth-quadrant angle whose sine is −½.',answer:330,hint:'An angle of 30° has sine ½. Reflect its point across the x-axis.',solution:'At 330°, or 11π/6 radians, sine is −½ and cosine is √3/2.'}
      ],
      check:({d},t) => d===t.answer,
      formula:({d}) => 'θ = '+d+'° = '+radiansText(d)+' rad',
      readout:({d}) => {
        const f = (name,n) => {const s=trigText(n);return name+(s.startsWith('≈')?' ':' = ')+s;};
        return f('cos θ',Math.cos(d*Math.PI/180))+' · '+f('sin θ',Math.sin(d*Math.PI/180));
      },
      draw:(p,{d}) => {
        p.axes(); p.circle(0,0,1,colors.axis,2);
        const rad=d*Math.PI/180, x=Math.cos(rad), y=Math.sin(rad);
        p.polygon([[0,0],[x,0],[x,y]],colors.fill);
        p.path([[0,0],[x,y]],colors.line,3); p.arc(.2,rad);
        p.dot(x,y); p.label(x,y,'P',x<0?-12:12,y>0?-10:14);
      }
    }
  };

  function plot(canvas, id) {
    const {width:w, height:h}=canvas.getBoundingClientRect();
    const dpr=Math.min(window.devicePixelRatio||1, 2);
    canvas.width=Math.max(1,Math.round(w*dpr)); canvas.height=Math.max(1,Math.round(h*dpr));
    const ctx=canvas.getContext('2d');
    if (!ctx || !w || !h) return null;
    ctx.scale(dpr,dpr); ctx.fillStyle=colors.paper; ctx.fillRect(0,0,w,h);
    const isCircle=id==='precalculus';
    const scale=isCircle?Math.min(w*.33,h*.34):(id==='geometry'?Math.min((w-110)/12,(h-50)/12):Math.min((w-44)/12,(h-50)/11));
    const px=x=>w/2+x*scale, py=y=>h/2-y*scale;
    const halfW=w/(scale*2), halfH=h/(scale*2);
    const gridStep=isCircle?.25:1;
    function path(coords,color=colors.line,width=2.5,close=false,fill='') {
      ctx.beginPath(); coords.forEach(([x,y],i)=>i?ctx.lineTo(px(x),py(y)):ctx.moveTo(px(x),py(y)));
      if(close)ctx.closePath(); if(fill){ctx.fillStyle=fill;ctx.fill();}
      ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
    }
    function label(x,y,content,dx=0,dy=0,align='center',color=colors.ink,size=13,weight=600) {
      ctx.save();ctx.font=weight+' '+size+'px system-ui, sans-serif';ctx.textAlign=align;ctx.textBaseline='middle';
      ctx.lineJoin='round';ctx.strokeStyle=colors.paper;ctx.lineWidth=4;ctx.strokeText(content,px(x)+dx,py(y)+dy);
      ctx.fillStyle=color;ctx.fillText(content,px(x)+dx,py(y)+dy);ctx.restore();
    }
    function grid() {
      for(let x=0;x<halfW;x+=gridStep){path([[x,-halfH],[x,halfH]],colors.grid,.8); if(x)path([[-x,-halfH],[-x,halfH]],colors.grid,.8);}
      for(let y=0;y<halfH;y+=gridStep){path([[-halfW,y],[halfW,y]],colors.grid,.8); if(y)path([[-halfW,-y],[halfW,-y]],colors.grid,.8);}
    }
    function axes() {
      grid();
      path([[-halfW,0],[halfW,0]],colors.axis,1.3);path([[0,-halfH],[0,halfH]],colors.axis,1.3);
      const labels=isCircle?[-1,1]:[-4,-2,2,4];
      labels.forEach(n=>{label(n,0,number(n),0,13,'center',colors.muted,11,500);label(0,n,number(n),-7,0,'right',colors.muted,11,500);});
      label(halfW,0,'x',-10,-11,'center');label(0,halfH,'y',11,12,'center');
    }
    function circle(x,y,r,color,width,fill) {
      ctx.beginPath();ctx.arc(px(x),py(y),r*scale,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}
      ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
    }
    function curve(f) {
      const coords=[];
      for(let i=0;i<=w;i+=2){const x=(i-w/2)/scale;coords.push([x,f(x)]);}
      path(coords,colors.line,3);
    }
    function legend(series,targets) {
      const items=[[series,colors.line],[targets,colors.target]];
      ctx.save();ctx.font='600 12px system-ui, sans-serif';ctx.textBaseline='middle';
      let left=12;
      for(const [i,[name,color]] of items.entries()){
        const width=ctx.measureText(name).width+35;
        ctx.fillStyle=colors.paper;ctx.fillRect(left,9,width,24);
        ctx.beginPath();
        if(i){ctx.arc(left+9,21,4,0,Math.PI*2);}else{ctx.moveTo(left+3,21);ctx.lineTo(left+15,21);}
        ctx.strokeStyle=color;ctx.lineWidth=2.2;ctx.stroke();
        ctx.fillStyle=colors.muted;ctx.fillText(name,left+21,21);left+=width;
      }
      ctx.restore();
    }
    return {
      axes,grid,path,label,circle,curve,legend,
      polygon: (coords,fill)=>path(coords, colors.line,2,true,fill),
      ring: (x,y)=>circle(x,y,6/scale,colors.target,2.4),
      dot: (x,y)=>circle(x,y,4/scale,'white',1.5,colors.line),
      arc: (r,rad)=>{ctx.beginPath();ctx.arc(px(0),py(0),scale*r,0,-rad,true);ctx.strokeStyle=colors.target;ctx.lineWidth=2;ctx.stroke();}
    };
  }

  function node(tag,style,text) {
    const el=document.createElement(tag);if(style)el.className=style;if(text!==undefined)el.textContent=text;return el;
  }
  function button(label,style,action) {
    const el=node('button',style,label);el.type='button';el.addEventListener('click',action);return el;
  }
  let instances=0;
  window.mountMathLab=(container,courseId,onChallengeComplete)=>{
    const spec=specs[courseId];
    if(!spec || !container)return;
    if(container.mathLabCleanup)container.mathLabCleanup();
    const uid='math-lab-'+(++instances)+'-';
    const shell=node('section','axis-lab');shell.setAttribute('aria-labelledby',uid+'title');
    const title=node('h2','axis-lab-title',spec.title);title.id=uid+'title';
    const intro=node('p','axis-lab-intro',spec.description);
    const body=node('div','axis-lab-body');
    const figure=node('figure','axis-lab-figure'),canvas=node('canvas','axis-lab-canvas');
    canvas.setAttribute('role','img');canvas.setAttribute('aria-label',spec.title+' diagram');
    const caption=node('figcaption','axis-lab-caption'),formula=node('strong'),readout=node('span');caption.id=uid+'readout';canvas.setAttribute('aria-describedby',caption.id);
    caption.append(formula,readout);figure.append(canvas,caption);
    const panel=node('div','axis-lab-panel');
    const controls=node('div','axis-lab-controls');
    const fields={},values={};
    let index=0;
    const solved=new Set();
    const section=node('div','axis-lab-challenge');
    const count=node('p','axis-lab-count'),prompt=node('p','axis-lab-prompt'),feedback=node('p','axis-lab-feedback');
    feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');feedback.setAttribute('aria-atomic','true');
    const actions=node('div','axis-lab-actions');
    function notify(text,state=''){
      feedback.textContent=text;feedback.className='axis-lab-feedback'+(state?' is-'+state:'');
    }
    function render() {
      const p=plot(canvas,courseId);if(p)spec.draw(p,values,spec.tasks[index]);
      formula.textContent=spec.formula(values);readout.textContent=spec.readout(values);
    }
    function sync() {
      for(const c of spec.controls){
        const {input,output}=fields[c.key],value=values[c.key];
        input.value=c.values?c.values.indexOf(value):value;output.textContent=number(value)+(c.suffix||'');
        input.setAttribute('aria-valuetext',output.textContent);
      }
      render();
    }
    for(const c of spec.controls){
      const wrapper=node('div','axis-lab-field'),header=node('div','axis-lab-label'),label=node('label','',c.label),output=node('output');
      const input=node('input','axis-lab-range');input.type='range';input.id=uid+c.key;label.htmlFor=input.id;output.setAttribute('for',input.id);
      input.min=c.values?0:c.min;input.max=c.values?c.values.length-1:c.max;input.step=c.values?1:c.step;
      values[c.key]=c.initial;fields[c.key]={input,output};
      input.addEventListener('input',()=>{values[c.key]=c.values?c.values[Number(input.value)]:Number(input.value);notify('');sync();});
      header.append(label,output);wrapper.append(header,input);controls.append(wrapper);
    }
    const reset=button('Reset controls','axis-lab-reset',()=>{for(const c of spec.controls)values[c.key]=c.initial;sync();notify('Controls reset.');});
    const check=button('Check answer','axis-lab-primary',()=>{
      const task=spec.tasks[index];
      if(!spec.check(values,task)){notify(task.hint,'hint');return;}
      notify('Correct. '+task.solution,'success');
      if(!solved.has(index)){solved.add(index);if(typeof onChallengeComplete==='function')onChallengeComplete({courseId,challengeIndex:index});}
    });
    const next=button('Next challenge','axis-lab-secondary',()=>{
      index=(index+1)%spec.tasks.length;for(const c of spec.controls)values[c.key]=c.initial;
      setTask();sync();prompt.focus();
    });
    function setTask(){
      count.textContent='Challenge '+(index+1)+' of '+spec.tasks.length;
      prompt.textContent=spec.tasks[index].prompt;
      next.textContent=index===spec.tasks.length-1?'First challenge':'Next challenge';notify('');
    }
    prompt.tabIndex=-1;actions.append(check,next);section.append(count,prompt,actions,feedback);
    panel.append(controls,reset);body.append(figure,panel);shell.append(title,intro,body,section);container.replaceChildren(shell);
    setTask();sync();
    if(courseId==='geometry'||courseId==='precalculus'){
      canvas.style.touchAction='none';
      let handle=null;
      function hit(e,begin){
        const r=canvas.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=r.height/2-(e.clientY-r.top);
        if(courseId==='geometry'){
          const k=Math.min((r.width-110)/12,(r.height-50)/12);
          if(begin){
            const da=Math.hypot(x-values.a*k/2,y+values.b*k/2),db=Math.hypot(x+values.a*k/2,y-values.b*k/2);
            if(Math.min(da,db)>32)return;handle=da<db?'a':'b';
          }
          if(handle)values[handle]=Math.max(1,Math.min(12,Math.round((handle==='a'?x:y)*2/k)));
        }else{handle='d'; values.d=(Math.round(((Math.atan2(y,x)*180/Math.PI+360)%360)/5)*5)%360;}
        if(handle){canvas.setPointerCapture(e.pointerId);notify('');sync();}
      }
      canvas.onpointerdown=e=>hit(e,true);canvas.onpointermove=e=>{if(handle&&canvas.hasPointerCapture(e.pointerId))hit(e,false)};
      canvas.onpointerup=canvas.onpointercancel=()=>{handle=null};
    }
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(render):null;
    if(observer)observer.observe(canvas);else window.addEventListener('resize',render);
    const cleanup=()=>{if(observer)observer.disconnect();else window.removeEventListener('resize',render);delete container.mathLabCleanup;};
    container.mathLabCleanup=cleanup;return cleanup;
  };
})();
