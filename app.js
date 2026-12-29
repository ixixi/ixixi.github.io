'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const ic=name=>'<svg class="icon" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const num=i=>String(i).padStart(2,'0');
const buildPapers=()=>records.map((r,i)=>{
 const root='https://github.com/ixixi/'+r.repo;
 const [title,q,why,result,math,value]=notes[r.id],f=formalization[r.id];
 const proof=r.lean.startsWith('https://')?r.lean:root+'/blob/main/'+r.lean;
 return {...r,n:num(i+1),root,title:title[lang],q:q[lang],why:why[lang],result:result[lang],math:lang?math:math.replace('　or　','　または　'),full:titles[r.id],
   url:'https://zenodo.org/records/'+r.doi,source:root+'/blob/main/'+r.pdf,
   proof,decl:f.key,statement:(f.file?root+'/blob/main/'+f.file:proof)+'#L'+f.line,
   scope:f.scope[lang],value:value[lang],
   dateStr:new Date(r.date+'T12:00:00Z').toLocaleDateString(tr('en-GB','ja-JP'),{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'}),
   keywords:[f.key,...f.scope,...notes[r.id].flat(),...readingTerms[r.id],...readingTerms[r.id].map(k=>lexicon[k][0]),...groups[r.group].slice(0,2),titles[r.id],r.repo,r.id,r.doi,'10.5281/zenodo.'+r.doi,groups[r.group][lang]].join(' ').toLowerCase()}
});
// GitHub Pages may serve a cached document with more recent scripts.
// Avoid binding the guide to an older document. Retry just once, preserving
// the shared paper, locale, guide, and step.
const compatible=!!($('#equation')&&$('#guideReason')&&$('#traceToggle')&&
 typeof temml!=='undefined'&&typeof drawScene==='function'&&typeof formalization!=='undefined'&&typeof reasoning==='function'&&
 typeof ReturnModel!=='undefined'&&typeof rangeSample==='function');
let papers=compatible?buildPapers():[];
const get=id=>papers.find(p=>p.id===id);
const linked=id=>bridges.map(([a,b,en],i)=>[a,b,tr(en,connectionsJA[i])]).filter(([a,b])=>a===id||b===id).map(([a,b,reason])=>[get(a===id?b:a),reason]);
const tag=p=>'<span class="tag" style="--dot:'+groups[p.group][2]+'">'+groups[p.group][lang]+'</span>';
const anchor=p=>'#paper/'+p.id;
const bib=p=>'@misc{Odagiri2026'+p.id+',\n  author = {Odagiri, Yuri},\n  title = {{'+p.full+'}},\n  year = {2026},\n  publisher = {Zenodo},\n  note = {Preprint},\n  doi = {10.5281/zenodo.'+p.doi+'},\n  url = {https://doi.org/10.5281/zenodo.'+p.doi+'}\n}';
const links=p=>'<a class="resource" href="'+p.source+'" target="_blank" rel="noopener">PDF '+ic('out')+'</a><a class="resource" href="'+p.statement+'" target="_blank" rel="noopener">Lean 4 '+ic('out')+'</a>';
const more={
 floors:['Watch the animated proof','https://ixixi.github.io/rational-floor-certificates/en/one-step/'],
 cycles:['Bo Ning’s original questions · §6','https://arxiv.org/pdf/2608.11132#page=14'],
 joint:['Supplement on logarithmic tests','https://github.com/ixixi/simultaneous-flattening-approximation/blob/main/paper/supplement.pdf'],
 fields:['Supplement on quadratic extensions','https://github.com/ixixi/quadratic-multiplication-rank/blob/main/paper/supplement.pdf'],
 circuits:['Supplement on bit routing','https://github.com/ixixi/mcc-theory/blob/main/routing/main.pdf']
};
languageUI();
if(compatible)startPortfolio();
else {
 const destination=new URL(location.href);
 if(destination.searchParams.get('edition')!=='10'){
   destination.searchParams.set('edition','10');
   location.replace(destination.href)
 }else{
   const status=document.createElement('p');
   status.setAttribute('role','alert');
   status.textContent=tr('Some diagrams could not load. ','一部の図を読み込めませんでした。');
   const a=document.createElement('a');
   a.href='./publications.html?lang='+tr('en','ja');
   a.textContent=tr('Open the bibliography','論文一覧を開く');
   status.append(a);$('.intro').append(status)
 }
}
function startPortfolio(){
let page=0,chosen='error',filter=-1;
const mobile=matchMedia('(max-width:720px)');
function featured(){
 let n=mobile.matches?1:3;
 page=(page+picks.length)%picks.length;
 let links=seq(n,i=>get(picks[(page+i)%6]));
 $('#counter').textContent=num(page+1)+(n>1?' — '+num(page+n):'')+' / 06';
 $('#features').innerHTML=links.map(p=>'<a class="card" href="'+anchor(p)+'">'+figure(p.id)+'<div class="plate-caption">'+plates[p.id][lang]+'</div><div class="card-body">'+tag(p)+'<h3>'+p.title+'</h3><p>'+prose(p.q)+'</p><div class="card-bottom"><span>'+p.dateStr+'</span>'+ic('right')+'</div></div></a>').join('');
}
$('#next').onclick=()=>{page+=mobile.matches?1:3;featured()};
$('#back').onclick=()=>{page-=mobile.matches?1:3;featured()};
let touch;$('#features').addEventListener('touchstart',e=>touch=e.touches[0],{passive:true});
$('#features').addEventListener('touchend',e=>{
 const t=e.changedTouches[0];if(!touch||!mobile.matches)return;
 if(Math.abs(t.clientX-touch.clientX)>65&&Math.abs(t.clientY-touch.clientY)<40)$(t.clientX>touch.clientX?'#back':'#next').click()
},{passive:true});
const posWide=[[114,71],[39,137],[205,192],[312,146],[366,57],[280,263],[103,222],[229,73],[174,348],[57,397],[148,463],[307,435],[51,265],[540,81],[444,145],[480,235],[567,198],[661,140],[746,210],[708,299],[617,396],[568,289],[485,340],[411,420],[504,473],[691,472]];
const posNarrow=[[58,53],[42,130],[138,141],[205,110],[220,42],[140,206],[69,221],[131,58],[111,309],[29,305],[42,390],[99,461],[173,259],[325,54],[279,133],[264,217],[333,194],[327,276],[342,360],[292,421],[300,499],[229,339],[184,398],[134,537],[205,486],[249,560]];
const mapCaptions={tt:'Axis order',tests:'Cuts',error:'Error',cycles:'Paths',mills:'Mills',cantor:'Cantor'};
function mapBase(){
 let narrow=mobile.matches,points=narrow?posNarrow:posWide,W=narrow?380:790,H=narrow?600:523;
 let pt=id=>points[Number(get(id).n)-1];
 let s=bridges.map(([a,b],i)=>{
   let [x,y]=pt(a),[u,v]=pt(b),k=i%2?.11:-.11;
   let d='M'+x+' '+y+' Q'+((x+u)/2+k*(v-y))+' '+((y+v)/2-k*(u-x))+' '+u+' '+v;
   return '<path data-nodes="'+a+' '+b+'" d="'+d+'"/>'
 }).join('');
 $('#graph').style.aspectRatio=W+'/'+H;
 $('#graph').innerHTML=svg(s,W,H)+papers.map((p,i)=>{
   let [x,y]=points[i],a=tr(mapCaptions[p.id],{tt:'軸の順序',tests:'カット',error:'誤差',cycles:'誘導路',mills:'ミルズ数',cantor:'カントール'}[p.id]);return '<button id="dot-'+p.id+'" data-id="'+p.id+'" aria-label="'+p.title+'" style="--dot:'+groups[p.group][3]+';left:'+x/W*100+'%;top:'+y/H*100+'%"><span>'+p.n+'</span>'+(a?'<em>'+a+'</em>':'')+'</button>'
 }).join('');
 const hint=document.createElement('div');
 hint.className='map-hint';hint.hidden=true;
 hint.setAttribute('aria-hidden','true');
 $('#graph').append(hint);
 const hideHint=()=>{hint.hidden=true};
 function explain(btn){
   const p=get(btn.dataset.id),reason=linked(chosen).find(([x])=>x===p)?.[1];
   hint.innerHTML='<strong>'+p.title+'</strong>'+(reason?'<span>'+reason+'</span>':'');
   hint.hidden=false;
   const x=Math.max(0,Math.min(btn.offsetLeft-hint.offsetWidth/2,$('#graph').clientWidth-hint.offsetWidth));
   const y=btn.offsetTop-hint.offsetHeight-29;
   hint.style.left=x+'px';hint.style.top=(y<0?btn.offsetTop+34:y)+'px'
 }
 $$('#graph button').forEach(btn=>{
    btn.onpointerenter=e=>{if(e.pointerType==='mouse')explain(btn)};
    btn.onfocus=()=>{if(btn.matches(':focus-visible'))explain(btn)};
    btn.onblur=btn.onpointerleave=hideHint;
    btn.onkeydown=e=>{if(e.key==='Escape')hideHint()};
    btn.onclick=()=>{hideHint();chosen=btn.dataset.id;selectPaper();
   if(mobile.matches && $('#selection').getBoundingClientRect().top>innerHeight-195)
     $('#selection').scrollIntoView({block:'start'});
   };
 });
 $('#graphLegend').innerHTML=groups.map((g,i)=>'<button style="--dot:'+g[3]+'" data-group="'+i+'">'+g[lang]+'</button>').join('');
 $$('#graphLegend button').forEach(btn=>btn.onclick=()=>{let pool=papers.filter(p=>p.group===Number(btn.dataset.group));chosen=pool[(pool.indexOf(get(chosen))+1)%pool.length].id;selectPaper()});
 selectPaper()
}
function selectPaper(){
 let p=get(chosen),near=linked(chosen);
 $$('#graph button').forEach(b=>{b.classList.toggle('neighbor',near.some(([p])=>p.id===b.dataset.id));b.setAttribute('aria-pressed',b.dataset.id===chosen)});
 $$('#graph path').forEach(s=>s.classList.toggle('lit',s.dataset.nodes.split(' ').includes(chosen)));
 $$('#graphLegend button').forEach((b,i)=>b.setAttribute('aria-pressed',i===p.group));
 $('#selection').innerHTML='<div class="eyebrow" style="color:'+groups[p.group][3]+'">'+p.n+' / '+groups[p.group][lang]+'</div><h3>'+p.title+'</h3><p>'+prose(p.q)+'</p><a class="text-link" href="'+anchor(p)+'">'+tr('Explore paper','論文を読む')+' '+ic('right')+'</a><h4 class="eyebrow">'+tr('Connected papers','関連する論文')+'</h4><div class="related-map">'+near.map(([x,n])=>'<button data-id="'+x.id+'" title="'+n+'"><span style="color:'+groups[x.group][3]+'">'+x.n+'</span>'+'<span class="linked-name">'+x.title+'<small>'+prose(n)+'</small></span>'+ic('right')+'</button>').join('')+'</div>';
 $$('.related-map button').forEach(b=>b.onclick=()=>{chosen=b.dataset.id;selectPaper();$('#selection .text-link').focus({preventScroll:true})})
}
function archive(){
 let terms=$('#query').value.toLowerCase().trim().split(/\s+/);
 let list=papers.filter(p=>(filter===-1||p.group===filter)&&terms.every(s=>p.keywords.includes(s)));
 const sort=$('#order').value;
 list.sort((a,b)=>sort==='az'?a.full.localeCompare(b.full):sort==='group'?a.n-b.n:sort==='date'?b.date.localeCompare(a.date):a.date.localeCompare(b.date));
 $('#count').textContent=tr(list.length+' of '+papers.length+' preprints','全'+papers.length+'本中 '+list.length+'本を表示');
 $('#list').innerHTML=list.map(p=>'<div class="record"><a class="entry" href="'+anchor(p)+'"><span class="index">'+p.n+'</span><div><div class="labels">'+tag(p)+'<span>'+p.dateStr+'</span></div><h3>'+tr(p.full,p.title)+'</h3>'+(lang?'':'<p class="original" lang="en">'+p.full+'</p>')+'<p>'+prose(p.q)+'</p></div></a><div class="r-links">'+links(p)+'<a href="'+anchor(p)+'" aria-label="'+tr('Explore ','論文を読む　')+p.title+'" class="circle">'+ic('right')+'</a></div></div>').join('')||'<div class="empty">'+tr('No papers match these filters.','該当する論文がありません。')+' <button id="clear">'+tr('Show all papers','全論文を表示')+'</button></div>';
 if($('#clear'))$('#clear').onclick=()=>{$('#query').value='';$('#filters button').click()};
 $$('#filters button').forEach((b,i)=>b.setAttribute('aria-pressed',i-1===filter))
}
function filterButtons(){
$('#filters').innerHTML=[tr('All topics','すべて'),...groups.map(g=>g[lang])].map((t,i)=>'<button>'+t+' <span>'+papers.filter(p=>i===0||p.group===i-1).length+'</span></button>').join('');
$$('#filters button').forEach((b,i)=>b.onclick=()=>{filter=i-1;archive()});
}
filterButtons();
$('#query').oninput=archive;$('#order').onchange=archive;
const dialog=$('#reader'),article=$('article');
let current='',depth=0,priorFocus;
function show(id){
 demoStop();
 const p=get(id);if(!p)return;
 document.title=p.title+' — Yuri Odagiri';
 if(!dialog.open){priorFocus=document.activeElement;dialog.showModal()}
 current=id;
 $('#readerIndex').textContent=tr('Paper ','論文 ')+p.n+' / 26';
 $('#readerBack').hidden=depth<=1;
 article.innerHTML='<div class="labels">'+tag(p)+'<span>'+p.dateStr+' · '+tr('Preprint','プレプリント')+'</span></div><h2 id="readerTitle">'+p.title+'</h2><p class="original" lang="en">'+p.full+'</p><p class="question">'+prose(p.q)+'</p>'+
 '<h3>'+tr('The setting','前提と定義')+'</h3><p>'+prose(p.why)+'</p>'+glossary(p.id)+
 '<h3>'+tr('Why this matters','この問いの背景')+'</h3><p>'+prose(p.value)+'</p>'+
 '<h3>'+tr('Main result','主な結果')+'</h3><p>'+prose(p.result)+'</p>'+paperFormula(p.id)+
 '<div class="formal"><h3>'+tr('Formal statement in Lean 4','Lean 4 による定式化')+'</h3>'+
 '<a class="declaration" target="_blank" rel="noopener" href="'+p.statement+'"><code>'+p.decl+'</code>'+ic('out')+'</a>'+
 '<p>'+prose(p.scope)+'</p>'+(p.statement.startsWith(p.proof+'#')?'':'<a class="proof-index" href="'+p.proof+'" target="_blank" rel="noopener">'+tr('Related source','関連資料')+' '+ic('out')+'</a>')+'</div>'+
 '<div id="demo"></div>'+figureMeaning(p.id)+
 (more[id]?'<a class="text-link extra" target="_blank" rel="noopener" href="'+more[id][1]+'">'+tr(more[id][0],supplementJA[id])+ic('out')+'</a>':'')+
 '<h3>'+tr('Paper &amp; proofs','論文と証明')+'</h3><p class="by">Yuri Odagiri · Zenodo · <a href="https://doi.org/10.5281/zenodo.'+p.doi+'">10.5281/zenodo.'+p.doi+'</a></p><div class="dialog-links">'+links(p)+'<a class="resource" target="_blank" rel="noopener" href="'+p.url+'">Zenodo '+ic('out')+'</a><a class="resource" target="_blank" rel="noopener" href="'+p.root+'">GitHub '+ic('out')+'</a><button id="cite" class="resource">BibTeX '+ic('copy')+'</button><button id="share" class="resource">'+tr('Copy link','リンクをコピー')+' '+ic('copy')+'</button></div><div id="notice" role="status"></div>'+
 '<h3>'+tr('Follow the connections','関連論文をたどる')+'</h3><div class="related">'+linked(id).map(([x,n])=>'<a href="'+anchor(x)+'"><span class="index" style="color:'+groups[x.group][2]+'">'+x.n+'</span><div><h4>'+x.title+'</h4><p>'+prose(n)+'</p></div>'+ic('right')+'</a>').join('')+'</div>';
 const film=lessons.findIndex(m=>m.id===id);
 if(film!==-1){
   const m=lessons[film],poster=document.createElement('a');
   poster.className='film';poster.href=lessonUrl(id);
   poster.innerHTML='<canvas width="360" height="224" aria-hidden="true"></canvas><div><span>'+ic('play')+tr('Visual guide · 12 scenes','図で読む · 全12場面')+'</span><strong>'+m.title[lang]+'</strong></div>'+ic('right');
   $('#demo').before(poster);
   if(film!==-1){
     const argument=document.createElement('div');
     argument.className='argument';argument.innerHTML=reasoning(film);
     $('.visual-scope').after(argument)
   }
   const ctx=poster.querySelector('canvas').getContext('2d');
   ctx.scale(.5,.5);drawLesson(ctx,film,[2.77,2.7,1.48,2.6,2.9,2.12][film],lang);
   poster.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
      e.preventDefault();
      history.pushState(null,'',poster.href);route();player.fromLink();
      $('#figures').scrollIntoView({behavior:'instant'});$('#playing').focus({preventScroll:true})
   }
 }
 rangeSample($('#demo'),id);
 $('#cite').onclick=()=>copy(bib(p),tr('BibTeX copied','BibTeXをコピーしました'));
 $('#share').onclick=()=>copy(localLink(),tr('Link copied','リンクをコピーしました'));
 dialog.scrollTop=0;$('#readerClose').focus({preventScroll:true});
}
async function copy(value,msg){
 const host=$('#notice');
 try{await navigator.clipboard.writeText(value);host.textContent=msg}
 catch{host.innerHTML='<label>'+tr('Select and copy','選択してコピー')+'<textarea readonly></textarea></label>';let t=host.querySelector('textarea');t.value=value;t.select()}
}
function route(){
 const id=location.hash.match(/^#paper\/([a-z]+)$/)?.[1];
 if(id&&get(id)){depth=history.state?.depth||0;show(id)}
 else {
   if(!dialog.open)return;
   demoStop();dialog.close();current='';document.title=tr('Yuri Odagiri — Mathematics & Computer Science','Yuri Odagiri — 数学と計算機科学');
   if(priorFocus?.isConnected)priorFocus.focus({preventScroll:true});
 }
}
function closeReader(){
 if(depth>0){history.go(-depth)}
 else{history.replaceState(null,'',location.pathname+location.search);route()}
}
dialog.oncancel=e=>{e.preventDefault();closeReader()};
$('#readerClose').onclick=closeReader;$('#readerBack').onclick=()=>history.back();
dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeReader()}};
document.addEventListener('click',e=>{
 let a=e.target.closest('a');if(!a||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 if(a.hash.startsWith('#paper/')){
  e.preventDefault();
  if(dialog.open&&!depth){
    // Preserve a deep-linked paper on the back stack when the reader branches.
    const initial=location.hash;
    history.replaceState(null,'',location.pathname+location.search);
    history.pushState({depth:++depth},'',initial);
  }
  if(!dialog.open)depth=0;
  history.pushState({depth:++depth},'',a.hash);route()
 }
 if($('#nav').classList.contains('show'))toggle(false)
});
window.addEventListener('popstate',()=>{
  // Hash entries created before a switch keep the currently selected locale.
  const u=new URL(location.href);
  if(u.searchParams.get('lang')!==tr('en','ja')){
    u.searchParams.set('lang',tr('en','ja'));
    history.replaceState(history.state,'',u)
  }
  const fromReader=!!current;route();if(!fromReader)player.fromLink()
});
window.addEventListener('hashchange',()=>{if(!current||location.hash!=='#paper/'+current)route()});
function toggle(on){$('#nav').classList.toggle('show',on);$('#menu').setAttribute('aria-expanded',on)}
$('#menu').onclick=()=>toggle(!$('#nav').classList.contains('show'));
function findPaper(){
 toggle(false);$('#papers').scrollIntoView();$('#query').focus({preventScroll:true});$('#query').select()
}
$('#searchTop').onclick=findPaper;
document.addEventListener('keydown',e=>{
 if(dialog.open||$('.theater[open]')||document.fullscreenElement)return;
 if(e.key==='Escape')toggle(false);
 if((e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'))&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){e.preventDefault();findPaper()}
});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 const nav=$('nav a[href="#'+e.target.id+'"]');if(nav)nav.classList.toggle('active',e.isIntersecting);
}),{rootMargin:'-20% 0px -60% 0px'});
$$('main section[id]').forEach(e=>observer.observe(e));
mobile.addEventListener('change',()=>{page=0;featured();mapBase();toggle(false)});
featured();mapBase();renderTrails();archive();
const player=startPlayer();route();player.fromLink();
function localLink(){
 const u=new URL(location.pathname,location.origin);
 u.hash=location.hash;u.searchParams.set('lang',tr('en','ja'));return u.href
}
function switchLocale(code){
 if(code===tr('en','ja')){saveLanguage(code);if(current)document.title=get(current).title+' — Yuri Odagiri';return}
 const openTrail=$$('#trails details').findIndex(el=>el.open);
 const position=dialog.open?dialog.scrollTop:0;
 const showTerms=!!$('.terms[open]');
 const previousInputs=$$('#demo input').map(el=>el.value);
 const visible=$$('main section, #reading, .record, #selection, #trails details').filter(e=>e.getBoundingClientRect().top<130&&e.getBoundingClientRect().bottom>100).pop();
 const index=visible?.classList.contains('record')?$$('.record').indexOf(visible):-1;
 const activeStep=$$('#trails details').indexOf(visible);
 const top=visible?.getBoundingClientRect().top;
 const focusBefore=document.activeElement;
 saveLanguage(code);
 papers=buildPapers();featured();mapBase();renderTrails();filterButtons();archive();player.localize();
 if(openTrail>=0)$$('#trails details')[openTrail].open=true;
 if(dialog.open){
    show(current);$('.terms').open=showTerms;
    $$('#demo input').forEach((el,i)=>el.value=previousInputs[i]);
    $('#demo').oninput();dialog.scrollTop=position;
    if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true})
 }
 const target=activeStep>=0?$$('#trails details')[activeStep]:index<0?visible:$$('.record')[index];
 if(target&&!dialog.open){
   const delta=target.getBoundingClientRect().top-top;
   if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:'instant'})
 }
}
$$('[data-lang]').forEach(b=>b.onclick=()=>switchLocale(b.dataset.lang));

}
