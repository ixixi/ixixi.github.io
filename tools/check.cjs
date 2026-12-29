const fs=require("fs"),assert=require('assert'),vm=require("vm")
const path=require('node:path');
process.chdir(path.join(__dirname, '..'));
const src=f=>fs.readFileSync(f,"utf8");
// A stale HTML document must refresh only once, keeping shared state.
let redirected;
const stale=vm.createContext({
  URL,document:{querySelector:()=>null},languageUI(){},
  location:{href:'https://ixixi.github.io/?lang=ja&guide=returns&step=3#figures',replace:u=>redirected=u}
});
vm.runInContext(src('paper-core.js')+'\n'+src('app.js'),stale);
assert.equal(redirected,'https://ixixi.github.io/?lang=ja&guide=returns&step=3&edition=20#figures');
const linkContext=vm.createContext({URL,tr:(en,ja)=>ja,location:new URL(redirected)});
vm.runInContext(src('player.js'),linkContext);
assert.equal(linkContext.lessonUrl('returns',6,'0.34'),'https://ixixi.github.io/?lang=ja&guide=returns&scene=6&epsilon=0.34#figures');
assert.equal(linkContext.lessonUrl('tt',3,'0.34'),'https://ixixi.github.io/?lang=ja&guide=tt&scene=3#figures');
const prep=src("paper-core.js")+"\npapers=buildPapers();";
const context=vm.createContext({console,assert,readTemplate:()=>src('tools/list.tpl'),window:{},document:{compatMode:'CSS1Compat',querySelector:()=>({})},write:(path,str)=>fs.writeFileSync(path,str)});
vm.runInContext(['math/temml.min.js','typeset.js','ink.js','tensor.js','atlas.js','comparisons.js','scope.js','returns.js','locale.js','catalog.js','notebook.js','translations.js','terms.js','trails.js','illustrations.js','examples.js','studio.js','forms.js','gallery.js','results.js','methodology.js','lessons.js','projection.js','sequence.js'].map(src).join('\n')+'\n'+prep,context);
vm.runInContext(`
assert.equal(new Set(papers.map(p=>p.doi)).size,26)
assert.equal(new Set(papers.map(p=>p.id)).size,papers.length);
assert.equal(new Set(bridges.map(([a,b])=>[a,b].sort().join('/'))).size,bridges.length);
assert.deepStrictEqual(trails.flatMap(([,,steps])=>steps.map(([id])=>id)).sort(),papers.map(p=>p.id).sort());
for(let [,,steps] of trails) for(let i=1;i<steps.length;i++) {
 assert(linked(steps[i-1][0]).some(([p])=>p.id===steps[i][0]),steps[i][0]);
}
const seen = new Set([papers[0].id]);
for(const id of seen)for(const [p] of linked(id))seen.add(p.id);
assert.equal(seen.size,papers.length,'All papers must be reachable from the first paper.');
assert.equal(Object.keys(lexicon).length,Object.keys(vocabulary).length);
assert.equal(bridges.length,connectionsJA.length);
assert(lessons.every(m=>get(m.id)&&m.cues.every(row=>row.length===4)&&m.steps.length===12&&m.steps.every(s=>roles[s.kind]&&s.body.length===2)));
assert.equal(lessons.length,6);
for(const m of lessons){
 assert.equal(new Set(m.steps.map(v=>v.art)).size,12);
 for(const s of m.steps) {
  assert(formula(s.tex,true).includes('<math'));
  s.body.forEach(mathText)
 }
 m.equations.forEach(mathBlock);
 assert(m.essay.derivation.length && m.essay.first.length===2);
 m.essay.derivation.forEach(mathBlock);
 [...m.essay.first,...m.essay.next,...m.essay.last].forEach(mathText);
 [...m.setup,...m.key,...m.result,...m.detail].forEach(mathText)
}
for(const p of papers){
 assert(paperFormula(p.id).includes('<math'));
 assert(figureMeaning(p.id));
 [...notes[p.id].filter(Array.isArray).flat(),...formalization[p.id].scope].forEach(prose);
}
for(const [title,detail,links] of trails){
 detail.forEach(prose);
 links.forEach(([id,j,e])=>[j,e].forEach(prose))
}

assert.deepEqual([45,40,34,33,24,22,16,2].map(h=>ReturnModel.first(h).q),[1,2,4,45,72,81,567,6561]);
assert.equal(ReturnModel.at(9).row[3].n,256n*9n);
assert(Math.abs(ReturnModel.phase(ReturnModel.vStar)-ReturnModel.kappa)<1e-9);
for(let p of papers){
 assert(p.statement.startsWith('https://github.com/ixixi/')&&p.statement.includes('/blob/main/')&&/[.]lean#L[1-9][0-9]*$/.test(p.statement),p.statement);
 assert(p.decl&&p.scope&&notes[p.id][5].length===2);
}
for(let m of lessons)for(let field of ['tab','title','setup','key','result'])assert(m[field].every(Boolean)&&m[field].length===2);
for(const [a,b] of Studio.bases){
 assert(Math.abs((a*a/b)/(a/b)**2-b)<1e-10);
 for(let q=1;q<=a*a;q++){
   const r=ReturnModel.at(q,a,b);
   assert.equal(r.row[0].n===0n&&r.row[1].n===0n,q===a*a);
   assert(r.error>0&&r.error<=.5);
 }
}
for(let h=2;h<=45;h++){
 const q=ReturnModel.first(h).q;
 assert(ReturnModel.maxima[q-1]<=h/100);
 assert(ReturnModel.maxima.slice(0,q-1).every(x=>x>h/100));
}
// Every two pairs of distinct axes are both split by at least one cut.
assert(cuts64.length===64&&cuts64.every(row=>row.length===15));
const masks=cuts64.map(r=>r.reduce((v,b)=>2*v+b,0));
const splits=new Set();
for(let i=0;i<64;i++)for(let j=0;j<i;j++)splits.add(masks[i]^masks[j]);
for(let a of splits)for(let b of splits)assert(a&b);
assert.deepStrictEqual([9,18,27,36,45].map(q=>ReturnModel.at(q).error.toFixed(4)),['0.3512','0.4444','0.3333','0.4047','0.2442']);
for(lang of [0,1])for(let i=0;i<lessons.length;i++)assert(!/undefined|NaN/.test(reasoning(i)));

const subjects=papers.map(p=>p.id).sort();
assert.deepStrictEqual(Object.keys(ResearchAtlas.names).sort(),subjects);
assert.deepStrictEqual(Object.keys(comparisons).concat('tt').sort(),subjects);
for(let w of [290,690,1150]){
 const {cols,ids}=ResearchAtlas.positions(w);
 assert.equal(ids.length%cols,0);
 assert.deepStrictEqual(ids.filter(id=>id!=='.').sort(),subjects);
 for(let [a,b] of bridges)assert(!ResearchAtlas.edge(ids.indexOf(a),ids.indexOf(b),200,105,cols).includes('NaN'))
}
for(let i=0;i<2;i++){
 lang=i;
 const labels=Object.values(ResearchAtlas.names).map(o=>o[i]);
 assert.equal(new Set(labels).size,26);
 assert(labels.every(s=>s.length>4&&!/^\\d+$/.test(s)));
 assert(TensorStudy.structure().includes('class="tt-bits"'));
 for(let m=0;m<8;m++){
   const ijk=[m>>2,m>>1&1,m&1];
   const product=TensorStudy.product(...ijk);
   assert.equal(product.value,TensorStudy.rule(...ijk));
   assert(TensorStudy.entryDisplay(...ijk).includes('<math'))
 }
 TensorStudy.words.forEach((word,t)=>{
   const {profile,width,slots}=TensorStudy.costs(word);
   assert.equal(width,[8,4,2][t]);
   assert.equal(slots,[168,48,24][t]);
   for(let k=1;k<6;k++){
     let {values,distinct}=TensorStudy.slice(word,k);
     assert.equal(values.flat().length,64);
     assert.equal(values.flat().filter(Boolean).length,8);
     assert.equal(distinct.length,profile[k-1]);
     const {axis,view}=TensorStudy.compare(t,k);
     assert(view.includes('<math')&&axis.includes('<math'));
     assert(!/undefined|NaN/.test(view+axis))
   }
 })
}
console.log('26 named nodes, three layouts, 8 tensor entries and 15 flattenings checked in both languages');
let tests=0; const digits=s=>!/(NaN|undefined|Infinity)/.test(s);
for(lang of [0,1]){
 papers=buildPapers();
 for(let p of papers){
 let host={vals:[], set innerHTML(v){
   this.vals=Array.from(v.matchAll(/min="(.*?)" max="(.*?)" step="(.*?)" value="(.*?)"/g),m=>({min:+m[1],max:+m[2],step:+m[3],value:+m[4],nextElementSibling:{}}))
   assert(digits(v),p.id+' head')
 },querySelectorAll(){return this.vals},querySelector(q){return q==='.readout'?this.result:this.fig},fig:{},result:{}};
 if(p.id!=='tt'){
 const spec=comparisons[p.id];
 for(let key of ['context','reading','lesson','title'])assert(digits(mathText(spec[key][lang])));
 rangeSample(host,p.id);
 for(const ref of spec.values){
   assert.equal(ref.length,host.vals.length);
   host.vals.forEach(({min,max,step},i)=> {
     assert(ref[i]>=min&&ref[i]<=max,p.id);
     const n=(ref[i]-min)/step;assert(Math.abs(n-Math.round(n))<1e-6)
   })
 }
 assert(host.oninput,p.id);
 assert(figuresJA[p.id].length===host.vals.length+2);
 assert(lang||/[一-龯]/.test(host.result.innerHTML),p.id);
 assert(lang||!/[A-Za-z]{6,}/.test(host.result.innerHTML.replace(/<annotation[^>]*>.*?<\\/annotation>/g,'').replace(/<[^>]+>/g,'')),p.id);
 for(let inp of host.vals)for(let i=inp.min;i<=inp.max+.0001;i+=inp.step){inp.value=Number(i.toFixed(5));host.oninput();tests++;
 if(p.id==='tests' && (i===64||i===65)) {
   assert(host.result.innerHTML.includes(i===64?tr('15 tests · exact','15回が最小'):tr('16–33 tests','16–33回')));
   assert(host.fig.innerHTML.includes(i===64?'9,223,372,036,854,775,807':'18,446,744,073,709,551,615'));
 }
 assert(digits(host.fig.innerHTML+host.result.innerHTML),p.id)}
 }
 assert(linked(p.id).length>0,p.id);
 for(let [other,reason] of linked(p.id))assert(other&&reason);
 assert(readingTerms[p.id].length>0&&digits(glossary(p.id)),p.id);
 assert.equal(p.title.includes('undefined'),false);

}
}
const verify=(...p)=>{for(let f of p)if(typeof f==='number')assert(Number.isFinite(f))};
const mathLabels=new Set();MathInk.place=(c,val)=>{if(MathInk.markup(val))mathLabels.add(String(val));return true};
const gradient={addColorStop:verify};
const c=new Proxy({createRadialGradient:()=>gradient,createLinearGradient:()=>gradient},{get:(obj,k)=>obj[k]||verify});
c.measureText=()=>({width:140});let frames=0;
// Keep opening views in sync with their paper, parameter choices and captions.
assert.equal(ResearchGallery.ids.length,6);
for(const id of ResearchGallery.ids){
  assert(ResearchAtlas.names[id]&&get(id));
  const options=ResearchGallery.choices(id);
  assert.equal(new Set(options).size,3);
  for(const k of [0,1,2]){
    for(const code of [0,1]){
      lang=code;
      const data=ResearchGallery.describe(id,k);
      assert(data.kind&&data.title&&data.control);
      assert(!data.text.includes('undefined')&&!data.text.includes('論文24'));
      assert(mathText(data.text).includes('<math'));
      assert(mathText(data.legend).includes('<math'));
      assert.equal(data.buttons.length,3);
      for(const tex of [data.symbol,...data.buttons])assert(formula(tex).includes('<math'))
    }
    for(const fine of [false,true]){
      if(id==='returns')Studio.sculpture(c,500,375,8,k,.23,-.53,fine);
      else Forms.draw(c,500,375,8,id,k,.23,-.53,fine)
    }
  }
}
for(const n of Forms.params.cycles){
  const {nodes,edges,loop}=Forms.cube(n);
  assert.equal(nodes.length,2**n);assert.equal(edges.length,n*2**(n-1));
  assert.equal(new Set(loop).size,n*2);
  const inside=new Set(loop);
  const adjacent=edges.filter(([a,b])=>inside.has(a)&&inside.has(b));
  assert.equal(adjacent.length,loop.length);
  loop.forEach((a,i)=>{
    const b=loop[(i+1)%loop.length];
    assert(adjacent.some(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b)))
  })
}
for(const [k,word] of Forms.params.tt.entries()){
  const paths=Forms.states(word);
  assert.deepStrictEqual(paths.map(s=>s.width),[1,...TensorStudy.costs(word).profile,1]);
  assert.equal(Math.max(...paths.map(s=>s.width)),[8,4,2][k]);
  for(const stage of paths){
    assert.equal(new Set(stage.routes).size,stage.width);
    assert.equal(stage.routes.length,8);
    assert(stage.routes.every(i=>i>=0&&i<stage.width))
  }
}
for(let n=1;n<=27;n++){
  const [x,y]=Forms.conjugate(n),[u,v]=Forms.conjugate(n,-1);
  assert(Math.abs(Forms.alpha**(-n/2)-Math.hypot(x,y))<1e-12&&x===u&&y===-v);
  const trace=Forms.alpha**n+x+u;
  assert(Math.abs(trace-Math.round(trace))<1e-8)
}
for(const d of Forms.params.error)for(let i=0;i<d*2;i++){
  const z=Forms.harmonicPoint(d,1,Math.PI*i/d)[2];
  assert(Math.abs(z-(-1)**i)<1e-9)
}
for(const a of Forms.params.nodes){
  const {xs,rows}=Forms.sections(a,false);
  assert(Math.abs(xs.reduce((n,x)=>n+x*x,0)-1)<1e-12);
  const slopes=xs.map(x=>xs.filter(y=>x!==y).reduce((v,y)=>v*Math.abs(x-y),1));
  assert(Math.abs(Math.min(...slopes)-(1-3*a*a)/2)<1e-12);
  for(const {rings,level} of rows){
    assert(rings.length>=1);
    for(const ring of rings)for(const [x,y] of ring)assert(Math.abs(Forms.magnitude2(xs,x,y)-level**2)<1e-7)
  }
}
console.log('6 models, 18 settings, 36 bilingual captions and geometry checked');
for(const locale of [0,1])for(let i=0;i<lessons.length;i++)for(let j=0;j<=120;j++){
 drawScene(c,i,j/10,locale);
 frames++
}
console.log(frames+' storyboard frames checked',mathLabels.size+' typeset labels');
assert(mathLabels.size>150);
for(let label of ['q/x','q/x²','2/3','8/3','⌊x²⁷⌋','p₃','ε = 0.34','13%','P²','‖9·(2/3)⁴‖','v* ≈ 0.651','rank ≤ 2']){
 assert(MathInk.markup(label).includes('<math'),label);
 assert(MathInk.svgLabel(50,50,label,'white',18).includes('<math'),label);
}
assert([...mathLabels].some(s=>s.includes('pmatrix')));
const norms=[...mathLabels].filter(s=>s.includes('lVert')&&s.includes('frac{2}{3}'));
assert.equal(norms.length,8);
for(let raw of norms){
 const html=MathInk.markup(raw);
 assert(html.includes('<mfrac')&&html.includes('<msup'),raw)
}
// The four occupied cells must never also display the zero layer.
const placed=[];
MathInk.place=(ctx,value,x,y,size)=>{placed.push({value:String(value),x,y,size});return true};
for(let t of [1.6,2.73]){
 placed.length=0;
 drawLesson(c,1,t,0);
 const zeros=placed.filter(x=>x.size===24&&x.value==='0');
 const ones=placed.filter(x=>x.size===32&&x.value==='1');
 assert.equal(zeros.length,12);assert.equal(ones.length,4);
 assert.equal(new Set(zeros.concat(ones).map(p=>p.x+','+p.y)).size,16)
}
placed.length=0;
drawScene(c,0,2.8,0);
assert.equal(placed.filter(x=>x.value==='0,9').length,1);
assert(!placed.some(x=>x.value==='9'));
console.log(tests+' slider states checked, 25 pairs per language');
assert(binTail(64,41)>.01&&binTail(64,42)<.01);
for(let id of picks) {
 let svg=figure(id).match(/<svg.*<\\/svg>/)[0];assert(digits(svg));assert(svg.includes('<svg'))
}
write('odagiri.bib',[...papers].sort((x,y)=>y.date.localeCompare(x.date)).map(bib).join('\\n\\n')+'\\n');
const dual=(en,ja)=>'<span class="en">'+en+'</span><span class="ja">'+ja+'</span>';
lang=0;const japanese=buildPapers();lang=1;
const body=groups.map((g,i)=>'<section><h2>'+dual(g[1],g[0])+'</h2>'+papers.filter(p=>p.group===i).map(p=>{
 const j=japanese[Number(p.n)-1];
 return '<article><h3><a class="paper" href="/papers/'+p.id+'/" data-paper="'+p.id+'"><span class="ja">'+j.title+'</span><span lang="en">'+p.full+'</span></a></h3><p>'+dual(p.dateStr,j.dateStr)+' · <a href="'+p.url+'">10.5281/zenodo.'+p.doi+'</a> · <a href="'+p.source+'">PDF</a> · <a href="'+p.statement+'">Lean 4</a> · <a href="'+p.root+'">GitHub</a></p></article>'
}).join('')+'</section>').join('\\n');
const list=readTemplate().replace('<!--bibliography-->',body);
write('publications.html',list);
`,context);

