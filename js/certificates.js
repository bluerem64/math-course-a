function certificateView(k,mode){
    let c=COURSES[k],isPrev=mode=='preview'&&S.fin[k]==null,score=isPrev?95:S.fin[k],d=new Date().toLocaleDateString(),h=[...(S.name+k+d)].reduce((a,ch)=>(a*31+ch.charCodeAt(0))>>>0,7).toString(36).toUpperCase();
    return`${cr([['Home','#/'],[c.title,'#/c/'+k],['Certificate']])}${isPrev?'<p class="mu np"><b>Sample preview</b> — pass all unit exams and the final exam to earn your Mathwise completion certificate.</p>':''}<div class="row np" style="margin-bottom:16px"><label>Your name <input id="nm" placeholder="Enter your name" value="${esc(S.name)}"></label>${isPrev?`<label>Course <select id="cc-pick">${K.map(x=>`<option value="${x}" ${x==k?'selected':''}>${COURSES[x].title}</option>`).join('')}</select></label>`:''}<button type="button" id="dl-pdf">📥 Download PDF</button><button type="button" class="ghost" id="dl-png">🖼️ Save PNG</button><button type="button" class="ghost" onclick="window.print()">🖨️ Print</button></div><div class="cert" style="--ac:${c.color}"><div class="cert-inner"><p class="cert-kicker">Mathwise · ${isPrev?'SAMPLE PREVIEW — NOT EARNED':'Certificate of Completion'}</p><p style="margin:6px 0">This certifies that</p><p class="nm" id="cn">${esc(S.name||'Your Name')}</p><p style="margin:6px 0">${isPrev?'Sample certificate for the self-paced curriculum in':'has successfully completed the self-paced curriculum in'}</p><h1 style="color:${c.color}">${c.title}</h1><div class="cert-meta"><span><b>${isPrev?'Sample Score:':'Final Score:'}</b> ${score}%</span><span><b>Course Hours:</b> ${c.hours} hrs</span><span><b>Date:</b> ${d}</span></div><div class="cert-seal"><span>★</span><span>MATHWISE</span><span>HONORS</span></div><p style="font-size:.88rem;margin:8px 0 4px"><b>Certificate ID:</b> <span id="cid">MW-${h}</span></p><p style="font-size:.8rem;color:#576b61;margin:0">Mathwise course completion certificate · not an accredited school credential.</p></div></div>`;
}

