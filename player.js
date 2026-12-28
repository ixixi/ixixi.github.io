// Keep time only while an illustration is on screen. Each scene is a pure
// function of its time, so scrubbing, reduced motion, and language changes agree.
// URLs use a stable paper identifier. A step in the URL freezes the chosen view.
function lessonUrl(id,step,epsilon){
  const u=new URL(location.pathname,location.origin);
  u.searchParams.set('lang',tr('en','ja'));u.searchParams.set('guide',id);
  if(step)u.searchParams.set('step',step);
  if(id==='returns'&&step===3&&epsilon)u.searchParams.set('epsilon',epsilon);
  u.hash='figures';
  return u.href
}
function startPlayer(){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const hero=$('#knot'),screen=$('#screen'),stage=$('#figures'),bar=$('#timeline');
 const art=hero.getContext('2d'),projector=screen.getContext('2d');
 let hVisible=false,lVisible=false,moving=!reduce.matches,running=!reduce.matches;
 let shape=0,seconds=0,rx=0,ry=0,lesson=0,at=reduce.matches?.51:0,ux=0,uy=0;
 let painted=-1,rate=1,frame=0,previous=0,last=0,grain=true,dirty=true,hDirty=true;
 const trace=$('#traceBox'),qInput=$('#traceQ'),qPlay=$('#tracePlay'),qToggle=$('#traceToggle');
 let tracing=false,sampling=false,hold=0;
 const frameTime=10,cinema=$('.cinema'),expand=$('#expand'),share=$('#shareLesson');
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
   const text=running?tr('Copy guide link','図解のリンクをコピー'):tr('Copy link to this step','この場面のリンクをコピー');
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
    tr('Select a step to pause the animation.','全4場面を自動再生。番号を選ぶと止まります。'):
    tr('Paused. Press play or choose a step.','停止中。再生するか、場面を選んでください。');
   if($('.lab-help').textContent!==hint)$('.lab-help').textContent=hint
 }
 function chooseStep(j){
   const poses=[[.86,1.65,2.77,3.78],[.32,1.60,2.73,3.80],[.52,1.54,2.61,3.91],[.78,1.57,2.52,3.83],[.43,1.92,2.91,3.84],[.78,1.65,2.9,3.91]];
   seek(poses[lesson][j])
 }
 function fromLink(){
    const params=new URLSearchParams(location.search);
    const i=lessons.findIndex(m=>m.id===(params.get('guide')||params.get('lab')));
    if(i<0||location.hash!=='#figures')return false;
    select(i);
    const s=Number(params.get('step'));
    if(i===0&&s===3&&params.get('epsilon')==='0.34')seek(2.17);
    else if(Number.isInteger(s)&&s>=1&&s<=4)chooseStep(s-1);
    return true
 }
 function showStage(){
   const rect=cinema.getBoundingClientRect();
   if(!large() && rect.bottom>innerHeight-8&&rect.top>92)
     cinema.scrollIntoView({block:'start'})
 }
 share.onclick=async()=>{
    const url=lessonUrl(lessons[lesson].id,running?null:painted+1,at<2.39?'0.34':'0.33');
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
   canvas.width=Math.round(w*r);canvas.height=Math.round(h*r);
   ctx.setTransform(canvas.width/(scene?720:w),0,0,canvas.height/(scene?448:h),0,0)
 }
 function caption(){
    const [numerator,denominator]=Studio.bases[shape];
    $('#figCount').textContent=num(shape+1);
    $('#figName').textContent='x = '+numerator+'/'+denominator;
    $('#figSymbol').textContent='T('+denominator+', '+numerator+')';
    const caption=$('#knotContext');
    if(caption.dataset.shape!==shape+'-'+lang){
      caption.dataset.shape=shape+'-'+lang;
      const span=numerator**2+'/'+denominator;
      caption.textContent=tr(
        'The first two terms of q/x, q/x², q/x⁴, … give angles on a torus, one turn per unit. As q runs from 0 to '+span+', q/x² winds '+denominator+' times around the hole and q/x winds '+numerator+' times around the tube. This is T('+denominator+', '+numerator+').',
        'q/x, q/x², q/x⁴, … の初めの2項を、1を1周としてトーラス上の角度で表します。q が 0 から '+span+' まで連続的に動くと、q/x² は中心の穴の周りを'+denominator+'周、q/x は管の断面を'+numerator+'周します。これが T('+denominator+', '+numerator+') です。')
    }
    qToggle.textContent=tracing?tr('Back to knot','結び目に戻る'):tr('Trace integer q','整数 q をたどる');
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
    $('#traceValue').textContent='q = '+q;
    $('#traceProducts').textContent='q/x = '+fraction(q*b,a)+'　　q/x² = '+fraction(q*b*b,a*a);
    $('#traceInsight').textContent=tr(
       (last?'Both are integers. The point returns to the origin. ':'The gold point marks q. The ring marks the start. ')+'Across all terms, the largest distance to an integer is '+r.error.toFixed(4)+'… at term '+n+'.',
       (last?'初めの2項が整数になり、点は出発点に戻ります。':'金色の点が q の位置、輪が出発点です。')+'列全体で整数から最も離れるのは第'+n+'項で、距離は約'+r.error.toFixed(4)+'です。');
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
   const n=Math.min(3,Math.floor(at)),m=lessons[lesson],note=m.steps[n];
   if(force||painted!==n){
     painted=n;
     $('#stepName').textContent=note[lang];
     $('#narration').textContent=note[lang+2];
     buttonNodes.forEach((b,j)=>b.setAttribute('aria-pressed',j===n));
     chapter=buttonNodes[n];
     $('#screen').setAttribute('aria-label',m.title[lang]+' '+note[lang]+' '+note[lang+2]);
     bar.setAttribute('aria-valuetext',(n+1)+' / 4 · '+note[lang]);
   }
   const canTurn=lesson===4&&at<1.4;
   const comparing=lesson===0&&n===2;
   const precision=$('#precision');
   if(precision.hidden===comparing)precision.hidden=!comparing;
   if(comparing){
     const active=at<2.39?0:1;
     if(precision.dataset.active!==String(active)){
       precision.dataset.active=active;
       Array.from(precision.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===active))
     }
   }
   $('#gesture').hidden=!canTurn;screen.classList.toggle('canTurn',canTurn);
   if(chapter)chapter.style.setProperty('--portion',running?((at-n)*100)+'%':'100%');
   bar.value=Math.round(at*1000);bar.style.setProperty('--played',at*25+'%');
   const label=num(Math.floor(at*frameTime))+' / '+num(frameTime*4)+'s';
   if($('#timing').textContent!==label)$('#timing').textContent=label;
   drawLesson(projector,lesson,at,lang,ux,uy,reduce.matches);
 }
 function select(i,reset=true){
   lesson=i;
   if(reset){at=reduce.matches?.5:0;ux=uy=0;running=!reduce.matches}
   const m=lessons[lesson];
   $$('#choices button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
   const paper=get(m.id);
   $('#sceneName').textContent=m.title[lang];
   $('#labNo').textContent=tr('Paper ','論文 ')+paper.n+' · '+groups[paper.group][lang];
   $('#setupText').textContent=m.setup[lang];
   $('#guideFormula').innerHTML=m.formula.split(/　+/).map(x=>'<span>'+x+'</span>').join('');
   $('#figureKey').textContent=m.key[lang];
   $('#guideReason').innerHTML=reasoning(lesson);
   $('#guideResult').innerHTML=m.result[lang];
   $('#moreMath').hidden=!m.detail;
   $('#moreMath').textContent=m.detail?.[lang]||'';
   $('#guideLean').href=paper.statement;
   $('#guideLean').title=paper.decl;
   $('#nextGuide').innerHTML=tr('Next · ','次の図 · ')+lessons[(lesson+1)%lessons.length].tab[lang]+' '+ic('right');
   $('#takeMe').href='#paper/'+m.id;
   $('.jump').innerHTML=m.steps.map((n,j)=>'<button title="'+n[lang]+'" aria-label="'+(j+1)+' · '+m.cues[lang][j]+' · '+n[lang]+'"><span>'+num(j+1)+'</span> '+m.cues[lang][j]+'</button>').join('');
   buttonNodes=$$('.jump button');
   buttonNodes.forEach((b,j)=>b.onclick=()=>{
     chooseStep(j);
     if(!large()&&screen.getBoundingClientRect().top<72)screen.scrollIntoView({block:'start'})
   });
   status();update(true);redraw()
 }
 function localize(){
   caption();guidance();fullscreenLabel();
   $('#choices').innerHTML=lessons.map((m,i)=>'<button><span>'+num(i+1)+'</span> '+m.tab[lang]+'</button>').join('');
   $$('#choices button').forEach((b,i)=>b.onclick=()=>{select(i);showStage()});
   select(lesson,false)
 }
 function seek(v){at=Studio.clamp(v/4)*4;running=false;status();update();redraw()}
 function loop(ms){
   frame=0;
   const d=previous?Math.min(.5,(ms-previous)/1000):0;previous=ms;
   if(document.hidden||$('#reader').open)return;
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
       Studio.sculpture(art,hero.clientWidth,hero.clientHeight,seconds,shape,rx,ry,grain,tracing?Number(qInput.value):null);
       if(performance.now()-start>40&&seconds>.08)grain=false;
       hDirty=false;last=ms
     }
   }
   if(lVisible&&(running||dirty)){
     if(running)at+=d*rate/frameTime;
     if(at>=4&&running){
       running=false;at=4;status();update()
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
 const res=new ResizeObserver(()=>{fit(hero,art,false);fit(screen,projector,true);resume()});
 res.observe(hero);res.observe(screen);
 document.addEventListener('visibilitychange',resume);
 $('#reader').addEventListener('close',resume);
 reduce.addEventListener('change',()=>{guidance();if(reduce.matches){moving=running=sampling=false;caption();status()}});
 function next(d){shape=(shape+d+3)%3;rx=ry=seconds=0;resetTrace();caption();resume()}
 $('#spin').onclick=()=>{moving=!moving;caption();resume()};
 $('#figPrev').onclick=()=>next(-1);$('#figNext').onclick=()=>next(1);
 hero.ondblclick=()=>next(0);
 const toggle=()=>{running=!running;if(at>=4)at=0;status();resume()};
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
     if(!isHero){chooseStep(Math.min(3,Math.max(0,Math.min(3,Math.floor(at))+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1))));return}
     move(e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0,e.key==='ArrowDown'?.2:e.key==='ArrowUp'?-.2:0)
   }
 };
 bind(hero,true);bind(screen,false);
 screen.ondblclick=()=>{if(screen.classList.contains('canTurn')){ux=uy=0;update()}};
 $('#nextGuide').onclick=()=>{select((lesson+1)%lessons.length);cinema.scrollIntoView({block:'start'})};
 $$('#precision button').forEach((b,i)=>b.onclick=()=>seek(i?2.77:2.17));
 $('.primary').addEventListener('click',()=>select(0));
 fit(hero,art,false);fit(screen,projector,true);localize();resume();
 return {localize,select,fromLink}
}
