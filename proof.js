'use strict';
// English is also rendered at build time. Both languages share the proof's
// structure, equations and permanent references to the manuscript.
const Proofs=(()=>{
 const entries={};
 function add(id,rev,files,copy){
  const [intro,...parts]=copy.trim().split(/\n\s*\n/);
  if(entries[id])throw Error('Duplicate proof '+id);
  const steps=parts.map((chunk,i)=>{
    const [head,...lines]=chunk.trim().split('\n');
    const [,file,line,ja,en]=head.match(/^(?:(\w+):)?(\d+) (.+?) \/ (.+)$/);
    const key=file||id,body=[];
    if(!files[key])throw Error('Missing source for '+id);
    for(let n=0;n<lines.length;){
      const l=lines[n++];
      if(l.startsWith('='))body.push({tex:l.slice(1)});
      else body.push({words:[l,lines[n++]]})
    }
    return {anchor:'proof-'+(i+1),title:[ja,en],body,path:'/blob/'+rev+'/'+files[key]+'#L'+line}
  });
  entries[id]={lead:intro.split('\n'),steps}
 }
 // Keep both sides of a derivation at math size when a phone needs two lines.
 function display(tex){
  const parts=tex.split(/\\qquad\s*|\|\|/);
  if(parts.length===1)return mathBlock(tex);
  return '<div class="display-math pf-eqs" tabindex="0">'+parts.map(t=>formula(t,true)).join('')+'</div>'
 }
 function render(p){
  const {lead,steps}=entries[p.id];
  const number=i=>'<span class="pf-index" aria-hidden="true">'+num(i+1)+'</span>';
  const index=steps.map(({anchor,title},i)=>'<li><a href="#'+anchor+'">'+number(i)+'<span>'+mathText(title[lang])+'</span></a></li>').join('');
  const article=steps.map(({anchor,title,body,path},i)=>{
   const content=body.map(b=>b.tex?display(b.tex):'<p>'+mathText(b.words[lang])+'</p>').join('');
   return '<section class="pf-step" id="'+anchor+'" aria-labelledby="'+anchor+'-title">'+
    '<div class="pf-top"><h3 id="'+anchor+'-title"><a href="#'+anchor+'">'+number(i)+'<span>'+mathText(title[lang])+'</span></a></h3>'+
    '<a class="pf-src" target="_blank" rel="noopener" href="'+p.root+path+'">'+tr('Manuscript','原論文')+ic('out')+'</a></div>'+content+'</section>'
  }).join('');
  return '<section class="pf" id="proof" aria-labelledby="proof-title"><div class="pf-head"><h2 id="proof-title">'+tr('Proof structure','証明の構造')+'</h2>'+
   '<p>'+mathText(lead[lang])+'</p></div><div class="pf-body"><aside aria-labelledby="proof-title"><ol>'+index+'</ol><div class="pf-links">'+
   '<a target="_blank" rel="noopener" href="'+p.source+'">PDF'+ic('out')+'</a><a target="_blank" rel="noopener" href="'+p.statement+'">Lean 4'+ic('out')+'</a></div></aside>'+
   '<div class="pf-steps">'+article+'</div></div></section>'
 }
 function follow(){
  const steps=$$('.pf-step'),links=$$('.pf ol a');
  if(!('IntersectionObserver' in window))return ()=>{};
  const mark=()=>{
   const top=$('.paper-toc').getBoundingClientRect().bottom+Math.min(160,window.innerHeight*.18);
   const index=steps.findIndex(s=>s.getBoundingClientRect().bottom>top);
   links.forEach((link,i)=>{
    if(i===index)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current')
   })
  };
  const tracker=new IntersectionObserver(mark,{rootMargin:'-130px 0px -40px',threshold:[0,.2,.5,.75,1]});
  steps.forEach(s=>tracker.observe(s));
  mark();
  return ()=>tracker.disconnect()
 }
 return {entries,add,render,follow}
})();