// Generate one static, indexable HTML document per paper. Keep English text,
// formulas, source links and methodology readable before enhancement.
const home=src('index.html'),tpl=src('tools/paper.tpl');
const edition=home.match(/src="app.js\?v=(\d+)"/)[1];
const icons=home.slice(home.indexOf('<svg xmlns='),home.indexOf('<a class="skip"')).trim();
const css=['math/temml','style','exhibit','reading','guide','paper'];
const modules=['math/temml.min','typeset','ink','scope','catalog','notebook','translations','terms','illustrations','returns','comparisons','examples','studio','projection','lessons','sequence','tensor','atlas','paper-core','methodology','paper'];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const assets={
 edition,icons,
 styles:css.map(f=>'<link rel="stylesheet" href="/'+f+'.css?v='+edition+'">').join('\n'),
 scripts:modules.map(f=>'<script src="/'+f+'.js?v='+edition+'"></script>').join('\n')
};
assert(!home.includes('id="reader"'));
assert(home.indexOf('id="results"')>0&&home.indexOf('id="results"')<home.indexOf('id="figures"'));
const output=[];
vm.runInContext(String.raw`
for(const stop of ['、','。',' です。','）、']){
 const s=mathText('行は $i=0,1$'+stop+'次の文');
 assert(s.includes('<span class="math-end">'+formula('i=0,1')+stop+'</span>次の文'));
}
assert.equal(mathText('$x$ and $y$'),formula('x')+' and '+formula('y'));
`,context);
context.emitPage=(p,content)=>{
 const fields={...assets,title:esc(p.full),summary:esc(p.q.replace(/<[^>]*>/g,'')),id:p.id,doi:p.doi,date:p.date,url:'https://ixixi.github.io/papers/'+p.id+'/',content};
 const html=tpl.replace(/\{\{(\w+)\}\}/g,(_,key)=>{assert(fields[key],key);return fields[key]});
 assert(!html.includes('#paper/'));
 assert(!/<dialog\b/.test(html));
 output.push([p.id,html])
};
vm.runInContext(src('paper.js'),context);
vm.runInContext(String.raw`
assert.deepStrictEqual(Object.keys(methods).sort(),records.map(p=>p.id).sort());
assert.equal(new Set(selectedResults.map(row=>row[0])).size,8);
assert.equal(new Set(records.map(r=>r.id)).size,26);
for(lang of [0,1]){
 papers=buildPapers();
 for(const [id,tex,title,note] of selectedResults){
    assert(get(id)&&title[lang]&&note[lang]);
    assert(formula(tex).includes('<math')&&mathText(note[lang]).includes('<math'));
    assert(!mathText(note[lang]).includes('$'));
 }
 for(const p of papers){
    const m=methods[p.id],html=PaperPage.render(p);
    for(const key of ['formal','external','novelty']){
      assert(m[key][lang].length>20);
      assert(!mathText(m[key][lang]).includes('$'))
    }
    for(const id of ['methodology','publication','formal','assumptions','novelty','result','illustration','related']){
      assert.equal(html.split('id="'+id+'"').length,2,p.id+' '+id)
    }
    for(const value of [p.statement,p.source,'10.5281/zenodo.'+p.doi,lang?'no plans to submit':'投稿する予定はありません',lang?'Research methodology':'研究方法と検証範囲'])assert(html.includes(value),p.id+' '+value);
    assert(!html.includes('undefined')&&!html.includes('NaN'),p.id);
    for(const [x] of linked(p.id))assert(html.includes(anchor(x)));
    if(lang)emitPage(p,html)
 }
}
`,context);
for(const [id,html] of output){
 const folder=path.join('papers',id);
 fs.mkdirSync(folder,{recursive:true});
 fs.writeFileSync(path.join(folder,'index.html'),html)
}
console.log(output.length+' standalone papers, 52 methodology sections, 8 bilingual selected results verified');
