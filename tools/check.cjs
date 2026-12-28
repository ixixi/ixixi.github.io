const fs=require("fs"),assert=require('assert'),vm=require("vm")
const path=require('node:path');
process.chdir(path.join(__dirname, '..'));
const src=f=>fs.readFileSync(f,"utf8");
const prep=src("app.js").split("let page=")[0];
const context=vm.createContext({console,assert,window:{},document:{querySelector:()=>({})},write:(path,str)=>fs.writeFileSync(path,str)});
vm.runInContext(['catalog.js','notebook.js','terms.js','trails.js','illustrations.js','labs.js'].map(src).join('\n')+'\n'+prep,context);
vm.runInContext(`
assert.equal(new Set(papers.map(p=>p.doi)).size,26)
assert.equal(new Set(papers.map(p=>p.id)).size,papers.length);
assert.equal(new Set(bridges.map(([a,b])=>[a,b].sort().join('/'))).size,bridges.length);
assert.deepStrictEqual(trails.flatMap(([,steps])=>steps.map(([id])=>id)).sort(),papers.map(p=>p.id).sort());
for(let [,steps] of trails) for(let i=1;i<steps.length;i++) {
 assert(linked(steps[i-1][0]).some(([p])=>p.id===steps[i][0]),steps[i][0]);
}
const seen = new Set([papers[0].id]);
for(const id of seen)for(const [p] of linked(id))seen.add(p.id);
assert.equal(seen.size,papers.length,'All papers must be reachable from the first paper.');
let tests=0; const digits=s=>!/(NaN|undefined|Infinity)/.test(s);
for(let p of papers){
 let host={vals:[], set innerHTML(v){
   this.vals=Array.from(v.matchAll(/min="(.*?)" max="(.*?)" step="(.*?)" value="(.*?)"/g),m=>({min:+m[1],max:+m[2],step:+m[3],value:+m[4],nextElementSibling:{}}))
   assert(digits(v),p.id+' head')
 },querySelectorAll(){return this.vals},querySelector(q){return q==='.readout'?this.result:this.fig},fig:{},result:{}};
 rangeSample(host,p.id);
 assert(host.oninput,p.id);
 for(let inp of host.vals)for(let i=inp.min;i<=inp.max+.0001;i+=inp.step){inp.value=Number(i.toFixed(5));host.oninput();tests++;
 if(p.id==='tests' && (i===64||i===65)) {
   assert(host.result.innerHTML.includes(i===64?'15 tests · exact':'16–33 tests'));
   assert(host.fig.innerHTML.includes(i===64?'9,223,372,036,854,775,807':'18,446,744,073,709,551,615'));
 }
 assert(digits(host.fig.innerHTML+host.result.innerHTML),p.id)}
 assert(linked(p.id).length>0,p.id);
 for(let [other,reason] of linked(p.id))assert(other&&reason);
 assert(readingTerms[p.id].length>0&&digits(glossary(p.id)),p.id);
 assert.equal(p.title.includes('undefined'),false);

}
console.log(tests+' slider states checked');
assert(binTail(64,41)>.01&&binTail(64,42)<.01);
for(let id of picks) {
 let svg=figure(id).match(/<svg.*<\\/svg>/)[0];assert(digits(svg));assert(svg.includes('<svg'))
}
write('odagiri.bib',[...papers].sort((x,y)=>y.date.localeCompare(x.date)).map(bib).join('\\n\\n')+'\\n');
const body=groups.map((g,i)=>'<section><h2>'+g[lang]+'</h2>'+papers.filter(p=>p.group===i).map(p=>'<article><h3><a href="./'+anchor(p)+'">'+p.full+'</a></h3><p>'+p.dateStr+' · <a href="'+p.url+'">10.5281/zenodo.'+p.doi+'</a> · <a href="'+p.source+'">PDF</a> · <a href="'+p.proof+'">Lean 4</a> · <a href="'+p.root+'">GitHub</a></p></article>').join('')+'</section>').join('\\n');
write('publications.html','<!doctype html>\\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Publications · Yuri Odagiri</title><link rel="icon" href="mark.svg"><style>body{margin:5vw auto;max-width:780px;padding:0 5vw;color:#1d2935;background:#faf9f5;font:17px/1.45 Georgia,serif}h1{font-weight:400;font-size:38px;margin:.6em 0}h2{color:#b83b21;margin:2em 0 .5em}h3{font-weight:400;margin:0}article{break-inside:avoid;border-bottom:1px solid #ccc;padding:14px 0}p,nav{font:14px/1.7 sans-serif;margin:5px 0}a{color:inherit;text-decoration-thickness:.6px;text-underline-offset:3px}h3 a{text-decoration:none}a:hover{color:#be4021}@media print{body{background:white;font-size:10pt;padding:0;margin:auto}h2{break-after:avoid}article{padding:6pt 0}nav{display:none}p{font-size:9pt}}</style></head><body><nav><a href="./">← Research portfolio</a>　<a download href="odagiri.bib">Download BibTeX</a></nav><h1>Yuri Odagiri · Publications</h1><p>26 preprints · 2026 · <a href="https://orcid.org/0009-0001-2250-1784">ORCID 0009-0001-2250-1784</a></p>'+body+'</body></html>\\n');
`,context);

// Rotate the row axis and check every frame against the two row patterns.
const controls = {
  cube: {setAttribute(k,v){this[k]=v}},
  slider: {value:0}, result:{},
  buttons: [0,1,2].map(i=>({setAttribute(){},click(){this.onclick()}}))
};
const lab = vm.createContext({
  controls, assert, document:{createElement:()=>({})},cancelAnimationFrame(){},
  $:s=>s==='#cube'?controls.cube:s==='#unfold'?controls.slider:s==='#cubeResult'?controls.result:{after(){}},
  $$:()=>controls.buttons
});
vm.runInContext(src("illustrations.js")+';tensorLab()',lab);
const {cube,slider,result,buttons}=controls;
for (let i=0;i<3;i++) {
  buttons[i].click();
  assert(result.innerHTML.includes('Rank '+(i?2:1)));
  for(let n=0;n<=100;n++){
    slider.value=n;
    slider.oninput();
    assert(!/NaN|undefined|Infinity/.test(cube.innerHTML));
    assert(cube['aria-label'].includes(i?'1, 2, 2, 4 and 2, 5, 4, 10':'1, 2, 2, 5 and 2, 4, 4, 10'));
  }
}
console.log('303 tensor lab states checked');
