'use strict';
// GitHub Pages may serve a cached document with more recent scripts.
// Avoid binding the guide to an older document. Retry just once, preserving
// the shared paper, locale, guide, and step.
const compatible=!!(typeof buildPapers==='function'&&typeof renderResults==='function'&&$('#resultList')&&$('#artList')&&typeof Forms!=='undefined'&&typeof ResearchGallery!=='undefined'&&$('#equation')&&$('#guideReason')&&$('#traceToggle')&&
 typeof ResearchAtlas!=='undefined'&&typeof TensorStudy!=='undefined'&&typeof comparisons!=='undefined'&&typeof MathInk!=='undefined'&&typeof temml!=='undefined'&&typeof drawScene==='function'&&typeof formalization!=='undefined'&&typeof reasoning==='function'&&
 typeof ReturnModel!=='undefined'&&typeof Figures!=='undefined'&&$('#workbench')&&$('#figurePick')&&typeof records!=='undefined'&&records.length===39&&records.every(r=>Figures.all[r.id]));
if(compatible)papers=buildPapers();
languageUI();
if(compatible){
 if(!forwardLegacyPaper())startPortfolio()
}
else {
 const destination=new URL(location.href);
 if(destination.searchParams.get('edition')!=='39'){
   destination.searchParams.set('edition','39');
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
// A bookmark from the former dialog reader should open the same paper.
function forwardLegacyPaper(){
 const id=location.hash.match(/^#paper\/([a-z]+)$/)?.[1];
 if(!id||!get(id))return false;
 location.replace(paperUrl(id));
 return true
}
function startPortfolio(){
let page=0,chosen='hilbert',filter=-1;
const mobile=matchMedia('(max-width:720px)');
function featured(){
 let n=mobile.matches?1:3;
 page=(page+picks.length)%picks.length;
 let links=seq(n,i=>get(picks[(page+i)%picks.length]));
 $('#counter').innerHTML=picks.map((id,i)=>'<i class="'+(links.some(p=>p.id===id)?'active':'')+'"></i>').join('');
 $('#counter').setAttribute('aria-label',links.map(p=>p.title).join(' · '));
 $('#features').innerHTML=links.map(p=>'<a class="card" href="'+anchor(p)+'">'+figure(p.id)+'<div class="plate-caption">'+plates[p.id][lang]+'</div><div class="card-body">'+tag(p)+'<h3>'+p.title+'</h3><p>'+prose(p.q)+'</p><div class="card-bottom"><span>'+p.dateStr+'</span>'+ic('right')+'</div></div></a>').join('');
}
$('#next').onclick=()=>{page+=mobile.matches?1:3;featured()};
$('#back').onclick=()=>{page-=mobile.matches?1:3;featured()};
let touch;$('#features').addEventListener('touchstart',e=>touch=e.touches[0],{passive:true});
$('#features').addEventListener('touchend',e=>{
 const t=e.changedTouches[0];if(!touch||!mobile.matches)return;
 if(Math.abs(t.clientX-touch.clientX)>65&&Math.abs(t.clientY-touch.clientY)<40)$(t.clientX>touch.clientX?'#back':'#next').click()
},{passive:true});
const mapBase=ResearchAtlas.mount(chosen);
function archive(){
 $('#floorScope').href=paperUrl('floors')+'#formal';
 let terms=$('#query').value.toLowerCase().trim().split(/\s+/);
 let list=papers.filter(p=>(filter===-1||p.group===filter)&&terms.every(s=>p.keywords.includes(s)));
 const sort=$('#order').value;
 list.sort((a,b)=>sort==='az'?a.full.localeCompare(b.full):sort==='group'?a.group-b.group||a.n-b.n:sort==='date'?b.date.localeCompare(a.date):a.date.localeCompare(b.date));
 $('#count').textContent=tr(list.length+' of '+papers.length+' preprints','全'+papers.length+'本中 '+list.length+'本を表示');
 $('#list').innerHTML=list.map(p=>'<div class="record"><a class="entry" href="'+anchor(p)+'"><div><div class="labels">'+tag(p)+'<span>'+p.dateStr+'</span><span class="index-verified">'+verifiedLabel(p)+'</span></div><h3>'+tr(p.full,p.title)+'</h3>'+(lang?'':'<p class="original" lang="en">'+p.full+'</p>')+'<p>'+prose(p.q)+'</p></div></a><div class="r-links"><a class="resource intro-link" href="/learn/'+p.id+'/" hreflang="ja">'+tr('Intro (日本語)','入門解説')+ic('right')+'</a>'+links(p)+editionLinks(p,(url,name)=>'<a class="resource" href="'+url+'" target="_blank" rel="noopener">'+name+ic('out')+'</a>')+'<a href="'+anchor(p)+'" aria-label="'+tr('Explore ','論文を読む　')+p.title+'" class="circle">'+ic('right')+'</a></div></div>').join('')||'<div class="empty">'+tr('No papers match these filters.','該当する論文がありません。')+' <button id="clear">'+tr('Show all papers','全論文を表示')+'</button></div>';
 if($('#clear'))$('#clear').onclick=()=>{$('#query').value='';$('#filters button').click()};
 $$('#filters button').forEach((b,i)=>b.setAttribute('aria-pressed',i-1===filter))
}
function filterButtons(){
$('#filters').innerHTML=[tr('All topics','すべて'),...groups.map(g=>g[lang])].map((t,i)=>'<button>'+t+' <span>'+papers.filter(p=>i===0||p.group===i-1).length+'</span></button>').join('');
$$('#filters button').forEach((b,i)=>b.onclick=()=>{filter=i-1;archive()});
}
filterButtons();
$('#query').oninput=archive;$('#order').onchange=archive;
document.addEventListener('click',e=>{
 if(e.target.closest('a')&&$('#nav').classList.contains('show'))toggle(false)
});
window.addEventListener('hashchange',forwardLegacyPaper);
window.addEventListener('popstate',()=>{
 const u=new URL(location.href);
 if(u.searchParams.get('lang')!==tr('en','ja')){
   u.searchParams.set('lang',tr('en','ja'));
   history.replaceState(history.state,'',u)
 }
 player.fromLink()
});
function toggle(on){$('#nav').classList.toggle('show',on);$('#menu').setAttribute('aria-expanded',on)}
$('#menu').onclick=()=>toggle(!$('#nav').classList.contains('show'));
function findPaper(){
 toggle(false);$('#papers').scrollIntoView();$('#query').focus({preventScroll:true});$('#query').select()
}
$('#searchTop').onclick=findPaper;
document.addEventListener('keydown',e=>{
 if($('#artZoom').open||$('.theater[open]')||document.fullscreenElement)return;
 if(e.key==='Escape')toggle(false);
 if((e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'))&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){e.preventDefault();findPaper()}
});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 const nav=$('nav a[href="#'+e.target.id+'"]');if(nav)nav.classList.toggle('active',e.isIntersecting);
}),{rootMargin:'-20% 0px -60% 0px'});
$$('main section[id]').forEach(e=>observer.observe(e));
mobile.addEventListener('change',()=>{page=0;featured();mapBase();toggle(false)});
featured();mapBase();renderTrails();archive();
renderResults();
const picker=$('#figurePick'),study=$('#workbench'),focusId=new URL(location.href).searchParams.get('figure');
let current=get(focusId)?focusId:'hilbert',stopStudy=()=>{};
function chooseStudy(id,write=false){
 const saved=id===current?study.figureState:null;
 current=id;stopStudy();
 const p=get(id);
 picker.innerHTML=groups.map((g,i)=>'<optgroup label="'+g[lang]+'">'+papers.filter(x=>x.group===i).map(x=>'<option value="'+x.id+'">'+x.title+'</option>').join('')+'</optgroup>').join('');
 picker.value=current;
 stopStudy=Figures.mount(study,current,saved);
 $('#openStudy').href=anchor(p)+'#result';
 $('#openStudy').innerHTML=tr('Read the result','論文の主張を読む')+' · '+p.title+ic('right');
 if(write){
    const u=new URL(location.href);u.searchParams.set('figure',current);u.hash='explore';history.replaceState(history.state,'',u)
 }
}
chooseStudy(current);
picker.onchange=()=>chooseStudy(picker.value,true);
const nextStudy=d=>chooseStudy(picker.options[(picker.selectedIndex+d+picker.length)%picker.length].value,true);
$('#fprev').onclick=()=>nextStudy(-1);
$('#fnext').onclick=()=>nextStudy(1);
window.addEventListener('pagehide',()=>stopStudy());
const player=startPlayer();player.fromLink();
function switchLocale(code){
 if(code===tr('en','ja')){saveLanguage(code);return}
 const openTrail=$$('#trails details').findIndex(el=>el.open);
 const visible=$$('main section, #reading, .record, #selection, #trails details').filter(e=>e.getBoundingClientRect().top<130&&e.getBoundingClientRect().bottom>100).pop();
 const index=visible?.classList.contains('record')?$$('.record').indexOf(visible):-1;
 const activeStep=$$('#trails details').indexOf(visible);
 const top=visible?.getBoundingClientRect().top;
 saveLanguage(code);
 papers=buildPapers();renderResults();chooseStudy(current);featured();mapBase();renderTrails();filterButtons();archive();player.localize();
 if(openTrail>=0)$$('#trails details')[openTrail].open=true;
 const target=activeStep>=0?$$('#trails details')[activeStep]:index<0?visible:$$('.record')[index];
 if(target){
   const delta=target.getBoundingClientRect().top-top;
   if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:'instant'})
 }
}
$$('[data-lang]').forEach(b=>b.onclick=()=>switchLocale(b.dataset.lang));

}
