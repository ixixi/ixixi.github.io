'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const ic=name=>'<svg class="icon" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const num=i=>String(i).padStart(2,'0');
const buildPapers=()=>records.map((r,i)=>{
 const root='https://github.com/ixixi/'+r.repo;
 const [title,q,why,result,math,value]=notes[r.id],f=formalization[r.id];
 const proof=r.lean.startsWith('https://')?r.lean:root+'/blob/main/'+r.lean;
 return {...r,n:num(i+1),root,title:title[lang],q:q[lang],why:why[lang],result:result[lang],math:lang?math:math.replace('　or　','　または　'),full:titles[r.id],
   url:r.doi?'https://zenodo.org/records/'+r.doi:root,source:root+'/blob/main/'+r.pdf,
   proof,decl:f.key,statement:(f.file?root+'/blob/main/'+f.file:proof)+'#L'+f.line,
   scope:f.scope[lang],value:value[lang],
   dateStr:new Date(r.date+'T12:00:00Z').toLocaleDateString(tr('en-GB','ja-JP'),{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'}),
   keywords:[f.key,...f.scope,...notes[r.id].flat(),...readingTerms[r.id],...readingTerms[r.id].map(k=>lexicon[k][0]),...groups[r.group].slice(0,2),titles[r.id],...(comparisons[r.id]?.context||[]),...ResearchAtlas.names[r.id],r.repo,r.id,r.doi,r.doi?'10.5281/zenodo.'+r.doi:'GitHub',groups[r.group][lang]].join(' ').toLowerCase()}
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
 joint:['Supplement on logarithmic tests','https://github.com/ixixi/simultaneous-flattening-approximation/blob/main/paper/supplement.pdf'],
 fields:['Supplement on quadratic extensions','https://github.com/ixixi/quadratic-multiplication-rank/blob/main/paper/supplement.pdf'],
 circuits:['Supplement on bit routing','https://github.com/ixixi/mcc-theory/blob/main/routing/main.pdf']
};
