'use strict';
// Each heading starts with its stable key, optional prerequisite keys and
// a pinned source location. The order in the file is a topological reading order.
const Proofs=(()=>{
 const entries={};
 // Bind by stable key. Prose order can change independently of the proof graph.
 function add(id,rev,files,copy,claims){
  if(entries[id])throw Error('Duplicate proof '+id);
  const [intro,...parts]=copy.trim().split(/\n\s*\n/);
  const byKey=new Map();
  const steps=parts.map((chunk,i)=>{
    const [head,...lines]=chunk.trim().split('\n');
    const [,key,deps,file,line,ja,en]=head.match(/^(\d+)(?::(\d+(?:,\d+)*))? (?:(\w+):)?(\d+) (.+?) \/ (.+)$/);
    const body=[],path=files[file||id],needs=deps?deps.split(','):[];
    if(!path||byKey.has(key)||new Set(needs).size!==needs.length)throw Error('Invalid proof node '+id+' '+head);
    for(let n=0;n<lines.length;){
      const l=lines[n++];
      if(l.startsWith('='))body.push({tex:l.slice(1)});
      else body.push({words:[l,lines[n++]]})
    }
    const [jpClaim,enClaim,lean]=claims[key]||[];
    if(!jpClaim||!enClaim||!Array.isArray(lean))throw Error('Missing statement or Lean mapping '+id+' '+key);
    const step={key,index:i+1,anchor:'proof-'+key,title:[ja,en],statement:[jpClaim,enClaim],lean,body,needs,uses:[],path:'/blob/'+rev+'/'+path+'#L'+line};
    for(const k of needs){
      if(!byKey.has(k))throw Error('Missing or cyclic premise in '+id+' '+head);
      byKey.get(k).uses.push(key)
    }
    byKey.set(key,step);
    return step
  });
  if(Object.keys(claims).length!==steps.length)throw Error('Unused statement in '+id);
  const roots=steps.filter(s=>!s.uses.length).map(s=>s.key);
  entries[id]={lead:intro.split('\n'),steps,byKey,roots}
 }
 function display(tex){
  const parts=tex.split(/\\qquad\s*|\|\|/);
  if(parts.length===1)return mathBlock(tex);
  return '<div class="display-math pf-eqs" tabindex="0">'+parts.map(t=>formula(t,true)).join('')+'</div>'
 }
 const number=s=>'<span class="pf-index">'+num(s.index)+'</span>';
 const name=s=>'<span>'+mathText(s.title[lang])+'</span>';
 // A mathematical step may use several Lean declarations or be manuscript-only.
 // Keep code navigation separate from the link to the argument in this page.
 function sources(p,s,inTree=false){
   const external=' target="_blank" rel="noopener"';
   const label=tr('Sources for step ','節 ')+num(s.index)+tr('',' の出典');
   const wrap=body=>'<div class="pf-code" role="group" aria-label="'+label+'">'+body+'</div>';
   if(!s.lean.length){
     return wrap('<strong>'+tr('Outside the formalization','形式化の範囲外')+'</strong>'+
       (inTree?'<a href="'+p.root+s.path+'"'+external+'>'+tr('Manuscript','原論文')+ic('out')+'</a>':''))
   }
   return wrap('<strong>Lean 4</strong>'+s.lean.map(([decl,url])=>{
     const file=decodeURIComponent(url.split('/').pop()).replace('#L',tr(', line ',' の '))+tr('',' 行目');
     return '<a href="'+url+'"'+external+' title="'+file+'" aria-label="Lean 4 · '+decl+' · '+file+'"><code>'+
       decl.replaceAll('.','.<wbr>').replaceAll('_','_<wbr>')+'</code>'+ic('out')+'</a>'
   }).join(''))
 }
 // Unfold the dependency graph once. A repeated node links to exactly the
 // same argument, with its complete list of incoming and outgoing links.
 function tree(p,{byKey,roots,steps}){
   const seen=new Set(),shared=steps.some(s=>s.uses.length>1);
   function branch(keys,root=false){
     return '<ul class="pf-branch '+(root?'pf-roots ':'')+'pf-n'+keys.length+'">'+keys.map(k=>{
       const s=byKey.get(k),again=seen.has(k);
       seen.add(k);
       const children=again?[]:s.needs;
       return '<li><div class="pf-limb"><div class="pf-card"><a class="pf-node'+(again?' pf-ref':'')+'" data-proof="'+k+'" href="#'+s.anchor+'">'+
        number(s)+'<span class="pf-claim">'+mathText(s.statement[lang])+'</span></a>'+sources(p,s,true)+'</div>'+
        (children.length?branch(children):'')+'</div></li>'
     }).join('')+'</ul>'
   }
   const tip=tr('Each claim rests on the branches below it. Select the claim to read the argument or a Lean name to open its declaration on GitHub.','各命題の下に、その証明に使う命題が並びます。命題を選ぶと論証に、Lean の宣言名を選ぶと GitHub の該当行に移ります。');
   const duplicate=tr('Dashed outlines refer to a step already shown.','破線は別の枝にも現れる同じ節です。');
   return '<div class="pf-tree" role="navigation" aria-labelledby="pf-map-label">'+
     '<div class="pf-legend"><strong id="pf-map-label">'+tr('Proof tree','証明の構造木')+'</strong>'+
     '<span>'+tip+(shared?' '+duplicate:'')+'</span></div>'+branch(roots,true)+'</div>'
 }
 function context(s,entry){
   const links=(keys,label)=>keys.length?'<div><strong>'+label+'</strong>'+keys.map(k=>{
     const u=entry.byKey.get(k);
     return '<a href="#'+u.anchor+'">'+number(u)+name(u)+'</a>'
   }).join('')+'</div>':'';
   return '<div class="pf-context" role="group" aria-label="'+tr('Dependencies for step ','節 ')+num(s.index)+tr('',' の依存関係')+'">'+
     links(s.needs,tr('Uses','この節の前提'))+links(s.uses,tr('Used in','この節を使う議論'))+
     '<a href="#proof" class="pf-back">'+ic('down')+tr('Back to proof tree','構造木に戻る')+'</a></div>'
 }
 function render(p){
  const entry=entries[p.id];
  const article=entry.steps.map(s=>{
   const {anchor,body,path}=s;
   const content=body.map(b=>b.tex?display(b.tex):'<p>'+mathText(b.words[lang])+'</p>').join('');
   return '<section class="pf-step" id="'+anchor+'" aria-labelledby="'+anchor+'-title">'+
    '<div class="pf-reading"><div class="pf-top"><h3 id="'+anchor+'-title"><a href="#'+anchor+'">'+number(s)+name(s)+'</a></h3>'+
    '<a class="pf-src" target="_blank" rel="noopener" href="'+p.root+path+'">'+tr('Manuscript','原論文')+ic('out')+'</a></div>'+content+sources(p,s)+'</div>'+
    context(s,entry)+'</section>'
  }).join('');
  return '<section class="pf" id="proof" aria-labelledby="proof-title"><div class="pf-head"><div><h2 id="proof-title">'+tr('Proof structure','証明の構造')+'</h2>'+
   '<div class="pf-links"><a target="_blank" rel="noopener" href="'+p.source+'">PDF'+ic('out')+'</a><a target="_blank" rel="noopener" href="'+p.statement+'">Lean 4'+ic('out')+'</a></div></div>'+
   '<p>'+mathText(entry.lead[lang])+'</p></div>'+tree(p,entry)+'<div class="pf-steps">'+article+'</div></section>'
 }
 // Hover and keyboard focus trace logical ancestry, including shared branches.
 // Navigation, the tree itself and the entire text work without JavaScript.
 function follow(id){
   const {byKey}=entries[id],board=$('.pf-tree'),nodes=$$('.pf-node');
   const controller=new AbortController(),opts={signal:controller.signal};
   let current;
   function trace(key){
     if(current===key)return;
     current=key;
     const lit=new Set();
     for(const direction of ['needs','uses']){
       const visited=new Set();
       const visit=k=>{
         if(!k||visited.has(k))return;
         visited.add(k);lit.add(k);
         byKey.get(k)[direction].forEach(visit)
       };
       visit(key)
     }
     for(const a of nodes){
       a.classList.toggle('pf-hit',!!key&&a.dataset.proof===key);
       a.closest('li').classList.toggle('pf-lit',lit.has(a.dataset.proof))
     }
     board.classList.toggle('pf-tracing',!!key)
   }
   const target=e=>e.target.closest('.pf-card')?.querySelector('.pf-node').dataset.proof;
   board.addEventListener('pointerover',e=>{if(e.pointerType!=='touch')trace(target(e))},opts);
   board.addEventListener('pointerleave',()=>trace(board.querySelector('.pf-card:has(:focus-visible) .pf-node')?.dataset.proof),opts);
   board.addEventListener('focusin',e=>trace(target(e)),opts);
   board.addEventListener('focusout',()=>trace(),opts);
   return ()=>controller.abort()
 }
 return {entries,add,render,follow}
})();
