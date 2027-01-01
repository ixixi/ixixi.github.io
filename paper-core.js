'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const ic=name=>'<svg class="icon" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const num=i=>String(i).padStart(2,'0');
const publicationDate=date=>new Date(date+'T12:00:00Z').toLocaleDateString(tr('en-GB','ja-JP'),{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'});
const buildPapers=()=>records.map((r,i)=>{
 const root='https://github.com/ixixi/'+r.repo,editions=publicationLinks(r);
 const [title,q,why,result,math,value]=notes[r.id],f=formalization[r.id];
 const proof=r.lean.startsWith('https://')?r.lean:root+'/blob/'+r.revision+'/'+r.lean;
 return {...r,editions,n:num(i+1),root,title:title[lang],q:q[lang],why:why[lang],result:result[lang],math:lang?math:math.replace('　or　','　または　'),full:titles[r.id],
   url:r.doi?'https://zenodo.org/records/'+r.doi:root,source:root+'/blob/'+r.revision+'/'+r.pdf,
   proof,decl:f.key,statement:(f.file?root+'/blob/'+r.revision+'/'+f.file:proof)+'#L'+f.line,
   scope:f.scope[lang],value:value[lang],
   dateStr:publicationDate(r.date),revisedStr:r.revised?publicationDate(r.revised):'',
   keywords:[...Object.keys(editions),...Object.values(publicationIds[r.id]),f.key,...f.scope,...notes[r.id].flat(),...readingTerms[r.id],...readingTerms[r.id].map(k=>lexicon[k][0]),...groups[r.group].slice(0,2),titles[r.id],...(comparisons[r.id]?.context||[]),...ResearchAtlas.names[r.id],r.repo,r.id,r.doi,r.doi?'10.5281/zenodo.'+r.doi:'GitHub',groups[r.group][lang]].join(' ').toLowerCase()}
});
let papers=[];
const paperUrl=id=>'/papers/'+id+'/?lang='+tr('en','ja');
const get=id=>papers.find(p=>p.id===id);
const linked=id=>bridges.map(([a,b,en],i)=>[a,b,tr(en,connectionsJA[i])]).filter(([a,b])=>a===id||b===id).map(([a,b,reason])=>[get(a===id?b:a),reason]);
const tag=p=>'<span class="tag" style="--dot:'+groups[p.group][2]+'">'+groups[p.group][lang]+'</span>';
const anchor=p=>paperUrl(p.id);
const bib=p=>!p.doi?'@misc{Odagiri2026'+p.id+',\n  author = {Odagiri, Yuri},\n  title = {{'+p.full+'}},\n  year = {2026},\n  note = {Preprint},\n  url = {'+p.root+'}\n}':'@misc{Odagiri2026'+p.id+',\n  author = {Odagiri, Yuri},\n  title = {{'+p.full+'}},\n  year = {2026},\n  publisher = {Zenodo},\n  note = {Preprint},\n  doi = {10.5281/zenodo.'+p.doi+'},\n  url = {https://doi.org/10.5281/zenodo.'+p.doi+'}\n}';
const links=p=>'<a class="resource" href="'+p.source+'" target="_blank" rel="noopener">PDF '+ic('out')+'</a><a class="resource" href="'+p.statement+'" target="_blank" rel="noopener">Lean 4 '+ic('out')+'</a>';
const more={
 floors:['Watch the animated proof','https://ixixi.github.io/rational-floor-certificates/en/one-step/'],
 cycles:['Bo Ning’s original questions · §6','https://arxiv.org/pdf/2608.11132#page=14'],
 joint:['Supplement on logarithmic tests','https://github.com/ixixi/simultaneous-flattening-approximation/blob/8dce1acab9a455847afd8ee81f9fe86d419912d6/paper/supplement.pdf'],
 fields:['Supplement on quadratic extensions','https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/paper/supplement.pdf'],
};

function publicationLinks(r){
 const {hex,pal,rg}=publicationIds[r.id];
 const urls={};
 if(hex)urls.Hexagon='https://hexagonmath.org/abs/'+hex;
 if(pal)urls.Palomar='https://palomar-registry.org/entry.html?id='+pal;
 if(r.doi)urls.Zenodo='https://zenodo.org/records/'+r.doi;
 if(rg)urls.ResearchGate='https://www.researchgate.net/publication/'+rg;
 return urls
}
const editionLinks=(p,render)=>Object.entries(p.editions).map(([name,url])=>render(url.replaceAll('&','&amp;'),name)).join('');
const verifiedLabel=p=>p.id==='floors'?tr('Lean 4 · Three standard axioms for the one-step proof','Lean 4 · 一段階証明は標準3公理のみ'):tr('Lean 4 · Only the three standard axioms','Lean 4 · 標準3公理のみ');
const axiomScope=p=>'<div class="axiom-note"><strong>'+tr('Lean 4 · Standard axioms only','Lean 4 · 標準3公理のみ')+'</strong><p>'+
 mathText(p.id==='floors'?tr('This applies to the one-step proof for $7/5$. Other certificates use native evaluation.','この表示の対象は $7/5$ の一段階証明です。ほかの証明書ではネイティブ評価も使います。'):tr('The linked theorem depends on at most these three axioms.','リンク先の定理の証明が依存する公理は、次の3つの範囲内です。'))+
 '</p><div class="axiom-keys"><code>propext</code><code>Classical.choice</code><code>Quot.sound</code></div><p>'+
 tr('Import the linked module and run <code>#print axioms</code> with the fully qualified declaration name to inspect transitive dependencies. Mathematical hypotheses remain part of the statement.','リンク先のモジュールを読み込み、<code>#print axioms</code> に名前空間を含む宣言名を渡すと、間接的な依存も含めて公理を確認できます。定理の仮定は命題の中に残ります。')+'</p></div>';
