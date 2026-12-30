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
   function branch(keys,root=false,options=[]){
     return '<ul class="pf-branch '+(root?'pf-roots ':'')+'pf-n'+keys.length+'">'+keys.map(k=>{
       const s=byKey.get(k),again=seen.has(k);
       seen.add(k);
       const children=again?[]:s.needs;
       return '<li><div class="pf-limb">'+(options.length?'<span class="pf-choice">'+(options.includes(k)?tr('Alternative proof ','別証明 ')+String.fromCharCode(65+options.indexOf(k)):tr('Shared premise','共通の前提'))+'</span>':'')+'<div class="pf-card"><a class="pf-node'+(again?' pf-ref':'')+'" data-proof="'+k+'" href="#'+s.anchor+'">'+
        number(s)+'<span class="pf-claim">'+mathText(s.statement[lang])+'</span></a>'+sources(p,s,true)+'</div>'+
        (children.length?branch(children,false,s.alternatives):'')+'</div></li>'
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
     links(s.needs.filter(k=>!s.alternatives?.includes(k)),tr('Uses','この節の前提'))+links(s.alternatives||[],tr('Any one proof suffices','いずれか一つで十分'))+links(s.uses,tr('Used in','この節を使う議論'))+
     '<a href="#proof" class="pf-back">'+ic('down')+tr('Back to proof tree','構造木に戻る')+'</a></div>'
 }
function highlight(id,rows,alternatives={}){
   const entry=entries[id];
   entry.results=rows.map(([key,ja,en,jpText,enText,tex])=>{
     const step=entry.byKey.get(key);
     if(!step||![ja,en,jpText,enText].every(Boolean))throw Error('Incomplete result for '+id+' '+key);
     return {step,title:[ja,en],text:[jpText,enText],tex}
   });
   for(const [key,choices] of Object.entries(alternatives)){
     const step=entry.byKey.get(key);
     if(!choices.every(k=>step.needs.includes(k)))throw Error('Unknown proof route for '+id);
     step.alternatives=choices
   }
 }
 function highlights(id){
   const {results}=entries[id];
   if(!results?.length)return '';
   const one=results.length===1;
   return '<section class="pf-results'+(one?' pf-one':'')+'" aria-labelledby="also-title"><h2 id="also-title">'+tr('Further results','論文で示したその他の結果')+'</h2><div>'+
    results.map(({step,title,text,tex})=>'<article><h3>'+mathText(title[lang])+'</h3><p>'+mathText(text[lang])+'</p>'+
      (tex?display(tex):'')+'<a href="#'+step.anchor+'">'+tr('Read the proof','証明を読む')+' · '+num(step.index)+ic('down')+'</a></article>').join('')+'</div></section>'
 }
 function routes({byKey}){
   const link=(key,label)=>'<a href="#proof-'+key+'">'+num(byKey.get(String(key)).index)+' · '+label+ic('down')+'</a>';
   const path=(title,summary,links)=>'<article><h3>'+title+'</h3><p>'+mathText(summary)+'</p><div>'+links+'</div></article>';
   return '<section class="pf-routes"><h3>'+tr('Two proofs of the power-sum lemma','べき和の補題を証明する二つの方法')+'</h3><p>'+
     mathText(tr('Fix the first $p$ coefficients and allow the rest to vary. Why does the geometric generic fiber stay integral even after every common power substitution? For consecutive exponents, either route below proves the crucial lemma for $p<r$.','先頭 $p$ 個の係数を固定し、残りを動かします。全変数を同じべきに置き換えても、幾何学的一般ファイバーが整に保たれるのはなぜか。連続指数の場合、$p<r$ で必要なこの補題を、次のどちらの経路でも証明できます。'))+'</p><div class="pf-paths">'+
     path(tr('Algebra · Specialization','代数的証明　特殊化と不変性'),tr('Let roots collide while preserving the independence of the fixed coefficients. The resulting symmetries force algebraic elements to descend.','固定した係数の独立性を保ちながら、根を衝突させます。そこで生じる対称性を使い、代数的な元が先頭係数体に属することを示します。'),link(21,tr('Start with the integral element','整な元から始める'))+link(24,tr('Descent','係数体への降下'))) +
     path(tr('Geometry · Monodromy','幾何的証明　モノドロミー'),tr('Move around the collision locus. Loops transport an entire ordered list of lifts, yielding a connected cover or, directly, equality of embeddings on the algebraic part.','根の衝突を避けて、その周りを一周します。順序付きの持ち上げを一斉に移して被覆の連結性を示すか、埋め込みの作用を直接比較します。'),link(25,tr('Construct the cover','被覆を構成する'))+link(29,tr('Connectedness','連結性'))+link(30,tr('Embeddings','埋め込み'))) +
     '</div><p>'+mathText(tr('The routes meet at the consecutive threshold. For gaps in the exponents, a separate differential argument replaces the coefficient change.','両経路は連続べきの閾値で合流します。指数に飛びがある場合には、係数変換に代わる微分の議論が必要です。'))+'</p><div>'+link(31,tr('Consecutive powers','連続べき'))+link(32,tr('Arbitrary exponents','一般の指数列'))+'</div>'+
     '<h3>'+tr('Two proofs of the generic product','一般ガロア群の直積にも二つの証明')+'</h3><p>'+mathText(tr('The target is a swap in just one copy, leaving all other roots fixed. One proof specializes on the diagonal. The other separates branch points and uses a loop about just one of them.','目標は、他の全ての根を固定し、一つのコピーの二根だけを入れ替えることです。対角上に特殊化する方法と、各コピーの分岐点を分離して一つだけを回る方法があります。'))+'</p><div>'+
     link(34,tr('Root diagonal','根の対角'))+link(36,tr('Branch points','分岐点'))+link(38,tr('Specialization','直積の特殊化'))+'</div></section>'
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
   '<p>'+mathText(entry.lead[lang])+'</p></div>'+(p.id==='hilbert'?routes(entry):'')+tree(p,entry)+'<div class="pf-steps">'+article+'</div></section>'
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
 return {entries,add,render,follow,highlight,highlights}
})();
