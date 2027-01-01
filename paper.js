'use strict';
// Both editions are rendered at build time. The first mount only adds
// interactions to the selected HTML. An explicit language change re-renders it.
const PaperPage=(()=>{
 let stopDiagram=()=>{};
 const home=(section='')=>'/?lang='+tr('en','ja')+section;
 const outside=(url,label,cls='')=>'<a class="'+cls+'" href="'+url+'" target="_blank" rel="noopener">'+label+ic('out')+'</a>';
 const doi=p=>'10.5281/zenodo.'+p.doi;
 const threeD=['hilbert','tt','returns','error','cycles','nodes','pisot'];
 function contribution(p){
   const c=contributions[p.id],entry=Proofs.entries[p.id],step=entry.byKey.get(c.step);
   const source=p.root+entry.steps[0].path.split('#')[0];
   const ref=(line,label)=>outside(source+'#L'+line,label);
   const rows=[
     ['novelty',tr('What’s new in the main result','主張の新規性'),c.novelty,
       ref(c.lines[0],tr('Statement in the paper','主張を原文で読む'))+
       (c.companion?ref(c.lines[1],c.companion[lang]):'')],
     ['interest',tr('Why the result matters','結論の見どころ'),c.interest,
       ref(c.lines.at(-1),tr('See the details in the paper','原文で詳しく読む'))],
     ['proof-idea',tr('The key idea in the proof','証明の着眼点'),c.technique,
       '<a href="#'+step.anchor+'">'+tr('Proof','証明を読む')+' · '+mathText(step.title[lang])+ic('down')+'</a>']
   ];
   return '<section id="contributions" aria-labelledby="contrib-title">'+
     '<div class="contrib-intro"><h2 id="contrib-title">'+tr('What this paper contributes','論文の貢献')+'</h2>'+
     '<p>'+tr('The account of novelty follows the paper’s own discussion of prior work and the scope of its results.','主張の新規性は、論文中の先行研究との比較や、本文で示された結果の範囲に沿ってまとめています。')+'</p></div>'+
     rows.map(([id,title,body,links])=>
       '<section id="'+id+'" class="contrib-row"><h3>'+title+'</h3><div><p>'+mathText(body[lang])+'</p>'+
       '<div class="contrib-links">'+links+'</div></div></section>').join('')+'</section>'
 }
 function method(p){
   const m=methods[p.id],reference=p.root+'/blob/'+(m.revision||'main')+'/'+m.source;
   const badges=editionLinks(p,outside)||outside(p.root,tr('GitHub preprint','GitHub 公開稿'));
   const info=t=>mathText(t[lang]).replace('native_decide','<code>native_decide</code>').replace('gap_three_break','<code>gap_three_break</code>');
   const policy=p.id==='hst'?tr('Version s06 has not been peer reviewed.','s06 版は査読前の原稿です。'):tr('I have no plans to submit this preprint to a journal.','この論文を自分から学術誌に投稿する予定はありません。');
   const note=tr('The scope below follows the linked Lean 4 sources and proof notes. External assumptions distinguish mathematical hypotheses from imported proofs.','形式化の範囲は、公開されているLean 4の宣言と対応資料に基づきます。外部仮定の欄では、仮定として置いた命題と、ライブラリから読み込む証明を区別します。');
   return '<section class="method" id="methodology" aria-labelledby="methodTitle"><div class="section-intro"><h2 id="methodTitle">'+tr('Research methodology','研究方法と検証範囲')+'</h2><p>'+note+'</p></div>'+
    '<div class="method-grid">'+
    '<section id="publication"><h3>'+tr('Publication status','公開状況')+'</h3><p>'+(p.doi?tr('Preprint archived on Zenodo on '+p.dateStr+'. ',p.dateStr+'にZenodoで公開したプレプリントです。'):tr('Preprint available on GitHub, dated '+p.dateStr+'. ',p.dateStr+'付のプレプリントをGitHubで公開しています。'))+(p.revised?tr('The PDF and proofs refer to the revision of '+p.revisedStr+'. ','論文 PDF と証明は'+p.revisedStr+'改訂版です。'):'')+policy+'</p><div class="method-links">'+badges+'</div></section>'+
    '<section id="formal"><h3>'+tr('Formal verification','主要定理の形式化範囲')+'</h3><p>'+info(m.formal)+'</p>'+axiomScope(p)+'<div class="method-links">'+outside(p.statement,'Lean 4 <code>'+p.decl+'</code>')+outside(reference,tr('Proof notes','形式化の資料'))+'</div></section>'+
    '<section id="assumptions"><h3>'+tr('External assumptions','外部仮定と依存関係')+'</h3><p>'+info(m.external)+'</p><div class="method-links">'+outside(m.extra||reference,tr('Check dependencies','依存関係を確認'))+'</div></section>'+
    '</div></section>'
 }
 function header(p){
   const links='<div class="paper-resources"><a class="paper-pdf" href="/learn/'+p.id+'/" hreflang="ja">'+tr('Introduction (日本語)','入門解説を読む')+ic('right')+'</a>'+outside(p.source,tr('Read PDF','論文PDF'),'paper-pdf')+outside(p.statement,tr('Lean 4 statement','Lean 4 の宣言'))+outside(p.root,'GitHub')+'</div><div class="paper-resources paper-editions">'+editionLinks(p,outside)+
      '<button id="cite">BibTeX '+ic('copy')+'</button><button id="share">'+tr('Copy link','リンクをコピー')+' '+ic('link')+'</button><span id="notice" role="status"></span></div>';
   return '<div class="paper-mast"><div class="paper-wrap">'+
     '<div class="paper-meta"><a href="'+home('#papers')+'">'+ic('left')+tr('All papers','論文一覧')+'</a>'+tag(p)+'<span>'+tr('Preprint','プレプリント')+'</span><a class="verified" href="#formal">'+verifiedLabel(p)+ic('down')+'</a></div>'+
     '<h1 id="paperTitle">'+tr(p.full,p.title)+'</h1>'+tr('','<p lang="en" class="original">'+p.full+'</p>')+
     '<div class="paper-by"><span>Yuri Odagiri</span><time datetime="'+p.date+'">'+p.dateStr+'</time>'+(p.doi?outside('https://doi.org/'+doi(p),doi(p)):outside(p.url,tr('GitHub preprint','GitHub公開稿')))+'</div>'+links+
    '</div></div>'
 }
 function contents(p){
   const views=[['overview','Overview','概要'],['result','Main results','主な結果'],['contributions','Contributions','論文の貢献'],['illustration','Interactive figure','図解と具体例'],['proof','Proof structure','証明の構造'],['methodology','Research methodology','研究方法と検証範囲'],['related','Related papers','関連論文']];
   const film=lessons.findIndex(m=>m.id===p.id);
   const model=threeD.includes(p.id);
   return '<div class="paper-toc"><div class="paper-wrap" role="navigation" aria-label="'+tr('In this paper','ページ内の目次')+'">'+
       views.map(([key,en,ja])=>'<a href="#'+key+'">'+tr(en,ja)+'</a>').join('')+
       (film>=0?'<a class="jump-guide" href="'+home('&amp;guide='+p.id+'#figures')+'">'+ic('play')+tr('Visual guide','動画で読む')+'</a>':'')+
       (model?'<a class="jump-model" href="'+home('&amp;view='+p.id)+'">'+ic('rotate')+tr('3D view','立体図')+'</a>':'')+
     '</div></div>'
 }
 function render(p){
   const id=p.id,tt=id==='tt',film=lessons.findIndex(m=>m.id===id),pair=linked(id);
   const result='<section id="result"><h2>'+tr('Main results','主な結果')+'</h2><p>'+prose(p.result)+'</p>'+paperFormula(id)+
     '<div class="result-links"><a class="method-link" href="#contributions">'+tr('Contributions','論文の貢献')+ic('down')+'</a>'+
     '<a class="method-link" href="#proof">'+tr('Proof structure','証明の構造')+ic('down')+'</a>'+
     '<a class="method-link" href="#methodology">'+tr('Verification and assumptions','形式化の範囲・仮定')+ic('down')+'</a></div></section>';
   const setting='<section id="overview"><h2>'+tr('The setting','前提と定義')+'</h2>'+
       (tt?'<p>'+mathText(tr('A tensor train represents a multidimensional array by a chain of matrices. The order of the axes determines which indices lie on opposite sides of each cut. The matrix rank at that cut controls how large the intermediate dimension must be.','テンソルトレインは、多次元配列の各成分を行列の積で表す形式です。軸の順序が決まると、各切れ目でどの添字が左右に分かれるかが決まり、対応する行列のランクが必要な中間次元を決めます。'))+'</p><a class="walk-link" href="#train">'+tr('Build the representation from six binary indices','6個の二値添字から表現を組み立てる')+ic('down')+'</a>':
       '<p>'+prose(p.why)+'</p><p>'+mathText(comparisons[id].context[lang])+'</p>')+glossary(id)+
       '<h2>'+tr('Why this matters','研究の背景')+'</h2><p>'+prose(p.value)+'</p></section>';
   const poster=film<0?'':'<a class="film" href="'+home('&amp;guide='+id+'#figures')+'"><canvas width="360" height="224" aria-hidden="true"></canvas><div><span>'+ic('play')+tr('Visual guide · 12 scenes','図で読む · 全12場面')+'</span><strong>'+lessons[film].title[lang]+'</strong></div>'+ic('right')+'</a>';
   const argument=film<0?'':'<div class="argument">'+reasoning(film)+'</div>';
   const figure='<section id="illustration" class="figure-panel"><div id="demo" class="inquiry"></div>'+
     (tt?'<div id="train"><h2>'+tr('How a tensor train represents an array','テンソルトレインは配列をどう表すか')+'</h2><div class="reader-study"></div>'+trainNote()+'</div>':'')+poster+'</section>';
   const supplement=more[id]?outside(more[id][1],tr(more[id][0],supplementJA[id]),'supplement'):'';
   const related='<section id="related"><div class="section-intro"><h2>'+tr('Related papers','関連論文')+'</h2><a class="text-link" href="'+home('#atlas')+'">'+tr('Research map','研究マップ')+ic('right')+'</a></div><div class="related">'+pair.map(([x,n])=>'<a href="'+anchor(x)+'"><div>'+tag(x)+'<h3>'+x.title+'</h3><p>'+prose(n)+'</p></div>'+ic('right')+'</a>').join('')+'</div></section>';
   return header(p)+contents(p)+'<div class="paper-wrap paper-body">'+
     '<p class="question">'+prose(p.q)+'</p>'+
     '<div class="paper-columns">'+setting+result+'</div>'+Proofs.highlights(id)+contribution(p)+figure+
     argument+supplement+Proofs.render(p)+method(p)+related+'</div>'
 }
 function enhance(p,state,figureState){
   const film=lessons.findIndex(m=>m.id===p.id);
   if(film!==-1){
     const ctx=$('.film canvas').getContext('2d');
     ctx.setTransform(.5,0,0,.5,0,0);
     MathInk.frame(ctx,()=>drawLesson(ctx,film,[2.77,2.7,1.48,2.6,2.9,2.12][film],lang))
   }
   if(p.id==='tt')TensorStudy.mount($('.reader-study'),state);
   stopDiagram=Figures.mount($('#demo'),p.id,figureState);
   $('#cite').onclick=()=>copy(bib(p),tr('BibTeX copied','BibTeXをコピーしました'));
   $('#share').onclick=()=>copy(new URL(anchor(p)+location.hash,location.href).href,tr('Link copied','リンクをコピーしました'))
 }
 async function copy(value,msg){
   const host=$('#notice');
   try{await navigator.clipboard.writeText(value);host.textContent=msg}
   catch{
     host.innerHTML='<label>'+tr('Select and copy','選択してコピー')+'<textarea readonly></textarea></label>';
     const el=host.querySelector('textarea');el.value=value;el.select()
   }
 }
 function mount(){
    const reader=$('#reader'),id=reader.dataset.paper;
    const ids=['overview','result','contributions','novelty','interest','proof-idea','illustration','train','proof',...Proofs.entries[id].steps.map(s=>s.anchor),'methodology','publication','formal','assumptions','related'];
    let detachProof=()=>{};
    function renderPage(first=false){
      languageUI();papers=buildPapers();
      const p=get(id);
      const state=$('.reader-study')?.study,terms=!!$('.terms[open]');
      const figureState=$('#demo')?.figureState;
      const canvas=$('.film canvas');
      if(canvas&&!first)MathInk.release(canvas.getContext('2d'));
      detachProof();stopDiagram();
      if(!first||reader.dataset.rendered!==tr('en','ja')||!$('#paperTitle')){
        reader.innerHTML=render(p);
        reader.dataset.rendered=tr('en','ja')
      }
      $('.brand').href=home();
      enhance(p,state,figureState);
      $('.terms').open=terms;
      detachProof=Proofs.follow(id);
    }
    renderPage(true);
    // The contents can wrap differently in English and Japanese.
    const topBar=$('.paper-toc');
    const syncOffset=()=>document.documentElement.style.setProperty('--toc-offset',Math.ceil($('.paper-toc').getBoundingClientRect().height)+14+'px');
    const trackBar=new ResizeObserver(syncOffset);
    trackBar.observe(topBar);
    syncOffset();
    $$('[data-lang]').forEach(btn=>btn.onclick=()=>{
      if(btn.dataset.lang===tr('en','ja'))return;
      const sections=ids.map(key=>$('#'+key)).filter(Boolean);
      const active=sections.filter(s=>s.getBoundingClientRect().top<185&&s.getBoundingClientRect().bottom>100).at(-1);
      const prev=active?.getBoundingClientRect().top;
      trackBar.disconnect();
      saveLanguage(btn.dataset.lang);renderPage();
      trackBar.observe($('.paper-toc'));syncOffset();
      if(active)window.scrollBy({top:$('#'+active.id).getBoundingClientRect().top-prev,behavior:'instant'})
    });
    // The full diagrams are mounted before following section links.
    const fragment=location.hash.slice(1);
    if(ids.includes(fragment)&&$('#'+fragment)&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
       document.fonts.ready.then(()=>{if(location.hash==='#'+fragment)$('#'+fragment).scrollIntoView({block:'start',behavior:'instant'})})
    }
    window.addEventListener('pagehide',()=>stopDiagram())
 }
 return {render,mount}
})();
