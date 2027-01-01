const fs=require("fs"),assert=require('assert'),vm=require("vm")
const path=require('node:path');
process.chdir(path.join(__dirname, '..'));
const src=f=>fs.readFileSync(f,"utf8");
// Check the terminology in the source the reader sees, including proof statements and figures.
for(const dir of ['.', 'proofs']) for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.js'))){
  assert.doesNotMatch(src(path.join(dir,file)),/シャンパーノウン|連結定数|ピゾ数|サレム数|境界階数|検出切断|ブール格子/,file);
}
// Keep the Japanese translation policy ahead of language detection on every entry point.
for(const file of ['index.html','tools/list.tpl','tools/paper.tpl']){
  const entry=src(file),head=entry.split('</head>')[0];
  assert(head.includes('<title data-ja="')&&head.includes('</title>\n<script>languageUI()</script>'),file);
  const body=entry.split('<body')[1];
  const beforeModules=body.split(/<script src=|\{\{scripts\}\}|<!--bibliography-->/)[0];
  assert(beforeModules.lastIndexOf('languageUI()')>beforeModules.lastIndexOf('data-ja="'),file);
  assert(/<meta name="google" content="notranslate" id="translation-policy">\s*<script src="\/?locale\.js\?v=\d+"><\/script>/.test(head),file);
}
for(const [search,saved,initial] of [['?lang=ja','en','ja'],['','ja','ja'],['?lang=en','ja','en'],['',null,'en']]){
  let policy={content:'notranslate',remove(){policy=null}},blocked=false;
  const root={classList:{toggle(name,on){assert.equal(name,'notranslate');blocked=on}},
    removeAttribute(key){if(key==='translate')delete this.translate}};
  const context=vm.createContext({URLSearchParams,location:{search},localStorage:{getItem:()=>saved},
    document:{documentElement:root,getElementById:()=>policy,createElement:()=>({remove(){policy=null}}),
      head:{append(el){assert.equal(el.name,'google');policy=el}},querySelectorAll:()=>[]}});
  vm.runInContext(src('locale.js'),context);
  for(const [i,code] of [initial,'en','ja','ja','en'].entries()){
    if(i)vm.runInContext('lang='+Number(code==='en')+';languageUI()',context);
    assert.equal(root.lang,code);
    assert.equal(blocked,code==='ja');
    assert.equal(policy?.content,code==='ja'?'notranslate':undefined);
    assert.equal(root.translate,code==='ja'?false:undefined);
  }
}
// A stale HTML document must refresh only once, keeping shared state.
let redirected;
const stale=vm.createContext({
  URL,document:{querySelector:()=>null},languageUI(){},
  location:{href:'https://ixixi.github.io/?lang=ja&guide=returns&step=3#figures',replace:u=>redirected=u}
});
vm.runInContext(src('paper-core.js')+'\n'+src('app.js'),stale);
assert.equal(redirected,'https://ixixi.github.io/?lang=ja&guide=returns&step=3&edition=39#figures');
const linkContext=vm.createContext({URL,tr:(en,ja)=>ja,location:new URL(redirected)});
vm.runInContext(src('player.js'),linkContext);
assert.equal(linkContext.lessonUrl('returns',6,'0.34'),'https://ixixi.github.io/?lang=ja&guide=returns&scene=6&epsilon=0.34#figures');
assert.equal(linkContext.lessonUrl('tt',3,'0.34'),'https://ixixi.github.io/?lang=ja&guide=tt&scene=3#figures');
const prep=src("paper-core.js")+"\npapers=buildPapers();";
const context=vm.createContext({console,assert,readTemplate:()=>src('tools/list.tpl'),window:{},document:{compatMode:'CSS1Compat',querySelector:()=>({})},write:(path,str)=>fs.writeFileSync(path,str)});
vm.runInContext(['math/temml.min.js','typeset.js','ink.js','tensor.js','atlas.js','comparisons.js','scope.js','returns.js','locale.js','catalog.js','notebook.js','translations.js','terms.js','trails.js','illustrations.js','examples.js','expansions.js','algebra.js','geometry.js','discrete.js','orbits.js','research-figures.js','quintic.js','studio.js','forms.js','gallery.js','results.js','methodology.js','contributions.js','lessons.js','projection.js','sequence.js'].map(src).join('\n')+'\n'+prep,context);
vm.runInContext(`
assert.equal(new Set(papers.map(p=>p.doi).filter(Boolean)).size,38);
assert.equal(papers[0].id,'hst');
assert.equal(get('hst').date,'2026-12-31');
assert.equal(get('hst').doi,null);
assert.equal(Object.keys(get('hst').editions).length,0);
assert.equal(papers.filter(p=>p.revised==='2026-12-31').length,3);
assert(papers.every(p=>/^[a-f0-9]{40}$/.test(p.revision)&&p.source.includes(p.revision)));
assert(papers.every(p=>p.statement.includes(p.lean.split('/blob/')[1].split('/')[0])));
assert(papers.every(p=>!p.statement.includes('/main/')));
const constantJA='チャンパーノウン定数';
assert(notes.champer[0][0].includes(constantJA));
assert(ResearchAtlas.names.champer[0].includes(constantJA));
assert(selectedResults.find(([id])=>id==='champer')[2][0].includes(constantJA));
assert(readingTerms.champer.some(key=>lexicon[key][0]===constantJA));
assert(get('champer').keywords.includes(constantJA));
for(const key of Object.values(readingTerms).flat()){
 assert(vocabulary[key]&&lexicon[key]?.every(Boolean),key);
}
assert.equal(get('specht').doi,'25794959');
assert.equal(picks[0],'hilbert');
assert(!papers.some(p=>p.repo==='mcc-theory'));
assert.deepEqual(['Hexagon','Palomar','Zenodo','ResearchGate'].map(name=>papers.filter(p=>p.editions[name]).length),[38,9,38,29]);
assert.equal(selectedResults[0][0],'hst');
assert.equal(new Set(picks).size,12);
assert(picks.every(id=>get(id)&&plates[id]?.length===2));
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
 assert(descriptions[p.id].tex);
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
 assert(p.statement.startsWith('https://github.com/ixixi/')&&/\\/blob\\/(main|[a-f0-9]{40})\\//.test(p.statement)&&/[.]lean#L[1-9][0-9]*$/.test(p.statement),p.statement);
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
 assert.equal(new Set(labels).size,papers.length);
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
console.log('39 named nodes, three layouts, 8 tensor entries and 15 flattenings checked in both languages');
const digits=s=>!/(NaN|undefined|Infinity)/.test(s);
for(lang of [0,1]){
 papers=buildPapers();
 for(let p of papers){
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
assert.equal(ResearchGallery.ids.length,7);
assert.equal(ResearchGallery.ids[0],'hilbert');
// Independently enumerate every choice that can be made at the five slots.
// A permutation is determined once the first four images are fixed.
const digits5=[0,1,2,3,4], cycleForms=new Set();
let branches=0;
function checkImages(chosen){
 const remaining=digits5.filter(j=>!chosen.includes(j));
 const groups=RootActions.restrict(chosen);
 const exact=[digits5,[4,3,2,1,0]].filter(row=>chosen.every((j,i)=>row[i]===j));
 const blocked=RootActions.obstruction(chosen);
 assert.equal(!!blocked,!exact.length);
 if(blocked){
   const {source,allowed}=blocked;
   const possible=RootActions.restrict(chosen.slice(0,source))[0];
   assert(possible.length&&!allowed.includes(chosen[source]));
   assert.deepEqual(allowed.sort(),possible.map(p=>p[source]).sort())
 }
 assert.deepEqual(groups[0].map(a=>a.join('')).sort(),exact.map(a=>a.join('')).sort());
 const expected=remaining.reduce((x,_,k)=>x*(k+1),1);
 assert.equal(groups[1].length,expected);
 const seen=new Set();
 for(let k=0;k<expected;k++){
   const z=RootActions.frame((k+.78)*RootActions.period,groups);
   assert.equal(z.u,1);
   assert(exact.length?exact.some(a=>a.join('')===z.left.join('')):z.left===null);
   assert.deepEqual([...z.right].sort(),digits5);
   assert.deepEqual(z.right.slice(0,chosen.length),chosen);
   seen.add(z.right.join(''));
   const cycles=RootActions.cycles(z.right);
   assert(formula(cycles).includes('<math'));
   cycleForms.add(cycles)
 }
 assert.equal(seen.size,expected);
 branches++;
 if(remaining.length>1)for(const j of remaining)checkImages(chosen.concat(j));
}
checkImages([]);
assert.equal(cycleForms.size,120);
assert.equal(branches,206);
assert.deepEqual(RootActions.frame(0).left,[4,3,2,1,0]);
assert.deepEqual(RootActions.frame(0).right,[4,1,2,3,0]);
assert.deepEqual(RootActions.restrict([4]).map(a=>a.length),[1,24]);
assert.deepEqual(RootActions.restrict([4,1]).map(a=>a.length),[0,6]);
assert.equal(RootActions.frame(0,undefined,true).u,1);
console.log('120 simultaneous permutations and',branches,'partial assignments checked');
let lastShift=1;
for(const m of Forms.params.hilbert){
 const {before,after,coefficients,shift,zoom}=Forms.quintic(m);
 assert(shift>0&&shift<lastShift&&shift*zoom<.29);
 lastShift=shift;
 assert.equal(Forms.quintic(m).after.length,5);
 for(const [j,[x,y]] of after.entries()){
   let a=0,b=0;
   for(const n of coefficients)[a,b]=[x*a-y*b+n,y*a+x*b];
   assert(Math.hypot(a,b)<1e-12&&Math.hypot(x-before[j][0],y-before[j][1])<.03);
   assert(after.every(([u,v],i)=>i===j||Math.hypot(x-u,y-v)>.9))
 }
 for(const slot of [0,1])assert.deepEqual(Figures.quinticWitness(m,slot).parts.map(f=>f.length-1),slot?[2,3]:[5])
}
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
console.log('7 models, 21 settings, 42 bilingual captions and geometry checked');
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

assert(binTail(64,41)>.01&&binTail(64,42)<.01);
for(let id of picks) {
 let svg=figure(id).match(/<svg.*<\\/svg>/)[0];assert(digits(svg));assert(svg.includes('<svg'))
}
write('odagiri.bib',[...papers].sort((x,y)=>y.date.localeCompare(x.date)).map(bib).join('\\n\\n')+'\\n');
const dual=(en,ja)=>'<span class="en">'+en+'</span><span class="ja">'+ja+'</span>';
lang=0;const japanese=buildPapers();lang=1;
const body=groups.map((g,i)=>'<section><h2>'+dual(g[1],g[0])+'</h2>'+papers.filter(p=>p.group===i).map(p=>{
 const j=japanese[Number(p.n)-1];
 return '<article><h3><a class="paper" href="/papers/'+p.id+'/" data-paper="'+p.id+'"><span class="ja">'+j.title+'</span><span lang="en">'+p.full+'</span></a></h3><p>'+dual(p.dateStr,j.dateStr)+' · <a href="'+p.url+'">'+(p.doi?'10.5281/zenodo.'+p.doi:'Preprint')+'</a> · <a href="/learn/'+p.id+'/" hreflang="ja">'+dual('Introduction (日本語)','入門解説')+'</a> · <a href="'+p.source+'">PDF</a> · <a href="'+p.statement+'">Lean 4</a> · <a href="'+p.root+'">GitHub</a>'+editionLinks(p,(url,name)=>' · <a href="'+url+'">'+name+'</a>')+'</p></article>'
}).join('')+'</section>').join('\\n');
const list=readTemplate().replace('<!--bibliography-->',body);
write('publications.html',list);
`,context);

