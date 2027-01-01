// Executed by check.cjs with the site's own rendering functions and math engine.
(()=>{
 const {all,partition,classify,witness,children,section,scan,enumerateOrders}=Figures;
 assert.deepStrictEqual(Object.keys(all).sort(),papers.map(p=>p.id).sort());
 // Check the powered tips directly against complex multiplication.
 for(let k=3;k<=8;k++)for(let m=1;m<=8;m++){
   const counts=Figures.starPowers(k,m);
   assert.equal(counts.reduce((a,b)=>a+b,0),k);
   for(let j=0;j<k;j++){
     const angle=2*Math.PI*j/k;
     let x=1,y=0;
     for(let e=0;e<m;e++)[x,y]=[x*Math.cos(angle)-y*Math.sin(angle),x*Math.sin(angle)+y*Math.cos(angle)];
     const b=(Math.round(k*Math.atan2(y,x)/(2*Math.PI))+k)%k;
     assert(counts[b]-- > 0)
   }
 }
 const {orders,trainRanks}=enumerateOrders();
 assert.equal(new Set(orders).size,90);
 for(const [i,word] of orders.entries()){
  for(let j=1;j<=5;j++){
   const crossings=[...'ABC'].filter(x=>word.indexOf(x)<j&&word.lastIndexOf(x)>=j);
   assert.equal(trainRanks[i][j-1],2**crossings.length)
  }
 }
 for(let i=0;i<15;i++){
   const pairs=witness(i);assert.equal(new Set(pairs.flat()).size,4);
   for(let j=0;j<15;j++){
     assert.equal(pairs.every(([a,b])=>cuts64[a][j]!==cuts64[b][j]),i===j)
   }
 }
 // Check all supports independently. A nonconstant progression with
 // a prescribed zero has a representative with integer slope one.
 const realizable=new Set();
 for(let a=-4;a<=1;a++)for(let b=0;b<=1;b++)
 for(let c=-3;c<=1;c++)for(let d=0;d<=1;d++){
    let bits=0;
    for(let j=0;j<9;j++)if(j%2?c+d*(j-1)/2:a+b*j/2)bits|=1<<j;
    realizable.add(bits)
 }
 let triples=0;
 for(let bits=0;bits<512;bits++){
   const {ok,weight,values}=Figures.splitProgression(bits);
   assert.equal(ok,realizable.has(bits));
   if(!ok)continue;
   if(weight===3)triples++;
   assert(weight===0||2*weight>5);
   assert.equal(values.reduce((m,v,i)=>m+(v?1<<i:0),0),bits);
   for(let j=0;j<=4;j++)assert.equal(values[j+4]-2*values[j+2]+values[j],0)
 }
 assert.equal(triples,4);
 const census=classify();
 // Unit entries distinguish permutations even when the overall counts agree.
 for(let i=0;i<16;i++){
  const bits=i.toString(2).padStart(4,'0');
  for(const [k,order] of ['0123','0213','0312'].entries()){
   const dest=parseInt([...order].map(axis=>bits[+axis]).join(''),2);
   assert.equal(census.matrix(1<<i,k).flat().indexOf(1),dest);
  }
 }
 assert.deepStrictEqual(census.allowed.map(x=>x.length),[1,81,2268,792,162,0,24]);
 assert.deepStrictEqual(census.other.map(x=>x.length),[0,0,0,20952,37368,3888,0]);
 // Each step in the stored decomposition decreases the shortest length by one.
 for(let v=1;v<65536;v++){
  assert.equal(census.dist[v^census.terms[census.last[v]]],census.dist[v]-1)
 }
 for(const n of [6,8,10]){
  const bins=scan(n);
  assert.equal(bins[0].length,3);
  assert.equal(bins.flat().length,3**(n+1));
  for(let i=1;i<=n;i++)for(const item of bins[i].slice(0,3)){
   let row=seq(n+1,j=>Math.floor(item/3**j)%3-1),h=0;
   while(row.length>1){row=row.slice(1).map((x,k)=>x-row[k]);if(row.some(Boolean))h=n+1-row.length}
   assert.equal(h,i)
  }
 }
 assert.equal(Math.round(partition(781,30).at(-1).width*7**7),20000);
 for(const [b,n] of [[22,4],[284,5],[781,7]]){
   assert.equal(partition(b,31).findIndex(r=>!r.width)+1,n);
   assert.equal(partition(b,0).at(-1).width,1);
   for(let mask=0;mask<32;mask++){
    const rows=partition(b,mask);
    rows.forEach(({pass,segments,width},i)=>{
     const D=7**7;
     assert.equal(segments.reduce((v,[a,b])=>v+b-a,0),Math.round((i?rows[i-1].width:1)*D));
     for(const [l,r,p,k] of segments){
      assert(l<r);assert.equal(Math.floor(l*7**(i+1)/D/5**(i+1)),k);
      assert.equal(Math.floor((r-1)*7**(i+1)/D/5**(i+1)),k);
      assert.equal(p,[2,3,5,11,13].findIndex((x,j)=>((mask>>j)&1)&&!(k%x)))
     }
     assert(width<=(i?rows[i-1].width:1))
    })
   }
 }
 assert.deepStrictEqual(children(2),[11,13,17,19,23]);
 for(const d of [2,3]){const {parts,a,b}=section(2,d);for(const {l,r,w} of parts)assert(l>=a&&r<=b&&l<r&&w>0)}
// Independently check every modular certificate. A monic polynomial of
 // degree at most five is irreducible if no linear or quadratic divides it.
 for(const m of [1,5,12,38])for(const slot of [0,1]){
   const {p,a,parts}=Figures.quinticWitness(m,slot);
   assert.deepEqual(parts.map(b=>b.length-1),slot?[2,3]:[5]);
   let product=[1];
   for(const b of parts){
     const c=Array(product.length+b.length-1).fill(0);
     product.forEach((x,i)=>b.forEach((y,j)=>c[i+j]=(c[i+j]+x*y)%p));
     product=c;
     for(let u=0;u<p;u++){
       assert.notEqual(b.reduce((s,x)=>(s*u+x)%p,0),0);
       if(slot)continue;
       for(let v=0;v<p;v++){
         // Remainder modulo x² - ux - v by Horner's rule
         let r=0,s=0;
         for(const x of b)[r,s]=[(s+r*u)%p,(x+r*v)%p];
         assert(r||s)
       }
     }
   }
   assert.deepEqual(product,a);
 }
 // Recover the generated tuples from the words, independently of
 // the renderer. Verify that both possible placements give the whole
 // symmetric group, as do all ten conjugate choices of the endpoints.
 const identity=[0,1,2,3,4];
 for(const m of [1,5,12,38]){
   const z=Quintic.proof(m);
   const mult=(a,b)=>identity.map(j=>a[b[j]]);
   assert.deepEqual(mult(z.sigma,mult(z.sigma,z.sigma)),[1,0,2,3,4]);
   const endpoints=new Set();
   for(const c of z.cases){
     const seen=new Set();
     assert.equal(c.nodes.length,120);
     const positions=Quintic.layout(c).pos;
     assert.equal(new Set([...positions.values()].map(v=>String(v.point))).size,120);
     assert.equal(c.seen.get('21034').level,c.d===1?7:1);
     for(const g of c.nodes){
       const image=[...g.word].reduceRight((p,k)=>mult(k==='s'?c.swap:z.tau,p),identity);
       assert.deepEqual(image,g.p);
       assert.equal(g.word.length,g.level);
       assert.deepEqual([...image].sort(),identity);
       assert(formula(Quintic.word(g.word)).includes('<math'));
       if(m===12){
         const route=Quintic.trace(c,g);
         assert(!/undefined|NaN|Infinity|<merror/.test(route));
         assert.equal((route.match(/class="qp-arrive"/g)||[]).length,2*g.level+1)
       }
       seen.add(String(image));
     }
     assert.equal(seen.size,c.nodes.length);
     for(const swap of c.swaps){
       endpoints.add(String(swap));
       assert.equal(Quintic.closure(c.tau,swap).nodes.length,120)
     }
     assert.equal(c.totals.at(-1),120);
     assert.deepEqual(c.totals.slice(0,7),[1,3,6,11,19,31,c.d===1?46:49])
   }
   assert.equal(endpoints.size,10);
   // A five-cycle and a redundant generator must not trigger a full-group result.
   assert.equal(Quintic.closure(z.tau,z.tau).nodes.length,5);
   for(const locale of [0,1]){
     const saved=lang;lang=locale;
     for(let k=0;k<7;k++){
       const rendered=Quintic.view([k,m]);
       assert(!/undefined|NaN|Infinity|<merror/.test(rendered[0]));
       for(let j=0;j<=60;j++){
         const label=Quintic.phases(z,k,j/60);
         if(label)assert(formula(label).includes('<math'))
       }
     }
     lang=saved
   }
 }
 console.log('Quintic: 4 prime pairs, 10 placements each, 960 shortest words and 56 scenes checked');
 for(let q=1;q<=8;q++){
   const possible=[];
   for(let a=0;a<=q;a++)for(let b=0;b<=q;b++)for(let c=0;c<=q;c++)
     if(Figures.splitCounts(q,[a,b,c]).every(([x,y])=>x===y))possible.push([a,b,c]);
   assert.equal(possible.length,q%2?0:1)
 }
 for(let mask=1;mask<512;mask++){
   const rows=[mask&7,mask>>3&7,mask>>6&7];
   const complete=rows.every(a=>rows.every(b=>!(a&b)||a===b));
   assert.equal(Figures.missingCorners(mask).length===0,complete)
 }
 for(const rows of Figures.spectra)rows.forEach(([value,...roots],j)=>{
   assert.equal(roots.length,4);
   assert.equal(roots.filter(x=>x<4).length,j);
   assert(roots.every((x,i)=>x>0&&x!==4&&(!i||roots[i-1]<x)));
   assert(!j||rows[j-1][0]<value)
 });
 for(const s of [4,4.25,4.5,4.75]){
   const xs=Figures.triangles(s);
   assert.equal(Math.max(6,...xs.filter(x=>x.ok).map(x=>x.value)),s<4.5?6:49/8);
 }
 const original=lang;
 let checked=0,actions=0;
 for(lang of [0,1]){
  for(const [id,{description,tour,view}] of Object.entries(all)){
   const intro=description().map(mathText);
   assert(intro.every(x=>x.length>10));
   const keys=new Set();
   function check(state,depth){
    const key=state.join(',');
    if(keys.has(key))return;
    keys.add(key);
    const ref=id+' '+key;
    let parts;
    try{parts=view([...state])}catch(e){console.error(ref);throw e}
    assert.equal(parts.length,4,ref);
    assert(parts.every(x=>typeof x==='string'&&x.length>0),ref);
    const html=parts[0]+parts[1]+mathText(parts[2])+mathText(parts[3]);
    assert(!/undefined|NaN|Infinity|<merror|temml-error|\$|<input|<text\b/.test(html),ref);
    assert(html.includes('<math')&&html.includes('data-axis='),ref);
    assert.equal(html.split('<button ').length,html.split('</button>').length,ref);
    checked++;
    if(!depth)return;
    for(const [,axis,value] of html.matchAll(/data-axis="(\d+)" data-to="(-?\d+)"/g)){
      const n=+axis;assert(n<state.length,ref);
      const next=[...state];next[n]=+value;
      actions++;
      check(next,depth-1)
    }
   }
   for(const [state,j,e] of tour){mathText(j);mathText(e);check(state,1)}
   if(id==='hst')for(let k=3;k<=8;k++)for(let m=1;m<=8;m++)check([k,m],0);
   if(id==='tt')for(let i=0;i<90;i++)for(let c=1;c<=5;c++)check([i,c],0);
   if(id==='returns')for(const tol of [34,33,24,22])for(const k of [0,2,3,4])check([tol,k,ReturnModel.first(22).q],1);
   if(id==='cantor')for(let m=0;m<6;m++)for(let j=0;j<24;j++)check([m,j,1<<j],0);
   if(id==='floors')for(const b of [22,284,781])for(let m=0;m<32;m++)check([b,m],0);
   if(id==='degree')for(let m=0;m<3;m++)for(const n of [6,8,10])check([n,10000*m],1);
   if(id==='series')for(let mask=1;mask<=15;mask++)for(let z=0;z<=1;z++)check([mask,z],0)
  }
 }
 lang=original;
 console.log('39 interactive figures in both languages · '+checked+' rendered states, '+actions+' control transitions and 65,535 decomposition steps checked')
})();

