'use strict';
// Retain incoming links saved before the visual guides were introduced.
if(typeof location!=='undefined'&&location.hash==='#experiment'){
  history.replaceState(history.state,'',location.pathname+location.search+'#figures')
}
// A shared URL has priority over a saved choice. First visits default to English.
function initialLanguage(){
  try{
    const param=new URLSearchParams(location.search).get('lang');
    const l=['en','ja'].includes(param)?param:localStorage.getItem('odagiri-language');
    return l==='ja'?0:1
  }catch{return 1}
}
let lang=initialLanguage();
const tr=(en,ja)=>lang?en:ja;
if(typeof document!=='undefined'&&document.documentElement)document.documentElement.lang=tr('en','ja');
function languageUI(){
  const code=tr('en','ja');
  document.documentElement.lang=code;
  document.title=tr('Yuri Odagiri — Mathematics & Computer Science','Yuri Odagiri — 数学と計算機科学');
  document.querySelectorAll('[data-ja]').forEach(el=>{
    if(el.dataset.en==null)el.dataset.en=el.innerHTML;
    if(lang)el.innerHTML=el.dataset.en;else el.textContent=el.dataset.ja
  });
  for(const [attr,k] of [['aria-label','Label'],['placeholder','Placeholder']]){
    document.querySelectorAll('[data-ja-'+k.toLowerCase()+']').forEach(el=>{
      if(el.dataset['en'+k]==null)el.dataset['en'+k]=el.getAttribute(attr);
      el.setAttribute(attr,el.dataset[code+k])
    })
  }
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===code));
  const print=document.getElementById('printLink');
  if(print)print.href='publications.html?lang='+code
}
function saveLanguage(code){
  const url=new URL(location.href);
  url.searchParams.set('lang',code);
  history.replaceState(history.state,'',url);
  try{localStorage.setItem('odagiri-language',code)}catch{}
  lang=code==='ja'?0:1;
  languageUI();
}