// One bilingual document per paper, with English as the no-script fallback.
// Select the pre-rendered edition before downloading interactive modules.
const home=src('index.html'),tpl=src('tools/paper.tpl');
assert(home.includes('<h1 lang="en">MathLab</h1>')&&home.includes('id="rootActions"'));
const edition=home.match(/src="app.js\?v=(\d+)"/)[1];
const icons=home.slice(home.indexOf('<svg xmlns='),home.indexOf('<a class="skip"')).trim();
const css=['math/temml','style','exhibit','reading','guide','paper','inquiry'];
const proofNames=['orders','rank','approximation','discrete','arithmetic','symmetry','spectral'];
const modules=['math/temml.min','typeset','ink','scope','catalog','notebook','translations','terms','illustrations','returns','comparisons','examples','expansions','algebra','geometry','discrete','orbits','research-figures','studio','projection','lessons','sequence','tensor','atlas','paper-core','methodology','contributions','proof','proofs/PAPER_PROOF','paper'];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// Paper-only changes need not invalidate all shared assets on the front page.
const version=f=>f==='paper'?Math.max(38,Number(edition)):edition;
const assets={
 edition,icons,
 styles:css.map(f=>'<link rel="stylesheet" href="/'+f+'.css?v='+version(f)+'">').join('\n'),
 scripts:modules.map(f=>'<script src="/'+f+'.js?v='+version(f)+'"></script>').join('\n')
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
const japanesePages=new Map();
context.emitPage=(p,content,language)=>{
 if(language===0){
   japanesePages.set(p.id,{jaTitle:esc(p.title),jaContent:content});
   return
 }
 const ja=japanesePages.get(p.id);
 assert(ja?.jaContent.includes('<h1 id="paperTitle">'+ja.jaTitle+'</h1>'),p.id);
 const fields={...assets,...ja,title:esc(p.full),summary:esc(p.q.replace(/<[^>]*>/g,'')),id:p.id,doi:p.doi,date:p.date,url:'https://ixixi.github.io/papers/'+p.id+'/',content};
 if(p.id==='hilbert'){
   fields.styles+='\n<link rel="stylesheet" href="/quintic.css?v='+edition+'">';
   const figures='<script src="/research-figures.js?v='+edition+'"></script>';
   fields.scripts=fields.scripts.replace(figures,figures+'\n<script src="/quintic.js?v='+edition+'"></script>')
 }
 const template=p.doi?tpl:tpl.replace(/<meta name="citation_doi"[^\n]+\n/,'');
 const html=template.replace(/\{\{(\w+)\}\}/g,(_,key)=>{assert(fields[key],key);return key==='scripts'?fields.scripts.replace('PAPER_PROOF',proofNames[p.group]):fields[key]});
 assert(!html.includes('#paper/'));
 assert(html.indexOf('<template id="paper-ja">')>html.indexOf('data-rendered="en"'));
 assert(html.indexOf('reader.replaceChildren(ja.content)')>html.indexOf('</template>'));
 assert(html.indexOf('reader.replaceChildren(ja.content)')<html.indexOf('<script src="/math/temml.min.js'));
 assert(html.includes('<title data-ja="'+ja.jaTitle+' — Yuri Odagiri">'));
 assert(!/<dialog\b/.test(html));
 output.push([p.id,html])
};
vm.runInContext(src('proof.js'),context);
for(const [group,name] of proofNames.entries()){
 vm.runInContext(src('proofs/'+name+'.js'),context);
 vm.runInContext('for(const p of records.filter(p=>p.group==='+group+'))assert(Proofs.entries[p.id],p.id)',context);
}
vm.runInContext(src('paper.js'),context);
vm.runInContext(String.raw`
assert.deepStrictEqual(Object.keys(Proofs.entries).sort(),records.map(p=>p.id).sort());
assert.deepStrictEqual(Object.keys(methods).sort(),records.map(p=>p.id).sort());
assert.equal(new Set(selectedResults.map(row=>row[0])).size,14);
assert.equal(new Set(records.map(r=>r.id)).size,39);
for(lang of [0,1]){
 papers=buildPapers();
 for(const [id,tex,title,note] of selectedResults){
    assert(get(id)&&title[lang]&&note[lang]);
    assert(formula(tex).includes('<math')&&mathText(note[lang]).includes('<math'));
    assert(!mathText(note[lang]).includes('$'));
 }
 for(const p of papers){
    const m=methods[p.id],html=PaperPage.render(p);
    const proof=Proofs.render(p), {steps,lead,roots,byKey}=Proofs.entries[p.id];
    assert(html.includes('href="/learn/'+p.id+'/"'),p.id);
    assert(html.includes('Quot.sound')&&html.includes('Classical.choice')&&html.includes('propext'));
    if(p.id==='hst'){
      assert(p.url===p.root&&steps.length===8&&steps.every(s=>s.lean.length));
      assert(!html.includes('zenodo.org/records/')&&!html.includes('/abs/undefined'));
      assert(bib(p).includes(p.root)&&!bib(p).includes('doi ='));
    }else assert(p.editions.Zenodo===p.url&&p.editions.Hexagon.startsWith('https://hexagonmath.org/abs/'));
    assert(steps.every(s=>s.path.split('/')[2]===p.revision),p.id);
    for(const url of Object.values(p.editions))assert(html.includes('href="'+url.replaceAll('&','&amp;')+'"'));
    if(['champer','relative','tails'].includes(p.id)){
      assert(picks.includes(p.id)&&selectedResults.some(row=>row[0]===p.id));
      assert(steps.length>=9&&steps.every(s=>s.lean.length));
    }
    const extra=Proofs.highlights(p.id);
    assert(extra&&html.includes(extra)&&!/(?:\$|temml-error|<merror|NaN|undefined)/.test(extra),p.id);
    for(const {step} of Proofs.entries[p.id].results)assert(extra.includes('href="#'+step.anchor+'"'),p.id);
    if(p.id==='specht'){
       assert.equal(steps.length,23);
       assert.equal(Proofs.entries.specht.results.length,5);
       assert(steps.every(s=>s.lean.length>0&&s.lean.every(([,url])=>url.includes(s.path.split('/')[2]))));
       assert(html.includes('SparseLimit.lean#L71'));
    }
    if(p.id==='hilbert'){
       assert.equal(steps.length,41);
       assert.deepEqual(byKey.get('31').alternatives,['24','29','30']);
       assert.deepEqual(byKey.get('38').alternatives,['35','37']);
       assert(steps.every(x=>x.lean.length)&&proof.includes('class="pf-routes"'));
       assert(html.includes('view=hilbert'));
    }
    assert(lead[lang]&&steps.length>=3&&proof.includes('class="display-math'),p.id);
    for(const prefix of ['href="#','id="']){
      const at=id=>html.indexOf(prefix+id+'"');
      assert(at('result')>=0&&at('result')<at('contributions')&&at('contributions')<at('illustration')&&at('illustration')<at('proof')&&at('proof')<at('methodology'),p.id)
    }
    assert(html.includes(proof+'<section class="method"'),p.id);
    assert(roots.length>1||steps.some(s=>s.needs.length>1),p.id);
    const seen=new Set(),visit=k=>{
      if(seen.has(k))return;
      seen.add(k);
      const node=byKey.get(k);
      for(const dep of node.needs){
        assert(byKey.get(dep).index<node.index&&byKey.get(dep).uses.includes(k),p.id);
        visit(dep)
      }
    };
    roots.forEach(visit);
    assert.equal(seen.size,steps.length,p.id);
    const nodes=roots.length+steps.reduce((n,s)=>n+s.needs.length,0);
    assert.equal(proof.split('class="pf-node').length-1,nodes,p.id);
    assert.equal(proof.split('pf-node pf-ref').length-1,nodes-steps.length,p.id);
    assert.equal(proof.split('class="pf-back"').length-1,steps.length,p.id);
    assert.equal(new Set(steps.map(s=>s.title[lang])).size,steps.length);
    assert(html.includes(proof)&&html.includes('href="#proof"'));
    assert(!/\$|undefined|NaN|temml-error|<merror/.test(proof),p.id);
    const cards=proof.split('<div class="pf-card">').slice(1).map(x=>x.split('</div></div>')[0]);
    assert.equal(cards.length,nodes,p.id);
    assert.equal(new Set(steps.map(s=>s.statement[lang])).size,steps.length,p.id);
    for(const step of steps){
      const claim=step.statement[lang],target=p.id+' step '+step.key;
      assert(claim!==step.title[lang] && (lang===0?/。$/:/\.$/).test(claim),target);
      const detail=proof.split('id="'+step.anchor+'"')[1].split('</section>')[0];
      const copies=cards.filter(c=>c.includes('data-proof="'+step.key+'"'));
      assert.equal(copies.length,step.uses.length||1,target);
      assert(copies.every(c=>c.includes('<span class="pf-claim">'+mathText(claim)+'</span></a>')),target);
      assert.equal(new Set(step.lean.map(([,url])=>url)).size,step.lean.length,target);
      for(const item of [...copies,detail]){
        assert.equal(item.split('.lean#L').length-1,step.lean.length,target);
        if(!step.lean.length){
          assert(item.includes('href="'+p.root+step.path+'"'),target);
          assert(item.includes(tr('Outside the formalization','形式化の範囲外')),target);
        }
        for(const [decl,url] of step.lean){
          assert(/^https:\/\/github\.com\/ixixi\/[\w.-]+\/blob\/[a-f0-9]{40}\/[\w%./-]+\.lean#L[1-9]\d*$/.test(url),target);
          assert(item.includes('href="'+url+'" target="_blank" rel="noopener"')&&
            item.replaceAll('<wbr>','').includes('<code>'+decl+'</code>'),target)
        }
      }
      const ref='data-proof="'+step.key+'" href="#'+step.anchor+'"';
      assert.equal(proof.split(ref).length-1,step.uses.length||1,p.id);
      assert(/^\/blob\/[0-9a-f]{40}\/[^"]+\.tex#L[1-9][0-9]*$/.test(step.path),p.id);
      assert(proof.includes('href="'+p.root+step.path+'"')&&proof.includes('href="#'+step.anchor+'"'));
      assert.equal(proof.split('id="'+step.anchor+'"').length,2);
      assert(step.body.some(b=>b.words?.[lang]?.length>30),p.id)
    }
    const c=contributions[p.id],block=html.slice(html.indexOf('id="contributions"'),html.indexOf('id="illustration"'));
    assert(!('novelty' in m)&&!/(?:\$|temml-error|<merror|NaN|undefined)/.test(block),p.id);
    const paragraphs=[c.novelty,c.interest,c.technique].map(pair=>pair[lang]);
    assert.equal(new Set(paragraphs).size,3,p.id);
    for(const t of paragraphs)assert(t.length>35&&block.includes('<p>'+mathText(t)+'</p>'),p.id);
    assert.equal(c.lines.length,c.companion?3:2,p.id);
    assert.equal(new Set(c.lines).size,c.lines.length,p.id);
    for(const n of c.lines){
      assert(Number.isInteger(n)&&n>0);
      assert(block.includes('href="'+p.root+steps[0].path.split('#')[0]+'#L'+n+'"'),p.id)
    }
    assert(block.includes('href="#'+byKey.get(c.step).anchor+'"'),p.id);
    for(const key of ['formal','external']){
      assert(m[key][lang].length>20);
      assert(!mathText(m[key][lang]).includes('$'))
    }
    for(const id of ['methodology','publication','formal','assumptions','contributions','novelty','interest','proof-idea','result','proof','illustration','related']){
      assert.equal(html.split('id="'+id+'"').length,2,p.id+' '+id)
    }
    for(const value of [p.statement,p.source,p.doi?'10.5281/zenodo.'+p.doi:p.url,p.id==='hst'?'s06':lang?'no plans to submit':'投稿する予定はありません',lang?'Research methodology':'研究方法と検証範囲'])assert(html.includes(value),p.id+' '+value);
    assert(!html.includes('zenodo.null')&&!html.includes('records/null')&&!bib(p).includes('zenodo.null'));
    assert(!html.includes('undefined')&&!html.includes('NaN'),p.id);
    for(const [x] of linked(p.id))assert(html.includes(anchor(x)));
    emitPage(p,html,lang)
 }
}
`,context);
for(const [id,html] of output){
 const folder=path.join('papers',id);
 fs.mkdirSync(folder,{recursive:true});
 fs.writeFileSync(path.join(folder,'index.html'),html)
}
const count=(field)=>vm.runInContext('Object.values(Proofs.entries).reduce((sum,e)=>sum+e.'+field+'.length,0)',context);
console.log(output.length+' standalone papers, '+count('steps')+' proof steps and '+count('results')+' companion results checked in both languages');
vm.runInContext(src("tools/figures.cjs"),context,{filename:"tools/figures.cjs"});

require('./learn.cjs')(context,assets,esc);