function bindCertificate(k,mode){
    let c=COURSES[k],isPrev=mode=='preview'&&S.fin[k]==null,score=isPrev?95:S.fin[k],d=new Date().toLocaleDateString();
    const getCode=()=>{let nm=S.name||'Your Name';return'MW-'+[...(S.name+k+d)].reduce((ac,ch)=>(ac*31+ch.charCodeAt(0))>>>0,7).toString(36).toUpperCase()};
    $('#nm').oninput=e=>{S.name=e.target.value;save();$('#cn').textContent=S.name||'Your Name';$('#cid').textContent=getCode()};
    if($('#cc-pick'))$('#cc-pick').onchange=e=>{location.hash='#/cert/'+e.target.value+'/preview'};
    const renderCertCanvas=()=>{
      let cv=document.createElement('canvas');cv.width=1600;cv.height=1130;
      let ctx=cv.getContext('2d');
      ctx.fillStyle='#fffdf7';ctx.fillRect(0,0,1600,1130);
      ctx.strokeStyle=c.color;ctx.lineWidth=18;ctx.strokeRect(36,36,1528,1058);
      ctx.strokeStyle='#e5a922';ctx.lineWidth=4;ctx.strokeRect(62,62,1476,1006);
      ctx.textAlign='center';
      ctx.fillStyle='#14452f';ctx.font='700 24px sans-serif';
      ctx.fillText(isPrev?'MATHWISE · SAMPLE PREVIEW — NOT EARNED':'MATHWISE  ·  CERTIFICATE OF COMPLETION',800,175);
      ctx.fillStyle='#34483e';ctx.font='500 28px sans-serif';
      ctx.fillText('This certifies that',800,265);
      let nm=S.name||'Your Name';
      ctx.fillStyle='#15241d';ctx.font='700 64px Georgia, serif';
      ctx.fillText(nm,800,375);
      let w=Math.max(420,ctx.measureText(nm).width+80);
      ctx.strokeStyle='#15241d';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(800-w/2,400);ctx.lineTo(800+w/2,400);ctx.stroke();
      ctx.fillStyle='#34483e';ctx.font='500 28px sans-serif';
      ctx.fillText(isPrev?'Sample certificate for the self-paced curriculum in':'has successfully completed the self-paced curriculum in',800,480);
      ctx.fillStyle=c.color;ctx.font='800 68px Georgia, serif';
      ctx.fillText(c.title,800,585);
      ctx.fillStyle='#34483e';ctx.font='600 26px sans-serif';
      ctx.fillText(`${isPrev?'Sample Score:':'Final Score:'} ${score}%   ·   Course Hours: ${c.hours} hrs   ·   Date: ${d}`,800,685);
      ctx.beginPath();ctx.arc(800,825,74,0,Math.PI*2);ctx.fillStyle='#f4c542';ctx.fill();
      ctx.strokeStyle='#7a5400';ctx.lineWidth=5;ctx.stroke();
      ctx.fillStyle='#3a2500';ctx.font='800 18px sans-serif';
      ctx.fillText('★',800,805);ctx.fillText('MATHWISE',800,832);ctx.fillText('HONORS',800,858);
      ctx.fillStyle='#15241d';ctx.font='700 22px sans-serif';
      ctx.fillText('Certificate ID: '+getCode(),800,965);
      ctx.fillStyle='#576b61';ctx.font='400 18px sans-serif';
      ctx.fillText('Mathwise course completion certificate · not an accredited school credential.',800,1015);
      return cv;
    };
    $('#dl-png').onclick=()=>{
      let cv=renderCertCanvas(),a=document.createElement('a');
      a.download=`Mathwise_${c.title.replace(/\s+/g,'_')}_Certificate.png`;
      a.href=cv.toDataURL('image/png');a.click();
      toast('Certificate PNG downloaded!');
    };
    $('#dl-pdf').onclick=()=>{
      let cv=renderCertCanvas(),fname=`Mathwise_${c.title.replace(/\s+/g,'_')}_Certificate.pdf`;
      let b64=cv.toDataURL('image/jpeg',0.95).split(',')[1];
      let bin=atob(b64),jpg=new Uint8Array(bin.length);
      for(let idx=0;idx<bin.length;idx++)jpg[idx]=bin.charCodeAt(idx);
      const enc=new TextEncoder(),parts=[];
      const push=t=>parts.push(typeof t=='string'?enc.encode(t):t);
      const offs=[];let pos=0;
      const add=t=>{let u=typeof t=='string'?enc.encode(t):t;parts.push(u);pos+=u.length};
      add('%PDF-1.4\n');
      const obj=(n,body)=>{offs[n]=pos;add(n+' 0 obj\n');add(body);add('\nendobj\n')};
      obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
      obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
      obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 792 612] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
      offs[4]=pos;
      add(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${cv.width} /Height ${cv.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`);
      add(jpg);
      add('\nendstream\nendobj\n');
      let stream='q 756 0 0 534 18 39 cm /Im0 Do Q';
      obj(5,`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
      let xrefPos=pos;
      add('xref\n0 6\n0000000000 65535 f \n');
      for(let n=1;n<=5;n++)add(String(offs[n]).padStart(10,'0')+' 00000 n \n');
      add(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);
      let blob=new Blob(parts,{type:'application/pdf'}),url=URL.createObjectURL(blob);
      let a=document.createElement('a');a.href=url;a.download=fname;a.click();
      setTimeout(()=>URL.revokeObjectURL(url),4000);
      toast('Certificate PDF downloaded!');
    };
}
