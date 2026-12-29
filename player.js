// Keep time only while an illustration is on screen. Each scene is a pure
// function of its time, so scrubbing, reduced motion, and language changes agree.
// URLs use a stable paper identifier. A step in the URL freezes the chosen view.
function lessonUrl(id,step,epsilon){
  const u=new URL(location.pathname,location.origin);
  u.searchParams.set('lang',tr('en','ja'));u.searchParams.set('guide',id);
  if(step)u.searchParams.set('scene',step);
  if(id==='returns'&&step===6&&epsilon)u.searchParams.set('epsilon',epsilon);
  u.hash='figures';
  return u.href
}
function startPlayer(){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const hero=$('#knot'),screen=$('#screen'),stage=$('#figures'),bar=$('#timeline');
 const art=hero.getContext('2d'),projector=screen.getContext('2d');
 let hVisible=false,lVisible=false,moving=!reduce.matches,running=!reduce.matches;
 let shape=0,seconds=0,rx=0,ry=0,lesson=0,at=reduce.matches?.85:0,ux=0,uy=0;
 let painted=-1,rate=1,frame=0,previous=0,last=0,grain=true,dirty=true,hDirty=true;
 const trace=$('#traceBox'),qInput=$('#traceQ'),qPlay=$('#tracePlay'),qToggle=$('#traceToggle');
 let tracing=false,sampling=false,hold=0;
 const frameTime=16,cinema=$('.cinema'),expand=$('#expand'),share=$('#shareLesson');
 let noticeTimer,chapter,buttonNodes=[];
 // A native dialog provides a keyboard-operable large view in embedded browsers
 // and on mobile devices that do not support full-screen canvas containers.
 const theater=document.createElement('dialog');
 theater.className='theater';
 theater.setAttribute('aria-labelledby','sceneName');
 stage.append(theater);
 const slot=document.createElement('div');
 slot.hidden=true;cinema.before(slot);
 let canFullscreen=!!(document.fullscreenEnabled&&cinema.requestFullscreen);
 const large=()=>theater.open||document.fullscreenElement===cinema;
 function windowView(){
   slot.style.height=cinema.getBoundingClientRect().height+'px';
   slot.hidden=false;theater.append(cinema);theater.showModal();
   fullscreenLabel();expand.focus({preventScroll:true});resume()
 }
 function exitWindow(){
    if(theater.open)theater.close();
    if(cinema.parentNode!==theater)return;
    slot.after(cinema);slot.hidden=true;fullscreenLabel();resume()
 }
 theater.onclose=exitWindow;
 function exitLarge(){
    if(theater.open)exitWindow();
    else if(document.fullscreenElement===cinema)document.exitFullscreen().catch(()=>{})
 }
 function shareLabel(){
   const text=tr('Copy link to this step','この場面のリンクをコピー');
   share.title=text;share.setAttribute('aria-label',text);
   share.innerHTML=ic('link');
 }
 function fullscreenLabel(){
   const active=large();
   expand.hidden=false;
   expand.title=active?tr('Exit full screen','全画面を解除'):tr('Full screen','全画面表示');
   expand.setAttribute('aria-label',expand.title);
   expand.innerHTML=ic(active?'collapse':'expand')
 }
 function guidance(){
   const hint=running?
    tr('Auto-play · Select a chapter or step to pause.','全12場面を自動再生中。章や場面を選ぶと停止します。'):
    tr('Paused. Press play or choose a step.','停止中。再生するか、場面を選んでください。');
   if($('.lab-help').textContent!==hint)$('.lab-help').textContent=hint
 }
 function chooseStep(j){
   const poses=[[.86,1.65,2.77,3.78],[.32,1.60,2.73,3.80],[.52,1.54,2.61,3.91],[.78,1.57,2.52,3.83],[.43,1.92,2.91,3.84],[.78,1.65,2.9,3.91]];
   const key=lessons[lesson].steps[j].art;
   const pos=key[0]==='b'&&key.length===2?poses[lesson][Number(key[1])]%1:.86;
   seek(j+pos)
 }
 function fromLink(){
    const params=new URLSearchParams(location.search);
    const i=lessons.findIndex(m=>m.id===(params.get('guide')||params.get('lab')));
    if(i<0||location.hash!=='#figures')return false;
    select(i);
    const legacy=Number(params.get('step'));
    const s=Number(params.get('scene'))||1+lessons[i].steps.findIndex(st=>st.art==='b'+(legacy-1));
    if(s>=1&&s<=12)$('#foundation').open=false;
    if(i===0&&s===6&&params.get('epsilon')==='0.34')seek(5.17);
    else if(Number.isInteger(s)&&s>=1&&s<=12)chooseStep(s-1);
    return true
 }
 function showStage(){
   const rect=cinema.getBoundingClientRect();
   if(!large() && rect.bottom>innerHeight-8&&rect.top>92)
     cinema.scrollIntoView({block:'start'})
 }
 share.onclick=async()=>{
    const url=lessonUrl(lessons[lesson].id,painted+1,at<5.39?'0.34':'0.33');
    const notice=$('#shared');
    clearTimeout(noticeTimer);
    try{
      await navigator.clipboard.writeText(url);
      notice.textContent=tr('Link copied','リンクをコピーしました');share.innerHTML=ic('check')
    }catch{
      notice.innerHTML='<input type="text" readonly>';
      const field=notice.querySelector('input');field.value=url;
      field.setAttribute('aria-label',share.title);field.select()
    }
    noticeTimer=setTimeout(()=>{notice.textContent='';shareLabel()},4300)
 };
 expand.onclick=async()=>{
   if(large()){exitLarge();return}
   if(!canFullscreen){windowView();return}
   try{await cinema.requestFullscreen()}catch{canFullscreen=false;windowView()}
 };
 document.addEventListener('fullscreenchange',()=>{fullscreenLabel();resume()});
 $('#takeMe').addEventListener('click',exitLarge);
 window.addEventListener('popstate',exitLarge);
 function fit(canvas,ctx,scene){
   const r=Math.min(window.devicePixelRatio||1,2),w=canvas.clientWidth,h=canvas.clientHeight;
   if(!w||!h)return;
   const width=Math.round(w*r),height=Math.round(h*r);
   if(canvas.dataset.fitted&&canvas.width===width&&canvas.height===height)return;
   canvas.dataset.fitted='1';
   canvas.width=width;canvas.height=height;
   ctx.setTransform(canvas.width/(scene?720:w),0,0,canvas.height/(scene?448:h),0,0)
 }
 function caption(){
    const [numerator,denominator]=Studio.bases[shape];
    $('#figCount').textContent=num(shape+1);
    $('#figName').innerHTML=formula('x='+numerator+'/'+denominator);
    $('#figSymbol').innerHTML=formula('T('+denominator+','+numerator+')');
    const caption=$('#knotContext');
    if(caption.dataset.shape!==shape+'-'+lang){
      caption.dataset.shape=shape+'-'+lang;
      const span=numerator**2+'/'+denominator;
      caption.innerHTML=mathText(tr(
        'Paper 24 studies how close a single integer multiplier $q$ can bring the entire sequence $1/x,1/x^2,1/x^4,\\ldots$ to integers. This knot shows only the first two terms. As $q$ moves continuously from $0$ to $'+span+'$, the angle $q/x^2$ winds '+denominator+' times around the central hole and $q/x$ winds '+numerator+' times around the tube. These counts give $T('+denominator+','+numerator+')$. The integer samples below show the error that remains in later terms.',
        '論文24は、無限列 $1/x,1/x^2,1/x^4,\\ldots$ の全項に同じ正整数 $q$ を掛け、どこまで同時に整数へ近づけられるかを調べます。図は初めの2項だけを取り出したものです。$q$ を $0$ から $'+span+'$ まで連続に動かすと、$q/x^2$ が中心の穴の周りを'+denominator+'周、$q/x$ が管の断面を'+numerator+'周します。この周回数が $T('+denominator+','+numerator+')$ です。整数の位置をたどると、後の項で残る誤差も読めます。'))
    }
    qToggle.innerHTML=tracing?tr('Back to knot','結び目に戻る'):mathText(tr('Trace integer $q$','整数 $q$ をたどる'));
    qToggle.setAttribute('aria-expanded',tracing);
    trace.hidden=!tracing;
    if(tracing)sampleValue();
    const b=$('#spin');b.setAttribute('aria-pressed',moving);
    b.title=moving?tr('Pause rotation','回転を止める'):tr('Rotate automatically','自動回転');
    b.setAttribute('aria-label',b.title)
 }
 // A sample always represents an integer q. Continuous rotation is independent.
 function sampleValue(){
    const [a,b]=Studio.bases[shape];
    qInput.max=a*a;
    const q=Number(qInput.value),last=q===a*a;
    const r=ReturnModel.at(q,a,b);
    const n=r.row.findIndex(v=>v.d*r.n===r.d*v.n)+1;
    const fraction=(u,v)=>{
       let i=u,j=v;while(j)[i,j]=[j,i%j];
       return String(u/i)+(v===i?'':'/'+(v/i))
    };
    $('#traceValue').innerHTML=formula('q='+q);
    $('#traceProducts').innerHTML=formula('q/x='+fraction(q*b,a)+'\\qquad q/x^2='+fraction(q*b*b,a*a));
    $('#traceInsight').innerHTML=prose(tr(
       (last?'Both are integers. The point returns to the origin. ':'The gold point marks q. The ring marks the start. ')+'Across all terms, the largest distance to an integer is '+r.error.toFixed(4)+'… at term '+n+'.',
       (last?'初めの2項が整数になり、点は出発点に戻ります。':'金色の点が q の位置、輪が出発点です。')+'列全体で整数から最も離れるのは第'+n+'項で、距離は約'+r.error.toFixed(4)+'です。'));
    qPlay.title=sampling?tr('Pause at this integer','ここで止める'):tr('Play the sequence of integers','整数を順に表示');
    qPlay.setAttribute('aria-label',qPlay.title);
    qPlay.innerHTML=ic(sampling?'pause':'play');
 }
 function resetTrace(){
    hold=0;
    qInput.max=Studio.bases[shape][0]**2;
    sampling=tracing&&!reduce.matches;
    qInput.value=sampling?1:qInput.max
 }
 qToggle.onclick=()=>{
   tracing=!tracing;resetTrace();caption();resume();
   if(tracing&&trace.getBoundingClientRect().bottom>innerHeight-4)trace.scrollIntoView({block:'end'})
 };
 qInput.oninput=()=>{sampling=false;hold=0;sampleValue();resume()};
 qPlay.onclick=()=>{
   if(!sampling&&qInput.value===qInput.max)qInput.value=1;
   sampling=!sampling;hold=0;sampleValue();resume()
 };
 function status(){
   const b=$('#playing');b.innerHTML=ic(running?'pause':'play');
   b.title=running?tr('Pause','一時停止'):tr('Play','再生');b.setAttribute('aria-label',b.title);
   $('#speed').textContent=rate+'×';
   $('#speed').title=tr('Playback speed','再生速度')+' '+rate+'×';
   $('#speed').setAttribute('aria-label',$('#speed').title);
   shareLabel();guidance();
 }
 function redraw(){
   if(!frame&&!document.hidden)frame=requestAnimationFrame(loop);
 }
 function update(force=false){
   const n=Math.min(11,Math.floor(at)),m=lessons[lesson],note=m.steps[n],group=Math.floor(n/3);
   if(force||painted!==n){
     painted=n;
     $('#stageIndex').textContent=num(n+1)+' / 12';
     $('#role').textContent=roles[note.kind][lang];
     $('#role').dataset.role=note.kind;
     $('#sceneName').textContent=note.title[lang];
     $('#equation').innerHTML=mathBlock(note.tex);
     $('#narration').innerHTML=mathText(note.body[lang]);
     $('#prevFrame').disabled=n===0;
     $('#nextFrame').disabled=n===11;
     buttonNodes.forEach((b,j)=>b.setAttribute('aria-pressed',j===group));
     chapter=buttonNodes[group];
     $('#screen').setAttribute('aria-label',m.title[lang]+' · '+note.title[lang]+' · '+note.body[lang].replaceAll('$',''));
     bar.setAttribute('aria-valuetext',(n+1)+' / 12 · '+note.title[lang]);
   }
   const canTurn=lesson===4&&(note.art==='b0'||(note.art==='b1'&&at<2.4));
   const comparing=lesson===0&&n===5;
   const precision=$('#precision');
   if(precision.hidden===comparing)precision.hidden=!comparing;
   if(comparing){
     const active=at<5.39?0:1;
     if(precision.dataset.active!==String(active)){
       precision.dataset.active=active;
       Array.from(precision.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===active))
     }
   }
   $('#gesture').hidden=!canTurn;screen.classList.toggle('canTurn',canTurn);
   if(chapter)chapter.style.setProperty('--portion',running?((at/3-group)*100)+'%':'100%');
   bar.value=Math.round(at*1000);bar.style.setProperty('--played',at*100/12+'%');
   const clock=s=>Math.floor(s/60)+':'+num(Math.floor(s%60));
   const label=clock(at*frameTime)+' / '+clock(frameTime*12);
   if($('#timing').textContent!==label)$('#timing').textContent=label;
   MathInk.frame(projector,()=>drawScene(projector,lesson,at,lang,ux,uy,reduce.matches));
 }
 function select(i,reset=true){
   lesson=i;
   if(reset){at=reduce.matches?.85:0;ux=uy=0;running=!reduce.matches}
   const m=lessons[lesson];
   $$('#choices button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
   const paper=get(m.id);
   $('#guideTitle').textContent=m.title[lang];
   $('#labNo').textContent=tr('Paper ','論文 ')+paper.n+' · '+groups[paper.group][lang];
   $('#setupText').innerHTML=mathText(m.setup[lang]);
   $('#figureKey').innerHTML=mathText(m.key[lang]);
   const foundation=$('#foundation'),study=$('#study');
   const startFilm=()=>{$('.jump').scrollIntoView({block:'start',behavior:'instant'});$('#playing').focus({preventScroll:true})};
   foundation.hidden=m.id!=='tt';
   if(!foundation.hidden){
     TensorStudy.mount(study,study.study);
     if(reset)foundation.open=true;
     $('#skipStudy').onclick=startFilm
   }else{study.replaceChildren();foundation.open=false}
   $('#guideReason').innerHTML=reasoning(lesson);
   $('#guideResult').innerHTML=mathText(m.result[lang]);
   $('#statements').innerHTML=m.equations.map(mathBlock).join('');
   $('#moreMath').innerHTML=mathText(m.detail[lang]);
   $('#prevFrame').textContent=tr('← Previous','← 前の場面');
   $('#nextFrame').textContent=tr('Next step →','次の場面 →');
   $('#prevFrame').onclick=()=>chooseStep(Math.max(0,painted-1));
   $('#nextFrame').onclick=()=>chooseStep(Math.min(11,painted+1));
   $$('#precision button').forEach((b,j)=>b.innerHTML=formula('\\varepsilon='+(j?'0.33':'0.34')));
   if(reset)$('#textGuide').open=false;
   $('#transcript').innerHTML=m.steps.map((s,j)=>
      '<section><button data-index="'+j+'">'+ic('play')+num(j+1)+' · '+roles[s.kind][lang]+'</button><h4>'+s.title[lang]+'</h4>'+mathBlock(s.tex)+'<p>'+mathText(s.body[lang])+'</p></section>').join('');
   $$('#transcript button').forEach((btn,j)=>btn.onclick=()=>{chooseStep(j);$('.jump').scrollIntoView({block:'start',behavior:'instant'});$('#playing').focus({preventScroll:true})});
   $('#guideLean').href=paper.statement;
   $('#guideLean').title=paper.decl;
   $('#nextGuide').innerHTML=tr('Next · ','次の図 · ')+lessons[(lesson+1)%lessons.length].tab[lang]+' '+ic('right');
   $('#takeMe').href='#paper/'+m.id;
   $('.jump').innerHTML=m.cues[lang].map((v,j)=>'<button><span>'+num(3*j+1)+'–'+num(3*j+3)+'</span> '+v+'</button>').join('');
   buttonNodes=$$('.jump button');
   buttonNodes.forEach((b,j)=>b.onclick=()=>{
     chooseStep(3*j);
     if(!large()&&(screen.getBoundingClientRect().top<72||$('.stepper').getBoundingClientRect().bottom>innerHeight))$('.jump').scrollIntoView({block:'start',behavior:'instant'})
   });
   status();update(true);redraw()
 }
 function localize(){
   caption();guidance();fullscreenLabel();
   $('#choices').innerHTML=lessons.map((m,i)=>'<button><span>'+num(i+1)+'</span> '+m.tab[lang]+'</button>').join('');
   $$('#choices button').forEach((b,i)=>b.onclick=()=>{select(i);showStage()});
   select(lesson,false)
 }
 function seek(v){at=Studio.clamp(v/12)*12;running=false;status();update();redraw()}
 function loop(ms){
   frame=0;
   const d=previous?Math.min(.5,(ms-previous)/1000):0;previous=ms;
   if(document.hidden||$('#reader').open){previous=0;return}
   if(hVisible&&!large()&&(moving||hDirty||sampling)){
     if(sampling){
       hold+=d;
       if(hold>=1.85){
         hold=0;qInput.value=Number(qInput.value)+1;hDirty=true;
         if(qInput.value===qInput.max)sampling=false;
         sampleValue()
       }
     }
     if(moving)seconds+=d;
     if(hDirty||(moving&&ms-last>=33)){
       const start=performance.now();
       MathInk.frame(art,()=>Studio.sculpture(art,hero.clientWidth,hero.clientHeight,seconds,shape,rx,ry,grain,tracing?Number(qInput.value):null));
       if(performance.now()-start>40&&seconds>.08)grain=false;
       hDirty=false;last=ms
     }
   }
   if(lVisible&&(running||dirty)){
     if(running)at+=d*rate/frameTime;
     if(at>=12&&running){
       running=false;at=12;status();update()
     }
     else update();
     dirty=false
   }
   if((lVisible&&running)||(hVisible&&!large()&&(moving||sampling)))redraw();
   else previous=0
 }
 function resume(){previous=0;dirty=hDirty=true;redraw()}
 const io=new IntersectionObserver(entries=>{
   for(const e of entries){
     if(e.target===hero)hVisible=e.isIntersecting;
     else lVisible=e.isIntersecting&&e.intersectionRatio>=.32
   }
   resume()
 },{threshold:[0,.32]});io.observe(hero);io.observe(screen);
 const res=new ResizeObserver(entries=>{for(const e of entries){if(e.target===hero)fit(hero,art,false);else{fit(screen,projector,true);if(!running)update()}}resume()});
 res.observe(hero);res.observe(screen);
 document.addEventListener('visibilitychange',resume);
 $('#reader').addEventListener('close',resume);
 reduce.addEventListener('change',()=>{guidance();if(reduce.matches){moving=running=sampling=false;caption();status()}});
 function next(d){shape=(shape+d+3)%3;rx=ry=seconds=0;resetTrace();caption();resume()}
 $('#spin').onclick=()=>{moving=!moving;caption();resume()};
 $('#figPrev').onclick=()=>next(-1);$('#figNext').onclick=()=>next(1);
 hero.ondblclick=()=>next(0);
 const toggle=()=>{running=!running;if(at>=12)at=0;status();resume()};
 $('#playing').onclick=toggle;$('#restart').onclick=()=>{at=ux=uy=0;running=true;status();resume()};
 $('#speed').onclick=()=>{rate=rate===1?1.5:rate===1.5?2:rate===2?.5:1;status()};
 bar.oninput=()=>seek(Number(bar.value)/1000);
 const bind=(el,isHero)=>{
   let start;
   function move(dx,dy){
     if(isHero){const refresh=moving||sampling;moving=sampling=false;rx+=dx;ry-=dy;if(refresh)caption()}
     else{running=false;ux+=dx;uy-=dy;status();update()}
     resume()
   }
   el.onpointerdown=e=>{
      if(e.button||(!isHero&&!el.classList.contains('canTurn')))return;
      el.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY]
   };
   el.onpointermove=e=>{if(!start)return;move((e.clientX-start[0])*.009,(e.clientY-start[1])*.009);start=[e.clientX,e.clientY]};
   el.onlostpointercapture=()=>start=null;
   el.onkeydown=e=>{
     if(e.key===' '||e.key==='Enter'){e.preventDefault();if(isHero)$('#spin').click();else toggle();return}
     if(!e.key.startsWith('Arrow'))return;e.preventDefault();
     if(!isHero){chooseStep(Math.min(11,Math.max(0,Math.min(11,Math.floor(at))+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1))));return}
     move(e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0,e.key==='ArrowDown'?.2:e.key==='ArrowUp'?-.2:0)
   }
 };
 bind(hero,true);bind(screen,false);
 screen.ondblclick=()=>{if(screen.classList.contains('canTurn')){ux=uy=0;update()}};
 $('#textGuide').ontoggle=()=>{if($('#textGuide').open&&running){running=false;status()}};
 $('#nextGuide').onclick=()=>{select((lesson+1)%lessons.length);cinema.scrollIntoView({block:'start'})};
 $$('#precision button').forEach((b,i)=>b.onclick=()=>seek(i?5.77:5.17));
 $('.primary').addEventListener('click',()=>select(0));
 fit(hero,art,false);fit(screen,projector,true);localize();resume();
 return {localize,select,fromLink}
}
