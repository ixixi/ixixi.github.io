'use strict';
// This standalone Japanese edition must not change the language saved for the portfolio.
const lang=0, tr=(en,ja)=>ja;
const finder=document.getElementById('finder');
if(finder){
  const input=finder.querySelector('input');
  const rows=Array.from(document.querySelectorAll('.study-row'));
  const groups=document.querySelectorAll('.subject');
  const normalize=s=>s.normalize('NFKC').toLowerCase();
  const index=rows.map(row=>normalize(row.textContent+' '+row.dataset.search));
  function search(){
    const words=normalize(input.value.trim()).split(/\s+/);
    let count=0;
    rows.forEach((row,i)=>{
      row.hidden=!words.every(word=>index[i].includes(word));
      if(!row.hidden)count++
    });
    groups.forEach(section=>{
      section.hidden=!section.querySelector('.study-row:not([hidden])');
      document.querySelector('.jump-links a[href="#'+section.id+'"]').hidden=section.hidden
    });
    document.getElementById('matches').textContent=count ? count+' 編' : '該当なし'
  }
  finder.hidden=false;
  input.addEventListener('input',search);
  window.addEventListener('pageshow',search);
  search()
}
const demo=document.getElementById('demo');
if(demo){
  // Nothing in the introduction relies on a live diagram or on script execution.
  const links=Array.from(document.querySelectorAll('.outline a'));
  const sections=links.map(link=>document.querySelector(link.hash));
  function track(){
    const active=sections.findLastIndex(node=>node.getBoundingClientRect().top<=145);
    links.forEach((link,i)=>{
      if(i===active)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current')
    })
  }
  window.addEventListener('scroll',track,{passive:true});
  window.addEventListener('resize',track);
  track();
  const id=demo.dataset.study;
  if(typeof Figures!=='undefined'&&Figures.all[id]){
    const stop=Figures.mount(demo,id);
    window.addEventListener('pagehide',e=>{if(!e.persisted)stop()})
  }
}
